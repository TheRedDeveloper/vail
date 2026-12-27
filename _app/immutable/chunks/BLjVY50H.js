var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Ir al contenido principal\r
nav-primary = Navegación principal\r
nav-create = Crear\r
nav-create-aria = Crear etiqueta VAIL\r
nav-search = Explorar\r
nav-search-aria = Explorar el registro\r
nav-search-placeholder = Buscar por título o etiqueta VAIL (ej. Celeste, L0, I!*)\r
nav-a11y-aria = Opciones de pantalla y lectura\r
nav-lang-aria = Idioma: { $name }\r
opens-new-tab = (se abre en una nueva pestaña)\r
\r
# Accessibility menu\r
a11y-menu-title = Pantalla y lectura\r
a11y-theme-label = Tema\r
a11y-theme-dark = Oscuro\r
a11y-theme-light = Claro\r
a11y-theme-high-contrast = Alto contraste\r
a11y-scale-label = Tamaño del texto\r
a11y-font-label = Fuente de lectura\r
a11y-font-default = Predeterminada\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Restablecer valores\r
\r
# Language menu\r
lang-menu-title = Idioma\r
lang-search-placeholder = Buscar idiomas...\r
lang-search-aria = Buscar idiomas de la interfaz\r
lang-empty = No hay idiomas que coincidan\r
\r
# Home page\r
site-description = VAIL es una etiqueta de accesibilidad corta y fácil de leer para juegos, software y cosas interactivas.\r
home-lead = Una etiqueta de accesibilidad corta para juegos, software y cosas interactivas. Una etiqueta VAIL muestra lo que algo exige de tu vista, oído, control físico e idioma.\r
home-example = Ejemplo:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = haz clic para ver qué significa o\r
home-example-aria = Inspeccionar etiqueta VAIL de ejemplo { $tag }\r
home-browse-tags = explora etiquetas\r
home-create-own = crea la tuya\r
\r
home-demands = Exigencias\r
pillar-vision = Vista\r
pillar-vision-desc = Cuánta vista se necesita, desde jugable a ciegas hasta pantallas muy cargadas.\r
pillar-audio = Oído\r
pillar-audio-desc = Cuánto oído se necesita, desde usable sin sonido hasta pistas sonoras clave.\r
pillar-input = Control\r
pillar-input-desc = Qué tan rápidos o complejos son los controles, más los dispositivos compatibles.\r
pillar-language = Idioma\r
pillar-language-desc = Qué tan complejo es el idioma y qué idiomas están incluidos.\r
\r
home-scale = Escala\r
tier-0-label = No necesario\r
tier-0-symbol-sr = Símbolo 0:\r
tier-0-desc = No hace falta para la experiencia completa; no se pierde nada sin ello (ej. \`A0\` sin sonido o totalmente subtitulado, \`L0\` sin palabras).\r
tier-1-label = Opcional\r
tier-1-symbol-sr = Símbolo 1:\r
tier-1-desc = Aporta significado, ambiente o sensación, pero funciona por completo sin ello (ej. música en \`A1\`, gráficos en \`V1\`).\r
tier-low-label = Bajo\r
tier-low-symbol-sr = Símbolo - (guion):\r
tier-low-desc = Exigencia muy ligera: interfaz grande, ritmo tranquilo o textos cortos y simples.\r
tier-std-label = Estándar\r
tier-std-symbol-sr = Vacío (sin símbolo):\r
tier-std-desc = Exigencias normales del día a día para software o juegos.\r
tier-heavy-label = Alto\r
tier-heavy-symbol-sr = Símbolo ! (signo de exclamación):\r
tier-heavy-desc = Exigencia alta: límites de tiempo estrictos, pistas de sonido obligatorias, interfaz diminuta o lenguaje complejo.\r
tier-assisted-label = Asistido\r
tier-assisted-symbol-sr = Símbolo * (asterisco):\r
tier-assisted-desc = Añádelo a cualquier nivel cuando incluye opciones de accesibilidad integradas.\r
\r
home-devices-title = Códigos de dispositivos de entrada\r
home-devices-note = Juntos = Y (\`mk\`), barra = O (\`m/t\`).\r
home-lang-codes-title = Códigos de idioma\r
home-lang-codes-note = Los códigos de idioma de dos letras siguen al nivel \`L\`.\r
home-lang-code-0 = Sin palabras (sin código)\r
home-lang-code-1-3 = Códigos unidos con \`/\` (ej. \`Len/de\`)\r
home-lang-code-4-plus = Total entre paréntesis (ej. \`L(12)\`)\r
\r
# Input devices\r
device-m = Ratón\r
device-k = Teclado\r
device-t = Táctil\r
device-p = Lápiz\r
device-g = Mando\r
device-w = Volante\r
device-w-full = Volante de carreras\r
device-n = Movimiento\r
device-b = Cuerpo\r
device-c = Cámara\r
device-v = Voz\r
device-s = Pulsador\r
device-s-full = Pulsador adaptado\r
device-o = Otro\r
device-o-full = Otra entrada\r
\r
# Tag explainer & parser\r
explainer-no-tag = No se indicó ninguna etiqueta VAIL\r
explainer-hint-default = Pon la etiqueta VAIL después de \`#\` en la URL.\r
explainer-invalid-title = Etiqueta VAIL no válida\r
explainer-expected-format = Formato esperado: V[nivel][*]:A[nivel][*]:I[nivel][*][dispositivos]:L[nivel][*][idiomas]\r
explainer-read-overview = Leer el resumen de VAIL\r
tag-aria = Etiqueta VAIL { $tag }\r
\r
error-empty-tag = Etiqueta VAIL vacía.\r
error-slot-count = Se esperaban 4 partes separadas por dos puntos (V:A:I:L), se encontraron { $count }.\r
error-invalid-input-tier = Entrada (I) no puede usar 0 ni 1; siempre se necesita alguna entrada.\r
error-invalid-syntax = Una o más partes no coinciden con el formato VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Este juego\r
    [s] Este software\r
    [w] Este sitio web\r
    [v] Este servicio\r
    [e] Esta experiencia\r
   *[t] Esta cosa\r
}\r
subject-mid = { $categoryType ->\r
    [g] este juego\r
    [s] este software\r
    [w] este sitio web\r
    [v] este servicio\r
    [e] esta experiencia\r
   *[t] esta cosa\r
}\r
\r
desc-v-0 = { $subject } no necesita nada de vista. Las personas ciegas pueden usar y comentar todo.\r
desc-v-1 = { $subject } tiene elementos visuales que aportan significado o sensación, pero funciona por completo sin ver.\r
desc-v-low = { $subject } solo necesita vista básica, con formas grandes, alto contraste e interfaz simple.\r
desc-v-std = { $subject } usa visión normal para menús, textos y pistas visuales habituales.\r
desc-v-heavy = { $subject } tiene alta exigencia visual, como interfaz diminuta, pistas solo por color o pantallas muy cargadas.\r
\r
desc-a-0 = { $subject } no necesita nada de sonido. Las personas sordas pueden usar y comentar todo.\r
desc-a-1 = { $subject } tiene sonido que aporta significado o sensación, pero funciona por completo sin oír.\r
desc-a-low = { $subject } solo necesita una percepción básica del sonido.\r
desc-a-std = { $subject } usa audición normal para diálogos y pistas sonoras habituales.\r
desc-a-heavy = { $subject } requiere buen oído, por ejemplo para seguir el ritmo o detectar la dirección del sonido.\r
\r
desc-i-low = { $subject } usa acciones tranquilas y sencillas.\r
desc-i-std = { $subject } usa una velocidad normal y controles habituales.\r
desc-i-heavy = { $subject } exige reflejos rápidos, límites de tiempo estrictos o controles intensos.\r
\r
desc-l-0 = { $subject } no tiene palabras en ningún lugar.\r
desc-l-1 = { $subject } tiene palabras, pero funciona usando solo iconos e imágenes.\r
desc-l-low = { $subject } solo usa palabras sencillas, etiquetas cortas e indicaciones claras.\r
desc-l-std = { $subject } usa lenguaje normal para menús y diálogos cotidianos.\r
desc-l-heavy = { $subject } usa lenguaje exigente, como textos largos, juegos de palabras o habla rápida.\r
\r
assisted-v = Incluye opciones de visión como modos para daltonismo o interfaz redimensionable.\r
assisted-a = Incluye opciones de sonido como subtítulos o controles de volumen separados.\r
assisted-i = Incluye opciones de control como teclas personalizables o modos de asistencia.\r
assisted-l = Incluye opciones de idioma como fuentes para dislexia o lenguaje sencillo.\r
\r
extra-accepted-input = Entrada compatible: { $methods }.\r
extra-or = o\r
extra-no-lang = Sin palabras escritas ni habladas.\r
extra-lang-count = Compatible con { $count } { $count ->\r
    [one] idioma\r
   *[other] idiomas\r
}.\r
extra-lang-list = { $count ->\r
    [one] Idioma compatible\r
   *[other] Idiomas compatibles\r
}: { $list }.\r
\r
# Browse page\r
search-title = Explorar el registro - VAIL\r
search-empty-title = No se encontraron entradas\r
search-empty-body = ¿No encuentras lo que buscas?\r
search-empty-cta = Añádelo tú mismo\r
search-inspect-tag = Inspeccionar etiqueta VAIL\r
search-pagination = Paginación\r
search-prev = Anterior\r
search-next = Siguiente\r
search-page-of = Página { $current } de { $total }\r
search-status = Mostrando { $shown } de { $total } { $total ->\r
    [one] entrada\r
   *[other] entradas\r
}, página { $current } de { $totalPages }.\r
search-status-empty = No se encontraron entradas.\r
\r
# Quiz page\r
quiz-title = Crear una etiqueta VAIL - VAIL\r
quiz-step-status = Paso { $current } de { $total }\r
quiz-cat-heading = ¿Para qué es?\r
quiz-cat-game = Juego\r
quiz-cat-game-desc = Videojuego o juego interactivo\r
quiz-cat-software = Software\r
quiz-cat-software-desc = Aplicación, herramienta o programa\r
quiz-cat-website = Sitio web\r
quiz-cat-website-desc = Página web o tienda en línea\r
quiz-cat-service = Servicio\r
quiz-cat-service-desc = Banca, reservas, viajes o soporte\r
quiz-cat-experience = Experiencia\r
quiz-cat-experience-desc = RV/RA, escape room o museo\r
quiz-cat-thing = Cosa\r
quiz-cat-thing-desc = Dispositivo, máquina de billetes u otra cosa\r
\r
quiz-v-tier-heading = ¿Cuánta vista necesita { $subject-mid }?\r
quiz-v-assisted-heading = ¿Incluye { $subject-mid } opciones de visión?\r
quiz-v-assisted-yes-desc = Modos para daltonismo, interfaz redimensionable, alto contraste o narración de pantalla\r
quiz-v-assisted-no-desc = Sin opciones de visión integradas\r
\r
quiz-a-tier-heading = ¿Cuánto oído necesita { $subject-mid }?\r
quiz-a-assisted-heading = ¿Incluye { $subject-mid } opciones de sonido?\r
quiz-a-assisted-yes-desc = Subtítulos, avisos visuales de sonido o volúmenes separados\r
quiz-a-assisted-no-desc = Sin opciones de sonido integradas\r
\r
quiz-i-tier-heading = ¿Qué tan exigentes son los controles y el ritmo de { $subject-mid }?\r
quiz-i-tier-note = Siempre se necesita entrada, así que \`0\` y \`1\` no aplican.\r
quiz-i-assisted-heading = ¿Incluye { $subject-mid } opciones de control?\r
quiz-i-assisted-yes-desc = Teclas personalizables, alternar en vez de mantener, ajuste de velocidad o ayudas\r
quiz-i-assisted-no-desc = Sin opciones de control integradas\r
quiz-i-methods-heading = ¿Qué dispositivos de entrada funcionan con ello?\r
quiz-i-methods-placeholder = ej. Ratón + Teclado, Táctil\r
quiz-i-methods-group = Opción de entrada { $index }\r
quiz-i-methods-remove = Quitar opción de entrada\r
quiz-i-methods-add = + Añadir otra opción de entrada\r
\r
quiz-l-tier-heading = ¿Qué tan complejo es el idioma en { $subject-mid }?\r
quiz-l-assisted-heading = ¿Incluye { $subject-mid } opciones de idioma?\r
quiz-l-assisted-yes-desc = Fuentes para dislexia, lenguaje sencillo o guías de palabras\r
quiz-l-assisted-no-desc = Sin opciones de idioma integradas\r
quiz-l-count-heading = ¿Cuántos idiomas tiene { $subject-mid }?\r
quiz-l-count-aria = Número de idiomas compatibles\r
quiz-l-count-error = Introduce un número entero de 1 o más.\r
quiz-l-count-note = Se escribe como \`({ $count })\`.\r
quiz-l-codes-heading = ¿Qué { $count ->\r
    [one] idioma\r
   *[other] idiomas\r
} tiene { $subject-mid }?\r
quiz-l-search-placeholder = Buscar idiomas (ej. Español, ja, Inglés)\r
quiz-l-search-aria = Buscar idiomas\r
quiz-l-selected-count = { $selected } / { $total } seleccionados\r
quiz-l-empty = Ningún idioma coincide con "{ $query }".\r
\r
quiz-yes = Sí\r
quiz-no = No\r
quiz-result-heading = Tu etiqueta VAIL está lista\r
quiz-open-explainer = Abrir en el explicador\r
quiz-snippet-url = Enlace del explicador\r
quiz-snippet-tag = Etiqueta sin formato\r
quiz-copy = Copiar\r
quiz-copied = ¡Copiado!\r
quiz-back = Atrás\r
quiz-start-over = Empezar de nuevo\r
quiz-continue = Continuar\r
quiz-finish = Finalizar\r
quiz-add-to-registry = Añadir al registro\r
\r
# Registry item & trait pages\r
item-meta-desc = Etiqueta de accesibilidad VAIL de { $title } ({ $category }): { $vail }.\r
item-edit-entry = Editar en GitHub\r
item-like-this-g = Juegos similares\r
item-like-this-s = Software similar\r
item-like-this-w = Sitios web similares\r
item-like-this-v = Servicios similares\r
item-like-this-e = Experiencias similares\r
item-like-this-t = Cosas similares\r
\r
trait-across-categories = En todas las categorías ({ $count })\r
trait-no-vision = No requiere vista\r
trait-optional-vision = Vista opcional\r
trait-low-vision = Poca exigencia visual\r
trait-assisted-vision = Opciones de visión\r
trait-heavy-vision = Mucha exigencia visual\r
trait-no-audio = No requiere oído\r
trait-optional-audio = Oído opcional\r
trait-low-audio = Poca exigencia auditiva\r
trait-assisted-audio = Opciones de sonido\r
trait-heavy-audio = Mucha exigencia auditiva\r
trait-low-input = Controles sencillos\r
trait-assisted-input = Opciones de control\r
trait-heavy-input = Controles intensos\r
trait-no-language = Sin idioma\r
trait-optional-language = Idioma opcional\r
trait-low-language = Lenguaje sencillo\r
trait-assisted-language = Opciones de idioma\r
trait-heavy-language = Lenguaje exigente\r
\r
# Submit page\r
submit-title = Añadir al registro\r
submit-lead = Añade una línea a registry.csv en GitHub y abre una pull request.\r
submit-open-github = Editar registry.csv en GitHub\r
`;export{e as default};