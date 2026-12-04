/* Lectura sin señal.

   Guarda capítulos en el propio teléfono y recuerda hasta dónde se leyó
   mientras no había conexión. Cuando vuelve la señal manda ese número y ya:
   el servidor cuenta "he leído hasta el capítulo N" y solo hace caso si N es
   mayor que lo que ya tenía, así que reenviarlo de más nunca estorba.

   El tiempo de lectura no se guarda a propósito. Sin señal solo importa por
   dónde vas, y un reloj parado media semana ensuciaría las medidas de ritmo.  */

(function () {
  const DB_NOMBRE = 'readoff-offline';
  const DB_VERSION = 1;
  const CAPITULOS = 'capitulos';
  const PENDIENTES = 'pendientes';

  let abriendo = null;

  function abrir() {
    if (abriendo) return abriendo;
    abriendo = new Promise((resolve, reject) => {
      let req;
      try {
        req = indexedDB.open(DB_NOMBRE, DB_VERSION);
      } catch (e) {
        return reject(e);
      }
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(CAPITULOS)) db.createObjectStore(CAPITULOS, { keyPath: 'clave' });
        if (!db.objectStoreNames.contains(PENDIENTES)) db.createObjectStore(PENDIENTES, { keyPath: 'duelo' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    // Si falla una vez (modo incógnito, permisos), que el siguiente intento
    // pueda volver a probar en vez de quedarse con la promesa rota.
    abriendo.catch(() => {
      abriendo = null;
    });
    return abriendo;
  }

  function conTienda(nombre, modo, fn) {
    return abrir().then(
      (db) =>
        new Promise((resolve, reject) => {
          const tx = db.transaction(nombre, modo);
          const res = fn(tx.objectStore(nombre));
          // Si fn devolvió una petición, lo que vale es su resultado — aunque
          // sea undefined porque la clave no estaba. Mirar solo si trae algo
          // haría que "no existe" se confundiera con la petición misma.
          const esPeticion = res && typeof res === 'object' && 'result' in res;
          tx.oncomplete = () => resolve(esPeticion ? res.result : res);
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        })
    );
  }

  const clave = (duelo, n) => `${duelo}:${n}`;

  /* ---------- Capítulos ---------- */

  function guardar(duelo, n, chapter, duel) {
    return conTienda(CAPITULOS, 'readwrite', (t) =>
      t.put({
        clave: clave(duelo, n),
        duelo: String(duelo),
        numero: n,
        chapter,
        // Del duelo solo lo que el lector necesita para pintarse sin servidor.
        duel: duel ? { bookTitle: duel.bookTitle, totalChapters: duel.totalChapters, wpm: duel.wpm } : null,
        guardadoEn: Date.now(),
      })
    );
  }

  function leer(duelo, n) {
    return conTienda(CAPITULOS, 'readonly', (t) => t.get(clave(duelo, n))).then((r) => r || null);
  }

  // Los números que ya están guardados de este duelo, de menor a mayor.
  function guardados(duelo) {
    return conTienda(CAPITULOS, 'readonly', (t) => t.getAllKeys()).then((claves) =>
      (claves || [])
        .filter((k) => String(k).startsWith(String(duelo) + ':'))
        .map((k) => parseInt(String(k).split(':')[1], 10))
        .filter(Number.isInteger)
        .sort((a, b) => a - b)
    );
  }

  function borrar(duelo) {
    return guardados(duelo).then((ns) =>
      conTienda(CAPITULOS, 'readwrite', (t) => {
        for (const n of ns) t.delete(clave(duelo, n));
      }).then(() => ns.length)
    );
  }

  /* ---------- Descarga ---------- */

  // Baja del servidor los capítulos que falten del tramo y los deja guardados.
  // Avisa de cada paso para poder pintar la barra.
  async function descargar(duelo, desde, cuantos, aviso) {
    // "Los próximos 50" es el tramo de 50 contando desde donde vas, no 50
    // nuevos salteando los que ya tienes: así lo que se descarga es justo lo
    // que vas a leer seguido, sin huecos en medio.
    const ya = new Set(await guardados(duelo));
    const quiero = [];
    for (let n = desde; n < desde + cuantos; n++) if (!ya.has(n)) quiero.push(n);
    const hechos = { guardados: 0, fallados: [], total: quiero.length };
    for (const [i, n] of quiero.entries()) {
      if (aviso) aviso({ ...hechos, hecho: i, numero: n });
      try {
        const r = await fetch(`/api/duels/${duelo}/chapters/${n}`, { credentials: 'same-origin' });
        if (!r.ok) {
          const d = await r.json().catch(() => ({}));
          hechos.fallados.push({ numero: n, motivo: d.error || `error ${r.status}` });
          // Si el servidor no puede traer este, los siguientes tampoco.
          if (r.status === 502 || r.status === 400) break;
          continue;
        }
        const d = await r.json();
        await guardar(duelo, n, d.chapter, d.duel);
        hechos.guardados++;
      } catch (e) {
        hechos.fallados.push({ numero: n, motivo: 'sin conexión' });
        break;
      }
    }
    if (aviso) aviso({ ...hechos, hecho: quiero.length, fin: true });
    return hechos;
  }

  /* ---------- Avance pendiente ---------- */

  // Se guarda el capítulo más alto leído sin señal. Uno solo por duelo: como el
  // servidor marca todo lo anterior de golpe, no hace falta la lista entera.
  function anotarAvance(duelo, n) {
    return conTienda(PENDIENTES, 'readonly', (t) => t.get(String(duelo))).then((prev) => {
      if (prev && prev.upTo >= n) return prev.upTo;
      return conTienda(PENDIENTES, 'readwrite', (t) =>
        t.put({ duelo: String(duelo), upTo: n, anotadoEn: Date.now() })
      ).then(() => n);
    });
  }

  function avancePendiente(duelo) {
    return conTienda(PENDIENTES, 'readonly', (t) => t.get(String(duelo))).then((r) => (r ? r.upTo : null));
  }

  function olvidarAvance(duelo) {
    return conTienda(PENDIENTES, 'readwrite', (t) => t.delete(String(duelo)));
  }

  // Manda lo que quedó pendiente. Solo borra la anotación si el servidor la
  // aceptó: si no, se queda para el siguiente intento.
  async function sincronizar(duelo) {
    const upTo = await avancePendiente(duelo).catch(() => null);
    if (!upTo) return { enviado: false };
    try {
      const r = await fetch(`/api/duels/${duelo}/read-upto`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ upTo }),
      });
      if (!r.ok) return { enviado: false, upTo };
      const d = await r.json();
      await olvidarAvance(duelo);
      return { enviado: true, upTo, duel: d.duel };
    } catch {
      return { enviado: false, upTo };
    }
  }

  window.Offline = {
    disponible: typeof indexedDB !== 'undefined',
    guardar,
    leer,
    guardados,
    borrar,
    descargar,
    anotarAvance,
    avancePendiente,
    olvidarAvance,
    sincronizar,
    hayRed: () => (typeof navigator === 'undefined' ? true : navigator.onLine !== false),
  };
})();
