/* Prueba del cierre de volumen en el lector.

   La fuente no dice dónde acaba cada volumen, así que el servidor lo añade a
   partir de su propia lista. Aquí se levanta el servidor con una base vacía, se
   siembra el caché de capítulos a mano (sin tocar internet) y se comprueba que
   el capítulo que cierra volumen trae la línea y los de alrededor no.

   Correr con:  node test/volumen.js   (o npm test) */

const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const Database = require('better-sqlite3');

const PORT = 3178;
const BASE = `http://127.0.0.1:${PORT}`;
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'readoff-vol-'));
const SLUG = 'lord-of-the-mysteries';

let fallos = 0;
let pruebas = 0;

function ok(cond, label, extra) {
  pruebas++;
  if (cond) {
    console.log(`  ✓ ${label}`);
  } else {
    fallos++;
    console.log(`  ✗ ${label}${extra === undefined ? '' : `\n      recibido: ${JSON.stringify(extra)}`}`);
  }
}

function seccion(titulo) {
  console.log(`\n${titulo}`);
}

const lector = { cookie: '' };

async function pedir(metodo, ruta, cuerpo) {
  const opts = { method: metodo, headers: {} };
  if (lector.cookie) opts.headers.cookie = lector.cookie;
  if (cuerpo !== undefined) {
    opts.headers['content-type'] = 'application/json';
    opts.body = JSON.stringify(cuerpo);
  }
  const res = await fetch(BASE + ruta, opts);
  const puestas = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
  for (const c of puestas) if (c.startsWith('token=')) lector.cookie = c.split(';')[0];
  let data = {};
  try {
    data = await res.json();
  } catch {}
  return { status: res.status, data };
}

async function esperarServidor(hijo) {
  for (let i = 0; i < 100; i++) {
    if (hijo.exitCode !== null) throw new Error('El servidor murió al arrancar');
    try {
      const r = await fetch(BASE + '/api/me');
      if (r.status === 401 || r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('El servidor no respondió en 15 s');
}

// Deja los capítulos ya en el caché para que el servidor no salga a la red.
function sembrarCapitulos(numeros) {
  const db = new Database(path.join(DATA_DIR, 'readoff.db'));
  const insert = db.prepare(
    `INSERT OR REPLACE INTO chapters (slug, number, title, body, next_number, prev_number)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  for (const n of numeros) insert.run(SLUG, n, `Chapter ${n}`, `Texto de prueba del capítulo ${n}.`, n + 1, n - 1);
  db.close();
}

// El lector pinta la línea en su propio elemento, fuera del cuerpo del
// capítulo: así no cuenta como párrafo ni la lee la voz.
function revisarLector() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'read.html'), 'utf8');
  ok(/id="volume-end"/.test(src), 'la página tiene su hueco para el cierre de volumen');
  ok(/volume-end'\)[\s\S]{0,120}chapter\.volumeEnd/.test(src), 'y lo rellena con lo que manda el servidor');
  const cuerpo = src.slice(src.indexOf('function renderBody'), src.indexOf('function renderBody') + 700);
  ok(!/volumeEnd/.test(cuerpo), 'el texto del capítulo no lo incluye como párrafo');
}

async function main() {
  const hijo = spawn(process.execPath, [path.join(__dirname, '..', 'server', 'index.js')], {
    env: { ...process.env, PORT: String(PORT), DATA_DIR, SESSION_SECRET: 'secreto-de-prueba', NODE_ENV: 'test' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let salida = '';
  hijo.stdout.on('data', (d) => (salida += d));
  hijo.stderr.on('data', (d) => (salida += d));

  try {
    await esperarServidor(hijo);
    console.log(`Servidor de prueba en ${BASE} · datos en ${DATA_DIR}`);

    seccion('Preparar el duelo enlazado a la novela');
    let r = await pedir('POST', '/api/auth/register', { username: 'leo', displayName: 'Leo Prueba', password: 'secreto123' });
    ok(r.status === 200, 'se registra el lector', r.data);

    r = await pedir('POST', '/api/duels', { title: 'Lord of the Mysteries', chapters: 1432, sourceSlug: SLUG });
    ok(r.status === 200 && r.data.duel, 'crea el duelo de 1432 capítulos', r.data);
    const duelo = r.data.duel.id;

    sembrarCapitulos([945, 946, 947]);

    seccion('El capítulo 946 cierra el volumen 4');
    r = await pedir('GET', `/api/duels/${duelo}/chapters/946`);
    ok(r.status === 200, 'el capítulo se sirve desde el caché', r.data);
    ok(r.data.chapter.volumeEnd === '(END OF VOLUME 4 - UNDYING)', 'trae la línea de cierre', r.data.chapter.volumeEnd);
    ok(!/VOLUME/.test(r.data.chapter.body), 'y el texto del capítulo sigue intacto', r.data.chapter.body);

    seccion('Los capítulos de alrededor no la llevan');
    r = await pedir('GET', `/api/duels/${duelo}/chapters/945`);
    ok(r.data.chapter.volumeEnd === null, 'el 945 no cierra nada', r.data.chapter.volumeEnd);
    r = await pedir('GET', `/api/duels/${duelo}/chapters/947`);
    ok(r.data.chapter.volumeEnd === null, 'el 947 tampoco', r.data.chapter.volumeEnd);

    seccion('La página del lector');
    revisarLector();
  } catch (e) {
    fallos++;
    console.log(`\n✗ La prueba se rompió: ${e.message}`);
    if (salida) console.log(salida.slice(-800));
  } finally {
    hijo.kill();
    try {
      fs.rmSync(DATA_DIR, { recursive: true, force: true });
    } catch {}
  }

  console.log(`\n${fallos === 0 ? '✓' : '✗'} ${pruebas - fallos}/${pruebas} comprobaciones`);
  process.exit(fallos === 0 ? 0 : 1);
}

main();
