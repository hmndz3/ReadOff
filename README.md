# ReadOff 📚⚔️

**¿Quién lee más rápido?** — Duelos de lectura 1 vs 1. Configura un libro, reta a un amigo con un código de 6 caracteres y compite por terminar los capítulos primero.

## Funciones

- **Login sencillo**: usuario + contraseña (sesión de 90 días).
- **Duelos por código**: creas el duelo (título, autor, género, nº de capítulos, portada, fecha límite opcional) y compartes un código de 6 caracteres.
- **Lector integrado**: si el duelo está enlazado a una novela de chikari.moe, puedes leer capítulo por capítulo dentro de ReadOff, con ajustes de tipo de letra, tamaño, interlineado, ancho de columna y tema de lectura (oscuro / sepia / claro). **Al pasar al siguiente capítulo el anterior se marca solo**, así que ya no hace falta el botón ni una segunda ventana. Cada capítulo se descarga una única vez y queda en caché en tu servidor.
- **Dos barras de progreso** en el lector: la ámbar avanza con el libro completo y la cian con el capítulo que estás leyendo, con el porcentaje junto al número de capítulo.
- **Autoconfiguración desde chikari.moe**: pega la URL de una novela y se rellenan solos el título, autor, géneros, número de capítulos y la portada oficial. Si el duelo ya existía, puedes enlazarlo después desde la propia pantalla del duelo.
- **Portada configurable**: sube JPG/PNG/WebP (hasta 5MB), tráela de chikari, o deja que se genere una portada elegante automáticamente.
- **Progreso por capítulos**: cuadrícula interactiva (paginada en bloques de 100 para novelas largas), marca el siguiente capítulo leído y puedes revertir el último.
- **Comentarios por capítulo**: notas cortas (máx. 280 caracteres, ilimitadas) entre los dos duelistas, con **anti-spoiler**: los comentarios sobre capítulos más adelantados que tu progreso llegan ocultos hasta que tocas para revelarlos.
- **Estadísticas en vivo**: ventaja, ritmo (caps/día), racha de días, fecha estimada de fin, actividad del duelo, posición del rival.
- **Resumen semanal y estadísticas personales**: capítulos y horas de la semana con la variación respecto a la anterior, racha actual y récord, minutos por capítulo, tus palabras por minuto, mapa de calor de los últimos 6 meses, tu día favorito y tu franja horaria de lectura. El lector **mide el tiempo real** de cada capítulo (solo con la pestaña visible y con actividad reciente); lo que no pasó por el lector se estima por conteo de palabras y se marca con `~`.
- **Minutos estimados en el lector**: cada capítulo muestra cuánto te va a llevar (`~7 min`), calculado con tu propio ritmo de lectura.
- **Victoria automática**: el primero en marcar el capítulo final se corona campeón.
- **Fecha límite editable**: es una meta compartida y orientativa, no cierra el duelo por sí sola. El chip de la cabecera indica cuánto falta (o cuánto lleva vencida, en rojo) y al pulsarlo se cambia o se quita. Cualquiera de los dos duelistas puede ajustarla.
- **Eliminar duelos**: desde la tarjeta del dashboard o desde la pantalla del duelo. Para evitar borrados accidentales hay que **escribir el título del libro** para habilitar el botón. Borra el duelo para ambos duelistas junto con el progreso, los comentarios y la portada.
- **Perfil**: victorias, derrotas, capítulos totales, mayor racha e historial de duelos.
- **Modo claro y oscuro** 🌙☀️ y **dos idiomas** (español / inglés), ambos con un clic en el header y recordados en tu navegador.
- **Compatible con el traductor del navegador**: la interfaz está marcada como no traducible (usa el botón ES/EN de la app para eso) y solo el texto del capítulo queda expuesto al traductor de Chrome. Así se puede leer la novela en español sin que se rompan los iconos ni el diseño.
- **Responsive**: funciona igual de bien en computadora y celular.

> El límite es de 2500 capítulos por duelo, así que las novelas largas (tipo *Lord of the Mysteries*, 1432 caps) entran sin problema.

## Correr en local

```bash
npm install
npm start
```

Abre http://localhost:3000. Los datos se guardan en `data/` (SQLite + portadas).

> Cuentas de prueba locales: `leo` / `prueba123` y `mateo` / `prueba123`.

## Publicar en Railway

1. **Sube el repo a GitHub** (si aún no lo has hecho):
   ```bash
   git add -A && git commit -m "ReadOff v1" && git push
   ```
2. Entra a [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo** → elige `ReadOff`. Railway detecta Node.js y lo despliega solo.
3. **Agrega un volumen** (para que la base de datos y las portadas sobrevivan a los deploys): en el servicio → clic derecho / botón **+ Volume** → móntalo en `/data`.
4. **Variables de entorno** (pestaña *Variables* del servicio):
   | Variable | Valor |
   |---|---|
   | `DATA_DIR` | `/data` |
   | `NODE_ENV` | `production` |
   | `SESSION_SECRET` | una cadena larga aleatoria (ej. genera una con `openssl rand -hex 32`) |
5. En *Settings* → **Networking** → **Generate Domain** para obtener tu URL pública (`xxxx.up.railway.app`).
6. ¡Listo! Comparte la URL con tu rival y a leer.

## Sembrar capítulos (cuando la fuente bloquea al servidor)

chikari.moe está detrás de Cloudflare y bloquea las IP de los centros de datos: el mismo capítulo que se abre sin problema desde tu casa devuelve **403** desde Railway. Por eso el texto que el servidor todavía no tiene se siembra desde fuera, con una máquina a la que sí le abren.

1. En Railway, variable `PRELOAD_TOKEN` con una cadena larga aleatoria.
2. En tu computadora, dentro de la carpeta del repo:

   ```bash
   PRELOAD_TOKEN=tu-token node scripts/precargar.js 1301 1432
   ```

   En PowerShell (Windows) esa sintaxis no vale, porque `VARIABLE=valor comando` es de bash. Ahí va en dos líneas, y así el token no queda en el historial:

   ```powershell
   $env:PRELOAD_TOKEN = Read-Host "PRELOAD_TOKEN"
   node scripts/precargar.js 1301 1432
   ```

   El primer número es desde dónde y el segundo hasta dónde (si lo omites, baja 20 capítulos). Puede ser el libro entero: lo que ya está guardado no se vuelve a pedir, así que repetir un rango grande solo baja los huecos.

El lector no te deja llegar a ciegas al final de lo sembrado: el panel de descargas dice hasta qué capítulo llega el texto del servidor, avisa cuando quedan diez o menos, y si aun así te topas con uno que falta, la pantalla de error trae el comando exacto de ese tramo listo para copiar.

## Stack

- **Backend**: Node.js + Express + SQLite (`better-sqlite3`), JWT en cookie httpOnly, `bcryptjs`, `multer` para portadas.
- **Frontend**: HTML + Tailwind (CDN) + JS vanilla, design system "Nocturne Salon" (Playfair Display + Plus Jakarta Sans), con paleta clara y oscura en variables CSS.
- Los diseños originales de Stitch están en [`designs/`](designs/).

## Cómo se calculan las estadísticas

- **Ritmo**: capítulos por día medidos sobre tu actividad real de lectura, desde tu primera lectura del duelo y no desde que el duelo se creó (así no penaliza a quien se une tarde). Si has leído en los últimos 14 días se usa esa ventana móvil, que refleja el ritmo con el que vas ahora; si llevas más tiempo parado, cae al promedio histórico. El primer día el divisor mínimo es un día, para no extrapolar un ritmo irreal a partir de unas pocas horas.
- **Meta estimada**: capítulos que te faltan divididos entre ese ritmo. La tarjeta muestra la duración aproximada (`~4 meses`, `~2.9 años`) junto a la fecha, y la fecha incluye el año cuando no cae en el año en curso.
- **Días y rachas en tu zona horaria**: las lecturas se guardan en UTC, así que agruparlas por día UTC corría un día la lectura nocturna (leer a las 19:00 en México contaba como el día siguiente). Ahora cada cuenta guarda su zona (`users.tz`, detectada por el navegador) y los días, las semanas, las rachas y la hora de lectura se calculan con el reloj que viste tú.
- **Tiempo leído**: el lector mide el tiempo real de cada capítulo. Solo cuenta con la pestaña visible y con scroll o toques en los últimos 2 minutos, y se guarda por tramos, así que **subestima antes que inflar**: una pestaña abierta toda la noche no suma. Se envía con `sendBeacon` al ocultar o cerrar la pestaña, de modo que no se pierde el último tramo.
- **Minutos medidos vs. estimados**: los capítulos que pasaron por el lector tienen tiempo real. Los que marcaste a mano se estiman por conteo de palabras del capítulo en caché (≈6 caracteres por palabra), a tu propio ritmo de palabras por minuto si ya hay al menos 3 sesiones medidas, o a 240 ppm si todavía no. **En la interfaz, un `~` delante del número significa que ese dato está estimado**; sin `~`, está medido.
- **Palabras por minuto**: salen de tus sesiones de más de un minuto con conteo de palabras. Se descartan los valores fuera de 60–1200 ppm por si alguna sesión quedó mal cerrada.

## Estadísticas disponibles

En **Mi Perfil**, bajo *Tu Semana de Lectura*:

- Capítulos y tiempo de esta semana, con la variación respecto a la semana pasada.
- Racha actual y récord histórico.
- Minutos por capítulo y tus palabras por minuto.
- Mapa de calor de los últimos 6 meses (una columna por semana, de lunes a domingo).
- Tu día de la semana favorito y la franja horaria en la que más lees.

En **Mis Duelos**, un bloque *Esta semana* con capítulos, horas y racha, que solo aparece cuando ya hay lectura registrada.

## Notas

- ReadOff usa la API pública de chikari.moe para traer la ficha de la novela y el texto de los capítulos que ya podrías leer en su web. Es una herramienta **de uso personal** para los dos duelistas: el contenido pertenece a sus autores y traductores, y lo que se guarda en caché es solo lo que ustedes leen.
- Si algún día cambian su API, el lector y la autoconfiguración dejarían de funcionar, pero los duelos y el marcado manual de capítulos seguirían intactos.
