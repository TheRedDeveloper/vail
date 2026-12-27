var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Ves al contingut principal\r
nav-primary = Navegació principal\r
nav-create = Crea\r
nav-create-aria = Crea una etiqueta VAIL\r
nav-search = Explora\r
nav-search-aria = Explora el registre\r
nav-search-placeholder = Cerca per títol o etiqueta VAIL (p. ex. Celeste, L0, I!*)\r
nav-a11y-aria = Opcions de visualització i lectura\r
nav-lang-aria = Idioma: { $name }\r
opens-new-tab = (s'obre en una pestanya nova)\r
\r
# Accessibility menu\r
a11y-menu-title = Visualització i lectura\r
a11y-theme-label = Tema\r
a11y-theme-dark = Fosc\r
a11y-theme-light = Clar\r
a11y-theme-high-contrast = Contrast alt\r
a11y-scale-label = Mida del text\r
a11y-font-label = Tipografia de lectura\r
a11y-font-default = Per defecte\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Restableix als valors per defecte\r
\r
# Language menu\r
lang-menu-title = Idioma\r
lang-search-placeholder = Cerca idiomes...\r
lang-search-aria = Cerca idiomes de la interfície\r
lang-empty = Cap idioma coincident\r
\r
# Home page\r
site-description = VAIL és una etiqueta d'accessibilitat curta i fàcil de llegir per a jocs, programari i coses interactives.\r
home-lead = Una etiqueta d'accessibilitat curta per a jocs, programari i coses interactives. Una etiqueta VAIL mostra què requereix una cosa de la teva vista, oïda, entrada física i llenguatge.\r
home-example = Exemple:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = fes clic per veure què vol dir o\r
home-example-aria = Inspecciona l'etiqueta VAIL d'exemple { $tag }\r
home-browse-tags = explora les etiquetes\r
home-create-own = crea la teva\r
\r
home-demands = Exigències\r
pillar-vision = Vista\r
pillar-vision-desc = Quanta vista cal, des de jugable sense visió fins a pantalles carregades.\r
pillar-audio = Oïda\r
pillar-audio-desc = Quanta oïda cal, des d'ús sense so fins a senyals sonors obligatoris.\r
pillar-input = Entrada\r
pillar-input-desc = Com de ràpids o complexos són els controls, i quins dispositius són compatibles.\r
pillar-language = Llenguatge\r
pillar-language-desc = Com de complex és el llenguatge i quins idiomes s'inclouen.\r
\r
home-scale = Escala\r
tier-0-label = Innecessari\r
tier-0-symbol-sr = Símbol 0:\r
tier-0-desc = No cal per a l'experiència completa; no es perd res sense això (p. ex. \`A0\` en silenci o amb subtítols complets, \`L0\` sense paraules).\r
tier-1-label = Opcional\r
tier-1-symbol-sr = Símbol 1:\r
tier-1-desc = Afegeix significat, ambient o sensació, però funciona del tot sense això (p. ex. música a \`A1\`, gràfics a \`V1\`).\r
tier-low-label = Baix\r
tier-low-symbol-sr = Símbol - (guionet):\r
tier-low-desc = Necessitat molt lleu: interfície gran, ritme tranquil o etiquetes curtes i senzilles.\r
tier-std-label = Estàndard\r
tier-std-symbol-sr = Buit (sense símbol):\r
tier-std-desc = Expectatives quotidianes habituals per a programari o jocs.\r
tier-heavy-label = Alt\r
tier-heavy-symbol-sr = Símbol ! (signe d'exclamació):\r
tier-heavy-desc = Exigència alta: temporitzadors estrictes, senyals sonors obligatoris, interfície minúscula o llenguatge exigent.\r
tier-assisted-label = Assistit\r
tier-assisted-symbol-sr = Símbol * (asterisc):\r
tier-assisted-desc = Afegeix-ho a qualsevol nivell quan s'incloguin opcions d'accessibilitat integrades.\r
\r
home-devices-title = Codis de dispositius d'entrada\r
home-devices-note = Junts = I (\`mk\`), barra = O (\`m/t\`).\r
home-lang-codes-title = Codis d'idioma\r
home-lang-codes-note = Els codis d'idioma de dues lletres segueixen el nivell \`L\`.\r
home-lang-code-0 = Sense paraules (sense codi)\r
home-lang-code-1-3 = Codis units amb \`/\` (p. ex. \`Len/de\`)\r
home-lang-code-4-plus = Recompte total entre parèntesis (p. ex. \`L(12)\`)\r
\r
# Input devices\r
device-m = Ratolí\r
device-k = Teclat\r
device-t = Tàctil\r
device-p = Llapis\r
device-g = Comandament\r
device-w = Volant\r
device-w-full = Volant de curses\r
device-n = Moviment\r
device-b = Cos\r
device-c = Càmera\r
device-v = Veu\r
device-s = Polsador\r
device-s-full = Polsador adaptatiu\r
device-o = Altres\r
device-o-full = Altra entrada\r
\r
# Tag explainer & parser\r
explainer-no-tag = No s'ha indicat cap etiqueta VAIL\r
explainer-hint-default = Posa l'etiqueta VAIL després de \`#\` a l'URL.\r
explainer-invalid-title = Etiqueta VAIL no vàlida\r
explainer-expected-format = Format esperat: V[nivell][*]:A[nivell][*]:I[nivell][*][dispositius]:L[nivell][*][idiomes]\r
explainer-read-overview = Llegeix el resum de VAIL\r
tag-aria = Etiqueta VAIL { $tag }\r
\r
error-empty-tag = Etiqueta VAIL buida.\r
error-slot-count = S'esperaven 4 parts separades per dos punts (V:A:I:L), se n'han trobat { $count }.\r
error-invalid-input-tier = L'entrada (I) no pot fer servir 0 ni 1; l'entrada sempre és necessària.\r
error-invalid-syntax = Una o més parts no coincideixen amb el format VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Aquest joc\r
    [s] Aquest programari\r
    [w] Aquest lloc web\r
    [v] Aquest servei\r
    [e] Aquesta experiència\r
   *[t] Aquesta cosa\r
}\r
subject-mid = { $categoryType ->\r
    [g] aquest joc\r
    [s] aquest programari\r
    [w] aquest lloc web\r
    [v] aquest servei\r
    [e] aquesta experiència\r
   *[t] aquesta cosa\r
}\r
\r
desc-v-0 = { $subject } no requereix vista en absolut. Les persones cegues poden fer servir i parlar de tot el que conté.\r
desc-v-1 = { $subject } té elements visuals que afegeixen significat o sensació, però funciona del tot sense vista.\r
desc-v-low = { $subject } només requereix visió bàsica, amb formes grans, contrast alt i una interfície senzilla.\r
desc-v-std = { $subject } fa servir visió normal per a menús, text i senyals visuals habituals.\r
desc-v-heavy = { $subject } té una exigència visual alta, com una interfície minúscula, senyals només amb color o pantalles carregades.\r
\r
desc-a-0 = { $subject } no requereix so en absolut. Les persones sordes poden fer servir i parlar de tot el que conté.\r
desc-a-1 = { $subject } té so que afegeix significat o sensació, però funciona del tot sense oïda.\r
desc-a-low = { $subject } només requereix una percepció bàsica del so.\r
desc-a-std = { $subject } fa servir oïda normal per a la parla i els senyals sonors habituals.\r
desc-a-heavy = { $subject } requereix bona oïda, com seguir el ritme o escoltar la direcció del so.\r
\r
desc-i-low = { $subject } fa servir accions tranquil·les i senzilles.\r
desc-i-std = { $subject } fa servir un ritme normal i controls quotidians.\r
desc-i-heavy = { $subject } requereix reaccions ràpides, temporitzadors estrictes o controls intensos.\r
\r
desc-l-0 = { $subject } no té paraules enlloc.\r
desc-l-1 = { $subject } té paraules, però funciona només amb icones i imatges.\r
desc-l-low = { $subject } només fa servir paraules senzilles, etiquetes curtes i indicacions clares.\r
desc-l-std = { $subject } fa servir llenguatge normal per a menús i diàlegs quotidians.\r
desc-l-heavy = { $subject } fa servir llenguatge exigent, com textos llargs, jocs de paraules o parla ràpida.\r
\r
assisted-v = Inclou opcions de visió com modes per a daltonisme o interfície redimensionable.\r
assisted-a = Inclou opcions de so com subtítols o controls de volum separats.\r
assisted-i = Inclou opcions d'entrada com dreceres personalitzades o modes d'ajuda.\r
assisted-l = Inclou opcions de llenguatge com tipografies per a dislèxia o llenguatge planer.\r
\r
extra-accepted-input = Entrada acceptada: { $methods }.\r
extra-or = o\r
extra-no-lang = Sense paraules escrites ni parlades.\r
extra-lang-count = Admet { $count } { $count ->\r
    [one] idioma\r
   *[other] idiomes\r
}.\r
extra-lang-list = { $count ->\r
    [one] Idioma admès\r
   *[other] Idiomes admesos\r
}: { $list }.\r
\r
# Browse page\r
search-title = Explora el registre - VAIL\r
search-empty-title = No s'han trobat entrades coincidents\r
search-empty-body = No trobes el que busques?\r
search-empty-cta = Afegeix-ho tu mateix\r
search-inspect-tag = Inspecciona l'etiqueta VAIL\r
search-pagination = Paginació\r
search-prev = Anterior\r
search-next = Següent\r
search-page-of = Pàgina { $current } de { $total }\r
search-status = Es { $shown ->\r
    [one] mostra\r
   *[other] mostren\r
} { $shown } de { $total } { $total ->\r
    [one] entrada\r
   *[other] entrades\r
}, pàgina { $current } de { $totalPages }.\r
search-status-empty = No s'han trobat entrades coincidents.\r
\r
# Quiz page\r
quiz-title = Crea una etiqueta VAIL - VAIL\r
quiz-step-status = Pas { $current } de { $total }\r
quiz-cat-heading = Per a què és això?\r
quiz-cat-game = Joc\r
quiz-cat-game-desc = Videojoc o joc interactiu\r
quiz-cat-software = Programari\r
quiz-cat-software-desc = Aplicació, eina o programa\r
quiz-cat-website = Lloc web\r
quiz-cat-website-desc = Pàgina web o botiga en línia\r
quiz-cat-service = Servei\r
quiz-cat-service-desc = Banca, reserves, viatges o suport\r
quiz-cat-experience = Experiència\r
quiz-cat-experience-desc = VR/AR, sala d'escapament o museu\r
quiz-cat-thing = Cosa\r
quiz-cat-thing-desc = Dispositiu, màquina de bitllets o altra cosa\r
\r
quiz-v-tier-heading = Quanta vista requereix { $subject-mid }?\r
quiz-v-assisted-heading = { $subject-mid } inclou opcions de visió?\r
quiz-v-assisted-yes-desc = Modes per a daltonisme, interfície redimensionable, contrast alt o lectura de pantalla\r
quiz-v-assisted-no-desc = Sense opcions de visió integrades\r
\r
quiz-a-tier-heading = Quanta oïda requereix { $subject-mid }?\r
quiz-a-assisted-heading = { $subject-mid } inclou opcions de so?\r
quiz-a-assisted-yes-desc = Subtítols, senyals sonors visuals o controls de volum separats\r
quiz-a-assisted-no-desc = Sense opcions de so integrades\r
\r
quiz-i-tier-heading = Com d'exigents són els controls i el ritme per a { $subject-mid }?\r
quiz-i-tier-note = L'entrada sempre és necessària, així que \`0\` i \`1\` no s'apliquen.\r
quiz-i-assisted-heading = { $subject-mid } inclou opcions d'entrada?\r
quiz-i-assisted-yes-desc = Dreceres personalitzades, commutació en lloc de mantenir premut, reguladors de velocitat o modes d'ajuda\r
quiz-i-assisted-no-desc = Sense opcions d'entrada integrades\r
quiz-i-methods-heading = Quins dispositius d'entrada hi funcionen?\r
quiz-i-methods-placeholder = p. ex. Ratolí + Teclat, Tàctil\r
quiz-i-methods-group = Opció d'entrada { $index }\r
quiz-i-methods-remove = Elimina l'opció d'entrada\r
quiz-i-methods-add = + Afegeix una altra opció d'entrada\r
\r
quiz-l-tier-heading = Com de complex és el llenguatge { $categoryType ->\r
    [g] d'aquest joc\r
    [s] d'aquest programari\r
    [w] d'aquest lloc web\r
    [v] d'aquest servei\r
    [e] d'aquesta experiència\r
   *[t] d'aquesta cosa\r
}?\r
quiz-l-assisted-heading = { $subject-mid } inclou opcions de llenguatge?\r
quiz-l-assisted-yes-desc = Tipografies per a dislèxia, llenguatge planer o guies de paraules\r
quiz-l-assisted-no-desc = Sense opcions de llenguatge integrades\r
quiz-l-count-heading = Quants idiomes té { $subject-mid }?\r
quiz-l-count-aria = Nombre d'idiomes admesos\r
quiz-l-count-error = Introdueix un nombre enter igual o superior a 1.\r
quiz-l-count-note = S'escriu com a \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Quin idioma\r
   *[other] Quins idiomes\r
} té { $subject-mid }?\r
quiz-l-search-placeholder = Cerca idiomes (p. ex. català, ja, espanyol)\r
quiz-l-search-aria = Cerca idiomes\r
quiz-l-selected-count = { $selected } / { $total } seleccionats\r
quiz-l-empty = Cap idioma coincideix amb "{ $query }".\r
\r
quiz-yes = Sí\r
quiz-no = No\r
quiz-result-heading = La teva etiqueta VAIL és a punt\r
quiz-open-explainer = Obre a l'explicador\r
quiz-snippet-url = Enllaç a l'explicador\r
quiz-snippet-tag = Etiqueta simple\r
quiz-copy = Copia\r
quiz-copied = Copiat!\r
quiz-back = Enrere\r
quiz-start-over = Torna a començar\r
quiz-continue = Continua\r
quiz-finish = Finalitza\r
quiz-add-to-registry = Afegeix al registre\r
\r
# Registry item & trait pages\r
item-meta-desc = Etiqueta d'accessibilitat VAIL de { $title } ({ $category }): { $vail }.\r
item-edit-entry = Edita a GitHub\r
item-like-this-g = Jocs similars\r
item-like-this-s = Programari similar\r
item-like-this-w = Llocs web similars\r
item-like-this-v = Serveis similars\r
item-like-this-e = Experiències similars\r
item-like-this-t = Coses similars\r
\r
trait-across-categories = En totes les categories ({ $count })\r
trait-no-vision = No cal vista\r
trait-optional-vision = Vista opcional\r
trait-low-vision = Baixa exigència visual\r
trait-assisted-vision = Opcions de visió\r
trait-heavy-vision = Alta exigència visual\r
trait-no-audio = No cal oïda\r
trait-optional-audio = Oïda opcional\r
trait-low-audio = Baixa exigència auditiva\r
trait-assisted-audio = Opcions de so\r
trait-heavy-audio = Alta exigència auditiva\r
trait-low-input = Controls senzills\r
trait-assisted-input = Opcions d'entrada\r
trait-heavy-input = Controls intensos\r
trait-no-language = Sense llenguatge\r
trait-optional-language = Llenguatge opcional\r
trait-low-language = Llenguatge bàsic\r
trait-assisted-language = Opcions de llenguatge\r
trait-heavy-language = Llenguatge exigent\r
\r
# Submit page\r
submit-title = Afegeix al registre\r
submit-lead = Afegeix una línia a registry.csv a GitHub i obre una pull request.\r
submit-open-github = Edita registry.csv a GitHub\r
`;export{e as default};