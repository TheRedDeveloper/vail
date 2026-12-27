# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Ves al contingut principal
nav-primary = Navegació principal
nav-create = Crea
nav-create-aria = Crea una etiqueta VAIL
nav-search = Explora
nav-search-aria = Explora el registre
nav-search-placeholder = Cerca per títol o etiqueta VAIL (p. ex. Celeste, L0, I!*)
nav-a11y-aria = Opcions de visualització i lectura
nav-lang-aria = Idioma: { $name }
opens-new-tab = (s'obre en una pestanya nova)

# Accessibility menu
a11y-menu-title = Visualització i lectura
a11y-theme-label = Tema
a11y-theme-dark = Fosc
a11y-theme-light = Clar
a11y-theme-high-contrast = Contrast alt
a11y-scale-label = Mida del text
a11y-font-label = Tipografia de lectura
a11y-font-default = Per defecte
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Restableix als valors per defecte

# Language menu
lang-menu-title = Idioma
lang-search-placeholder = Cerca idiomes...
lang-search-aria = Cerca idiomes de la interfície
lang-empty = Cap idioma coincident

# Home page
site-description = VAIL és una etiqueta d'accessibilitat curta i fàcil de llegir per a jocs, programari i coses interactives.
home-lead = Una etiqueta d'accessibilitat curta per a jocs, programari i coses interactives. Una etiqueta VAIL mostra què requereix una cosa de la teva vista, oïda, entrada física i llenguatge.
home-example = Exemple:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = fes clic per veure què vol dir o
home-example-aria = Inspecciona l'etiqueta VAIL d'exemple { $tag }
home-browse-tags = explora les etiquetes
home-create-own = crea la teva

home-demands = Exigències
pillar-vision = Vista
pillar-vision-desc = Quanta vista cal, des de jugable sense visió fins a pantalles carregades.
pillar-audio = Oïda
pillar-audio-desc = Quanta oïda cal, des d'ús sense so fins a senyals sonors obligatoris.
pillar-input = Entrada
pillar-input-desc = Com de ràpids o complexos són els controls, i quins dispositius són compatibles.
pillar-language = Llenguatge
pillar-language-desc = Com de complex és el llenguatge i quins idiomes s'inclouen.

home-scale = Escala
tier-0-label = Innecessari
tier-0-symbol-sr = Símbol 0:
tier-0-desc = No cal per a l'experiència completa; no es perd res sense això (p. ex. `A0` en silenci o amb subtítols complets, `L0` sense paraules).
tier-1-label = Opcional
tier-1-symbol-sr = Símbol 1:
tier-1-desc = Afegeix significat, ambient o sensació, però funciona del tot sense això (p. ex. música a `A1`, gràfics a `V1`).
tier-low-label = Baix
tier-low-symbol-sr = Símbol - (guionet):
tier-low-desc = Necessitat molt lleu: interfície gran, ritme tranquil o etiquetes curtes i senzilles.
tier-std-label = Estàndard
tier-std-symbol-sr = Buit (sense símbol):
tier-std-desc = Expectatives quotidianes habituals per a programari o jocs.
tier-heavy-label = Alt
tier-heavy-symbol-sr = Símbol ! (signe d'exclamació):
tier-heavy-desc = Exigència alta: temporitzadors estrictes, senyals sonors obligatoris, interfície minúscula o llenguatge exigent.
tier-assisted-label = Assistit
tier-assisted-symbol-sr = Símbol * (asterisc):
tier-assisted-desc = Afegeix-ho a qualsevol nivell quan s'incloguin opcions d'accessibilitat integrades.

home-devices-title = Codis de dispositius d'entrada
home-devices-note = Junts = I (`mk`), barra = O (`m/t`).
home-lang-codes-title = Codis d'idioma
home-lang-codes-note = Els codis d'idioma de dues lletres segueixen el nivell `L`.
home-lang-code-0 = Sense paraules (sense codi)
home-lang-code-1-3 = Codis units amb `/` (p. ex. `Len/de`)
home-lang-code-4-plus = Recompte total entre parèntesis (p. ex. `L(12)`)

# Input devices
device-m = Ratolí
device-k = Teclat
device-t = Tàctil
device-p = Llapis
device-g = Comandament
device-w = Volant
device-w-full = Volant de curses
device-n = Moviment
device-b = Cos
device-c = Càmera
device-v = Veu
device-s = Polsador
device-s-full = Polsador adaptatiu
device-o = Altres
device-o-full = Altra entrada

# Tag explainer & parser
explainer-no-tag = No s'ha indicat cap etiqueta VAIL
explainer-hint-default = Posa l'etiqueta VAIL després de `#` a l'URL.
explainer-invalid-title = Etiqueta VAIL no vàlida
explainer-expected-format = Format esperat: V[nivell][*]:A[nivell][*]:I[nivell][*][dispositius]:L[nivell][*][idiomes]
explainer-read-overview = Llegeix el resum de VAIL
tag-aria = Etiqueta VAIL { $tag }

error-empty-tag = Etiqueta VAIL buida.
error-slot-count = S'esperaven 4 parts separades per dos punts (V:A:I:L), se n'han trobat { $count }.
error-invalid-input-tier = L'entrada (I) no pot fer servir 0 ni 1; l'entrada sempre és necessària.
error-invalid-syntax = Una o més parts no coincideixen amb el format VAIL.

subject = { $categoryType ->
    [g] Aquest joc
    [s] Aquest programari
    [w] Aquest lloc web
    [v] Aquest servei
    [e] Aquesta experiència
   *[t] Aquesta cosa
}
subject-mid = { $categoryType ->
    [g] aquest joc
    [s] aquest programari
    [w] aquest lloc web
    [v] aquest servei
    [e] aquesta experiència
   *[t] aquesta cosa
}

desc-v-0 = { $subject } no requereix vista en absolut. Les persones cegues poden fer servir i parlar de tot el que conté.
desc-v-1 = { $subject } té elements visuals que afegeixen significat o sensació, però funciona del tot sense vista.
desc-v-low = { $subject } només requereix visió bàsica, amb formes grans, contrast alt i una interfície senzilla.
desc-v-std = { $subject } fa servir visió normal per a menús, text i senyals visuals habituals.
desc-v-heavy = { $subject } té una exigència visual alta, com una interfície minúscula, senyals només amb color o pantalles carregades.

desc-a-0 = { $subject } no requereix so en absolut. Les persones sordes poden fer servir i parlar de tot el que conté.
desc-a-1 = { $subject } té so que afegeix significat o sensació, però funciona del tot sense oïda.
desc-a-low = { $subject } només requereix una percepció bàsica del so.
desc-a-std = { $subject } fa servir oïda normal per a la parla i els senyals sonors habituals.
desc-a-heavy = { $subject } requereix bona oïda, com seguir el ritme o escoltar la direcció del so.

desc-i-low = { $subject } fa servir accions tranquil·les i senzilles.
desc-i-std = { $subject } fa servir un ritme normal i controls quotidians.
desc-i-heavy = { $subject } requereix reaccions ràpides, temporitzadors estrictes o controls intensos.

desc-l-0 = { $subject } no té paraules enlloc.
desc-l-1 = { $subject } té paraules, però funciona només amb icones i imatges.
desc-l-low = { $subject } només fa servir paraules senzilles, etiquetes curtes i indicacions clares.
desc-l-std = { $subject } fa servir llenguatge normal per a menús i diàlegs quotidians.
desc-l-heavy = { $subject } fa servir llenguatge exigent, com textos llargs, jocs de paraules o parla ràpida.

assisted-v = Inclou opcions de visió com modes per a daltonisme o interfície redimensionable.
assisted-a = Inclou opcions de so com subtítols o controls de volum separats.
assisted-i = Inclou opcions d'entrada com dreceres personalitzades o modes d'ajuda.
assisted-l = Inclou opcions de llenguatge com tipografies per a dislèxia o llenguatge planer.

extra-accepted-input = Entrada acceptada: { $methods }.
extra-or = o
extra-no-lang = Sense paraules escrites ni parlades.
extra-lang-count = Admet { $count } { $count ->
    [one] idioma
   *[other] idiomes
}.
extra-lang-list = { $count ->
    [one] Idioma admès
   *[other] Idiomes admesos
}: { $list }.

# Browse page
search-title = Explora el registre - VAIL
search-empty-title = No s'han trobat entrades coincidents
search-empty-body = No trobes el que busques?
search-empty-cta = Afegeix-ho tu mateix
search-inspect-tag = Inspecciona l'etiqueta VAIL
search-pagination = Paginació
search-prev = Anterior
search-next = Següent
search-page-of = Pàgina { $current } de { $total }
search-status = Es { $shown ->
    [one] mostra
   *[other] mostren
} { $shown } de { $total } { $total ->
    [one] entrada
   *[other] entrades
}, pàgina { $current } de { $totalPages }.
search-status-empty = No s'han trobat entrades coincidents.

# Quiz page
quiz-title = Crea una etiqueta VAIL - VAIL
quiz-step-status = Pas { $current } de { $total }
quiz-cat-heading = Per a què és això?
quiz-cat-game = Joc
quiz-cat-game-desc = Videojoc o joc interactiu
quiz-cat-software = Programari
quiz-cat-software-desc = Aplicació, eina o programa
quiz-cat-website = Lloc web
quiz-cat-website-desc = Pàgina web o botiga en línia
quiz-cat-service = Servei
quiz-cat-service-desc = Banca, reserves, viatges o suport
quiz-cat-experience = Experiència
quiz-cat-experience-desc = VR/AR, sala d'escapament o museu
quiz-cat-thing = Cosa
quiz-cat-thing-desc = Dispositiu, màquina de bitllets o altra cosa

quiz-v-tier-heading = Quanta vista requereix { $subject-mid }?
quiz-v-assisted-heading = { $subject-mid } inclou opcions de visió?
quiz-v-assisted-yes-desc = Modes per a daltonisme, interfície redimensionable, contrast alt o lectura de pantalla
quiz-v-assisted-no-desc = Sense opcions de visió integrades

quiz-a-tier-heading = Quanta oïda requereix { $subject-mid }?
quiz-a-assisted-heading = { $subject-mid } inclou opcions de so?
quiz-a-assisted-yes-desc = Subtítols, senyals sonors visuals o controls de volum separats
quiz-a-assisted-no-desc = Sense opcions de so integrades

quiz-i-tier-heading = Com d'exigents són els controls i el ritme per a { $subject-mid }?
quiz-i-tier-note = L'entrada sempre és necessària, així que `0` i `1` no s'apliquen.
quiz-i-assisted-heading = { $subject-mid } inclou opcions d'entrada?
quiz-i-assisted-yes-desc = Dreceres personalitzades, commutació en lloc de mantenir premut, reguladors de velocitat o modes d'ajuda
quiz-i-assisted-no-desc = Sense opcions d'entrada integrades
quiz-i-methods-heading = Quins dispositius d'entrada hi funcionen?
quiz-i-methods-placeholder = p. ex. Ratolí + Teclat, Tàctil
quiz-i-methods-group = Opció d'entrada { $index }
quiz-i-methods-remove = Elimina l'opció d'entrada
quiz-i-methods-add = + Afegeix una altra opció d'entrada

quiz-l-tier-heading = Com de complex és el llenguatge { $categoryType ->
    [g] d'aquest joc
    [s] d'aquest programari
    [w] d'aquest lloc web
    [v] d'aquest servei
    [e] d'aquesta experiència
   *[t] d'aquesta cosa
}?
quiz-l-assisted-heading = { $subject-mid } inclou opcions de llenguatge?
quiz-l-assisted-yes-desc = Tipografies per a dislèxia, llenguatge planer o guies de paraules
quiz-l-assisted-no-desc = Sense opcions de llenguatge integrades
quiz-l-count-heading = Quants idiomes té { $subject-mid }?
quiz-l-count-aria = Nombre d'idiomes admesos
quiz-l-count-error = Introdueix un nombre enter igual o superior a 1.
quiz-l-count-note = S'escriu com a `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Quin idioma
   *[other] Quins idiomes
} té { $subject-mid }?
quiz-l-search-placeholder = Cerca idiomes (p. ex. català, ja, espanyol)
quiz-l-search-aria = Cerca idiomes
quiz-l-selected-count = { $selected } / { $total } seleccionats
quiz-l-empty = Cap idioma coincideix amb "{ $query }".

quiz-yes = Sí
quiz-no = No
quiz-result-heading = La teva etiqueta VAIL és a punt
quiz-open-explainer = Obre a l'explicador
quiz-snippet-url = Enllaç a l'explicador
quiz-snippet-tag = Etiqueta simple
quiz-copy = Copia
quiz-copied = Copiat!
quiz-back = Enrere
quiz-start-over = Torna a començar
quiz-continue = Continua
quiz-finish = Finalitza
quiz-add-to-registry = Afegeix al registre

# Registry item & trait pages
item-meta-desc = Etiqueta d'accessibilitat VAIL de { $title } ({ $category }): { $vail }.
item-edit-entry = Edita a GitHub
item-like-this-g = Jocs similars
item-like-this-s = Programari similar
item-like-this-w = Llocs web similars
item-like-this-v = Serveis similars
item-like-this-e = Experiències similars
item-like-this-t = Coses similars

trait-across-categories = En totes les categories ({ $count })
trait-no-vision = No cal vista
trait-optional-vision = Vista opcional
trait-low-vision = Baixa exigència visual
trait-assisted-vision = Opcions de visió
trait-heavy-vision = Alta exigència visual
trait-no-audio = No cal oïda
trait-optional-audio = Oïda opcional
trait-low-audio = Baixa exigència auditiva
trait-assisted-audio = Opcions de so
trait-heavy-audio = Alta exigència auditiva
trait-low-input = Controls senzills
trait-assisted-input = Opcions d'entrada
trait-heavy-input = Controls intensos
trait-no-language = Sense llenguatge
trait-optional-language = Llenguatge opcional
trait-low-language = Llenguatge bàsic
trait-assisted-language = Opcions de llenguatge
trait-heavy-language = Llenguatge exigent

# Submit page
submit-title = Afegeix al registre
submit-lead = Afegeix una línia a registry.csv a GitHub i obre una pull request.
submit-open-github = Edita registry.csv a GitHub
