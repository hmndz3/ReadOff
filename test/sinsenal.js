/* Prueba de la lectura sin señal.

   El guion que guarda capítulos en el teléfono se carga tal cual dentro de un
   navegador de mentira, con un almacén y una red falsos. Lo que se comprueba
   es lo que de verdad importa cuando no hay cobertura: que un capítulo
   guardado se vuelva a encontrar, que no se baje dos veces lo mismo, que el
   avance apuntado nunca retroceda, y que solo se olvide cuando el servidor lo
   aceptó de verdad.

   Correr con:  node test/sinsenal.js   (o npm test) */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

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

function seccion(t) { console.log(`\n${t}`); }

/* ---------- Almacén de mentira ---------- */

// Lo justo de IndexedDB que usa offline.js: abrir, crear tiendas y una
// transacción que termina sola en el siguiente turno del reloj.
function almacenFalso() {
  const bases = {};
  return {
    open(nombre) {
      const req = {};
      const datos = bases[nombre] || (bases[nombre] = {});
      const db = {
        objectStoreNames: { contains: (n) => Object.prototype.hasOwnProperty.call(datos, n) },
        createObjectStore(n, opts) {
          datos[n] = { keyPath: opts.keyPath, filas: new Map() };
          return {};
        },
        transaction(n) {
          const tienda = datos[n];
          const tx = {};
          setTimeout(() => { if (tx.oncomplete) tx.oncomplete(); }, 0);
          tx.objectStore = () => ({
            put: (o) => { tienda.filas.set(o[tienda.keyPath], o); return { result: o[tienda.keyPath] }; },
            get: (k) => ({ result: tienda.filas.get(k) }),
            getAllKeys: () => ({ result: [...tienda.filas.keys()] }),
            delete: (k) => { tienda.filas.delete(k); return { result: undefined }; },
          });
          return tx;
        },
      };
      req.result = db;
      setTimeout(() => {
        if (req.onupgradeneeded) req.onupgradeneeded();
        if (req.onsuccess) req.onsuccess();
      }, 0);
      return req;
    },
  };
}

/* ---------- Red de mentira ---------- */

function redFalsa() {
  const red = { llamadas: [], caida: false, faltan: new Set(), enviosFallan: false };
  red.fetch = async (url, opts) => {
    red.llamadas.push({ url, opts });
    if (red.caida) throw new TypeError('Failed to fetch');
    const cap = url.match(/\/chapters\/(\d+)$/);
    if (cap) {
      const n = parseInt(cap[1], 10);
      if (red.faltan.has(n)) {
        return { ok: false, status: 404, json: async () => ({ error: 'Ese capítulo no existe todavía' }) };
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({
          chapter: { number: n, title: `Capítulo ${n}`, body: `Texto del ${n}.`, hasNext: true, hasPrev: true },
          duel: { id: 7, bookTitle: 'Libro', totalChapters: 1432, wpm: 240 },
        }),
      };
    }
    if (/read-upto$/.test(url)) {
      if (red.enviosFallan) return { ok: false, status: 502, json: async () => ({ error: 'servidor caído' }) };
      return { ok: true, status: 200, json: async () => ({ duel: { myStats: { chaptersRead: 1115 } } }) };
    }
    return { ok: false, status: 404, json: async () => ({}) };
  };
  return red;
}

function cargarOffline(red) {
  const ventana = {};
  const ctx = {
    window: ventana,
    indexedDB: almacenFalso(),
    navigator: { onLine: true },
    fetch: (...a) => red.fetch(...a),
    setTimeout,
    clearTimeout,
    console,
    Date,
    Promise,
    JSON,
    Number,
    String,
    Set,
    Object,
    TypeError,
    Error,
    Math,
  };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'offline.js'), 'utf8'), ctx);
  return { Offline: ventana.Offline, ctx };
}

/* ---------- Revisiones del propio lector ---------- */

function revisarLector() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'read.html'), 'utf8');
  ok(/src="\/js\/offline\.js"/.test(src), 'el lector carga el guion de sin señal');
  ok(/id="btn-descargas"/.test(src) && /id="d-cuantos"/.test(src), 'tiene botón de descargar y cuántos capítulos');
  ok(/Offline\.leer\(duelId, n\)/.test(src), 'si el servidor no contesta, busca el capítulo descargado');
  ok(/Offline\.anotarAvance\(duelId, n\)/.test(src), 'sin señal apunta el avance en vez de perderlo');
  ok(/addEventListener\('online', sincronizarAvance\)/.test(src), 'y lo envía en cuanto vuelve la señal');
  ok(/localService/.test(src) && /avisarVozSinSenal/.test(src), 'avisa si la voz no va a sonar sin señal');
  // Sin esto, abrir la app sin cobertura echaría al usuario a la portada.
  ok(/if \(!window\.Offline \|\| !Offline\.disponible \|\| Offline\.hayRed\(\)\)/.test(src),
    'no te manda a la portada por no poder comprobar la sesión sin señal');
}

function revisarServiceWorker() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'sw.js'), 'utf8');
  ok(/pathname\.startsWith\('\/api\/'\)/.test(src), 'las llamadas al servidor nunca se guardan en la caché');
  ok(/'\/leer'/.test(src) && /'\/js\/offline\.js'/.test(src), 'guarda la página del lector y su guion');
  const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'app.js'), 'utf8');
  ok(/serviceWorker.*register\('\/sw\.js'\)/s.test(app), 'la app lo registra al arrancar');
  const manifiesto = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'manifest.webmanifest'), 'utf8'));
  ok(manifiesto.display === 'standalone' && !!manifiesto.start_url, 'el manifiesto la deja instalarse como app');
}

async function main() {
  const red = redFalsa();
  const { Offline } = cargarOffline(red);

  seccion('Guardar y volver a encontrar un capítulo');
  await Offline.guardar(7, 1108, { number: 1108, body: 'Hola' }, { bookTitle: 'Libro', totalChapters: 1432 });
  const g = await Offline.leer(7, 1108);
  ok(g && g.chapter.body === 'Hola', 'el capítulo guardado se vuelve a leer', g);
  ok(g && g.duel.bookTitle === 'Libro', 'y se queda con el título del libro para pintarse solo', g && g.duel);

  const nada = await Offline.leer(7, 9999);
  ok(nada === null, 'un capítulo que no está guardado devuelve nada', nada);

  seccion('Solo se baja lo que falta');
  red.llamadas.length = 0;
  const r1 = await Offline.descargar(7, 1108, 3);
  ok(r1.guardados === 2, 'de tres capítulos baja los dos que faltaban', r1);
  ok(red.llamadas.length === 2, 'no vuelve a pedir el que ya tenía', red.llamadas.map((l) => l.url));
  const ns = await Offline.guardados(7);
  ok(JSON.stringify(ns) === '[1108,1109,1110]', 'quedan los tres guardados y en orden', ns);

  seccion('Los capítulos de otro duelo no se mezclan');
  await Offline.guardar(9, 5, { number: 5, body: 'Otro' }, null);
  ok(JSON.stringify(await Offline.guardados(7)) === '[1108,1109,1110]', 'el duelo 7 sigue con los suyos');
  ok(JSON.stringify(await Offline.guardados(9)) === '[5]', 'y el duelo 9 con el suyo');

  seccion('Si se cae la red a media descarga');
  red.caida = true;
  const r2 = await Offline.descargar(7, 1111, 5);
  ok(r2.guardados === 0 && r2.fallados.length === 1, 'para en el primero que falla y lo dice', r2);
  red.caida = false;

  seccion('El avance apuntado nunca retrocede');
  await Offline.anotarAvance(7, 1110);
  await Offline.anotarAvance(7, 1115);
  await Offline.anotarAvance(7, 1112);
  ok((await Offline.avancePendiente(7)) === 1115, 'se queda con el capítulo más alto', await Offline.avancePendiente(7));

  seccion('Enviar el avance al volver la señal');
  red.enviosFallan = true;
  let env = await Offline.sincronizar(7);
  ok(env.enviado === false, 'si el servidor falla, no se da por enviado', env);
  ok((await Offline.avancePendiente(7)) === 1115, 'y la anotación se queda para el siguiente intento');

  red.enviosFallan = false;
  env = await Offline.sincronizar(7);
  ok(env.enviado === true && env.upTo === 1115, 'con el servidor bien, se envía', env);
  ok((await Offline.avancePendiente(7)) === null, 'y ya no queda nada pendiente');
  env = await Offline.sincronizar(7);
  ok(env.enviado === false, 'sin nada pendiente no se manda nada de más', env);

  seccion('Borrar lo descargado');
  const borrados = await Offline.borrar(7);
  ok(borrados === 3, 'borra los tres del duelo 7', borrados);
  ok(JSON.stringify(await Offline.guardados(9)) === '[5]', 'y no toca los de otro duelo');

  seccion('La página del lector');
  revisarLector();

  seccion('El arranque sin señal');
  revisarServiceWorker();

  console.log(`\n${fallos === 0 ? '✓' : '✗'} ${pruebas - fallos}/${pruebas} comprobaciones`);
  process.exit(fallos === 0 ? 0 : 1);
}

main().catch((e) => {
  console.log(`\n✗ La prueba se rompió: ${e.stack || e.message}`);
  process.exit(1);
});
