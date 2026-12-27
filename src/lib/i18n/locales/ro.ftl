# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Mergi la conținutul principal
nav-primary = Navigare principală
nav-create = Creează
nav-create-aria = Creează etichetă VAIL
nav-search = Răsfoiește
nav-search-aria = Răsfoiește registrul
nav-search-placeholder = Caută după titlu sau etichetă VAIL (ex. Celeste, L0, I!*)
nav-a11y-aria = Opțiuni de afișare și citire
nav-lang-aria = Limbă: { $name }
opens-new-tab = (se deschide într-o filă nouă)

# Accessibility menu
a11y-menu-title = Afișare și citire
a11y-theme-label = Temă
a11y-theme-dark = Întunecat
a11y-theme-light = Luminos
a11y-theme-high-contrast = Contrast ridicat
a11y-scale-label = Dimensiune text
a11y-font-label = Font pentru citire
a11y-font-default = Implicit
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Resetează la valorile implicite

# Language menu
lang-menu-title = Limbă
lang-search-placeholder = Caută limbi...
lang-search-aria = Caută limbile interfeței
lang-empty = Nicio limbă potrivită

# Home page
site-description = VAIL este o etichetă de accesibilitate scurtă și ușor de citit pentru jocuri, software și lucruri interactive.
home-lead = O etichetă de accesibilitate scurtă pentru jocuri, software și lucruri interactive. O etichetă VAIL arată ce cere ceva de la vederea, auzul, controlul fizic și limba ta.
home-example = Exemplu:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = dă clic să vezi ce înseamnă sau
home-example-aria = Inspectează eticheta VAIL de exemplu { $tag }
home-browse-tags = răsfoiește etichete
home-create-own = creează una

home-demands = Cerințe
pillar-vision = Vedere
pillar-vision-desc = Câtă vedere este necesară, de la jucabil fără vedere până la ecrane încărcate.
pillar-audio = Auz
pillar-audio-desc = Cât auz este necesar, de la utilizabil fără sunet până la indicii sonore obligatorii.
pillar-input = Control
pillar-input-desc = Cât de rapide sau complexe sunt comenzile, plus dispozitivele compatibile.
pillar-language = Limbă
pillar-language-desc = Cât de complexă este limba și ce limbi sunt incluse.

home-scale = Scară
tier-0-label = Nu este necesar
tier-0-symbol-sr = Simbol 0:
tier-0-desc = Nu este necesar pentru experiența completă; nu se pierde nimic fără el (ex. `A0` fără sunet sau complet subtitrat, `L0` fără cuvinte).
tier-1-label = Opțional
tier-1-symbol-sr = Simbol 1:
tier-1-desc = Adaugă sens, atmosferă sau senzație, dar funcționează complet și fără el (ex. muzică în `A1`, grafică în `V1`).
tier-low-label = Scăzut
tier-low-symbol-sr = Simbol - (cratimă):
tier-low-desc = Cerință foarte ușoară: interfață mare, ritm calm sau etichete scurte și simple.
tier-std-label = Standard
tier-std-symbol-sr = Gol (fără simbol):
tier-std-desc = Așteptări obișnuite de zi cu zi pentru software sau jocuri.
tier-heavy-label = Ridicat
tier-heavy-symbol-sr = Simbol ! (semnul exclamării):
tier-heavy-desc = Cerință mare: cronometre stricte, indicii sonore obligatorii, interfață minusculă sau limbă grea.
tier-assisted-label = Asistat
tier-assisted-symbol-sr = Simbol * (asterisc):
tier-assisted-desc = Adaugă la orice nivel când sunt incluse opțiuni de accesibilitate integrate.

home-devices-title = Coduri pentru dispozitive de intrare
home-devices-note = Împreună = ȘI (`mk`), bară = SAU (`m/t`).
home-lang-codes-title = Coduri de limbă
home-lang-codes-note = Codurile de limbă din două litere urmează după nivelul `L`.
home-lang-code-0 = Fără cuvinte (fără cod)
home-lang-code-1-3 = Coduri unite cu `/` (ex. `Len/de`)
home-lang-code-4-plus = Numărul total în paranteze (ex. `L(12)`)

# Input devices
device-m = Mouse
device-k = Tastatură
device-t = Atingere
device-p = Stilou
device-g = Controler
device-w = Volan
device-w-full = Volan de curse
device-n = Mișcare
device-b = Corp
device-c = Cameră
device-v = Voce
device-s = Comutator
device-s-full = Comutator adaptiv
device-o = Altele
device-o-full = Altă intrare

# Tag explainer & parser
explainer-no-tag = Nicio etichetă VAIL furnizată
explainer-hint-default = Pune eticheta VAIL după `#` în URL.
explainer-invalid-title = Etichetă VAIL nevalidă
explainer-expected-format = Format așteptat: V[nivel][*]:A[nivel][*]:I[nivel][*][dispozitive]:L[nivel][*][limbi]
explainer-read-overview = Citește prezentarea VAIL
tag-aria = Etichetă VAIL { $tag }

error-empty-tag = Etichetă VAIL goală.
error-slot-count = Se așteptau 4 părți separate prin două puncte (V:A:I:L), s-au găsit { $count }.
error-invalid-input-tier = Intrarea (I) nu poate folosi 0 sau 1; o comandă este întotdeauna necesară.
error-invalid-syntax = Una sau mai multe părți nu se potrivesc cu formatul VAIL.

subject = { $categoryType ->
    [g] Acest joc
    [s] Acest software
    [w] Acest site
    [v] Acest serviciu
    [e] Această experiență
   *[t] Acest lucru
}
subject-mid = { $categoryType ->
    [g] acest joc
    [s] acest software
    [w] acest site
    [v] acest serviciu
    [e] această experiență
   *[t] acest lucru
}

desc-v-0 = { $subject } nu are deloc nevoie de vedere. Persoanele nevăzătoare pot folosi și discuta despre tot ce este în { $categoryType ->
    [e] ea
   *[other] el
}.
desc-v-1 = { $subject } are elemente vizuale care adaugă sens sau atmosferă, dar funcționează complet fără vedere.
desc-v-low = { $subject } are nevoie doar de vedere de bază, cu forme mari, contrast ridicat și interfață simplă.
desc-v-std = { $subject } folosește vedere normală pentru meniuri, texte și indicii vizuale obișnuite.
desc-v-heavy = { $subject } are cerințe vizuale ridicate, precum interfață minusculă, indicii doar prin culoare sau ecrane aglomerate.

desc-a-0 = { $subject } nu are deloc nevoie de sunet. Persoanele surde pot folosi și discuta despre tot ce este în { $categoryType ->
    [e] ea
   *[other] el
}.
desc-a-1 = { $subject } are sunet care adaugă sens sau atmosferă, dar funcționează complet fără auz.
desc-a-low = { $subject } are nevoie doar de percepție de bază a sunetului.
desc-a-std = { $subject } folosește auz normal pentru vorbire și indicii sonore obișnuite.
desc-a-heavy = { $subject } cere un auz bun, cum ar fi ritmul sau distingerea direcției sunetului.

desc-i-low = { $subject } folosește acțiuni calme și simple.
desc-i-std = { $subject } folosește viteză normală și comenzi obișnuite.
desc-i-heavy = { $subject } cere reflexe rapide, cronometre stricte sau comenzi intense.

desc-l-0 = { $subject } nu conține cuvinte nicăieri.
desc-l-1 = { $subject } conține cuvinte, dar funcționează doar cu pictograme și imagini.
desc-l-low = { $subject } folosește doar cuvinte simple, etichete scurte și indicații clare.
desc-l-std = { $subject } folosește limbă normală pentru meniuri și dialoguri de zi cu zi.
desc-l-heavy = { $subject } folosește limbă dificilă, precum texte lungi, jocuri de cuvinte sau vorbire rapidă.

assisted-v = Include opțiuni de vedere precum moduri pentru daltonism sau interfață redimensionabilă.
assisted-a = Include opțiuni de sunet precum subtitrări sau controale separate de volum.
assisted-i = Include opțiuni de control precum taste personalizabile sau moduri de asistență.
assisted-l = Include opțiuni de limbă precum fonturi pentru dislexie sau limbaj simplu.

extra-accepted-input = Intrare acceptată: { $methods }.
extra-or = sau
extra-no-lang = Fără cuvinte scrise sau vorbite.
extra-lang-count = Acceptă { $count } { $count ->
    [one] limbă
    [few] limbi
   *[other] de limbi
}.
extra-lang-list = { $count ->
    [one] Limbă compatibilă
   *[other] Limbi compatibile
}: { $list }.

# Browse page
search-title = Răsfoiește registrul - VAIL
search-empty-title = Nu s-au găsit intrări potrivite
search-empty-body = Nu găsești ce ai nevoie?
search-empty-cta = Adaugă chiar tu
search-inspect-tag = Inspectează eticheta VAIL
search-pagination = Paginare
search-prev = Înapoi
search-next = Înainte
search-page-of = Pagina { $current } din { $total }
search-status = Se afișează { $shown } din { $total } { $total ->
    [one] intrare
    [few] intrări
   *[other] de intrări
}, pagina { $current } din { $totalPages }.
search-status-empty = Nu s-au găsit intrări potrivite.

# Quiz page
quiz-title = Creează o etichetă VAIL - VAIL
quiz-step-status = Pasul { $current } din { $total }
quiz-cat-heading = Pentru ce este?
quiz-cat-game = Joc
quiz-cat-game-desc = Joc video sau joc interactiv
quiz-cat-software = Software
quiz-cat-software-desc = Aplicație, unealtă sau program
quiz-cat-website = Site web
quiz-cat-website-desc = Pagină web sau magazin online
quiz-cat-service = Serviciu
quiz-cat-service-desc = Servicii bancare, rezervări, transport sau suport
quiz-cat-experience = Experiență
quiz-cat-experience-desc = VR/AR, escape room sau muzeu
quiz-cat-thing = Lucru
quiz-cat-thing-desc = Dispozitiv, automat de bilete sau altceva

quiz-v-tier-heading = Câtă vedere necesită { $subject-mid }?
quiz-v-assisted-heading = Include { $subject-mid } opțiuni de vedere?
quiz-v-assisted-yes-desc = Moduri pentru daltonism, interfață redimensionabilă, contrast ridicat sau citire a ecranului
quiz-v-assisted-no-desc = Fără opțiuni de vedere integrate

quiz-a-tier-heading = Cât auz necesită { $subject-mid }?
quiz-a-assisted-heading = Include { $subject-mid } opțiuni de sunet?
quiz-a-assisted-yes-desc = Subtitrări, indicii vizuale pentru sunet sau volume separate
quiz-a-assisted-no-desc = Fără opțiuni de sunet integrate

quiz-i-tier-heading = Cât de solicitante sunt comenzile și ritmul pentru { $subject-mid }?
quiz-i-tier-note = Intrarea este întotdeauna necesară, deci `0` și `1` nu se aplică.
quiz-i-assisted-heading = Include { $subject-mid } opțiuni de control?
quiz-i-assisted-yes-desc = Taste personalizabile, comutare în loc de menținere, reglare a vitezei sau moduri de asistență
quiz-i-assisted-no-desc = Fără opțiuni de control integrate
quiz-i-methods-heading = Ce dispozitive de intrare funcționează?
quiz-i-methods-placeholder = ex. Mouse + Tastatură, Atingere
quiz-i-methods-group = Opțiune de intrare { $index }
quiz-i-methods-remove = Elimină opțiunea de intrare
quiz-i-methods-add = + Adaugă altă opțiune de intrare

quiz-l-tier-heading = Cât de complexă este limba în { $subject-mid }?
quiz-l-assisted-heading = Include { $subject-mid } opțiuni de limbă?
quiz-l-assisted-yes-desc = Fonturi pentru dislexie, limbaj simplu sau ghiduri de cuvinte
quiz-l-assisted-no-desc = Fără opțiuni de limbă integrate
quiz-l-count-heading = Câte limbi are { $subject-mid }?
quiz-l-count-aria = Număr de limbi compatibile
quiz-l-count-error = Introdu un număr întreg de la 1 în sus.
quiz-l-count-note = Se scrie ca `({ $count })`.
quiz-l-codes-heading = Ce { $count ->
    [one] limbă
   *[other] limbi
} are { $subject-mid }?
quiz-l-search-placeholder = Caută limbi (ex. Română, ja, Spaniolă)
quiz-l-search-aria = Caută limbi
quiz-l-selected-count = { $selected } / { $total } { $selected ->
    [one] selectată
   *[other] selectate
}
quiz-l-empty = Nicio limbă nu se potrivește cu „{ $query }”.

quiz-yes = Da
quiz-no = Nu
quiz-result-heading = Eticheta ta VAIL este gata
quiz-open-explainer = Deschide în explicator
quiz-snippet-url = Link către explicator
quiz-snippet-tag = Etichetă simplă
quiz-copy = Copiază
quiz-copied = Copiat!
quiz-back = Înapoi
quiz-start-over = Începe din nou
quiz-continue = Continuă
quiz-finish = Finalizează
quiz-add-to-registry = Adaugă în registru

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) – etichetă de accesibilitate VAIL: { $vail }.
item-edit-entry = Editează pe GitHub
item-like-this-g = Jocuri ca acesta
item-like-this-s = Software ca acesta
item-like-this-w = Site-uri web ca acesta
item-like-this-v = Servicii ca acesta
item-like-this-e = Experiențe ca aceasta
item-like-this-t = Lucruri ca acesta

trait-across-categories = În toate categoriile ({ $count })
trait-no-vision = Fără nevoie de vedere
trait-optional-vision = Vedere opțională
trait-low-vision = Cerințe vizuale reduse
trait-assisted-vision = Opțiuni de vedere
trait-heavy-vision = Cerințe vizuale ridicate
trait-no-audio = Fără nevoie de sunet
trait-optional-audio = Auz opțional
trait-low-audio = Cerințe reduse de auz
trait-assisted-audio = Opțiuni de sunet
trait-heavy-audio = Cerințe ridicate de auz
trait-low-input = Cerințe reduse de control
trait-assisted-input = Opțiuni de control
trait-heavy-input = Cerințe ridicate de control
trait-no-language = Fără limbă
trait-optional-language = Limbă opțională
trait-low-language = Limbă de bază
trait-assisted-language = Opțiuni de limbă
trait-heavy-language = Cerințe ridicate de limbă

# Submit page
submit-title = Adaugă în registru
submit-lead = Adaugă un rând în registry.csv pe GitHub și deschide un pull request.
submit-open-github = Editează registry.csv pe GitHub
