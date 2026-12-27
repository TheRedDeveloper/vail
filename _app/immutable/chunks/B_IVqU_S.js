var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Liigu põhisisu juurde\r
nav-primary = Põhinavigatsioon\r
nav-create = Loo\r
nav-create-aria = Loo VAIL-silt\r
nav-search = Sirvi\r
nav-search-aria = Sirvi registrit\r
nav-search-placeholder = Otsi pealkirja või VAIL-sildi järgi (nt Celeste, L0, I!*)\r
nav-a11y-aria = Kuva- ja lugemisvalikud\r
nav-lang-aria = Keel: { $name }\r
opens-new-tab = (avaneb uuel vahekaardil)\r
\r
# Accessibility menu\r
a11y-menu-title = Kuva ja lugemine\r
a11y-theme-label = Teema\r
a11y-theme-dark = Tume\r
a11y-theme-light = Hele\r
a11y-theme-high-contrast = Kõrge kontrastsus\r
a11y-scale-label = Teksti suurus\r
a11y-font-label = Lugemisfont\r
a11y-font-default = Vaikimisi\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Lähtesta vaikeväärtused\r
\r
# Language menu\r
lang-menu-title = Keel\r
lang-search-placeholder = Otsi keeli...\r
lang-search-aria = Otsi liidese keeli\r
lang-empty = Sobivaid keeli ei leitud\r
\r
# Home page\r
site-description = VAIL on lühike ja kergesti loetav ligipääsetavuse silt mängudele, tarkvarale ja interaktiivsetele asjadele.\r
home-lead = Lühike ligipääsetavuse silt mängudele, tarkvarale ja interaktiivsetele asjadele. VAIL-silt näitab, mida miski nõuab sinu nägemiselt, kuulmiselt, füüsiliselt sisendilt ja keeleoskuselt.\r
home-example = Näide:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klõpsa, et näha, mida see tähendab, või\r
home-example-aria = Uuri näidis-VAIL-silti { $tag }\r
home-browse-tags = sirvi silte\r
home-create-own = loo oma\r
\r
home-demands = Nõuded\r
pillar-vision = Nägemine\r
pillar-vision-desc = Kui palju nägemist on vaja – alates pimesi mängitavast kuni kirevate ekraanideni.\r
pillar-audio = Kuulmine\r
pillar-audio-desc = Kui palju kuulmist on vaja – alates hääletust kasutusest kuni vajalike helisignaalideni.\r
pillar-input = Sisend\r
pillar-input-desc = Kui kiired või keerulised on juhtnupud ning millised seadmed on toetatud.\r
pillar-language = Keel\r
pillar-language-desc = Kui keeruline on keel ja millised keeled on kaasas.\r
\r
home-scale = Skaala\r
tier-0-label = Pole vajalik\r
tier-0-symbol-sr = Sümbol 0:\r
tier-0-desc = Täieliku kogemuse jaoks pole vaja; ilma selleta ei lähe midagi kaduma (nt \`A0\` hääletu või täielike subtiitritega, \`L0\` sõnadeta).\r
tier-1-label = Valikuline\r
tier-1-symbol-sr = Sümbol 1:\r
tier-1-desc = Lisab tähendust, meeleolu või tunnetust, kuid töötab täielikult ka ilma selleta (nt muusika tasemel \`A1\`, visuaalid tasemel \`V1\`).\r
tier-low-label = Madal\r
tier-low-symbol-sr = Sümbol - (sidekriips):\r
tier-low-desc = Väga väike nõue: suur kasutajaliides, rahulik tempo või lühikesed lihtsad sildid.\r
tier-std-label = Tavaline\r
tier-std-symbol-sr = Tühi (sümbol puudub):\r
tier-std-desc = Tavalised igapäevased ootused tarkvarale või mängudele.\r
tier-heavy-label = Kõrge\r
tier-heavy-symbol-sr = Sümbol ! (hüüumärk):\r
tier-heavy-desc = Suur nõue: ranged taimerid, kohustuslikud helisignaalid, pisike liides või nõudlik keel.\r
tier-assisted-label = Toetatud\r
tier-assisted-symbol-sr = Sümbol * (tärn):\r
tier-assisted-desc = Lisa mis tahes tasemele, kui on sisseehitatud ligipääsetavuse valikud.\r
\r
home-devices-title = Sisendseadmete koodid\r
home-devices-note = Koos = JA (\`mk\`), kaldkriips = VÕI (\`m/t\`).\r
home-lang-codes-title = Keelekoodid\r
home-lang-codes-note = Kahetähelised keelekoodid järgnevad \`L\`-tasemele.\r
home-lang-code-0 = Sõnu pole (kood puudub)\r
home-lang-code-1-3 = Koodid ühendatud märgiga \`/\` (nt \`Len/de\`)\r
home-lang-code-4-plus = Koguarv sulgudes (nt \`L(12)\`)\r
\r
# Input devices\r
device-m = Hiir\r
device-k = Klaviatuur\r
device-t = Puude\r
device-p = Pliiats\r
device-g = Mängupult\r
device-w = Rool\r
device-w-full = Võidusõidurool\r
device-n = Liikumine\r
device-b = Keha\r
device-c = Kaamera\r
device-v = Hääl\r
device-s = Lüliti\r
device-s-full = Kohanduv lüliti\r
device-o = Muu\r
device-o-full = Muu sisend\r
\r
# Tag explainer & parser\r
explainer-no-tag = VAIL-silti pole antud\r
explainer-hint-default = Pane VAIL-silt URL-is \`#\` järele.\r
explainer-invalid-title = Vigane VAIL-silt\r
explainer-expected-format = Oodatav vorming: V[tase][*]:A[tase][*]:I[tase][*][seadmed]:L[tase][*][keeled]\r
explainer-read-overview = Loe VAIL-i ülevaadet\r
tag-aria = VAIL-silt { $tag }\r
\r
error-empty-tag = Tühi VAIL-silt.\r
error-slot-count = Oodati 4 kooloniga eraldatud osa (V:A:I:L), leiti { $count }.\r
error-invalid-input-tier = Sisend (I) ei saa kasutada 0 ega 1; sisend on alati vajalik.\r
error-invalid-syntax = Üks või mitu osa ei vasta VAIL-vormingule.\r
\r
subject = { $categoryType ->\r
    [g] See mäng\r
    [s] See tarkvara\r
    [w] See veebileht\r
    [v] See teenus\r
    [e] See kogemus\r
   *[t] See asi\r
}\r
subject-mid = { $categoryType ->\r
    [g] see mäng\r
    [s] see tarkvara\r
    [w] see veebileht\r
    [v] see teenus\r
    [e] see kogemus\r
   *[t] see asi\r
}\r
\r
desc-v-0 = { $subject } ei vaja üldse nägemist. Pimedad kasutajad saavad kõike selles kasutada ja sellest rääkida.\r
desc-v-1 = { $subject } sisaldab visuaale, mis lisavad tähendust või tunnetust, kuid töötab täielikult ka ilma nägemiseta.\r
desc-v-low = { $subject } vajab vaid põhilist nägemist, suurte kujundite, kõrge kontrastsuse ja lihtsa liidesega.\r
desc-v-std = { $subject } kasutab tavalist nägemist tavapäraste menüüde, teksti ja visuaalsete vihjete jaoks.\r
desc-v-heavy = { $subject } on kõrge nägemisnõudega, näiteks pisike liides, ainult värvipõhised vihjed või kirjud ekraanid.\r
\r
desc-a-0 = { $subject } ei vaja üldse heli. Kurdid kasutajad saavad kõike selles kasutada ja sellest rääkida.\r
desc-a-1 = { $subject } sisaldab heli, mis lisab tähendust või tunnetust, kuid töötab täielikult ka ilma kuulmiseta.\r
desc-a-low = { $subject } vajab vaid põhilist helitaju.\r
desc-a-std = { $subject } kasutab tavalist kuulmist tavapärase kõne ja helisignaalide jaoks.\r
desc-a-heavy = { $subject } nõuab head kuulmist, näiteks rütmi tabamiseks või heli suuna kuulamiseks.\r
\r
desc-i-low = { $subject } kasutab rahulikke ja lihtsaid tegevusi.\r
desc-i-std = { $subject } kasutab tavalist tempot ja igapäevaseid juhtnuppe.\r
desc-i-heavy = { $subject } vajab kiireid reaktsioone, rangeid taimereid või pingelist juhtimist.\r
\r
desc-l-0 = { $subject } ei sisalda kusagil sõnu.\r
desc-l-1 = { $subject } sisaldab sõnu, kuid töötab ainult ikoonide ja piltide abil.\r
desc-l-low = { $subject } kasutab ainult lihtsaid sõnu, lühikesi silte ja selgeid juhiseid.\r
desc-l-std = { $subject } kasutab tavalist keelt igapäevastes menüüdes ja dialoogides.\r
desc-l-heavy = { $subject } kasutab nõudlikku keelt, näiteks pikki tekste, sõnamänge või kiiret kõnet.\r
\r
assisted-v = Sisaldab nägemisvalikuid, nagu värvipimeduse režiimid või muudetava suurusega liides.\r
assisted-a = Sisaldab helivalikuid, nagu subtiitrid või eraldi helitugevuse liugurid.\r
assisted-i = Sisaldab sisendvalikuid, nagu kohandatavad klahvid või abirežiimid.\r
assisted-l = Sisaldab keelevalikuid, nagu düsleksiasõbralikud fondid või lihtne keel.\r
\r
extra-accepted-input = Toetatud sisend: { $methods }.\r
extra-or = või\r
extra-no-lang = Kirjalikke ega suulisi sõnu pole.\r
extra-lang-count = Toetab { $count } { $count ->\r
    [one] keelt\r
   *[other] keelt\r
}.\r
extra-lang-list = { $count ->\r
    [one] Toetatud keel\r
   *[other] Toetatud keeled\r
}: { $list }.\r
\r
# Browse page\r
search-title = Sirvi registrit - VAIL\r
search-empty-title = Sobivaid kirjeid ei leitud\r
search-empty-body = Ei leia otsitut?\r
search-empty-cta = Lisa see ise\r
search-inspect-tag = Uuri VAIL-silti\r
search-pagination = Leheküljed\r
search-prev = Eelmine\r
search-next = Järgmine\r
search-page-of = Lehekülg { $current } / { $total }\r
search-status = Kuvatakse { $shown } / { $total } { $total ->\r
    [one] kirjest\r
   *[other] kirjest\r
}, lehekülg { $current } / { $totalPages }.\r
search-status-empty = Sobivaid kirjeid ei leitud.\r
\r
# Quiz page\r
quiz-title = Loo VAIL-silt - VAIL\r
quiz-step-status = Samm { $current } / { $total }\r
quiz-cat-heading = Mille jaoks see on?\r
quiz-cat-game = Mäng\r
quiz-cat-game-desc = Videomäng või interaktiivne mäng\r
quiz-cat-software = Tarkvara\r
quiz-cat-software-desc = Rakendus, tööriist või programm\r
quiz-cat-website = Veebileht\r
quiz-cat-website-desc = Veebisait või veebipood\r
quiz-cat-service = Teenus\r
quiz-cat-service-desc = Pangandus, broneerimine, reisimine või tugi\r
quiz-cat-experience = Kogemus\r
quiz-cat-experience-desc = VR/AR, põgenemistuba või muuseum\r
quiz-cat-thing = Asi\r
quiz-cat-thing-desc = Seade, piletiautomaat või muu asi\r
\r
quiz-v-tier-heading = Kui palju nägemist { $subject-mid } vajab?\r
quiz-v-assisted-heading = Kas { $subject-mid } sisaldab nägemisvalikuid?\r
quiz-v-assisted-yes-desc = Värvipimeduse režiimid, muudetava suurusega liides, kõrge kontrastsus või ekraanilugemine\r
quiz-v-assisted-no-desc = Sisseehitatud nägemisvalikud puuduvad\r
\r
quiz-a-tier-heading = Kui palju kuulmist { $subject-mid } vajab?\r
quiz-a-assisted-heading = Kas { $subject-mid } sisaldab helivalikuid?\r
quiz-a-assisted-yes-desc = Subtiitrid, visuaalsed helivihjed või eraldi helitugevuse liugurid\r
quiz-a-assisted-no-desc = Sisseehitatud helivalikud puuduvad\r
\r
quiz-i-tier-heading = Kui nõudlikud on { $categoryType ->\r
    [g] selle mängu\r
    [s] selle tarkvara\r
    [w] selle veebilehe\r
    [v] selle teenuse\r
    [e] selle kogemuse\r
   *[t] selle asja\r
} juhtnupud ja ajastus?\r
quiz-i-tier-note = Sisend on alati vajalik, seega \`0\` ja \`1\` ei kehti.\r
quiz-i-assisted-heading = Kas { $subject-mid } sisaldab sisendvalikuid?\r
quiz-i-assisted-yes-desc = Kohandatavad klahvid, lülitus hoidmise asemel, kiirusliugurid või abirežiimid\r
quiz-i-assisted-no-desc = Sisseehitatud sisendvalikud puuduvad\r
quiz-i-methods-heading = Millised sisendseadmed sellega töötavad?\r
quiz-i-methods-placeholder = nt Hiir + Klaviatuur, Puude\r
quiz-i-methods-group = Sisendvalik { $index }\r
quiz-i-methods-remove = Eemalda sisendvalik\r
quiz-i-methods-add = + Lisa veel üks sisendvalik\r
\r
quiz-l-tier-heading = Kui keeruline on keel { $categoryType ->\r
    [g] selles mängus\r
    [s] selles tarkvaras\r
    [w] sellel veebilehel\r
    [v] selles teenuses\r
    [e] selles kogemuses\r
   *[t] selles asjas\r
}?\r
quiz-l-assisted-heading = Kas { $subject-mid } sisaldab keelevalikuid?\r
quiz-l-assisted-yes-desc = Düsleksiasõbralikud fondid, lihtne keel või sõnaseletused\r
quiz-l-assisted-no-desc = Sisseehitatud keelevalikud puuduvad\r
quiz-l-count-heading = Mitu keelt on { $categoryType ->\r
    [g] selles mängus\r
    [s] selles tarkvaras\r
    [w] sellel veebilehel\r
    [v] selles teenuses\r
    [e] selles kogemuses\r
   *[t] selles asjas\r
}?\r
quiz-l-count-aria = Toetatud keelte arv\r
quiz-l-count-error = Sisesta täisarv, mis on 1 või suurem.\r
quiz-l-count-note = Kirjutatakse kujul \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Milline keel\r
   *[other] Millised keeled\r
} on { $categoryType ->\r
    [g] selles mängus\r
    [s] selles tarkvaras\r
    [w] sellel veebilehel\r
    [v] selles teenuses\r
    [e] selles kogemuses\r
   *[t] selles asjas\r
}?\r
quiz-l-search-placeholder = Otsi keeli (nt eesti, ja, hispaania)\r
quiz-l-search-aria = Otsi keeli\r
quiz-l-selected-count = Valitud { $selected } / { $total }\r
quiz-l-empty = Ükski keel ei vasta otsingule „{ $query }“.\r
\r
quiz-yes = Jah\r
quiz-no = Ei\r
quiz-result-heading = Sinu VAIL-silt on valmis\r
quiz-open-explainer = Ava selgitajas\r
quiz-snippet-url = Selgitaja link\r
quiz-snippet-tag = Lihtne silt\r
quiz-copy = Kopeeri\r
quiz-copied = Kopeeritud!\r
quiz-back = Tagasi\r
quiz-start-over = Alusta uuesti\r
quiz-continue = Jätka\r
quiz-finish = Lõpeta\r
quiz-add-to-registry = Lisa registrisse\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL-i ligipääsetavuse silt: { $vail }.\r
item-edit-entry = Muuda GitHubis\r
item-like-this-g = Sarnased mängud\r
item-like-this-s = Sarnane tarkvara\r
item-like-this-w = Sarnased veebilehed\r
item-like-this-v = Sarnased teenused\r
item-like-this-e = Sarnased kogemused\r
item-like-this-t = Sarnased asjad\r
\r
trait-across-categories = Kategooriate üleselt ({ $count })\r
trait-no-vision = Nägemine pole vajalik\r
trait-optional-vision = Nägemine on valikuline\r
trait-low-vision = Madal nägemisnõue\r
trait-assisted-vision = Nägemisvalikud\r
trait-heavy-vision = Kõrge nägemisnõue\r
trait-no-audio = Kuulmine pole vajalik\r
trait-optional-audio = Kuulmine on valikuline\r
trait-low-audio = Madal kuulmisnõue\r
trait-assisted-audio = Helivalikud\r
trait-heavy-audio = Kõrge kuulmisnõue\r
trait-low-input = Lihtne juhtimine\r
trait-assisted-input = Sisendvalikud\r
trait-heavy-input = Pingeline juhtimine\r
trait-no-language = Ilma keeleta\r
trait-optional-language = Keel on valikuline\r
trait-low-language = Lihtne keel\r
trait-assisted-language = Keelevalikud\r
trait-heavy-language = Nõudlik keel\r
\r
# Submit page\r
submit-title = Lisa registrisse\r
submit-lead = Lisa rida faili registry.csv GitHubis ja ava pull request.\r
submit-open-github = Muuda faili registry.csv GitHubis\r
`;export{e as default};