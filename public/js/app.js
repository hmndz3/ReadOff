/* Helpers compartidos de ReadOff */

/* ---------- Tema (oscuro / claro) ---------- */
function currentTheme() {
  try { return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; }
}
function toggleTheme() {
  const next = currentTheme() === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', next); } catch {}
  document.documentElement.classList.toggle('light', next === 'light');
  const icon = document.getElementById('theme-icon');
  if (icon) icon.textContent = next === 'light' ? 'dark_mode' : 'light_mode';
}

/* ---------- Idioma (ES / EN) ---------- */
function currentLang() {
  try { return localStorage.getItem('lang') === 'en' ? 'en' : 'es'; } catch { return 'es'; }
}
function toggleLang() {
  const next = currentLang() === 'en' ? 'es' : 'en';
  try { localStorage.setItem('lang', next); } catch {}
  location.reload();
}

const EN_DICT = {
  '¿Quién lee más rápido?': 'Who reads faster?', 'Mis Duelos': 'My Duels', 'Nuevo Duelo': 'New Duel',
  'Unirse con Código': 'Join with Code', 'Mi Perfil': 'My Profile', 'Cerrar sesión': 'Log out',
  'Lector Ávido': 'Avid Reader', 'Duelos de lectura 1 vs 1': '1 vs 1 reading duels',
  '— Duelos literarios de alta intensidad': '— High-intensity literary duels',
  'Arena Literaria': 'Literary Arena', 'Iniciar Sesión': 'Sign In', 'Crear Cuenta': 'Sign Up',
  'Usuario': 'Username', 'Contraseña Secreta': 'Secret Password', 'Entrar al Duelo': 'Enter the Duel',
  'Crear mi Cuenta': 'Create my Account', 'Tu nombre (como te verá tu rival)': 'Your name (as your rival will see it)',
  'Configura tu libro, reta a un amigo y corona al lector más veloz.': 'Set up your book, challenge a friend and crown the fastest reader.',
  '¿Quién lee más rápido? — El duelo de capítulos y progreso entre camaradas lectores.': 'Who reads faster? — The duel of chapters and progress between reading comrades.',
  '+ Nuevo Duelo': '+ New Duel', 'Todos': 'All', 'En curso': 'Ongoing', 'Esperando rival': 'Waiting for rival',
  'Ganados': 'Won', 'Perdidos': 'Lost', 'Ganado': 'Won', 'Perdido': 'Lost',
  'Aún no tienes duelos': "You don't have any duels yet", 'Nada por aquí con este filtro': 'Nothing here with this filter',
  'Configura un libro, genera tu código de invitación y reta a alguien a la carrera literaria.': 'Set up a book, generate your invite code and challenge someone to the literary race.',
  '¡Reta a alguien!': 'Challenge someone!', 'Tu rival': 'Your rival', 'Empate': 'Tie', 'Empate total': 'Dead tie',
  'Comparte el código para empezar': 'Share the code to start', 'Continuar leyendo': 'Keep reading', 'Ver duelo': 'View duel',
  'Tu avance': 'Your progress', 'Cargando tus duelos…': 'Loading your duels…',
  'No tienes duelos activos ahora mismo. ¡Crea uno nuevo!': 'No active duels right now. Create a new one!',
  'Tu arena está lista. Crea tu primer duelo de lectura.': 'Your arena is ready. Create your first reading duel.',
  'Competición Asíncrona': 'Asynchronous Competition', 'Crear Nuevo Duelo Literario': 'Create New Literary Duel',
  'Configura el libro, define los capítulos y reta a un amigo a una contienda de páginas y resistencia.': 'Set up the book, define the chapters and challenge a friend to a contest of pages and endurance.',
  'Título del libro': 'Book title', 'Requerido': 'Required', 'Autor': 'Author', 'Género (opcional)': 'Genre (optional)',
  'Total de Capítulos': 'Total Chapters', 'Meta común': 'Shared goal', 'Capítulos': 'Chapters', 'Rápidos:': 'Quick:',
  'Portada del Libro': 'Book Cover', 'Arrastra la portada o toca para explorar': 'Drag the cover or tap to browse',
  'JPG, PNG o WebP (hasta 5MB). Si no subes nada, se genera una portada de cuero.': 'JPG, PNG or WebP (up to 5MB). If you skip it, a leather cover is generated.',
  'Fecha límite (opcional)': 'Deadline (optional)', 'Sin prisa si la dejas vacía': 'No rush if you leave it empty',
  'Crear Duelo y Generar Código': 'Create Duel & Generate Code', 'Previsualización del libro': 'Book preview',
  'En Vivo': 'Live', 'Meta declarada': 'Declared goal', 'Formato': 'Format', 'Edición Torneo': 'Tournament Edition',
  '¿Cómo funciona el duelo?': 'How does the duel work?',
  'Al generar el código, tu oponente podrá unirse en cualquier momento. Ambos avanzarán marcando capítulos leídos; quien llegue primero al final se corona.': 'Once the code is generated, your opponent can join at any time. Both of you advance by marking chapters read; whoever reaches the end first is crowned.',
  '¡Duelo creado!': 'Duel created!', 'Envíale este código a tu rival para que acepte el reto.': 'Send this code to your rival so they accept the challenge.',
  'Código de invitación': 'Invite code', 'Copiar código': 'Copy code', 'Ir al duelo': 'Go to duel',
  'Tu próximo libro': 'Your next book',
  '¿Leen en chikari.moe? Pega la URL de la novela (opcional)': 'Reading on chikari.moe? Paste the novel URL (optional)',
  'Autoconfigurar': 'Auto-fill', 'Se llenará el título, autor, capítulos y portada automáticamente.': 'Title, author, chapters and cover will be filled automatically.',
  'Desafío de alta intensidad': 'High-intensity challenge', 'Unirse a un Duelo': 'Join a Duel',
  'Ingresa el código de 6 caracteres que te envió tu amigo para entrar a la carrera literaria.': 'Enter the 6-character code your friend sent you to join the literary race.',
  'Aceptar el reto y comenzar': 'Accept the challenge and start', '¿No tienes un código?': "Don't have a code?",
  'Crea un duelo nuevo': 'Create a new duel', 'Ritmo Asincrónico': 'Asynchronous Pace',
  'Lee en tu horario libre. Cada avance se sincroniza al instante con tu rival.': 'Read on your own schedule. Every advance syncs instantly with your rival.',
  'Validación por Capítulo': 'Per-Chapter Validation', 'Progreso con hitos por capítulo, sin spoilers anticipados.': 'Progress with per-chapter milestones, no early spoilers.',
  'Corona al Campeón': 'Crown the Champion', 'El primero en marcar el capítulo final se corona campeón del duelo.': 'The first to mark the final chapter is crowned duel champion.',
  'Te ha desafiado a una carrera': 'Has challenged you to a race', 'Progreso del rival:': "Rival's progress:",
  'Modalidad: Asincrónica directa': 'Mode: Direct asynchronous', 'Buscando duelo…': 'Searching for duel…',
  'Código detectado — duelo activo encontrado': 'Code detected — active duel found',
  'Este duelo ya tiene rival.': 'This duel already has a rival.',
  'Este duelo lo creaste tú — compártele el código a tu rival.': 'You created this duel — share the code with your rival.',
  'Ya estás en este duelo. Te llevamos…': "You're already in this duel. Taking you there…",
  'Ventaja': 'Lead', 'Ritmo': 'Pace', 'Racha': 'Streak', 'Meta estimada': 'Estimated finish',
  'Liderando la carrera': 'Leading the race', 'Toca remontar': 'Time to catch up', 'Sin rival todavía': 'No rival yet',
  'Ritmo sólido y constante': 'Solid, steady pace', 'Puedes apretar un poco': 'You can push a little more',
  'Sin perder ningún turno': 'Without missing a day', 'Lee hoy para encenderla': 'Read today to light it up',
  'A tu ritmo actual': 'At your current pace', 'Marca capítulos para calcular': 'Mark chapters to calculate',
  '¡Libro terminado!': 'Book finished!', '¡Hecho!': 'Done!', 'Actividad del Duelo': 'Duel Activity',
  'En directo': 'Live', 'Aún no hay lecturas registradas. ¡Marca tu primer capítulo!': 'No reading logged yet. Mark your first chapter!',
  'Progreso de Capítulos': 'Chapter Progress', 'Marca el siguiente capítulo cuando termines de leerlo.': 'Mark the next chapter when you finish reading it.',
  'El duelo arranca cuando tu rival se una con el código.': 'The duel starts when your rival joins with the code.',
  '¡Completaste el libro entero!': 'You completed the whole book!',
  'El duelo terminó, pero puedes seguir registrando tu lectura.': 'The duel is over, but you can keep logging your reading.',
  'Siguiente por leer': 'Next to read', 'Pendientes': 'Pending',
  'El progreso se sincroniza con tu rival al instante.': 'Progress syncs with your rival instantly.',
  'Revertir último capítulo': 'Undo last chapter', 'Líder del duelo': 'Duel leader',
  'Persiguiendo la delantera': 'Chasing the lead', '¡Campeón del duelo!': 'Duel champion!',
  '¡Victoria!': 'Victory!', 'Derrota': 'Defeat', '¡Ventaja en el duelo!': 'Lead in the duel!',
  'Vas por detrás': "You're behind", 'Comparte el código para empezar la carrera': 'Share the code to start the race',
  'Puedes ir marcando capítulos, pero el duelo arranca oficialmente cuando tu rival se una.': 'You can start marking chapters, but the duel officially starts when your rival joins.',
  'Esperando a que tu rival se una con el código': 'Waiting for your rival to join with the code',
  'Finalizado': 'Finished', 'Comentarios del Duelo': 'Duel Comments',
  'Deja un comentario rápido sobre el capítulo en el que vas.': "Leave a quick comment about the chapter you're on.",
  'Comentar': 'Comment', 'Aún no hay comentarios. ¡Deja el primero!': 'No comments yet. Leave the first one!',
  'Sobre el capítulo': 'About chapter', 'Escribe tu comentario…': 'Write your comment…',
  'Métricas de Combate Literario': 'Literary Combat Metrics', 'Historial absoluto': 'All-time record',
  'Duelos Ganados': 'Duels Won', 'Duelos Perdidos': 'Duels Lost', 'Capítulos Leídos': 'Chapters Read',
  'Mayor Racha': 'Longest Streak', 'victorias': 'victories', 'derrotas': 'defeats', 'caps': 'chs',
  'días seguidos': 'days in a row', 'Tasa de victoria': 'Win rate', 'Total contiendas': 'Total contests',
  'Duelos totales': 'Total duels', 'Días con lectura': 'Reading days', 'récord personal': 'personal record',
  'Duelos Finalizados': 'Finished Duels', 'Ver todos mis duelos': 'See all my duels',
  'Todavía no has terminado ningún duelo. ¡Tu primer trofeo te espera!': "You haven't finished any duel yet. Your first trophy awaits!",
  'Gran Maestro de Lectura': 'Reading Grand Master', 'Duelista Experimentado': 'Experienced Duelist',
  'Lector en Ascenso': 'Rising Reader', 'Retar a Duelo': 'Challenge to a Duel', 'VICTORIA': 'VICTORY', 'DERROTA': 'DEFEAT',
  'Cargando duelo…': 'Loading duel…', 'Cargando perfil…': 'Loading profile…', 'Volver a mis duelos': 'Back to my duels',
  'Cancelar': 'Cancel', 'Sí, eliminar': 'Yes, delete', 'Eliminar duelo': 'Delete duel',
  'Para confirmar, escribe:': 'To confirm, type:',
  'Sin lecturas recientes': 'No recent reading',
  'Poner fecha límite': 'Set deadline', 'Cambiar fecha límite': 'Change deadline',
  'Quitar fecha': 'Remove date', 'Guardar': 'Save', 'Fecha límite quitada': 'Deadline removed',
  'Es una meta compartida: sirve de referencia para los dos y no cierra el duelo por sí sola.':
    'It is a shared goal: a reference for both of you, and it does not close the duel on its own.',
  'Progreso del capítulo': 'Chapter progress',
  'Se borrará el duelo junto con tu progreso y tus comentarios. No se puede deshacer.':
    'The duel will be deleted along with your progress and comments. This cannot be undone.',
  'Enlazar con chikari.moe para leer aquí': 'Link with chikari.moe to read here',
  'Cargando capítulo…': 'Loading chapter…', 'Tipo de letra': 'Font', 'Tamaño': 'Size',
  'Interlineado': 'Line spacing', 'Compacto': 'Compact', 'Normal': 'Normal', 'Amplio': 'Wide',
  'Ancho de columna': 'Column width', 'Estrecho': 'Narrow', 'Medio': 'Medium', 'Ancho': 'Wide',
  'Tema de lectura': 'Reading theme', 'Oscuro': 'Dark', 'Sepia': 'Sepia', 'Claro': 'Light',
  // Lectura en voz alta
  'Voz que lee': 'Reading voice', 'Escuchar el capítulo': 'Listen to the chapter',
  'Escuchar': 'Listen', 'Velocidad': 'Speed', 'Atrás 5 segundos': 'Back 5 seconds',
  'Adelante 5 segundos': 'Forward 5 seconds', 'Cerrar el lector': 'Close the player',
  'Lectura en voz alta': 'Read aloud', 'Español': 'Spanish', 'Otros idiomas': 'Other languages',
  'Fin del capítulo': 'End of the chapter', 'La voz se detuvo': 'The voice stopped',
  'Esa voz necesita internet': 'That voice needs an internet connection',
  'Tu navegador no puede leer en voz alta': "Your browser can't read aloud",
  'Tu navegador no tiene voces en español instaladas': 'Your browser has no Spanish voices installed',
  'Probar': 'Try it', 'Velocidad de lectura': 'Reading speed',
  'Automática · español': 'Automatic · Spanish',
  'Este aparato no tiene voces en español': 'This device has no Spanish voices',
  'Las voces las instala el sistema, no ReadOff. Mientras falten, el capítulo se leerá con acento extranjero o no sonará.':
    'Voices are installed by the system, not by ReadOff. Until you add one, the chapter is read with a foreign accent or stays silent.',
  'Falta el español en este aparato: mira los pasos en los ajustes': 'Spanish is missing on this device: see the steps in the settings',
  'Abre los Ajustes de la tablet': 'Open the tablet Settings',
  'Administración general → Texto a voz (en algunos aparatos está en Accesibilidad)':
    'General management → Text-to-speech (on some devices it is under Accessibility)',
  'Toca el engranaje del motor preferido (Google o Samsung)': 'Tap the gear next to the preferred engine (Google or Samsung)',
  'Instalar datos de voz → Español, y descarga el que quieras': 'Install voice data → Spanish, and download the one you want',
  'Cierra Chrome del todo y vuelve a abrirlo': 'Close Chrome completely and open it again',
  'Abre Configuración': 'Open Settings', 'Hora e idioma → Voz': 'Time & language → Speech',
  'Administrar voces → Agregar voces → Español': 'Manage voices → Add voices → Spanish',
  'Vuelve a abrir el navegador': 'Open the browser again',
  'Abre los Ajustes': 'Open Settings', 'Accesibilidad → Contenido hablado → Voces': 'Accessibility → Spoken Content → Voices',
  'Español, y descarga una': 'Spanish, and download one',
  'Instala un paquete de voces en español en tu sistema': 'Install a Spanish voice pack on your system',

  'Anterior': 'Previous', 'Siguiente': 'Next', 'Terminar': 'Finish', 'Ver duelo': 'View duel',
  'Ajustes de lectura': 'Reading settings', 'Volver al duelo': 'Back to the duel',
  'Al terminar se registrará el libro completo.': 'Finishing will log the whole book.',
  // Preguntas y subrayado
  'Preguntas del Duelo': 'Duel Questions', 'Preguntas del duelo': 'Duel questions',
  'Ver todas las preguntas': 'See all questions', 'Nueva pregunta': 'New question',
  'Sin responder': 'Unanswered', 'Todas': 'All', 'Mías': 'Mine', 'Del rival': "Rival's", 'Tapadas': 'Hidden',
  'Spoiler': 'Spoiler', 'Spoiler abierto': 'Spoiler opened', 'Mejor respuesta': 'Best answer',
  'Marcar como mejor': 'Mark as best', 'Responder': 'Reply', 'Borrar': 'Delete',
  'Mostrar de todos modos': 'Show anyway', 'Ir al párrafo': 'Go to the paragraph',
  'Escribe tu respuesta…': 'Write your reply…', '¿Qué quieres preguntar?': 'What do you want to ask?',
  '¿Qué quieres preguntar sobre este fragmento?': 'What do you want to ask about this passage?',
  'Publicar': 'Publish', 'Subrayar': 'Highlight', 'Preguntar': 'Ask', 'Copiar la cita': 'Copy the quote',
  'Cita copiada': 'Quote copied', 'No se pudo copiar': "Couldn't copy",
  'Pregunta publicada': 'Question published', 'Respuesta publicada': 'Reply published',
  'Pregunta borrada': 'Question deleted', 'Pregunta publicada — a tu rival le llega tapada': 'Question published — your rival gets it hidden',
  'Todavía no hay preguntas': 'No questions yet', 'Nada con este filtro': 'Nothing with this filter',
  'Prueba con otra pestaña.': 'Try another tab.',
  'Subraya una frase mientras lees y pregunta sobre ella, o abre una pregunta desde aquí.':
    'Highlight a sentence while reading and ask about it, or open a question from here.',
  'Subraya una frase mientras lees y pregunta sobre ella.': 'Highlight a sentence while reading and ask about it.',
  'El capítulo decide quién la puede leer sin spoilers.': 'The chapter decides who can read it without spoilers.',
  'Todavía no hay rival en el duelo.': 'There is no rival in this duel yet.',
  '¿Borrar esta pregunta?': 'Delete this question?',
  'Se borrará junto con sus respuestas. No se puede deshacer.': 'It will be deleted along with its replies. This cannot be undone.',
  'Sí, borrar': 'Yes, delete', '¿Quitar este subrayado?': 'Remove this highlight?', 'Quitar': 'Remove',
  'Preguntas': 'Questions', 'Comentarios': 'Comments', 'Capítulo': 'Chapter',
  'Volver al duelo': 'Back to the duel', 'Ir a leer →': 'Go read →',
  'Todavía no hay rival en este duelo: tus preguntas te esperan aquí hasta que alguien se una.':
    'No rival in this duel yet: your questions wait here until someone joins.',
  'El duelo aún no arranca: se marcará cuando tu rival se una.': "The duel hasn't started: it will be logged once your rival joins.",
};
const EN_RX = [
  [/^¡Hola de nuevo, (.+)!$/, 'Welcome back, $1!'],
  [/^Capítulo (\d+) de (\d+) \((\d+)%\)$/, 'Chapter $1 of $2 ($3%)'],
  [/^En curso — Día (\d+)$/, 'Ongoing — Day $1'],
  [/^Día (\d+) en marcha$/, 'Day $1 underway'],
  [/^Cap\. (\d+)$/, 'Ch. $1'],
  [/^(\d+) \/ (\d+) capítulos leídos$/, '$1 / $2 chapters read'],
  [/^(\d+) capítulos ?(.*)$/, '$1 chapters $2'],
  [/^Edición (\d+) Capítulos$/, '$1-Chapter Edition'],
  [/^Marcar Cap\. (\d+) como leído$/, 'Mark Ch. $1 as read'],
  [/^Completado por ti(.*)$/, 'Completed by you$1'],
  [/^Posición de (.+): Cap\. (\d+)$/, "$1's position: Ch. $2"],
  [/^([+-]?\d+) Caps$/, '$1 Chs'],
  [/^([\d.]+) caps\/día$/, '$1 chs/day'],
  [/^(\d+) día(s?)$/, '$1 day$2'],
  [/^Vas (\d+) por detrás$/, "You're $1 behind"],
  [/^Ventaja: \+(\d+) cap(?:ítulo)?s?$/, 'Lead: +$1 ch'],
  [/^Vas (\d+) capítulos? por detrás\. ¡Remonta!$/, "You're $1 chapters behind. Catch up!"],
  [/^(.+) te lleva (\d+) capítulos?\. ¡Remonta!$/, '$1 is $2 chapters ahead. Catch up!'],
  [/^Mantienes la delantera sobre (.+)\.$/, 'You hold the lead over $1.'],
  [/^Empate técnico con (.+)\. Todo se decide ahora\.$/, 'Technical tie with $1. It all comes down to now.'],
  [/^Terminaste (.+) antes que (.+)\.$/, 'You finished $1 before $2.'],
  [/^(.+) terminó el libro primero\. ¡La revancha te espera!$/, '$1 finished the book first. The rematch awaits!'],
  [/^Duelo finalizado (.+)\. Puedes seguir marcando tu lectura hasta terminar el libro\.$/, 'Duel finished $1. You can keep logging your reading until you finish the book.'],
  [/^Tienes (\d+) duelos? activos? hoy\.?$/, 'You have $1 active duel(s) today.'],
  [/^Creado (.+)$/, 'Created $1'],
  [/^Código: ([A-Z0-9]+)$/, 'Code: $1'],
  [/^Tú \(Cap\. (\d+)\/(\d+)\)$/, 'You (Ch. $1/$2)'],
  [/^(.+) \(Cap\. (\d+)\/(\d+)\)$/, '$1 (Ch. $2/$3)'],
  [/^(.+) avanzó al cap\. (\d+) (.+)$/, '$1 advanced to ch. $2 $3'],
  [/^Tu última lectura fue (.+)$/, 'Your last reading was $1'],
  [/^Pág(ina)?\. .*$/, null],
  [/^hace un momento$/, 'just now'],
  [/^hace (\d+) min$/, '$1 min ago'],
  [/^hace (\d+) h$/, '$1 h ago'],
  [/^ayer$/, 'yesterday'],
  [/^hace (\d+) días$/, '$1 days ago'],
  [/^Miembro desde (.+)$/, 'Member since $1'],
  [/^vs (.+)$/, 'vs $1'],
  [/^(\d+) desbloqueados$/, '$1 unlocked'],
  [/^Tu rival (.+) leyó (.+)$/, 'Your rival $1 read $2'],
  [/^Antes que (.+)$/, 'Before $1'],
  [/^Después que (.+) — ¡acelera!$/, 'After $1 — speed up!'],
  [/^Ritmo: (.+)$/, 'Pace: $1'],
  [/^Últimos ([0-9]+) días$/, 'Last $1 days'],
  [/^Fecha límite: (.+) · (.+)$/, 'Deadline: $1 · $2'],
  [/^Fecha límite: (.+)$/, 'Deadline: $1'],
  [/^(.+) a tu ritmo$/, '$1 at your pace'],
  [/^(.+) · antes que (.+)$/, '$1 · ahead of $2'],
  [/^(.+) · después que (.+)$/, '$1 · behind $2'],
  [/^¿Eliminar «(.+)»\?$/, 'Delete “$1”?'],
  [/^«(.+)» eliminado$/, '“$1” deleted'],
  [/^Se borrará el duelo para ti y para (.+), junto con el progreso y los comentarios de ambos\. No se puede deshacer\.$/,
    'The duel will be deleted for you and for $1, along with both progress and comments. This cannot be undone.'],
  [/^Leer Cap\. (\d+)$/, 'Read Ch. $1'],
  [/^Marcar Cap\. (\d+)$/, 'Mark Ch. $1'],
  [/^Capítulo (\d+) de (\d+) ·$/, 'Chapter $1 of $2 ·'], // cabecera del lector, el % va en su propio span
  [/^Capítulo (\d+) de (\d+)$/, 'Chapter $1 of $2'],
  [/^Al pasar al capítulo (\d+) se registrará tu lectura hasta el (\d+)\.$/, 'Moving to chapter $1 will log your reading up to $2.'],
  [/^Ya tienes registrados (\d+) capítulos\.$/, 'You already have $1 chapters logged.'],
  [/^Cap\. (\d+) \/ (\d+)$/, 'Ch. $1 / $2'],
  [/^(.+) lleva (\d+)% leído$/, '$1 is $2% in'],
  [/^Tú completaste el $/, 'You completed '],
  [/^ completó el $/, ' completed '],
  [/^Capítulo (\d+)$/, 'Chapter $1'],
  [/^(\d+) respuestas?$/, '$1 replies'],
  [/^quedan ~(.+)$/, '~$1 left'],
  [/^(\d+) voces · (\d+) en español$/, '$1 voices · $2 in Spanish'],
  [/^(\d+) voces · (\d+) en inglés$/, '$1 voices · $2 in English'],
  [/^(\d+) voces$/, '$1 voices'],
  [/^Automática · español$/, 'Automatic · Spanish'],
  [/^Automática · inglés$/, 'Automatic · English'],
  [/^Automática$/, 'Automatic'],
  [/^Este aparato no tiene voces en español$/, 'This device has no Spanish voices'],
  [/^Este aparato no tiene voces en inglés$/, 'This device has no English voices'],
  [/^Instalar datos de voz → (.+), y descarga el que quieras$/, 'Install voice data → $1, and download the one you want'],
  [/^Administrar voces → Agregar voces → (.+)$/, 'Manage voices → Add voices → $1'],
  [/^Este aparato no tiene voces para este capítulo$/, 'This device has no voices for this chapter'],
  [/^Frase (\d+) de (\d+)$/, 'Sentence $1 of $2'],
  [/^(\d+) resp\.$/, '$1 replies'],
  [/^(.+) abrió el spoiler (.+)\.$/, '$1 opened the spoiler $2.'],
  [/^Tapada para (.+) \(va por el cap\. (\d+)\) — todavía no la ha abierto\.$/, 'Hidden for $1 (on ch. $2) — not opened yet.'],
  [/^(.+) ya pasó este capítulo: la ve completa\.$/, '$1 is past this chapter: they see it in full.'],
  [/^(.+) ya pasó este capítulo: la verá completa\.$/, '$1 is past this chapter: they will see it in full.'],
  [/^(.+) va por el cap\. (\d+): le llegará tapada como spoiler\.$/, '$1 is on ch. $2: it will arrive hidden as a spoiler.'],
  [/^A (.+) le llegará tapada$/, '$1 will get it hidden'],
  [/^(.+) la verá completa$/, '$1 will see it in full'],
  [/^Habla de algo del capítulo (\d+) que todavía no has leído\.$/, "It talks about something in chapter $1 you haven't read yet."],
  [/^Esta pregunta habla de algo que todavía no has leído del capítulo (\d+)$/,
    "This question talks about something you haven't read yet in chapter $1"],
  [/^Cita del capítulo (\d+) guardada por quien preguntó$/, 'Quote from chapter $1 saved by whoever asked'],
  [/^Vas por el cap\. (\d+); esto es del (\d+)\.$/, "You're on ch. $1; this is from $2."],
  [/^(\d+) preguntas? · (\d+) sin responder · vas por el capítulo (\d+) de (\d+)$/,
    '$1 questions · $2 unanswered · you are on chapter $3 of $4'],
  [/^Vas (\d+) capítulos? por delante de (.+) \(tú (\d+), (.+) (\d+)\)\. Lo que preguntes del capítulo (\d+) en adelante le llega tapado\.$/,
    "You're $1 chapters ahead of $2 (you $3, $4 $5). Anything you ask from chapter $6 on arrives hidden."],
  [/^(.+) va (\d+) capítulos? por delante \((.+) (\d+), tú (\d+)\)\. Sus preguntas de más adelante te llegan tapadas\.$/,
    '$1 is $2 chapters ahead ($3 $4, you $5). Their questions from further on arrive hidden to you.'],
  [/^Van iguales, por el capítulo (\d+)\. Nadie se tapa nada\.$/, "You're level, on chapter $1. Nothing is hidden."],
  [/^(\d+) preguntas? de este capítulo te llegan? tapadas?: vas por el capítulo (\d+)\. Ábrelas? en la pantalla de preguntas\.$/,
    '$1 question(s) from this chapter arrive hidden: you are on chapter $2. Open them in the questions screen.'],
  [/^Tienes $/, 'You have '],
  [/^(\d+) duelos? activos?$/, '$1 active duel(s)'],
  [/^\. ¡A leer se ha dicho!$/, ". Let's read!"],
];

const EN_INLINE = [
  [/hace un momento/g, 'just now'], [/hace (\d+) min\b/g, '$1 min ago'], [/hace (\d+) h\b/g, '$1 h ago'],
  [/hace (\d+) días/g, '$1 days ago'], [/\bayer\b/g, 'yesterday'],
  [/^Por\s*$/g, 'By '], [/^Ritmo:\s*$/g, 'Pace: '], [/^Tú completaste el\s*$/g, 'You completed the '],
  [/completó el\s*$/g, 'completed '], [/^\s*completaste el\s*$/g, ' completed the '], [/^Tú$/g, 'You'],
  [/• Edición (\d+) Capítulos/g, '• $1-Chapter Edition'],
  [/· sin internet/g, '· offline'], [/Fecha límite:/g, 'Deadline:'], [/capítulos leídos/g, 'chapters read'], [/caps\/día/g, 'chs/day'],
];

function trString(s) {
  const t = s.trim();
  if (!t || /^[a-z_]+$/.test(t)) return s; // ignora iconos de Material Symbols
  if (EN_DICT[t]) return s.replace(t, EN_DICT[t]);
  for (const [rx, rep] of EN_RX) {
    if (rep && rx.test(t)) return s.replace(t, t.replace(rx, rep));
  }
  let out = s;
  for (const [rx, rep] of EN_INLINE) out = out.replace(rx, rep);
  return out;
}

let _translating = false;
function translateTree(root) {
  if (currentLang() !== 'en' || !root) return;
  _translating = true;
  try {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const v = trString(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
    }
    const scope = root.querySelectorAll ? root : document;
    scope.querySelectorAll('[placeholder], [aria-label]').forEach((el) => {
      for (const attr of ['placeholder', 'aria-label']) {
        const v = el.getAttribute(attr);
        if (v) {
          const t = trString(v);
          if (t !== v) el.setAttribute(attr, t);
        }
      }
    });
  } finally {
    _translating = false;
  }
}

function initLang() {
  if (currentLang() !== 'en') return;
  document.documentElement.lang = 'en';
  translateTree(document.body);
  const obs = new MutationObserver((muts) => {
    if (_translating) return;
    for (const m of muts) {
      if (m.type === 'characterData') { const v = trString(m.target.nodeValue); if (v !== m.target.nodeValue) { _translating = true; m.target.nodeValue = v; _translating = false; } }
      m.addedNodes && m.addedNodes.forEach((node) => {
        if (node.nodeType === 3) { const v = trString(node.nodeValue); if (v !== node.nodeValue) { _translating = true; node.nodeValue = v; _translating = false; } }
        else if (node.nodeType === 1) translateTree(node);
      });
    }
  });
  obs.observe(document.body, { childList: true, subtree: true, characterData: true });
}
document.addEventListener('DOMContentLoaded', initLang);

async function api(path, options = {}) {
  const opts = { headers: {}, credentials: 'same-origin', ...options };
  if (opts.body && !(opts.body instanceof FormData)) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(opts.body);
  }
  const res = await fetch(path, opts);
  let data = {};
  try { data = await res.json(); } catch {}
  if (res.status === 401 && !path.startsWith('/api/auth') && location.pathname !== '/' && location.pathname !== '/index.html') {
    window.location.href = '/';
    throw new Error('Sesión expirada');
  }
  if (!res.ok) {
    // El error lleva pegado lo que contestó el servidor: hay pantallas que no
    // solo quieren el texto del fallo sino saber cuál fue para ofrecer salida.
    const err = new Error(data.error || 'Error inesperado');
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

/* Cuenta ascendente para las cifras grandes. Solo toca el texto de los
   elementos con data-contar, cada uno una vez, y se salta la animación si el
   sistema pide menos movimiento o si el número ya es cero. */
function contarNumeros(raiz) {
  const scope = raiz || document;
  let quieto = false;
  try { quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch {}
  scope.querySelectorAll('[data-contar]').forEach((el) => {
    const fin = parseInt(el.dataset.contar, 10);
    if (!Number.isInteger(fin) || el.dataset.contado === '1') return;
    el.dataset.contado = '1';
    if (quieto || fin <= 0) { el.textContent = fin; return; }
    const dur = Math.min(900, 320 + fin * 14);
    const inicio = performance.now();
    const paso = (t) => {
      const p = Math.min(1, (t - inicio) / dur);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3))); // frena al llegar
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  });
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function initials(name) {
  return String(name || '?')
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function toast(msg, kind = 'error') {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-lg font-sans text-label-md shadow-2xl transition-all duration-300 opacity-0 pointer-events-none max-w-[90vw] text-center';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.remove('bg-error-container', 'text-on-error-container', 'bg-surface-container-highest', 'text-secondary');
  if (kind === 'error') el.classList.add('bg-error-container', 'text-on-error-container');
  else el.classList.add('bg-surface-container-highest', 'text-secondary');
  el.style.opacity = '1';
  clearTimeout(el._t);
  el._t = setTimeout(() => (el.style.opacity = '0'), 3500);
}

/* Diálogo de confirmación para acciones irreversibles. Devuelve true/false. */
/* `requireText`: exige escribir ese texto para habilitar la confirmación. */
function confirmDialog({ title, message, confirmText = 'Eliminar', danger = true, requireText = null }) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[200] flex items-center justify-center p-gutter-mobile bg-black/70 backdrop-blur-sm';
    overlay.innerHTML = `
      <div class="w-full max-w-md rounded-xl bg-surface-container-low shadow-2xl overflow-hidden" role="dialog" aria-modal="true">
        <div class="h-1 ${danger ? 'bg-error-container' : 'bg-primary-container'}"></div>
        <div class="p-card-padding-md flex flex-col gap-element-gap-md">
          <div class="flex items-start gap-element-gap-md">
            <div class="w-11 h-11 shrink-0 rounded-lg ${danger ? 'bg-error-container/20' : 'bg-primary-container/15'} flex items-center justify-center">
              <span translate="no" class="material-symbols-outlined ${danger ? 'text-error' : 'text-primary'} text-[24px]">${danger ? 'delete_forever' : 'help'}</span>
            </div>
            <div class="min-w-0">
              <h2 data-el="title" class="font-serif text-headline-sm text-on-surface"></h2>
              <p data-el="message" class="font-sans text-body-sm text-on-surface-variant mt-1"></p>
            </div>
          </div>
          ${requireText ? `
          <div class="flex flex-col gap-element-gap-sm rounded-lg bg-surface-container-lowest p-card-padding-sm">
            <p class="font-sans text-body-sm text-on-surface-variant">
              Para confirmar, escribe: <strong data-el="required" class="text-primary"></strong>
            </p>
            <input data-el="input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"
              class="w-full rounded-lg bg-surface-container-lowest border border-surface-container-highest px-4 py-2.5 font-sans text-body-md text-on-surface outline-none focus:border-error focus:ring-[3px] focus:ring-error/20 transition-all">
          </div>` : ''}
          <div class="flex gap-element-gap-sm justify-end pt-1">
            <button data-act="cancel" class="px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-sans text-label-md transition-all active:scale-95" type="button">Cancelar</button>
            <button data-act="ok" class="px-4 py-2.5 rounded-lg ${danger ? 'bg-error-container text-on-error-container hover:opacity-90' : 'bg-primary-container text-on-primary-container hover:bg-tertiary-fixed-dim'} font-sans text-label-md font-bold transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none" type="button"></button>
          </div>
        </div>
      </div>`;
    overlay.querySelector('[data-el="title"]').textContent = title;
    overlay.querySelector('[data-el="message"]').textContent = message;
    const okBtn = overlay.querySelector('[data-act="ok"]');
    okBtn.textContent = confirmText;

    const input = overlay.querySelector('[data-el="input"]');
    // Tolerante con mayúsculas y espacios sobrantes: la fricción es escribirlo, no acertar el formato.
    const matches = () => !requireText || input.value.trim().toLowerCase() === requireText.trim().toLowerCase();
    if (requireText) {
      overlay.querySelector('[data-el="required"]').textContent = requireText;
      okBtn.disabled = true;
      input.addEventListener('input', () => { okBtn.disabled = !matches(); });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && matches()) close(true); });
    }

    const close = (val) => { overlay.remove(); document.removeEventListener('keydown', onKey); resolve(val); };
    const onKey = (e) => { if (e.key === 'Escape') close(false); };
    overlay.querySelector('[data-act="cancel"]').addEventListener('click', () => close(false));
    okBtn.addEventListener('click', () => { if (matches()) close(true); });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(false); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
    (input || overlay.querySelector('[data-act="cancel"]')).focus();
  });
}

/* Estado de una fecha límite respecto a hoy (en hora local). */
function deadlineInfo(isoDay) {
  if (!isoDay) return null;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const fin = new Date(isoDay + 'T00:00:00');
  const dias = Math.round((fin - hoy) / 86400000);
  const en = currentLang() === 'en';
  if (dias < 0) {
    const n = Math.abs(dias);
    return { dias, estado: 'vencida', texto: en ? `overdue by ${n} day${n === 1 ? '' : 's'}` : `vencida hace ${n} día${n === 1 ? '' : 's'}` };
  }
  if (dias === 0) return { dias, estado: 'hoy', texto: en ? 'due today' : 'vence hoy' };
  if (dias <= 3)
    return { dias, estado: 'urgente', texto: en ? `${dias} day${dias === 1 ? '' : 's'} left` : dias === 1 ? 'queda 1 día' : `quedan ${dias} días` };
  return { dias, estado: 'ok', texto: en ? `${dias} days left` : `quedan ${dias} días` };
}

/* Diálogo para elegir una fecha. Devuelve 'YYYY-MM-DD', '' si se quita, o null si se cancela. */
function editDateDialog({ title, message, value = '', allowClear = true }) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[200] flex items-center justify-center p-gutter-mobile bg-black/70 backdrop-blur-sm';
    overlay.innerHTML = `
      <div class="w-full max-w-md rounded-xl bg-surface-container-low shadow-2xl overflow-hidden" role="dialog" aria-modal="true">
        <div class="h-1 bg-primary-container"></div>
        <div class="p-card-padding-md flex flex-col gap-element-gap-md">
          <div class="flex items-start gap-element-gap-md">
            <div class="w-11 h-11 shrink-0 rounded-lg bg-primary-container/15 flex items-center justify-center">
              <span translate="no" class="material-symbols-outlined text-primary text-[24px]">event</span>
            </div>
            <div class="min-w-0">
              <h2 data-el="title" class="font-serif text-headline-sm text-on-surface"></h2>
              <p data-el="message" class="font-sans text-body-sm text-on-surface-variant mt-1"></p>
            </div>
          </div>
          <input data-el="input" type="date"
            class="w-full rounded-lg bg-surface-container-lowest border border-surface-container-highest px-4 py-3 font-sans text-body-md text-on-surface outline-none focus:border-primary-container focus:ring-[3px] focus:ring-primary-container/20 transition-all">
          <div class="flex gap-element-gap-sm justify-end pt-1 flex-wrap">
            ${allowClear ? '<button data-act="clear" class="px-4 py-2.5 rounded-lg text-error hover:bg-error-container/20 font-sans text-label-md transition-all active:scale-95 mr-auto" type="button">Quitar fecha</button>' : ''}
            <button data-act="cancel" class="px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-sans text-label-md transition-all active:scale-95" type="button">Cancelar</button>
            <button data-act="ok" class="px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-tertiary-fixed-dim font-sans text-label-md font-bold transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none" type="button">Guardar</button>
          </div>
        </div>
      </div>`;
    overlay.querySelector('[data-el="title"]').textContent = title;
    overlay.querySelector('[data-el="message"]').textContent = message;
    const input = overlay.querySelector('[data-el="input"]');
    const okBtn = overlay.querySelector('[data-act="ok"]');
    input.value = value || '';
    okBtn.disabled = !input.value;
    input.addEventListener('input', () => { okBtn.disabled = !input.value; });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && input.value) close(input.value); });

    const close = (val) => { overlay.remove(); document.removeEventListener('keydown', onKey); resolve(val); };
    const onKey = (e) => { if (e.key === 'Escape') close(null); };
    overlay.querySelector('[data-act="cancel"]').addEventListener('click', () => close(null));
    okBtn.addEventListener('click', () => { if (input.value) close(input.value); });
    const clearBtn = overlay.querySelector('[data-act="clear"]');
    if (clearBtn) clearBtn.addEventListener('click', () => close(''));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(null); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
    input.focus();
  });
}

function timeAgo(iso) {
  if (!iso) return '';
  const then = new Date(iso.replace(' ', 'T') + (iso.includes('Z') ? '' : 'Z'));
  const s = Math.max(0, (Date.now() - then) / 1000);
  if (s < 60) return 'hace un momento';
  if (s < 3600) return `hace ${Math.floor(s / 60)} min`;
  if (s < 86400) return `hace ${Math.floor(s / 3600)} h`;
  const d = Math.floor(s / 86400);
  return d === 1 ? 'ayer' : `hace ${d} días`;
}

function fmtDate(isoDay) {
  if (!isoDay) return '—';
  const d = new Date(isoDay + 'T12:00:00');
  const opts = { day: 'numeric', month: 'short' };
  // Sin el año, una fecha de 2029 se leía como "12 ago" y parecía de este año.
  if (d.getFullYear() !== new Date().getFullYear()) opts.year = 'numeric';
  return d.toLocaleDateString(currentLang() === 'en' ? 'en' : 'es', opts);
}

/* Duración aproximada en lenguaje natural, para dar contexto a una fecha lejana. */
function humanDuration(days) {
  if (days === null || days === undefined) return '';
  if (days < 1) return currentLang() === 'en' ? 'today' : 'hoy';
  if (days < 45) return `~${Math.round(days)} ${currentLang() === 'en' ? 'days' : 'días'}`;
  if (days < 365) {
    const m = Math.round(days / 30);
    return `~${m} ${currentLang() === 'en' ? 'months' : 'meses'}`;
  }
  const y = Math.round((days / 365) * 10) / 10;
  return `~${y} ${currentLang() === 'en' ? 'years' : 'años'}`;
}

/* Zona horaria del navegador. El servidor guarda read_at en UTC, así que sin
   esto las rachas y los resúmenes semanales se corren un día para quien lee de
   noche. Se manda al entrar y en cada carga en la que no coincida. */
function browserTz() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; }
}

/* Minutos a texto corto: "48 min", "3,2 h". El ~ lo pone quien llama, según si
   el dato se midió o se estimó. */
function fmtMinutes(min) {
  const { valor, unidad } = fmtMinutesParts(min);
  return `${valor} ${unidad}`;
}

/* Igual que fmtMinutes pero separado, para las tarjetas que pintan el número
   grande y la unidad pequeña al lado (si no, "~12,5 h" parte en dos líneas). */
function fmtMinutesParts(min) {
  const m = Math.max(0, Math.round(Number(min) || 0));
  if (m < 60) return { valor: String(m), unidad: 'min' };
  const h = Math.round((m / 60) * 10) / 10;
  return { valor: currentLang() === 'en' ? String(h) : String(h).replace('.', ','), unidad: 'h' };
}

/* Nombre del día a partir de una clave 'YYYY-MM-DD' (mediodía para esquivar
   cualquier desfase de zona al parsear). */
function dayName(isoDay, style = 'short') {
  return new Date(isoDay + 'T12:00:00').toLocaleDateString(currentLang() === 'en' ? 'en' : 'es', { weekday: style });
}

/* Portada: imagen subida o portada generada estilo cuero */
function coverHTML(duel, cls = '') {
  if (duel.coverUrl) {
    return `<div class="relative overflow-hidden bg-surface-container-high ${cls}">
      <img src="${esc(duel.coverUrl)}" alt="Portada de ${esc(duel.bookTitle)}" class="w-full h-full object-cover">
      <div class="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/60 to-transparent"></div>
    </div>`;
  }
  return `<div class="relative overflow-hidden bg-surface-container-lowest border border-outline-variant/50 flex flex-col items-center justify-center text-center p-3 gap-2 ${cls}" style="background-image: radial-gradient(rgba(255,200,128,0.07) 1px, transparent 1px); background-size: 10px 10px;">
    <span translate="no" class="material-symbols-outlined text-primary-container text-[22px]">menu_book</span>
    <span class="font-serif font-semibold text-primary leading-tight text-[13px] line-clamp-4">${esc(duel.bookTitle)}</span>
    ${duel.author ? `<span class="font-sans text-[10px] text-on-surface-variant line-clamp-1">${esc(duel.author)}</span>` : ''}
    <div class="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/60 to-transparent"></div>
  </div>`;
}

/* Header compartido */
function mountHeader(active, user) {
  const links = [
    { path: '/duelos', key: 'duelos', label: 'Mis Duelos' },
    { path: '/nuevo', key: 'nuevo', label: 'Nuevo Duelo' },
    { path: '/unirse', key: 'unirse', label: 'Unirse con Código' },
    { path: '/perfil', key: 'perfil', label: 'Mi Perfil' },
  ];
  const nav = (mobile) =>
    links
      .map((l) => {
        const isActive = l.key === active;
        const base = mobile
          ? 'px-4 py-3 rounded-lg font-sans text-body-md transition-all '
          : 'px-element-gap-md py-element-gap-sm rounded-lg font-sans text-label-md transition-all ';
        const cls = isActive
          ? base + 'bg-surface-container-highest text-primary font-bold'
          : base + 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface';
        return `<a class="${cls}" href="${l.path}">${l.label}</a>`;
      })
      .join('');

  const el = document.getElementById('header');
  el.innerHTML = `
  <header class="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-xl shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]">
    <div class="h-16 md:h-20 max-w-[1280px] mx-auto px-gutter-mobile md:px-gutter-tablet lg:px-gutter-desktop flex items-center justify-between gap-element-gap-md">
      <div class="flex items-center gap-element-gap-lg min-w-0">
        <a class="flex items-center gap-element-gap-md group shrink-0" href="/duelos">
          <img alt="ReadOff" class="h-8 w-8 md:h-9 md:w-9 rounded-lg" src="/img/logo.svg">
          <div class="flex flex-col">
            <span class="font-serif font-semibold text-[22px] md:text-headline-lg text-primary leading-none tracking-tight">ReadOff</span>
            <span class="hidden sm:block font-sans text-label-sm text-outline tracking-wider italic mt-element-gap-xs">¿Quién lee más rápido?</span>
          </div>
        </a>
        <nav class="hidden lg:flex items-center gap-element-gap-xs ml-element-gap-lg">${nav(false)}</nav>
      </div>
      <div class="flex items-center gap-element-gap-sm md:gap-element-gap-md">
        <button aria-label="Cambiar tema" id="btn-theme" class="p-element-gap-sm text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-lg transition-all" type="button">
          <span translate="no" class="material-symbols-outlined align-middle" id="theme-icon">${currentTheme() === 'light' ? 'dark_mode' : 'light_mode'}</span>
        </button>
        <button aria-label="Cambiar idioma" id="btn-lang" class="px-2.5 py-1.5 rounded-lg font-sans text-label-sm font-bold text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-all" type="button">${currentLang() === 'en' ? 'ES' : 'EN'}</button>
        <div class="flex items-center gap-element-gap-md">
          <a href="/perfil" class="w-9 h-9 rounded-full bg-primary-container/20 ring-2 ring-primary-container/60 flex items-center justify-center shrink-0">
            <span class="font-sans text-label-sm text-primary font-bold" id="hdr-initials">${esc(initials(user?.displayName))}</span>
          </a>
          <div class="hidden md:flex flex-col">
            <span class="font-sans text-label-sm text-on-surface" id="hdr-name">${esc(user?.displayName || '')}</span>
            <span class="font-sans text-label-sm text-outline">Lector Ávido</span>
          </div>
          <button aria-label="Cerrar sesión" id="btn-logout" class="hidden lg:block p-element-gap-sm text-on-surface-variant hover:text-error hover:bg-surface-container-high rounded-lg transition-all" type="button">
            <span translate="no" class="material-symbols-outlined align-middle">logout</span>
          </button>
        </div>
        <button aria-label="Menú" id="btn-menu" class="lg:hidden p-element-gap-sm text-on-surface-variant hover:text-primary rounded-lg transition-all" type="button">
          <span translate="no" class="material-symbols-outlined align-middle">menu</span>
        </button>
      </div>
    </div>
    <div id="mobile-menu" class="lg:hidden hidden border-t border-surface-container-highest/60 bg-surface-container-low/95 backdrop-blur-xl">
      <nav class="flex flex-col p-3 gap-1">${nav(true)}
        <button id="btn-logout-m" class="px-4 py-3 rounded-lg font-sans text-body-md text-left text-error/90 hover:bg-surface-container-high transition-all" type="button">Cerrar sesión</button>
      </nav>
    </div>
  </header>`;

  const logout = async () => {
    await api('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  };
  document.getElementById('btn-logout').addEventListener('click', logout);
  document.getElementById('btn-logout-m').addEventListener('click', logout);
  document.getElementById('btn-theme').addEventListener('click', toggleTheme);
  document.getElementById('btn-lang').addEventListener('click', toggleLang);
  document.getElementById('btn-menu').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
  });
}

/* Guardia de sesión + header. Devuelve el usuario. */
async function requireAuth(activeNav) {
  try {
    const { user } = await api('/api/me');
    mountHeader(activeNav, user);
    // La sesión dura 90 días: quien ya estaba dentro no vuelve a pasar por el
    // login, así que la zona se sincroniza aquí. Si falla no pasa nada: las
    // estadísticas seguirían en UTC hasta la próxima carga.
    const tz = browserTz();
    if (user.tz !== tz) api('/api/me/tz', { method: 'POST', body: { tz } }).catch(() => {});
    return user;
  } catch {
    window.location.href = '/';
    throw new Error('redirect');
  }
}

/* Los iconos son ligaduras de la fuente Material Symbols. Si la red o una
   extensión del navegador bloquean Google Fonts, el navegador pinta el nombre
   del icono ("check_circle", "crown"...) como texto y descuadra la interfaz.
   Se comprueba al terminar de cargar las fuentes y, si falta, se ocultan. */
function vigilarFuenteIconos() {
  const comprobar = () => {
    let hay = true;
    try {
      hay = document.fonts.check('24px "Material Symbols Outlined"');
    } catch {
      hay = true; // navegador sin la API: mejor no tocar nada
    }
    document.documentElement.classList.toggle('sin-iconos', !hay);
  };
  if (document.fonts && document.fonts.ready) {
    // Tras fonts.ready la comprobación ya es fiable; el margen evita falsos avisos.
    document.fonts.ready.then(() => setTimeout(comprobar, 200));
  } else {
    setTimeout(comprobar, 3000);
  }
}
document.addEventListener('DOMContentLoaded', vigilarFuenteIconos);

/* Arranque sin señal. El service worker guarda la página y lo que necesita
   para pintarse; los capítulos los guarda aparte el propio lector. Si el
   navegador no lo soporta, la app sigue funcionando igual con conexión. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
