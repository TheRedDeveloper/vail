# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Preskoči na glavni sadržaj
nav-primary = Glavna navigacija
nav-create = Stvori
nav-create-aria = Stvori VAIL oznaku
nav-search = Pregledaj
nav-search-aria = Pregledaj registar
nav-search-placeholder = Pretraži po nazivu ili VAIL oznaci (npr. Celeste, L0, I!*)
nav-a11y-aria = Opcije prikaza i čitanja
nav-lang-aria = Jezik: { $name }
opens-new-tab = (otvara se u novoj kartici)

# Accessibility menu
a11y-menu-title = Prikaz i čitanje
a11y-theme-label = Tema
a11y-theme-dark = Tamna
a11y-theme-light = Svijetla
a11y-theme-high-contrast = Visoki kontrast
a11y-scale-label = Veličina teksta
a11y-font-label = Font za čitanje
a11y-font-default = Zadani
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Vrati na zadano

# Language menu
lang-menu-title = Jezik
lang-search-placeholder = Pretraži jezike...
lang-search-aria = Pretraži jezike sučelja
lang-empty = Nema podudarajućih jezika

# Home page
site-description = VAIL je kratka, lako čitljiva oznaka pristupačnosti za igre, softver i interaktivne stvari.
home-lead = Kratka oznaka pristupačnosti za igre, softver i interaktivne stvari. VAIL oznaka pokazuje što nešto traži od tvog vida, sluha, fizičkog unosa i jezika.
home-example = Primjer:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klikni da vidiš što znači ili
home-example-aria = Pregledaj primjer VAIL oznake { $tag }
home-browse-tags = pregledaj oznake
home-create-own = stvori svoju

home-demands = Zahtjevi
pillar-vision = Vid
pillar-vision-desc = Koliko je vida potrebno, od igranja bez vida do pretrpanih zaslona.
pillar-audio = Sluh
pillar-audio-desc = Koliko je sluha potrebno, od korištenja bez zvuka do obaveznih zvučnih signala.
pillar-input = Unos
pillar-input-desc = Koliko su kontrole brze ili složene te koji su uređaji podržani.
pillar-language = Jezik
pillar-language-desc = Koliko je jezik složen i koji su jezici uključeni.

home-scale = Ljestvica
tier-0-label = Nepotrebno
tier-0-symbol-sr = Simbol 0:
tier-0-desc = Nije potrebno za potpuno iskustvo; bez toga se ništa ne gubi (npr. `A0` bez zvuka ili s potpunim titlovima, `L0` bez riječi).
tier-1-label = Neobavezno
tier-1-symbol-sr = Simbol 1:
tier-1-desc = Dodaje značenje, ugođaj ili osjećaj, ali radi u potpunosti i bez toga (npr. glazba u `A1`, vizuali u `V1`).
tier-low-label = Nisko
tier-low-symbol-sr = Simbol - (spojnica):
tier-low-desc = Vrlo blagi zahtjevi: veliko sučelje, opušten tempo ili kratke, jednostavne oznake.
tier-std-label = Standardno
tier-std-symbol-sr = Prazno (bez simbola):
tier-std-desc = Uobičajena svakodnevna očekivanja za softver ili igre.
tier-heavy-label = Visoko
tier-heavy-symbol-sr = Simbol ! (uskličnik):
tier-heavy-desc = Visoki zahtjevi: strogi vremenski rokovi, obavezni zvučni signali, sitno sučelje ili zahtjevan jezik.
tier-assisted-label = Uz podršku
tier-assisted-symbol-sr = Simbol * (zvjezdica):
tier-assisted-desc = Dodaj bilo kojoj razini kada su uključene ugrađene opcije pristupačnosti.

home-devices-title = Kodovi ulaznih uređaja
home-devices-note = Zajedno = I (`mk`), kosa crta = ILI (`m/t`).
home-lang-codes-title = Kodovi jezika
home-lang-codes-note = Dvoslovni kodovi jezika slijede nakon razine `L`.
home-lang-code-0 = Bez riječi (bez koda)
home-lang-code-1-3 = Kodovi spojeni s `/` (npr. `Len/de`)
home-lang-code-4-plus = Ukupan broj u zagradama (npr. `L(12)`)

# Input devices
device-m = Miš
device-k = Tipkovnica
device-t = Dodir
device-p = Olovka
device-g = Kontroler
device-w = Volan
device-w-full = Trkaći volan
device-n = Pokret
device-b = Tijelo
device-c = Kamera
device-v = Glas
device-s = Prekidač
device-s-full = Prilagodljivi prekidač
device-o = Ostalo
device-o-full = Ostali unos

# Tag explainer & parser
explainer-no-tag = Nije zadana VAIL oznaka
explainer-hint-default = Stavi VAIL oznaku nakon `#` u URL-u.
explainer-invalid-title = Nevažeća VAIL oznaka
explainer-expected-format = Očekivani format: V[razina][*]:A[razina][*]:I[razina][*][uređaji]:L[razina][*][jezici]
explainer-read-overview = Pročitaj pregled VAIL-a
tag-aria = VAIL oznaka { $tag }

error-empty-tag = Prazna VAIL oznaka.
error-slot-count = Očekivana 4 dijela odvojena dvotočkama (V:A:I:L), pronađeno { $count }.
error-invalid-input-tier = Unos (I) ne može koristiti 0 ni 1; unos je uvijek potreban.
error-invalid-syntax = Jedan ili više dijelova ne odgovara VAIL formatu.

subject = { $categoryType ->
    [g] Ova igra
    [s] Ovaj softver
    [w] Ova web-stranica
    [v] Ova usluga
    [e] Ovo iskustvo
   *[t] Ova stvar
}
subject-mid = { $categoryType ->
    [g] ova igra
    [s] ovaj softver
    [w] ova web-stranica
    [v] ova usluga
    [e] ovo iskustvo
   *[t] ova stvar
}

desc-v-0 = { $subject } uopće ne zahtijeva vid. Slijepi korisnici mogu koristiti i razgovarati o svemu u { $categoryType ->
    [s] njemu
    [e] njemu
   *[other] njoj
}.
desc-v-1 = { $subject } ima vizuale koji dodaju značenje ili osjećaj, ali radi u potpunosti i bez vida.
desc-v-low = { $subject } zahtijeva samo osnovni vid, s velikim oblicima, visokim kontrastom i jednostavnim sučeljem.
desc-v-std = { $subject } koristi uobičajeni vid za tipične izbornike, tekst i vizualne signale.
desc-v-heavy = { $subject } ima visoke zahtjeve za vid, poput sitnog sučelja, signala samo bojom ili pretrpanih zaslona.

desc-a-0 = { $subject } uopće ne zahtijeva zvuk. Gluhi korisnici mogu koristiti i razgovarati o svemu u { $categoryType ->
    [s] njemu
    [e] njemu
   *[other] njoj
}.
desc-a-1 = { $subject } ima zvuk koji dodaje značenje ili osjećaj, ali radi u potpunosti i bez sluha.
desc-a-low = { $subject } zahtijeva samo osnovno prepoznavanje zvuka.
desc-a-std = { $subject } koristi uobičajeni sluh za tipičan govor i zvučne signale.
desc-a-heavy = { $subject } zahtijeva dobar sluh, poput praćenja ritma ili slušanja smjera zvuka.

desc-i-low = { $subject } koristi mirne, jednostavne radnje.
desc-i-std = { $subject } koristi uobičajenu brzinu i svakodnevne kontrole.
desc-i-heavy = { $subject } zahtijeva brze reakcije, stroge vremenske rokove ili intenzivne kontrole.

desc-l-0 = { $subject } nigdje ne sadrži riječi.
desc-l-1 = { $subject } sadrži riječi, ali radi samo pomoću ikona i slika.
desc-l-low = { $subject } koristi samo jednostavne riječi, kratke oznake i jasne upute.
desc-l-std = { $subject } koristi uobičajeni jezik za svakodnevne izbornike i dijaloge.
desc-l-heavy = { $subject } koristi zahtjevan jezik, poput dugih tekstova, igara riječima ili brzog govora.

assisted-v = Uključuje opcije za vid poput načina za daltoniste ili skalabilnog sučelja.
assisted-a = Uključuje opcije za zvuk poput titlova ili zasebnih klizača glasnoće.
assisted-i = Uključuje opcije unosa poput prilagođenih tipki ili pomoćnih načina.
assisted-l = Uključuje jezične opcije poput fontova prilagođenih disleksiji ili jednostavnog jezika.

extra-accepted-input = Prihvaćeni unos: { $methods }.
extra-or = ili
extra-no-lang = Nema pisanih ni izgovorenih riječi.
extra-lang-count = Podržava { $count } { $count ->
    [one] jezik
    [few] jezika
   *[other] jezika
}.
extra-lang-list = { $count ->
    [one] Podržani jezik
   *[other] Podržani jezici
}: { $list }.

# Browse page
search-title = Pregledaj registar - VAIL
search-empty-title = Nema pronađenih unosa
search-empty-body = Ne možeš pronaći što tražiš?
search-empty-cta = Dodaj sam
search-inspect-tag = Pregledaj VAIL oznaku
search-pagination = Straničenje
search-prev = Prethodna
search-next = Sljedeća
search-page-of = Stranica { $current } od { $total }
search-status = Prikazuje se { $shown } od { $total } { $total ->
    [one] unosa
    [few] unosa
   *[other] unosa
}, stranica { $current } od { $totalPages }.
search-status-empty = Nema pronađenih unosa.

# Quiz page
quiz-title = Stvori VAIL oznaku - VAIL
quiz-step-status = Korak { $current } od { $total }
quiz-cat-heading = Za što je ovo?
quiz-cat-game = Igra
quiz-cat-game-desc = Videoigra ili interaktivna igra
quiz-cat-software = Softver
quiz-cat-software-desc = Aplikacija, alat ili program
quiz-cat-website = Web-stranica
quiz-cat-website-desc = Web-stranica ili internetska trgovina
quiz-cat-service = Usluga
quiz-cat-service-desc = Bankarstvo, rezervacije, putovanja ili podrška
quiz-cat-experience = Iskustvo
quiz-cat-experience-desc = VR/AR, escape room ili muzej
quiz-cat-thing = Stvar
quiz-cat-thing-desc = Uređaj, automat za karte ili druga stvar

quiz-v-tier-heading = Koliko vida zahtijeva { $subject-mid }?
quiz-v-assisted-heading = Uključuje li { $subject-mid } opcije za vid?
quiz-v-assisted-yes-desc = Načini za daltoniste, skalabilno sučelje, visoki kontrast ili čitanje zaslona
quiz-v-assisted-no-desc = Nema ugrađenih opcija za vid

quiz-a-tier-heading = Koliko sluha zahtijeva { $subject-mid }?
quiz-a-assisted-heading = Uključuje li { $subject-mid } opcije za zvuk?
quiz-a-assisted-yes-desc = Titlovi, vizualni zvučni signali ili zasebni klizači glasnoće
quiz-a-assisted-no-desc = Nema ugrađenih opcija za zvuk

quiz-i-tier-heading = Koliko su zahtjevni kontrole i tajming { $categoryType ->
    [g] u ovoj igri
    [s] u ovom softveru
    [w] na ovoj web-stranici
    [v] u ovoj usluzi
    [e] u ovom iskustvu
   *[t] u ovoj stvari
}?
quiz-i-tier-note = Unos je uvijek potreban, pa `0` i `1` ne vrijede.
quiz-i-assisted-heading = Uključuje li { $subject-mid } opcije unosa?
quiz-i-assisted-yes-desc = Prilagođene tipke, prebacivanje umjesto držanja, klizači brzine ili pomoćni načini
quiz-i-assisted-no-desc = Nema ugrađenih opcija unosa
quiz-i-methods-heading = Koji ulazni uređaji rade s { $categoryType ->
    [s] njim
    [e] njim
   *[other] njom
}?
quiz-i-methods-placeholder = npr. Miš + Tipkovnica, Dodir
quiz-i-methods-group = Opcija unosa { $index }
quiz-i-methods-remove = Ukloni opciju unosa
quiz-i-methods-add = + Dodaj drugu opciju unosa

quiz-l-tier-heading = Koliko je složen jezik { $categoryType ->
    [g] u ovoj igri
    [s] u ovom softveru
    [w] na ovoj web-stranici
    [v] u ovoj usluzi
    [e] u ovom iskustvu
   *[t] u ovoj stvari
}?
quiz-l-assisted-heading = Uključuje li { $subject-mid } jezične opcije?
quiz-l-assisted-yes-desc = Fontovi prilagođeni disleksiji, jednostavan jezik ili vodiči za riječi
quiz-l-assisted-no-desc = Nema ugrađenih jezičnih opcija
quiz-l-count-heading = Koliko jezika ima { $subject-mid }?
quiz-l-count-aria = Broj podržanih jezika
quiz-l-count-error = Unesi cijeli broj 1 ili veći.
quiz-l-count-note = Piše se kao `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Koji jezik
   *[other] Koje jezike
} ima { $subject-mid }?
quiz-l-search-placeholder = Pretraži jezike (npr. Hrvatski, ja, Španjolski)
quiz-l-search-aria = Pretraži jezike
quiz-l-selected-count = Odabrano { $selected } / { $total }
quiz-l-empty = Nijedan jezik ne odgovara upitu „{ $query }“.

quiz-yes = Da
quiz-no = Ne
quiz-result-heading = Tvoja VAIL oznaka je spremna
quiz-open-explainer = Otvori u objašnjavaču
quiz-snippet-url = Poveznica na objašnjavač
quiz-snippet-tag = Obična oznaka
quiz-copy = Kopiraj
quiz-copied = Kopirano!
quiz-back = Natrag
quiz-start-over = Počni ispočetka
quiz-continue = Nastavi
quiz-finish = Završi
quiz-add-to-registry = Dodaj u registar

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL oznaka pristupačnosti: { $vail }.
item-edit-entry = Uredi na GitHubu
item-like-this-g = Slične igre
item-like-this-s = Sličan softver
item-like-this-w = Slične web-stranice
item-like-this-v = Slične usluge
item-like-this-e = Slična iskustva
item-like-this-t = Slične stvari

trait-across-categories = Kroz kategorije ({ $count })
trait-no-vision = Vid nije potreban
trait-optional-vision = Neobavezan vid
trait-low-vision = Niski zahtjevi za vid
trait-assisted-vision = Opcije za vid
trait-heavy-vision = Visoki zahtjevi za vid
trait-no-audio = Zvuk nije potreban
trait-optional-audio = Neobavezan sluh
trait-low-audio = Niski zahtjevi za zvuk
trait-assisted-audio = Opcije za zvuk
trait-heavy-audio = Visoki zahtjevi za zvuk
trait-low-input = Niski zahtjevi za unos
trait-assisted-input = Opcije unosa
trait-heavy-input = Visoki zahtjevi za unos
trait-no-language = Bez jezika
trait-optional-language = Neobavezan jezik
trait-low-language = Jednostavan jezik
trait-assisted-language = Jezične opcije
trait-heavy-language = Zahtjevan jezik

# Submit page
submit-title = Dodaj u registar
submit-lead = Dodaj redak u registry.csv na GitHubu i otvori pull request.
submit-open-github = Uredi registry.csv na GitHubu
