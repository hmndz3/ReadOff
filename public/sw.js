/* Lo que hace que ReadOff abra sin señal.

   Guarda la propia página y lo que necesita para pintarse: hoja de estilos,
   guiones, tipografías y el Tailwind. Sin esto, aunque los capítulos estén
   descargados en el teléfono, al abrir la app sin conexión saldría la pantalla
   del dinosaurio y no habría nada que leer.

   Lo que nunca se guarda aquí son las llamadas a /api: esas tienen que salir
   siempre a la red, y cuando no hay, el lector tira de los capítulos que ya
   tiene guardados en su propio almacén. */

const VERSION = 'readoff-v1';
const ESENCIALES = [
  '/',
  '/leer',
  '/duelos',
  '/duelo',
  '/css/theme.css',
  '/js/app.js',
  '/js/tw.js',
  '/js/offline.js',
  '/img/logo.svg',
  '/manifest.webmanifest',
];

// De fuera solo entra lo que hace falta para que la página se vea bien.
const DE_FUERA = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com', 'https://cdn.tailwindcss.com'];

const esDeFuera = (url) => DE_FUERA.some((o) => url.startsWith(o));

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION).then(async (c) => {
      // Uno a uno: si falta una sola de las direcciones, addAll tira todo el
      // install y la app se queda sin poder abrir offline por una tontería.
      await Promise.all(ESENCIALES.map((u) => c.add(u).catch(() => {})));
      self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero la red y, si no hay, lo guardado. Se usa para las páginas: así una
// versión nueva se ve en cuanto hay señal, sin esperar a que caduque nada.
//
// La copia se guarda bajo la dirección sin parámetros. /leer?duelo=3&cap=1108
// y /leer?duelo=3&cap=1109 son la misma página — lo que cambia es lo que pide
// después — así que guardarlas por separado llenaría el teléfono de copias
// idénticas, una por cada capítulo que se abra.
async function redPrimero(req) {
  const clave = new URL(req.url).pathname;
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      const c = await caches.open(VERSION);
      c.put(clave, res.clone());
    }
    return res;
  } catch (e) {
    const guardado = await caches.match(clave);
    if (guardado) return guardado;
    throw e;
  }
}

// Primero lo guardado y de paso se refresca por detrás. Para lo que no cambia:
// tipografías, iconos, el Tailwind.
async function guardadoPrimero(req) {
  const guardado = await caches.match(req);
  const red = fetch(req)
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) caches.open(VERSION).then((c) => c.put(req, res.clone()));
      return res;
    })
    .catch(() => null);
  if (guardado) return guardado;
  const res = await red;
  if (res) return res;
  throw new Error('sin conexión y sin copia guardada');
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Las llamadas al servidor salen siempre a la red. Si no hay, que falle:
  // el lector lo nota y busca el capítulo en lo que tiene descargado.
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) return;

  if (req.mode === 'navigate') {
    e.respondWith(redPrimero(req));
    return;
  }

  if (esDeFuera(url.origin) || url.origin === self.location.origin) {
    e.respondWith(guardadoPrimero(req));
  }
});
