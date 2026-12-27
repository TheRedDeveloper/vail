# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Ir al contenido principal
nav-primary = Navegación principal
nav-create = Crear
nav-create-aria = Crear etiqueta VAIL
nav-search = Explorar
nav-search-aria = Explorar el registro
nav-search-placeholder = Buscar por título o etiqueta VAIL (ej. Celeste, L0, I!*)
nav-a11y-aria = Opciones de pantalla y lectura
nav-lang-aria = Idioma: { $name }
opens-new-tab = (se abre en una nueva pestaña)

# Accessibility menu
a11y-menu-title = Pantalla y lectura
a11y-theme-label = Tema
a11y-theme-dark = Oscuro
a11y-theme-light = Claro
a11y-theme-high-contrast = Alto contraste
a11y-scale-label = Tamaño del texto
a11y-font-label = Fuente de lectura
a11y-font-default = Predeterminada
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Restablecer valores

# Language menu
lang-menu-title = Idioma
lang-search-placeholder = Buscar idiomas...
lang-search-aria = Buscar idiomas de la interfaz
lang-empty = No hay idiomas que coincidan

# Home page
site-description = VAIL es una etiqueta de accesibilidad corta y fácil de leer para juegos, software y cosas interactivas.
home-lead = Una etiqueta de accesibilidad corta para juegos, software y cosas interactivas. Una etiqueta VAIL muestra lo que algo exige de tu vista, oído, control físico e idioma.
home-example = Ejemplo:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = haz clic para ver qué significa o
home-example-aria = Inspeccionar etiqueta VAIL de ejemplo { $tag }
home-browse-tags = explora etiquetas
home-create-own = crea la tuya

home-demands = Exigencias
pillar-vision = Vista
pillar-vision-desc = Cuánta vista se necesita, desde jugable a ciegas hasta pantallas muy cargadas.
pillar-audio = Oído
pillar-audio-desc = Cuánto oído se necesita, desde usable sin sonido hasta pistas sonoras clave.
pillar-input = Control
pillar-input-desc = Qué tan rápidos o complejos son los controles, más los dispositivos compatibles.
pillar-language = Idioma
pillar-language-desc = Qué tan complejo es el idioma y qué idiomas están incluidos.

home-scale = Escala
tier-0-label = No necesario
tier-0-symbol-sr = Símbolo 0:
tier-0-desc = No hace falta para la experiencia completa; no se pierde nada sin ello (ej. `A0` sin sonido o totalmente subtitulado, `L0` sin palabras).
tier-1-label = Opcional
tier-1-symbol-sr = Símbolo 1:
tier-1-desc = Aporta significado, ambiente o sensación, pero funciona por completo sin ello (ej. música en `A1`, gráficos en `V1`).
tier-low-label = Bajo
tier-low-symbol-sr = Símbolo - (guion):
tier-low-desc = Exigencia muy ligera: interfaz grande, ritmo tranquilo o textos cortos y simples.
tier-std-label = Estándar
tier-std-symbol-sr = Vacío (sin símbolo):
tier-std-desc = Exigencias normales del día a día para software o juegos.
tier-heavy-label = Alto
tier-heavy-symbol-sr = Símbolo ! (signo de exclamación):
tier-heavy-desc = Exigencia alta: límites de tiempo estrictos, pistas de sonido obligatorias, interfaz diminuta o lenguaje complejo.
tier-assisted-label = Asistido
tier-assisted-symbol-sr = Símbolo * (asterisco):
tier-assisted-desc = Añádelo a cualquier nivel cuando incluye opciones de accesibilidad integradas.

home-devices-title = Códigos de dispositivos de entrada
home-devices-note = Juntos = Y (`mk`), barra = O (`m/t`).
home-lang-codes-title = Códigos de idioma
home-lang-codes-note = Los códigos de idioma de dos letras siguen al nivel `L`.
home-lang-code-0 = Sin palabras (sin código)
home-lang-code-1-3 = Códigos unidos con `/` (ej. `Len/de`)
home-lang-code-4-plus = Total entre paréntesis (ej. `L(12)`)

# Input devices
device-m = Ratón
device-k = Teclado
device-t = Táctil
device-p = Lápiz
device-g = Mando
device-w = Volante
device-w-full = Volante de carreras
device-n = Movimiento
device-b = Cuerpo
device-c = Cámara
device-v = Voz
device-s = Pulsador
device-s-full = Pulsador adaptado
device-o = Otro
device-o-full = Otra entrada

# Tag explainer & parser
explainer-no-tag = No se indicó ninguna etiqueta VAIL
explainer-hint-default = Pon la etiqueta VAIL después de `#` en la URL.
explainer-invalid-title = Etiqueta VAIL no válida
explainer-expected-format = Formato esperado: V[nivel][*]:A[nivel][*]:I[nivel][*][dispositivos]:L[nivel][*][idiomas]
explainer-read-overview = Leer el resumen de VAIL
tag-aria = Etiqueta VAIL { $tag }

error-empty-tag = Etiqueta VAIL vacía.
error-slot-count = Se esperaban 4 partes separadas por dos puntos (V:A:I:L), se encontraron { $count }.
error-invalid-input-tier = Entrada (I) no puede usar 0 ni 1; siempre se necesita alguna entrada.
error-invalid-syntax = Una o más partes no coinciden con el formato VAIL.

subject = { $categoryType ->
    [g] Este juego
    [s] Este software
    [w] Este sitio web
    [v] Este servicio
    [e] Esta experiencia
   *[t] Esta cosa
}
subject-mid = { $categoryType ->
    [g] este juego
    [s] este software
    [w] este sitio web
    [v] este servicio
    [e] esta experiencia
   *[t] esta cosa
}

desc-v-0 = { $subject } no necesita nada de vista. Las personas ciegas pueden usar y comentar todo.
desc-v-1 = { $subject } tiene elementos visuales que aportan significado o sensación, pero funciona por completo sin ver.
desc-v-low = { $subject } solo necesita vista básica, con formas grandes, alto contraste e interfaz simple.
desc-v-std = { $subject } usa visión normal para menús, textos y pistas visuales habituales.
desc-v-heavy = { $subject } tiene alta exigencia visual, como interfaz diminuta, pistas solo por color o pantallas muy cargadas.

desc-a-0 = { $subject } no necesita nada de sonido. Las personas sordas pueden usar y comentar todo.
desc-a-1 = { $subject } tiene sonido que aporta significado o sensación, pero funciona por completo sin oír.
desc-a-low = { $subject } solo necesita una percepción básica del sonido.
desc-a-std = { $subject } usa audición normal para diálogos y pistas sonoras habituales.
desc-a-heavy = { $subject } requiere buen oído, por ejemplo para seguir el ritmo o detectar la dirección del sonido.

desc-i-low = { $subject } usa acciones tranquilas y sencillas.
desc-i-std = { $subject } usa una velocidad normal y controles habituales.
desc-i-heavy = { $subject } exige reflejos rápidos, límites de tiempo estrictos o controles intensos.

desc-l-0 = { $subject } no tiene palabras en ningún lugar.
desc-l-1 = { $subject } tiene palabras, pero funciona usando solo iconos e imágenes.
desc-l-low = { $subject } solo usa palabras sencillas, etiquetas cortas e indicaciones claras.
desc-l-std = { $subject } usa lenguaje normal para menús y diálogos cotidianos.
desc-l-heavy = { $subject } usa lenguaje exigente, como textos largos, juegos de palabras o habla rápida.

assisted-v = Incluye opciones de visión como modos para daltonismo o interfaz redimensionable.
assisted-a = Incluye opciones de sonido como subtítulos o controles de volumen separados.
assisted-i = Incluye opciones de control como teclas personalizables o modos de asistencia.
assisted-l = Incluye opciones de idioma como fuentes para dislexia o lenguaje sencillo.

extra-accepted-input = Entrada compatible: { $methods }.
extra-or = o
extra-no-lang = Sin palabras escritas ni habladas.
extra-lang-count = Compatible con { $count } { $count ->
    [one] idioma
   *[other] idiomas
}.
extra-lang-list = { $count ->
    [one] Idioma compatible
   *[other] Idiomas compatibles
}: { $list }.

# Browse page
search-title = Explorar el registro - VAIL
search-empty-title = No se encontraron entradas
search-empty-body = ¿No encuentras lo que buscas?
search-empty-cta = Añádelo tú mismo
search-inspect-tag = Inspeccionar etiqueta VAIL
search-pagination = Paginación
search-prev = Anterior
search-next = Siguiente
search-page-of = Página { $current } de { $total }
search-status = Mostrando { $shown } de { $total } { $total ->
    [one] entrada
   *[other] entradas
}, página { $current } de { $totalPages }.
search-status-empty = No se encontraron entradas.

# Quiz page
quiz-title = Crear una etiqueta VAIL - VAIL
quiz-step-status = Paso { $current } de { $total }
quiz-cat-heading = ¿Para qué es?
quiz-cat-game = Juego
quiz-cat-game-desc = Videojuego o juego interactivo
quiz-cat-software = Software
quiz-cat-software-desc = Aplicación, herramienta o programa
quiz-cat-website = Sitio web
quiz-cat-website-desc = Página web o tienda en línea
quiz-cat-service = Servicio
quiz-cat-service-desc = Banca, reservas, viajes o soporte
quiz-cat-experience = Experiencia
quiz-cat-experience-desc = RV/RA, escape room o museo
quiz-cat-thing = Cosa
quiz-cat-thing-desc = Dispositivo, máquina de billetes u otra cosa

quiz-v-tier-heading = ¿Cuánta vista necesita { $subject-mid }?
quiz-v-assisted-heading = ¿Incluye { $subject-mid } opciones de visión?
quiz-v-assisted-yes-desc = Modos para daltonismo, interfaz redimensionable, alto contraste o narración de pantalla
quiz-v-assisted-no-desc = Sin opciones de visión integradas

quiz-a-tier-heading = ¿Cuánto oído necesita { $subject-mid }?
quiz-a-assisted-heading = ¿Incluye { $subject-mid } opciones de sonido?
quiz-a-assisted-yes-desc = Subtítulos, avisos visuales de sonido o volúmenes separados
quiz-a-assisted-no-desc = Sin opciones de sonido integradas

quiz-i-tier-heading = ¿Qué tan exigentes son los controles y el ritmo de { $subject-mid }?
quiz-i-tier-note = Siempre se necesita entrada, así que `0` y `1` no aplican.
quiz-i-assisted-heading = ¿Incluye { $subject-mid } opciones de control?
quiz-i-assisted-yes-desc = Teclas personalizables, alternar en vez de mantener, ajuste de velocidad o ayudas
quiz-i-assisted-no-desc = Sin opciones de control integradas
quiz-i-methods-heading = ¿Qué dispositivos de entrada funcionan con ello?
quiz-i-methods-placeholder = ej. Ratón + Teclado, Táctil
quiz-i-methods-group = Opción de entrada { $index }
quiz-i-methods-remove = Quitar opción de entrada
quiz-i-methods-add = + Añadir otra opción de entrada

quiz-l-tier-heading = ¿Qué tan complejo es el idioma en { $subject-mid }?
quiz-l-assisted-heading = ¿Incluye { $subject-mid } opciones de idioma?
quiz-l-assisted-yes-desc = Fuentes para dislexia, lenguaje sencillo o guías de palabras
quiz-l-assisted-no-desc = Sin opciones de idioma integradas
quiz-l-count-heading = ¿Cuántos idiomas tiene { $subject-mid }?
quiz-l-count-aria = Número de idiomas compatibles
quiz-l-count-error = Introduce un número entero de 1 o más.
quiz-l-count-note = Se escribe como `({ $count })`.
quiz-l-codes-heading = ¿Qué { $count ->
    [one] idioma
   *[other] idiomas
} tiene { $subject-mid }?
quiz-l-search-placeholder = Buscar idiomas (ej. Español, ja, Inglés)
quiz-l-search-aria = Buscar idiomas
quiz-l-selected-count = { $selected } / { $total } seleccionados
quiz-l-empty = Ningún idioma coincide con "{ $query }".

quiz-yes = Sí
quiz-no = No
quiz-result-heading = Tu etiqueta VAIL está lista
quiz-open-explainer = Abrir en el explicador
quiz-snippet-url = Enlace del explicador
quiz-snippet-tag = Etiqueta sin formato
quiz-copy = Copiar
quiz-copied = ¡Copiado!
quiz-back = Atrás
quiz-start-over = Empezar de nuevo
quiz-continue = Continuar
quiz-finish = Finalizar
quiz-add-to-registry = Añadir al registro

# Registry item & trait pages
item-meta-desc = Etiqueta de accesibilidad VAIL de { $title } ({ $category }): { $vail }.
item-edit-entry = Editar en GitHub
item-like-this-g = Juegos similares
item-like-this-s = Software similar
item-like-this-w = Sitios web similares
item-like-this-v = Servicios similares
item-like-this-e = Experiencias similares
item-like-this-t = Cosas similares

trait-across-categories = En todas las categorías ({ $count })
trait-no-vision = No requiere vista
trait-optional-vision = Vista opcional
trait-low-vision = Poca exigencia visual
trait-assisted-vision = Opciones de visión
trait-heavy-vision = Mucha exigencia visual
trait-no-audio = No requiere oído
trait-optional-audio = Oído opcional
trait-low-audio = Poca exigencia auditiva
trait-assisted-audio = Opciones de sonido
trait-heavy-audio = Mucha exigencia auditiva
trait-low-input = Controles sencillos
trait-assisted-input = Opciones de control
trait-heavy-input = Controles intensos
trait-no-language = Sin idioma
trait-optional-language = Idioma opcional
trait-low-language = Lenguaje sencillo
trait-assisted-language = Opciones de idioma
trait-heavy-language = Lenguaje exigente

# Submit page
submit-title = Añadir al registro
submit-lead = Añade una línea a registry.csv en GitHub y abre una pull request.
submit-open-github = Editar registry.csv en GitHub
