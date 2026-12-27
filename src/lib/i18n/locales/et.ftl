# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Liigu põhisisu juurde
nav-primary = Põhinavigatsioon
nav-create = Loo
nav-create-aria = Loo VAIL-silt
nav-search = Sirvi
nav-search-aria = Sirvi registrit
nav-search-placeholder = Otsi pealkirja või VAIL-sildi järgi (nt Celeste, L0, I!*)
nav-a11y-aria = Kuva- ja lugemisvalikud
nav-lang-aria = Keel: { $name }
opens-new-tab = (avaneb uuel vahekaardil)

# Accessibility menu
a11y-menu-title = Kuva ja lugemine
a11y-theme-label = Teema
a11y-theme-dark = Tume
a11y-theme-light = Hele
a11y-theme-high-contrast = Kõrge kontrastsus
a11y-scale-label = Teksti suurus
a11y-font-label = Lugemisfont
a11y-font-default = Vaikimisi
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Lähtesta vaikeväärtused

# Language menu
lang-menu-title = Keel
lang-search-placeholder = Otsi keeli...
lang-search-aria = Otsi liidese keeli
lang-empty = Sobivaid keeli ei leitud

# Home page
site-description = VAIL on lühike ja kergesti loetav ligipääsetavuse silt mängudele, tarkvarale ja interaktiivsetele asjadele.
home-lead = Lühike ligipääsetavuse silt mängudele, tarkvarale ja interaktiivsetele asjadele. VAIL-silt näitab, mida miski nõuab sinu nägemiselt, kuulmiselt, füüsiliselt sisendilt ja keeleoskuselt.
home-example = Näide:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klõpsa, et näha, mida see tähendab, või
home-example-aria = Uuri näidis-VAIL-silti { $tag }
home-browse-tags = sirvi silte
home-create-own = loo oma

home-demands = Nõuded
pillar-vision = Nägemine
pillar-vision-desc = Kui palju nägemist on vaja – alates pimesi mängitavast kuni kirevate ekraanideni.
pillar-audio = Kuulmine
pillar-audio-desc = Kui palju kuulmist on vaja – alates hääletust kasutusest kuni vajalike helisignaalideni.
pillar-input = Sisend
pillar-input-desc = Kui kiired või keerulised on juhtnupud ning millised seadmed on toetatud.
pillar-language = Keel
pillar-language-desc = Kui keeruline on keel ja millised keeled on kaasas.

home-scale = Skaala
tier-0-label = Pole vajalik
tier-0-symbol-sr = Sümbol 0:
tier-0-desc = Täieliku kogemuse jaoks pole vaja; ilma selleta ei lähe midagi kaduma (nt `A0` hääletu või täielike subtiitritega, `L0` sõnadeta).
tier-1-label = Valikuline
tier-1-symbol-sr = Sümbol 1:
tier-1-desc = Lisab tähendust, meeleolu või tunnetust, kuid töötab täielikult ka ilma selleta (nt muusika tasemel `A1`, visuaalid tasemel `V1`).
tier-low-label = Madal
tier-low-symbol-sr = Sümbol - (sidekriips):
tier-low-desc = Väga väike nõue: suur kasutajaliides, rahulik tempo või lühikesed lihtsad sildid.
tier-std-label = Tavaline
tier-std-symbol-sr = Tühi (sümbol puudub):
tier-std-desc = Tavalised igapäevased ootused tarkvarale või mängudele.
tier-heavy-label = Kõrge
tier-heavy-symbol-sr = Sümbol ! (hüüumärk):
tier-heavy-desc = Suur nõue: ranged taimerid, kohustuslikud helisignaalid, pisike liides või nõudlik keel.
tier-assisted-label = Toetatud
tier-assisted-symbol-sr = Sümbol * (tärn):
tier-assisted-desc = Lisa mis tahes tasemele, kui on sisseehitatud ligipääsetavuse valikud.

home-devices-title = Sisendseadmete koodid
home-devices-note = Koos = JA (`mk`), kaldkriips = VÕI (`m/t`).
home-lang-codes-title = Keelekoodid
home-lang-codes-note = Kahetähelised keelekoodid järgnevad `L`-tasemele.
home-lang-code-0 = Sõnu pole (kood puudub)
home-lang-code-1-3 = Koodid ühendatud märgiga `/` (nt `Len/de`)
home-lang-code-4-plus = Koguarv sulgudes (nt `L(12)`)

# Input devices
device-m = Hiir
device-k = Klaviatuur
device-t = Puude
device-p = Pliiats
device-g = Mängupult
device-w = Rool
device-w-full = Võidusõidurool
device-n = Liikumine
device-b = Keha
device-c = Kaamera
device-v = Hääl
device-s = Lüliti
device-s-full = Kohanduv lüliti
device-o = Muu
device-o-full = Muu sisend

# Tag explainer & parser
explainer-no-tag = VAIL-silti pole antud
explainer-hint-default = Pane VAIL-silt URL-is `#` järele.
explainer-invalid-title = Vigane VAIL-silt
explainer-expected-format = Oodatav vorming: V[tase][*]:A[tase][*]:I[tase][*][seadmed]:L[tase][*][keeled]
explainer-read-overview = Loe VAIL-i ülevaadet
tag-aria = VAIL-silt { $tag }

error-empty-tag = Tühi VAIL-silt.
error-slot-count = Oodati 4 kooloniga eraldatud osa (V:A:I:L), leiti { $count }.
error-invalid-input-tier = Sisend (I) ei saa kasutada 0 ega 1; sisend on alati vajalik.
error-invalid-syntax = Üks või mitu osa ei vasta VAIL-vormingule.

subject = { $categoryType ->
    [g] See mäng
    [s] See tarkvara
    [w] See veebileht
    [v] See teenus
    [e] See kogemus
   *[t] See asi
}
subject-mid = { $categoryType ->
    [g] see mäng
    [s] see tarkvara
    [w] see veebileht
    [v] see teenus
    [e] see kogemus
   *[t] see asi
}

desc-v-0 = { $subject } ei vaja üldse nägemist. Pimedad kasutajad saavad kõike selles kasutada ja sellest rääkida.
desc-v-1 = { $subject } sisaldab visuaale, mis lisavad tähendust või tunnetust, kuid töötab täielikult ka ilma nägemiseta.
desc-v-low = { $subject } vajab vaid põhilist nägemist, suurte kujundite, kõrge kontrastsuse ja lihtsa liidesega.
desc-v-std = { $subject } kasutab tavalist nägemist tavapäraste menüüde, teksti ja visuaalsete vihjete jaoks.
desc-v-heavy = { $subject } on kõrge nägemisnõudega, näiteks pisike liides, ainult värvipõhised vihjed või kirjud ekraanid.

desc-a-0 = { $subject } ei vaja üldse heli. Kurdid kasutajad saavad kõike selles kasutada ja sellest rääkida.
desc-a-1 = { $subject } sisaldab heli, mis lisab tähendust või tunnetust, kuid töötab täielikult ka ilma kuulmiseta.
desc-a-low = { $subject } vajab vaid põhilist helitaju.
desc-a-std = { $subject } kasutab tavalist kuulmist tavapärase kõne ja helisignaalide jaoks.
desc-a-heavy = { $subject } nõuab head kuulmist, näiteks rütmi tabamiseks või heli suuna kuulamiseks.

desc-i-low = { $subject } kasutab rahulikke ja lihtsaid tegevusi.
desc-i-std = { $subject } kasutab tavalist tempot ja igapäevaseid juhtnuppe.
desc-i-heavy = { $subject } vajab kiireid reaktsioone, rangeid taimereid või pingelist juhtimist.

desc-l-0 = { $subject } ei sisalda kusagil sõnu.
desc-l-1 = { $subject } sisaldab sõnu, kuid töötab ainult ikoonide ja piltide abil.
desc-l-low = { $subject } kasutab ainult lihtsaid sõnu, lühikesi silte ja selgeid juhiseid.
desc-l-std = { $subject } kasutab tavalist keelt igapäevastes menüüdes ja dialoogides.
desc-l-heavy = { $subject } kasutab nõudlikku keelt, näiteks pikki tekste, sõnamänge või kiiret kõnet.

assisted-v = Sisaldab nägemisvalikuid, nagu värvipimeduse režiimid või muudetava suurusega liides.
assisted-a = Sisaldab helivalikuid, nagu subtiitrid või eraldi helitugevuse liugurid.
assisted-i = Sisaldab sisendvalikuid, nagu kohandatavad klahvid või abirežiimid.
assisted-l = Sisaldab keelevalikuid, nagu düsleksiasõbralikud fondid või lihtne keel.

extra-accepted-input = Toetatud sisend: { $methods }.
extra-or = või
extra-no-lang = Kirjalikke ega suulisi sõnu pole.
extra-lang-count = Toetab { $count } { $count ->
    [one] keelt
   *[other] keelt
}.
extra-lang-list = { $count ->
    [one] Toetatud keel
   *[other] Toetatud keeled
}: { $list }.

# Browse page
search-title = Sirvi registrit - VAIL
search-empty-title = Sobivaid kirjeid ei leitud
search-empty-body = Ei leia otsitut?
search-empty-cta = Lisa see ise
search-inspect-tag = Uuri VAIL-silti
search-pagination = Leheküljed
search-prev = Eelmine
search-next = Järgmine
search-page-of = Lehekülg { $current } / { $total }
search-status = Kuvatakse { $shown } / { $total } { $total ->
    [one] kirjest
   *[other] kirjest
}, lehekülg { $current } / { $totalPages }.
search-status-empty = Sobivaid kirjeid ei leitud.

# Quiz page
quiz-title = Loo VAIL-silt - VAIL
quiz-step-status = Samm { $current } / { $total }
quiz-cat-heading = Mille jaoks see on?
quiz-cat-game = Mäng
quiz-cat-game-desc = Videomäng või interaktiivne mäng
quiz-cat-software = Tarkvara
quiz-cat-software-desc = Rakendus, tööriist või programm
quiz-cat-website = Veebileht
quiz-cat-website-desc = Veebisait või veebipood
quiz-cat-service = Teenus
quiz-cat-service-desc = Pangandus, broneerimine, reisimine või tugi
quiz-cat-experience = Kogemus
quiz-cat-experience-desc = VR/AR, põgenemistuba või muuseum
quiz-cat-thing = Asi
quiz-cat-thing-desc = Seade, piletiautomaat või muu asi

quiz-v-tier-heading = Kui palju nägemist { $subject-mid } vajab?
quiz-v-assisted-heading = Kas { $subject-mid } sisaldab nägemisvalikuid?
quiz-v-assisted-yes-desc = Värvipimeduse režiimid, muudetava suurusega liides, kõrge kontrastsus või ekraanilugemine
quiz-v-assisted-no-desc = Sisseehitatud nägemisvalikud puuduvad

quiz-a-tier-heading = Kui palju kuulmist { $subject-mid } vajab?
quiz-a-assisted-heading = Kas { $subject-mid } sisaldab helivalikuid?
quiz-a-assisted-yes-desc = Subtiitrid, visuaalsed helivihjed või eraldi helitugevuse liugurid
quiz-a-assisted-no-desc = Sisseehitatud helivalikud puuduvad

quiz-i-tier-heading = Kui nõudlikud on { $categoryType ->
    [g] selle mängu
    [s] selle tarkvara
    [w] selle veebilehe
    [v] selle teenuse
    [e] selle kogemuse
   *[t] selle asja
} juhtnupud ja ajastus?
quiz-i-tier-note = Sisend on alati vajalik, seega `0` ja `1` ei kehti.
quiz-i-assisted-heading = Kas { $subject-mid } sisaldab sisendvalikuid?
quiz-i-assisted-yes-desc = Kohandatavad klahvid, lülitus hoidmise asemel, kiirusliugurid või abirežiimid
quiz-i-assisted-no-desc = Sisseehitatud sisendvalikud puuduvad
quiz-i-methods-heading = Millised sisendseadmed sellega töötavad?
quiz-i-methods-placeholder = nt Hiir + Klaviatuur, Puude
quiz-i-methods-group = Sisendvalik { $index }
quiz-i-methods-remove = Eemalda sisendvalik
quiz-i-methods-add = + Lisa veel üks sisendvalik

quiz-l-tier-heading = Kui keeruline on keel { $categoryType ->
    [g] selles mängus
    [s] selles tarkvaras
    [w] sellel veebilehel
    [v] selles teenuses
    [e] selles kogemuses
   *[t] selles asjas
}?
quiz-l-assisted-heading = Kas { $subject-mid } sisaldab keelevalikuid?
quiz-l-assisted-yes-desc = Düsleksiasõbralikud fondid, lihtne keel või sõnaseletused
quiz-l-assisted-no-desc = Sisseehitatud keelevalikud puuduvad
quiz-l-count-heading = Mitu keelt on { $categoryType ->
    [g] selles mängus
    [s] selles tarkvaras
    [w] sellel veebilehel
    [v] selles teenuses
    [e] selles kogemuses
   *[t] selles asjas
}?
quiz-l-count-aria = Toetatud keelte arv
quiz-l-count-error = Sisesta täisarv, mis on 1 või suurem.
quiz-l-count-note = Kirjutatakse kujul `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Milline keel
   *[other] Millised keeled
} on { $categoryType ->
    [g] selles mängus
    [s] selles tarkvaras
    [w] sellel veebilehel
    [v] selles teenuses
    [e] selles kogemuses
   *[t] selles asjas
}?
quiz-l-search-placeholder = Otsi keeli (nt eesti, ja, hispaania)
quiz-l-search-aria = Otsi keeli
quiz-l-selected-count = Valitud { $selected } / { $total }
quiz-l-empty = Ükski keel ei vasta otsingule „{ $query }“.

quiz-yes = Jah
quiz-no = Ei
quiz-result-heading = Sinu VAIL-silt on valmis
quiz-open-explainer = Ava selgitajas
quiz-snippet-url = Selgitaja link
quiz-snippet-tag = Lihtne silt
quiz-copy = Kopeeri
quiz-copied = Kopeeritud!
quiz-back = Tagasi
quiz-start-over = Alusta uuesti
quiz-continue = Jätka
quiz-finish = Lõpeta
quiz-add-to-registry = Lisa registrisse

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL-i ligipääsetavuse silt: { $vail }.
item-edit-entry = Muuda GitHubis
item-like-this-g = Sarnased mängud
item-like-this-s = Sarnane tarkvara
item-like-this-w = Sarnased veebilehed
item-like-this-v = Sarnased teenused
item-like-this-e = Sarnased kogemused
item-like-this-t = Sarnased asjad

trait-across-categories = Kategooriate üleselt ({ $count })
trait-no-vision = Nägemine pole vajalik
trait-optional-vision = Nägemine on valikuline
trait-low-vision = Madal nägemisnõue
trait-assisted-vision = Nägemisvalikud
trait-heavy-vision = Kõrge nägemisnõue
trait-no-audio = Kuulmine pole vajalik
trait-optional-audio = Kuulmine on valikuline
trait-low-audio = Madal kuulmisnõue
trait-assisted-audio = Helivalikud
trait-heavy-audio = Kõrge kuulmisnõue
trait-low-input = Lihtne juhtimine
trait-assisted-input = Sisendvalikud
trait-heavy-input = Pingeline juhtimine
trait-no-language = Ilma keeleta
trait-optional-language = Keel on valikuline
trait-low-language = Lihtne keel
trait-assisted-language = Keelevalikud
trait-heavy-language = Nõudlik keel

# Submit page
submit-title = Lisa registrisse
submit-lead = Lisa rida faili registry.csv GitHubis ja ava pull request.
submit-open-github = Muuda faili registry.csv GitHubis
