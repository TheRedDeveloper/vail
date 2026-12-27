var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Mergi la conținutul principal\r
nav-primary = Navigare principală\r
nav-create = Creează\r
nav-create-aria = Creează etichetă VAIL\r
nav-search = Răsfoiește\r
nav-search-aria = Răsfoiește registrul\r
nav-search-placeholder = Caută după titlu sau etichetă VAIL (ex. Celeste, L0, I!*)\r
nav-a11y-aria = Opțiuni de afișare și citire\r
nav-lang-aria = Limbă: { $name }\r
opens-new-tab = (se deschide într-o filă nouă)\r
\r
# Accessibility menu\r
a11y-menu-title = Afișare și citire\r
a11y-theme-label = Temă\r
a11y-theme-dark = Întunecat\r
a11y-theme-light = Luminos\r
a11y-theme-high-contrast = Contrast ridicat\r
a11y-scale-label = Dimensiune text\r
a11y-font-label = Font pentru citire\r
a11y-font-default = Implicit\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Resetează la valorile implicite\r
\r
# Language menu\r
lang-menu-title = Limbă\r
lang-search-placeholder = Caută limbi...\r
lang-search-aria = Caută limbile interfeței\r
lang-empty = Nicio limbă potrivită\r
\r
# Home page\r
site-description = VAIL este o etichetă de accesibilitate scurtă și ușor de citit pentru jocuri, software și lucruri interactive.\r
home-lead = O etichetă de accesibilitate scurtă pentru jocuri, software și lucruri interactive. O etichetă VAIL arată ce cere ceva de la vederea, auzul, controlul fizic și limba ta.\r
home-example = Exemplu:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = dă clic să vezi ce înseamnă sau\r
home-example-aria = Inspectează eticheta VAIL de exemplu { $tag }\r
home-browse-tags = răsfoiește etichete\r
home-create-own = creează una\r
\r
home-demands = Cerințe\r
pillar-vision = Vedere\r
pillar-vision-desc = Câtă vedere este necesară, de la jucabil fără vedere până la ecrane încărcate.\r
pillar-audio = Auz\r
pillar-audio-desc = Cât auz este necesar, de la utilizabil fără sunet până la indicii sonore obligatorii.\r
pillar-input = Control\r
pillar-input-desc = Cât de rapide sau complexe sunt comenzile, plus dispozitivele compatibile.\r
pillar-language = Limbă\r
pillar-language-desc = Cât de complexă este limba și ce limbi sunt incluse.\r
\r
home-scale = Scară\r
tier-0-label = Nu este necesar\r
tier-0-symbol-sr = Simbol 0:\r
tier-0-desc = Nu este necesar pentru experiența completă; nu se pierde nimic fără el (ex. \`A0\` fără sunet sau complet subtitrat, \`L0\` fără cuvinte).\r
tier-1-label = Opțional\r
tier-1-symbol-sr = Simbol 1:\r
tier-1-desc = Adaugă sens, atmosferă sau senzație, dar funcționează complet și fără el (ex. muzică în \`A1\`, grafică în \`V1\`).\r
tier-low-label = Scăzut\r
tier-low-symbol-sr = Simbol - (cratimă):\r
tier-low-desc = Cerință foarte ușoară: interfață mare, ritm calm sau etichete scurte și simple.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Gol (fără simbol):\r
tier-std-desc = Așteptări obișnuite de zi cu zi pentru software sau jocuri.\r
tier-heavy-label = Ridicat\r
tier-heavy-symbol-sr = Simbol ! (semnul exclamării):\r
tier-heavy-desc = Cerință mare: cronometre stricte, indicii sonore obligatorii, interfață minusculă sau limbă grea.\r
tier-assisted-label = Asistat\r
tier-assisted-symbol-sr = Simbol * (asterisc):\r
tier-assisted-desc = Adaugă la orice nivel când sunt incluse opțiuni de accesibilitate integrate.\r
\r
home-devices-title = Coduri pentru dispozitive de intrare\r
home-devices-note = Împreună = ȘI (\`mk\`), bară = SAU (\`m/t\`).\r
home-lang-codes-title = Coduri de limbă\r
home-lang-codes-note = Codurile de limbă din două litere urmează după nivelul \`L\`.\r
home-lang-code-0 = Fără cuvinte (fără cod)\r
home-lang-code-1-3 = Coduri unite cu \`/\` (ex. \`Len/de\`)\r
home-lang-code-4-plus = Numărul total în paranteze (ex. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mouse\r
device-k = Tastatură\r
device-t = Atingere\r
device-p = Stilou\r
device-g = Controler\r
device-w = Volan\r
device-w-full = Volan de curse\r
device-n = Mișcare\r
device-b = Corp\r
device-c = Cameră\r
device-v = Voce\r
device-s = Comutator\r
device-s-full = Comutator adaptiv\r
device-o = Altele\r
device-o-full = Altă intrare\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nicio etichetă VAIL furnizată\r
explainer-hint-default = Pune eticheta VAIL după \`#\` în URL.\r
explainer-invalid-title = Etichetă VAIL nevalidă\r
explainer-expected-format = Format așteptat: V[nivel][*]:A[nivel][*]:I[nivel][*][dispozitive]:L[nivel][*][limbi]\r
explainer-read-overview = Citește prezentarea VAIL\r
tag-aria = Etichetă VAIL { $tag }\r
\r
error-empty-tag = Etichetă VAIL goală.\r
error-slot-count = Se așteptau 4 părți separate prin două puncte (V:A:I:L), s-au găsit { $count }.\r
error-invalid-input-tier = Intrarea (I) nu poate folosi 0 sau 1; o comandă este întotdeauna necesară.\r
error-invalid-syntax = Una sau mai multe părți nu se potrivesc cu formatul VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Acest joc\r
    [s] Acest software\r
    [w] Acest site\r
    [v] Acest serviciu\r
    [e] Această experiență\r
   *[t] Acest lucru\r
}\r
subject-mid = { $categoryType ->\r
    [g] acest joc\r
    [s] acest software\r
    [w] acest site\r
    [v] acest serviciu\r
    [e] această experiență\r
   *[t] acest lucru\r
}\r
\r
desc-v-0 = { $subject } nu are deloc nevoie de vedere. Persoanele nevăzătoare pot folosi și discuta despre tot ce este în { $categoryType ->\r
    [e] ea\r
   *[other] el\r
}.\r
desc-v-1 = { $subject } are elemente vizuale care adaugă sens sau atmosferă, dar funcționează complet fără vedere.\r
desc-v-low = { $subject } are nevoie doar de vedere de bază, cu forme mari, contrast ridicat și interfață simplă.\r
desc-v-std = { $subject } folosește vedere normală pentru meniuri, texte și indicii vizuale obișnuite.\r
desc-v-heavy = { $subject } are cerințe vizuale ridicate, precum interfață minusculă, indicii doar prin culoare sau ecrane aglomerate.\r
\r
desc-a-0 = { $subject } nu are deloc nevoie de sunet. Persoanele surde pot folosi și discuta despre tot ce este în { $categoryType ->\r
    [e] ea\r
   *[other] el\r
}.\r
desc-a-1 = { $subject } are sunet care adaugă sens sau atmosferă, dar funcționează complet fără auz.\r
desc-a-low = { $subject } are nevoie doar de percepție de bază a sunetului.\r
desc-a-std = { $subject } folosește auz normal pentru vorbire și indicii sonore obișnuite.\r
desc-a-heavy = { $subject } cere un auz bun, cum ar fi ritmul sau distingerea direcției sunetului.\r
\r
desc-i-low = { $subject } folosește acțiuni calme și simple.\r
desc-i-std = { $subject } folosește viteză normală și comenzi obișnuite.\r
desc-i-heavy = { $subject } cere reflexe rapide, cronometre stricte sau comenzi intense.\r
\r
desc-l-0 = { $subject } nu conține cuvinte nicăieri.\r
desc-l-1 = { $subject } conține cuvinte, dar funcționează doar cu pictograme și imagini.\r
desc-l-low = { $subject } folosește doar cuvinte simple, etichete scurte și indicații clare.\r
desc-l-std = { $subject } folosește limbă normală pentru meniuri și dialoguri de zi cu zi.\r
desc-l-heavy = { $subject } folosește limbă dificilă, precum texte lungi, jocuri de cuvinte sau vorbire rapidă.\r
\r
assisted-v = Include opțiuni de vedere precum moduri pentru daltonism sau interfață redimensionabilă.\r
assisted-a = Include opțiuni de sunet precum subtitrări sau controale separate de volum.\r
assisted-i = Include opțiuni de control precum taste personalizabile sau moduri de asistență.\r
assisted-l = Include opțiuni de limbă precum fonturi pentru dislexie sau limbaj simplu.\r
\r
extra-accepted-input = Intrare acceptată: { $methods }.\r
extra-or = sau\r
extra-no-lang = Fără cuvinte scrise sau vorbite.\r
extra-lang-count = Acceptă { $count } { $count ->\r
    [one] limbă\r
    [few] limbi\r
   *[other] de limbi\r
}.\r
extra-lang-list = { $count ->\r
    [one] Limbă compatibilă\r
   *[other] Limbi compatibile\r
}: { $list }.\r
\r
# Browse page\r
search-title = Răsfoiește registrul - VAIL\r
search-empty-title = Nu s-au găsit intrări potrivite\r
search-empty-body = Nu găsești ce ai nevoie?\r
search-empty-cta = Adaugă chiar tu\r
search-inspect-tag = Inspectează eticheta VAIL\r
search-pagination = Paginare\r
search-prev = Înapoi\r
search-next = Înainte\r
search-page-of = Pagina { $current } din { $total }\r
search-status = Se afișează { $shown } din { $total } { $total ->\r
    [one] intrare\r
    [few] intrări\r
   *[other] de intrări\r
}, pagina { $current } din { $totalPages }.\r
search-status-empty = Nu s-au găsit intrări potrivite.\r
\r
# Quiz page\r
quiz-title = Creează o etichetă VAIL - VAIL\r
quiz-step-status = Pasul { $current } din { $total }\r
quiz-cat-heading = Pentru ce este?\r
quiz-cat-game = Joc\r
quiz-cat-game-desc = Joc video sau joc interactiv\r
quiz-cat-software = Software\r
quiz-cat-software-desc = Aplicație, unealtă sau program\r
quiz-cat-website = Site web\r
quiz-cat-website-desc = Pagină web sau magazin online\r
quiz-cat-service = Serviciu\r
quiz-cat-service-desc = Servicii bancare, rezervări, transport sau suport\r
quiz-cat-experience = Experiență\r
quiz-cat-experience-desc = VR/AR, escape room sau muzeu\r
quiz-cat-thing = Lucru\r
quiz-cat-thing-desc = Dispozitiv, automat de bilete sau altceva\r
\r
quiz-v-tier-heading = Câtă vedere necesită { $subject-mid }?\r
quiz-v-assisted-heading = Include { $subject-mid } opțiuni de vedere?\r
quiz-v-assisted-yes-desc = Moduri pentru daltonism, interfață redimensionabilă, contrast ridicat sau citire a ecranului\r
quiz-v-assisted-no-desc = Fără opțiuni de vedere integrate\r
\r
quiz-a-tier-heading = Cât auz necesită { $subject-mid }?\r
quiz-a-assisted-heading = Include { $subject-mid } opțiuni de sunet?\r
quiz-a-assisted-yes-desc = Subtitrări, indicii vizuale pentru sunet sau volume separate\r
quiz-a-assisted-no-desc = Fără opțiuni de sunet integrate\r
\r
quiz-i-tier-heading = Cât de solicitante sunt comenzile și ritmul pentru { $subject-mid }?\r
quiz-i-tier-note = Intrarea este întotdeauna necesară, deci \`0\` și \`1\` nu se aplică.\r
quiz-i-assisted-heading = Include { $subject-mid } opțiuni de control?\r
quiz-i-assisted-yes-desc = Taste personalizabile, comutare în loc de menținere, reglare a vitezei sau moduri de asistență\r
quiz-i-assisted-no-desc = Fără opțiuni de control integrate\r
quiz-i-methods-heading = Ce dispozitive de intrare funcționează?\r
quiz-i-methods-placeholder = ex. Mouse + Tastatură, Atingere\r
quiz-i-methods-group = Opțiune de intrare { $index }\r
quiz-i-methods-remove = Elimină opțiunea de intrare\r
quiz-i-methods-add = + Adaugă altă opțiune de intrare\r
\r
quiz-l-tier-heading = Cât de complexă este limba în { $subject-mid }?\r
quiz-l-assisted-heading = Include { $subject-mid } opțiuni de limbă?\r
quiz-l-assisted-yes-desc = Fonturi pentru dislexie, limbaj simplu sau ghiduri de cuvinte\r
quiz-l-assisted-no-desc = Fără opțiuni de limbă integrate\r
quiz-l-count-heading = Câte limbi are { $subject-mid }?\r
quiz-l-count-aria = Număr de limbi compatibile\r
quiz-l-count-error = Introdu un număr întreg de la 1 în sus.\r
quiz-l-count-note = Se scrie ca \`({ $count })\`.\r
quiz-l-codes-heading = Ce { $count ->\r
    [one] limbă\r
   *[other] limbi\r
} are { $subject-mid }?\r
quiz-l-search-placeholder = Caută limbi (ex. Română, ja, Spaniolă)\r
quiz-l-search-aria = Caută limbi\r
quiz-l-selected-count = { $selected } / { $total } { $selected ->\r
    [one] selectată\r
   *[other] selectate\r
}\r
quiz-l-empty = Nicio limbă nu se potrivește cu „{ $query }”.\r
\r
quiz-yes = Da\r
quiz-no = Nu\r
quiz-result-heading = Eticheta ta VAIL este gata\r
quiz-open-explainer = Deschide în explicator\r
quiz-snippet-url = Link către explicator\r
quiz-snippet-tag = Etichetă simplă\r
quiz-copy = Copiază\r
quiz-copied = Copiat!\r
quiz-back = Înapoi\r
quiz-start-over = Începe din nou\r
quiz-continue = Continuă\r
quiz-finish = Finalizează\r
quiz-add-to-registry = Adaugă în registru\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) – etichetă de accesibilitate VAIL: { $vail }.\r
item-edit-entry = Editează pe GitHub\r
item-like-this-g = Jocuri ca acesta\r
item-like-this-s = Software ca acesta\r
item-like-this-w = Site-uri web ca acesta\r
item-like-this-v = Servicii ca acesta\r
item-like-this-e = Experiențe ca aceasta\r
item-like-this-t = Lucruri ca acesta\r
\r
trait-across-categories = În toate categoriile ({ $count })\r
trait-no-vision = Fără nevoie de vedere\r
trait-optional-vision = Vedere opțională\r
trait-low-vision = Cerințe vizuale reduse\r
trait-assisted-vision = Opțiuni de vedere\r
trait-heavy-vision = Cerințe vizuale ridicate\r
trait-no-audio = Fără nevoie de sunet\r
trait-optional-audio = Auz opțional\r
trait-low-audio = Cerințe reduse de auz\r
trait-assisted-audio = Opțiuni de sunet\r
trait-heavy-audio = Cerințe ridicate de auz\r
trait-low-input = Cerințe reduse de control\r
trait-assisted-input = Opțiuni de control\r
trait-heavy-input = Cerințe ridicate de control\r
trait-no-language = Fără limbă\r
trait-optional-language = Limbă opțională\r
trait-low-language = Limbă de bază\r
trait-assisted-language = Opțiuni de limbă\r
trait-heavy-language = Cerințe ridicate de limbă\r
\r
# Submit page\r
submit-title = Adaugă în registru\r
submit-lead = Adaugă un rând în registry.csv pe GitHub și deschide un pull request.\r
submit-open-github = Editează registry.csv pe GitHub\r
`;export{e as default};