/* Deja capítulos listos en el caché del servidor desplegado.

   Hace falta porque chikari.moe está detrás de Cloudflare y bloquea las IP de
   los centros de datos: el servidor de Railway recibe un 403 en todos los
   capítulos que todavía no tiene guardados, aunque desde una casa el mismo
   capítulo se abra sin problema. Este guion corre en tu máquina, baja los
   capítulos igual que lo haría el navegador y los manda al servidor para que
   queden en su caché.

   Trae una ventana corta por delante de donde vas leyendo, no el libro entero,
   y espera entre capítulo y capítulo para no cargar a la fuente.

   Correr con:
     PRELOAD_TOKEN=... node scripts/precargar.js 1108        (1108 a 1127)
     PRELOAD_TOKEN=... node scripts/precargar.js 1108 1150
     PRELOAD_TOKEN=... node scripts/precargar.js 1 1432      (el libro entero)

   En PowerShell esa primera parte no vale (es sintaxis de bash). Ahí:
     $env:PRELOAD_TOKEN = Read-Host "PRELOAD_TOKEN"
     node scripts/precargar.js 1301 1432

   El tramo puede ser tan largo como el libro: lo que ya está guardado no se
   vuelve a pedir, así que repetir un rango grande solo baja los huecos.

   Variables:
     PRELOAD_TOKEN  obligatoria, la misma que tenga el servidor
     READOFF_URL    por defecto https://readoff-production.up.railway.app
     READOFF_SLUG   por defecto lord-of-the-mysteries                        */

const CHIKARI = 'https://chikari.moe';
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; ReadOff personal duel app)' };
const PAUSA = 600; // ms entre capítulo y capítulo
const VENTANA = 20; // capítulos por delante cuando no se dice hasta dónde

const URL_BASE = (process.env.READOFF_URL || 'https://readoff-production.up.railway.app').replace(/\/+$/, '');
const SLUG = process.env.READOFF_SLUG || 'lord-of-the-mysteries';
const TOKEN = process.env.PRELOAD_TOKEN || '';

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

async function servidor(metodo, ruta, cuerpo) {
  const opts = { method: metodo, headers: { 'x-preload-token': TOKEN } };
  if (cuerpo !== undefined) {
    opts.headers['content-type'] = 'application/json';
    opts.body = JSON.stringify(cuerpo);
  }
  const r = await fetch(URL_BASE + ruta, opts);
  let data = {};
  try {
    data = await r.json();
  } catch {}
  if (!r.ok) throw new Error(`${metodo} ${ruta} → ${r.status} ${data.error || ''}`.trim());
  return data;
}

async function bajarCapitulo(n) {
  const r = await fetch(`${CHIKARI}/api/novels/${SLUG}/chapters/${n}/read`, {
    headers: UA,
    signal: AbortSignal.timeout(20000),
  });
  if (r.status === 404) return { falta: true };
  if (r.status === 403) throw new Error('chikari.moe también bloquea a esta máquina (403)');
  if (!r.ok) throw new Error(`chikari.moe respondió ${r.status}`);
  const c = await r.json();
  if (c.locked) return { bloqueado: c.lock_reason || 'sin motivo' };
  return { cap: c };
}

async function main() {
  if (!TOKEN) {
    console.error('Falta PRELOAD_TOKEN: tiene que ser el mismo que tenga el servidor.');
    process.exit(1);
  }
  const desde = parseInt(process.argv[2], 10);
  if (!Number.isInteger(desde) || desde < 1) {
    console.error('Uso: node scripts/precargar.js <desde> [hasta]');
    process.exit(1);
  }
  const hasta = Number.isInteger(parseInt(process.argv[3], 10)) ? parseInt(process.argv[3], 10) : desde + VENTANA - 1;
  if (hasta < desde) {
    console.error('El capítulo final no puede ser menor que el inicial.');
    process.exit(1);
  }

  console.log(`${URL_BASE} · ${SLUG} · capítulos ${desde}–${hasta}`);
  const { faltan } = await servidor('GET', `/api/source/${SLUG}/faltantes?desde=${desde}&hasta=${hasta}`);
  if (faltan.length === 0) {
    console.log('Ya estaban todos en el caché, no hay nada que bajar.');
    return;
  }
  console.log(`Faltan ${faltan.length} de ${hasta - desde + 1}. Bajando...\n`);

  let puestos = 0;
  const saltados = [];
  for (const [i, n] of faltan.entries()) {
    try {
      const res = await bajarCapitulo(n);
      if (res.falta) {
        saltados.push(`${n}: todavía no existe`);
      } else if (res.bloqueado) {
        saltados.push(`${n}: ${res.bloqueado}`);
      } else {
        const g = await servidor('PUT', `/api/source/${SLUG}/chapters/${n}`, {
          title: res.cap.title || '',
          body: res.cap.body || '',
          nextNumber: res.cap.next_number ?? null,
          prevNumber: res.cap.prev_number ?? null,
        });
        puestos++;
        console.log(`  ✓ ${n} · ${g.guardado.chars} caracteres`);
      }
    } catch (e) {
      saltados.push(`${n}: ${e.message}`);
      console.log(`  ✗ ${n} · ${e.message}`);
      if (/403/.test(e.message)) break; // si nos cierran la puerta, insistir solo empeora
    }
    if (i < faltan.length - 1) await dormir(PAUSA);
  }

  console.log(`\n${puestos} capítulos guardados en el servidor.`);
  if (saltados.length) console.log(`Sin guardar:\n  ${saltados.join('\n  ')}`);
}

main().catch((e) => {
  console.error(`\nSe rompió: ${e.message}`);
  process.exit(1);
});
