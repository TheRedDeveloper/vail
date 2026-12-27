var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Preskoči na glavni sadržaj\r
nav-primary = Glavna navigacija\r
nav-create = Stvori\r
nav-create-aria = Stvori VAIL oznaku\r
nav-search = Pregledaj\r
nav-search-aria = Pregledaj registar\r
nav-search-placeholder = Pretraži po nazivu ili VAIL oznaci (npr. Celeste, L0, I!*)\r
nav-a11y-aria = Opcije prikaza i čitanja\r
nav-lang-aria = Jezik: { $name }\r
opens-new-tab = (otvara se u novoj kartici)\r
\r
# Accessibility menu\r
a11y-menu-title = Prikaz i čitanje\r
a11y-theme-label = Tema\r
a11y-theme-dark = Tamna\r
a11y-theme-light = Svijetla\r
a11y-theme-high-contrast = Visoki kontrast\r
a11y-scale-label = Veličina teksta\r
a11y-font-label = Font za čitanje\r
a11y-font-default = Zadani\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Vrati na zadano\r
\r
# Language menu\r
lang-menu-title = Jezik\r
lang-search-placeholder = Pretraži jezike...\r
lang-search-aria = Pretraži jezike sučelja\r
lang-empty = Nema podudarajućih jezika\r
\r
# Home page\r
site-description = VAIL je kratka, lako čitljiva oznaka pristupačnosti za igre, softver i interaktivne stvari.\r
home-lead = Kratka oznaka pristupačnosti za igre, softver i interaktivne stvari. VAIL oznaka pokazuje što nešto traži od tvog vida, sluha, fizičkog unosa i jezika.\r
home-example = Primjer:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klikni da vidiš što znači ili\r
home-example-aria = Pregledaj primjer VAIL oznake { $tag }\r
home-browse-tags = pregledaj oznake\r
home-create-own = stvori svoju\r
\r
home-demands = Zahtjevi\r
pillar-vision = Vid\r
pillar-vision-desc = Koliko je vida potrebno, od igranja bez vida do pretrpanih zaslona.\r
pillar-audio = Sluh\r
pillar-audio-desc = Koliko je sluha potrebno, od korištenja bez zvuka do obaveznih zvučnih signala.\r
pillar-input = Unos\r
pillar-input-desc = Koliko su kontrole brze ili složene te koji su uređaji podržani.\r
pillar-language = Jezik\r
pillar-language-desc = Koliko je jezik složen i koji su jezici uključeni.\r
\r
home-scale = Ljestvica\r
tier-0-label = Nepotrebno\r
tier-0-symbol-sr = Simbol 0:\r
tier-0-desc = Nije potrebno za potpuno iskustvo; bez toga se ništa ne gubi (npr. \`A0\` bez zvuka ili s potpunim titlovima, \`L0\` bez riječi).\r
tier-1-label = Neobavezno\r
tier-1-symbol-sr = Simbol 1:\r
tier-1-desc = Dodaje značenje, ugođaj ili osjećaj, ali radi u potpunosti i bez toga (npr. glazba u \`A1\`, vizuali u \`V1\`).\r
tier-low-label = Nisko\r
tier-low-symbol-sr = Simbol - (spojnica):\r
tier-low-desc = Vrlo blagi zahtjevi: veliko sučelje, opušten tempo ili kratke, jednostavne oznake.\r
tier-std-label = Standardno\r
tier-std-symbol-sr = Prazno (bez simbola):\r
tier-std-desc = Uobičajena svakodnevna očekivanja za softver ili igre.\r
tier-heavy-label = Visoko\r
tier-heavy-symbol-sr = Simbol ! (uskličnik):\r
tier-heavy-desc = Visoki zahtjevi: strogi vremenski rokovi, obavezni zvučni signali, sitno sučelje ili zahtjevan jezik.\r
tier-assisted-label = Uz podršku\r
tier-assisted-symbol-sr = Simbol * (zvjezdica):\r
tier-assisted-desc = Dodaj bilo kojoj razini kada su uključene ugrađene opcije pristupačnosti.\r
\r
home-devices-title = Kodovi ulaznih uređaja\r
home-devices-note = Zajedno = I (\`mk\`), kosa crta = ILI (\`m/t\`).\r
home-lang-codes-title = Kodovi jezika\r
home-lang-codes-note = Dvoslovni kodovi jezika slijede nakon razine \`L\`.\r
home-lang-code-0 = Bez riječi (bez koda)\r
home-lang-code-1-3 = Kodovi spojeni s \`/\` (npr. \`Len/de\`)\r
home-lang-code-4-plus = Ukupan broj u zagradama (npr. \`L(12)\`)\r
\r
# Input devices\r
device-m = Miš\r
device-k = Tipkovnica\r
device-t = Dodir\r
device-p = Olovka\r
device-g = Kontroler\r
device-w = Volan\r
device-w-full = Trkaći volan\r
device-n = Pokret\r
device-b = Tijelo\r
device-c = Kamera\r
device-v = Glas\r
device-s = Prekidač\r
device-s-full = Prilagodljivi prekidač\r
device-o = Ostalo\r
device-o-full = Ostali unos\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nije zadana VAIL oznaka\r
explainer-hint-default = Stavi VAIL oznaku nakon \`#\` u URL-u.\r
explainer-invalid-title = Nevažeća VAIL oznaka\r
explainer-expected-format = Očekivani format: V[razina][*]:A[razina][*]:I[razina][*][uređaji]:L[razina][*][jezici]\r
explainer-read-overview = Pročitaj pregled VAIL-a\r
tag-aria = VAIL oznaka { $tag }\r
\r
error-empty-tag = Prazna VAIL oznaka.\r
error-slot-count = Očekivana 4 dijela odvojena dvotočkama (V:A:I:L), pronađeno { $count }.\r
error-invalid-input-tier = Unos (I) ne može koristiti 0 ni 1; unos je uvijek potreban.\r
error-invalid-syntax = Jedan ili više dijelova ne odgovara VAIL formatu.\r
\r
subject = { $categoryType ->\r
    [g] Ova igra\r
    [s] Ovaj softver\r
    [w] Ova web-stranica\r
    [v] Ova usluga\r
    [e] Ovo iskustvo\r
   *[t] Ova stvar\r
}\r
subject-mid = { $categoryType ->\r
    [g] ova igra\r
    [s] ovaj softver\r
    [w] ova web-stranica\r
    [v] ova usluga\r
    [e] ovo iskustvo\r
   *[t] ova stvar\r
}\r
\r
desc-v-0 = { $subject } uopće ne zahtijeva vid. Slijepi korisnici mogu koristiti i razgovarati o svemu u { $categoryType ->\r
    [s] njemu\r
    [e] njemu\r
   *[other] njoj\r
}.\r
desc-v-1 = { $subject } ima vizuale koji dodaju značenje ili osjećaj, ali radi u potpunosti i bez vida.\r
desc-v-low = { $subject } zahtijeva samo osnovni vid, s velikim oblicima, visokim kontrastom i jednostavnim sučeljem.\r
desc-v-std = { $subject } koristi uobičajeni vid za tipične izbornike, tekst i vizualne signale.\r
desc-v-heavy = { $subject } ima visoke zahtjeve za vid, poput sitnog sučelja, signala samo bojom ili pretrpanih zaslona.\r
\r
desc-a-0 = { $subject } uopće ne zahtijeva zvuk. Gluhi korisnici mogu koristiti i razgovarati o svemu u { $categoryType ->\r
    [s] njemu\r
    [e] njemu\r
   *[other] njoj\r
}.\r
desc-a-1 = { $subject } ima zvuk koji dodaje značenje ili osjećaj, ali radi u potpunosti i bez sluha.\r
desc-a-low = { $subject } zahtijeva samo osnovno prepoznavanje zvuka.\r
desc-a-std = { $subject } koristi uobičajeni sluh za tipičan govor i zvučne signale.\r
desc-a-heavy = { $subject } zahtijeva dobar sluh, poput praćenja ritma ili slušanja smjera zvuka.\r
\r
desc-i-low = { $subject } koristi mirne, jednostavne radnje.\r
desc-i-std = { $subject } koristi uobičajenu brzinu i svakodnevne kontrole.\r
desc-i-heavy = { $subject } zahtijeva brze reakcije, stroge vremenske rokove ili intenzivne kontrole.\r
\r
desc-l-0 = { $subject } nigdje ne sadrži riječi.\r
desc-l-1 = { $subject } sadrži riječi, ali radi samo pomoću ikona i slika.\r
desc-l-low = { $subject } koristi samo jednostavne riječi, kratke oznake i jasne upute.\r
desc-l-std = { $subject } koristi uobičajeni jezik za svakodnevne izbornike i dijaloge.\r
desc-l-heavy = { $subject } koristi zahtjevan jezik, poput dugih tekstova, igara riječima ili brzog govora.\r
\r
assisted-v = Uključuje opcije za vid poput načina za daltoniste ili skalabilnog sučelja.\r
assisted-a = Uključuje opcije za zvuk poput titlova ili zasebnih klizača glasnoće.\r
assisted-i = Uključuje opcije unosa poput prilagođenih tipki ili pomoćnih načina.\r
assisted-l = Uključuje jezične opcije poput fontova prilagođenih disleksiji ili jednostavnog jezika.\r
\r
extra-accepted-input = Prihvaćeni unos: { $methods }.\r
extra-or = ili\r
extra-no-lang = Nema pisanih ni izgovorenih riječi.\r
extra-lang-count = Podržava { $count } { $count ->\r
    [one] jezik\r
    [few] jezika\r
   *[other] jezika\r
}.\r
extra-lang-list = { $count ->\r
    [one] Podržani jezik\r
   *[other] Podržani jezici\r
}: { $list }.\r
\r
# Browse page\r
search-title = Pregledaj registar - VAIL\r
search-empty-title = Nema pronađenih unosa\r
search-empty-body = Ne možeš pronaći što tražiš?\r
search-empty-cta = Dodaj sam\r
search-inspect-tag = Pregledaj VAIL oznaku\r
search-pagination = Straničenje\r
search-prev = Prethodna\r
search-next = Sljedeća\r
search-page-of = Stranica { $current } od { $total }\r
search-status = Prikazuje se { $shown } od { $total } { $total ->\r
    [one] unosa\r
    [few] unosa\r
   *[other] unosa\r
}, stranica { $current } od { $totalPages }.\r
search-status-empty = Nema pronađenih unosa.\r
\r
# Quiz page\r
quiz-title = Stvori VAIL oznaku - VAIL\r
quiz-step-status = Korak { $current } od { $total }\r
quiz-cat-heading = Za što je ovo?\r
quiz-cat-game = Igra\r
quiz-cat-game-desc = Videoigra ili interaktivna igra\r
quiz-cat-software = Softver\r
quiz-cat-software-desc = Aplikacija, alat ili program\r
quiz-cat-website = Web-stranica\r
quiz-cat-website-desc = Web-stranica ili internetska trgovina\r
quiz-cat-service = Usluga\r
quiz-cat-service-desc = Bankarstvo, rezervacije, putovanja ili podrška\r
quiz-cat-experience = Iskustvo\r
quiz-cat-experience-desc = VR/AR, escape room ili muzej\r
quiz-cat-thing = Stvar\r
quiz-cat-thing-desc = Uređaj, automat za karte ili druga stvar\r
\r
quiz-v-tier-heading = Koliko vida zahtijeva { $subject-mid }?\r
quiz-v-assisted-heading = Uključuje li { $subject-mid } opcije za vid?\r
quiz-v-assisted-yes-desc = Načini za daltoniste, skalabilno sučelje, visoki kontrast ili čitanje zaslona\r
quiz-v-assisted-no-desc = Nema ugrađenih opcija za vid\r
\r
quiz-a-tier-heading = Koliko sluha zahtijeva { $subject-mid }?\r
quiz-a-assisted-heading = Uključuje li { $subject-mid } opcije za zvuk?\r
quiz-a-assisted-yes-desc = Titlovi, vizualni zvučni signali ili zasebni klizači glasnoće\r
quiz-a-assisted-no-desc = Nema ugrađenih opcija za zvuk\r
\r
quiz-i-tier-heading = Koliko su zahtjevni kontrole i tajming { $categoryType ->\r
    [g] u ovoj igri\r
    [s] u ovom softveru\r
    [w] na ovoj web-stranici\r
    [v] u ovoj usluzi\r
    [e] u ovom iskustvu\r
   *[t] u ovoj stvari\r
}?\r
quiz-i-tier-note = Unos je uvijek potreban, pa \`0\` i \`1\` ne vrijede.\r
quiz-i-assisted-heading = Uključuje li { $subject-mid } opcije unosa?\r
quiz-i-assisted-yes-desc = Prilagođene tipke, prebacivanje umjesto držanja, klizači brzine ili pomoćni načini\r
quiz-i-assisted-no-desc = Nema ugrađenih opcija unosa\r
quiz-i-methods-heading = Koji ulazni uređaji rade s { $categoryType ->\r
    [s] njim\r
    [e] njim\r
   *[other] njom\r
}?\r
quiz-i-methods-placeholder = npr. Miš + Tipkovnica, Dodir\r
quiz-i-methods-group = Opcija unosa { $index }\r
quiz-i-methods-remove = Ukloni opciju unosa\r
quiz-i-methods-add = + Dodaj drugu opciju unosa\r
\r
quiz-l-tier-heading = Koliko je složen jezik { $categoryType ->\r
    [g] u ovoj igri\r
    [s] u ovom softveru\r
    [w] na ovoj web-stranici\r
    [v] u ovoj usluzi\r
    [e] u ovom iskustvu\r
   *[t] u ovoj stvari\r
}?\r
quiz-l-assisted-heading = Uključuje li { $subject-mid } jezične opcije?\r
quiz-l-assisted-yes-desc = Fontovi prilagođeni disleksiji, jednostavan jezik ili vodiči za riječi\r
quiz-l-assisted-no-desc = Nema ugrađenih jezičnih opcija\r
quiz-l-count-heading = Koliko jezika ima { $subject-mid }?\r
quiz-l-count-aria = Broj podržanih jezika\r
quiz-l-count-error = Unesi cijeli broj 1 ili veći.\r
quiz-l-count-note = Piše se kao \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Koji jezik\r
   *[other] Koje jezike\r
} ima { $subject-mid }?\r
quiz-l-search-placeholder = Pretraži jezike (npr. Hrvatski, ja, Španjolski)\r
quiz-l-search-aria = Pretraži jezike\r
quiz-l-selected-count = Odabrano { $selected } / { $total }\r
quiz-l-empty = Nijedan jezik ne odgovara upitu „{ $query }“.\r
\r
quiz-yes = Da\r
quiz-no = Ne\r
quiz-result-heading = Tvoja VAIL oznaka je spremna\r
quiz-open-explainer = Otvori u objašnjavaču\r
quiz-snippet-url = Poveznica na objašnjavač\r
quiz-snippet-tag = Obična oznaka\r
quiz-copy = Kopiraj\r
quiz-copied = Kopirano!\r
quiz-back = Natrag\r
quiz-start-over = Počni ispočetka\r
quiz-continue = Nastavi\r
quiz-finish = Završi\r
quiz-add-to-registry = Dodaj u registar\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL oznaka pristupačnosti: { $vail }.\r
item-edit-entry = Uredi na GitHubu\r
item-like-this-g = Slične igre\r
item-like-this-s = Sličan softver\r
item-like-this-w = Slične web-stranice\r
item-like-this-v = Slične usluge\r
item-like-this-e = Slična iskustva\r
item-like-this-t = Slične stvari\r
\r
trait-across-categories = Kroz kategorije ({ $count })\r
trait-no-vision = Vid nije potreban\r
trait-optional-vision = Neobavezan vid\r
trait-low-vision = Niski zahtjevi za vid\r
trait-assisted-vision = Opcije za vid\r
trait-heavy-vision = Visoki zahtjevi za vid\r
trait-no-audio = Zvuk nije potreban\r
trait-optional-audio = Neobavezan sluh\r
trait-low-audio = Niski zahtjevi za zvuk\r
trait-assisted-audio = Opcije za zvuk\r
trait-heavy-audio = Visoki zahtjevi za zvuk\r
trait-low-input = Niski zahtjevi za unos\r
trait-assisted-input = Opcije unosa\r
trait-heavy-input = Visoki zahtjevi za unos\r
trait-no-language = Bez jezika\r
trait-optional-language = Neobavezan jezik\r
trait-low-language = Jednostavan jezik\r
trait-assisted-language = Jezične opcije\r
trait-heavy-language = Zahtjevan jezik\r
\r
# Submit page\r
submit-title = Dodaj u registar\r
submit-lead = Dodaj redak u registry.csv na GitHubu i otvori pull request.\r
submit-open-github = Uredi registry.csv na GitHubu\r
`;export{e as default};