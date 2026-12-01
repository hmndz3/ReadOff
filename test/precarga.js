/* Prueba de la siembra del caché desde fuera.

   chikari.moe bloquea la IP del servidor desplegado, así que el texto lo trae
   una máquina de fuera y lo deja en el caché por su propia puerta, con token.
   Aquí se levanta el servidor con una base vacía y se comprueba que esa puerta
   solo abre con el token bueno, que lo sembrado se sirve después al lector sin
   salir a la red, y que la pantalla de error ofrece reintentar.

   Correr con:  node test/precarga.js   (o npm test) */

const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const PORT = 3179;
const BASE = `http://127.0.0.1:${PORT}`;
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'readoff-pre-'));
const SLUG = 'lord-of-the-mysteries';
const TOKEN = 'token-de-precarga-de-prueba';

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

async function pedir(metodo, ruta, cuerpo, cabeceras) {
  const opts = { method: metodo, headers: { ...(cabeceras || {}) } };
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

// El lector tiene que poder reintentar sin salirse del capítulo.
function revisarLector() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'read.html'), 'utf8');
  ok(/id="error-retry"/.test(src), 'la pantalla de error tiene botón de reintentar');
  ok(/error-retry'\)[\s\S]{0,200}loadChapter\(/.test(src), 'y el botón vuelve a pedir el mismo capítulo');
}

// El guion de precarga no debe pedirle nada a la fuente que ya esté guardado.
function revisarGuion() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'precargar.js'), 'utf8');
  ok(/\/faltantes\?desde=/.test(src), 'el guion pregunta primero qué falta');
  ok(/dormir\(PAUSA\)/.test(src), 'y espera entre capítulo y capítulo');
}

async function main() {
  const hijo = spawn(process.execPath, [path.join(__dirname, '..', 'server', 'index.js')], {
    env: {
      ...process.env,
      PORT: String(PORT),
      DATA_DIR,
      SESSION_SECRET: 'secreto-de-prueba',
      PRELOAD_TOKEN: TOKEN,
      NODE_ENV: 'test',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let salida = '';
  hijo.stdout.on('data', (d) => (salida += d));
  hijo.stderr.on('data', (d) => (salida += d));

  const conToken = { 'x-preload-token': TOKEN };
  const texto = 'Primera línea del capítulo sembrado.\n\nSegunda línea.';

  try {
    await esperarServidor(hijo);
    console.log(`Servidor de prueba en ${BASE} · datos en ${DATA_DIR}`);

    seccion('La puerta de precarga solo abre con el token bueno');
    let r = await pedir('PUT', `/api/source/${SLUG}/chapters/1108`, { title: 'X', body: texto });
    ok(r.status === 401, 'sin token no entra', r.data);
    r = await pedir('PUT', `/api/source/${SLUG}/chapters/1108`, { title: 'X', body: texto }, { 'x-preload-token': 'otro' });
    ok(r.status === 401, 'con un token cualquiera tampoco', r.data);

    seccion('Sembrar el capítulo 1108');
    r = await pedir('GET', `/api/source/${SLUG}/faltantes?desde=1108&hasta=1110`, undefined, conToken);
    ok(r.status === 200 && JSON.stringify(r.data.faltan) === '[1108,1109,1110]', 'antes faltan los tres', r.data);

    r = await pedir(
      'PUT',
      `/api/source/${SLUG}/chapters/1108`,
      { title: 'Chapter 1108 - Prueba', body: texto, nextNumber: 1109, prevNumber: 1107 },
      conToken
    );
    ok(r.status === 200 && r.data.guardado.chars === texto.length, 'se guarda con el token bueno', r.data);

    r = await pedir('GET', `/api/source/${SLUG}/faltantes?desde=1108&hasta=1110`, undefined, conToken);
    ok(JSON.stringify(r.data.faltan) === '[1109,1110]', 'ya no aparece entre los que faltan', r.data);

    seccion('Un capítulo vacío no se guarda');
    r = await pedir('PUT', `/api/source/${SLUG}/chapters/1111`, { title: 'X', body: '   ' }, conToken);
    ok(r.status === 400, 'lo rechaza', r.data);

    seccion('El lector lo sirve sin salir a la red');
    r = await pedir('POST', '/api/auth/register', { username: 'leo', displayName: 'Leo Prueba', password: 'secreto123' });
    ok(r.status === 200, 'se registra el lector', r.data);
    r = await pedir('POST', '/api/duels', { title: 'Lord of the Mysteries', chapters: 1432, sourceSlug: SLUG });
    ok(r.status === 200 && r.data.duel, 'crea el duelo enlazado', r.data);
    const duelo = r.data.duel.id;

    r = await pedir('GET', `/api/duels/${duelo}/chapters/1108`);
    ok(r.status === 200, 'el capítulo 1108 se abre', r.data);
    ok(r.data.chapter && r.data.chapter.body === texto, 'con el texto que se sembró', r.data.chapter && r.data.chapter.title);
    ok(r.data.chapter && r.data.chapter.title === 'Chapter 1108 - Prueba', 'y con su título', r.data.chapter && r.data.chapter.title);

    seccion('La página del lector y el guion');
    revisarLector();
    revisarGuion();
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
