var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Skoči na glavno vsebino\r
nav-primary = Glavna navigacija\r
nav-create = Ustvari\r
nav-create-aria = Ustvari oznako VAIL\r
nav-search = Brskaj\r
nav-search-aria = Brskaj po registru\r
nav-search-placeholder = Išči po naslovu ali oznaki VAIL (npr. Celeste, L0, I!*)\r
nav-a11y-aria = Možnosti prikaza in branja\r
nav-lang-aria = Jezik: { $name }\r
opens-new-tab = (odpre se v novem zavihku)\r
\r
# Accessibility menu\r
a11y-menu-title = Prikaz in branje\r
a11y-theme-label = Tema\r
a11y-theme-dark = Temna\r
a11y-theme-light = Svetla\r
a11y-theme-high-contrast = Visok kontrast\r
a11y-scale-label = Velikost besedila\r
a11y-font-label = Pisava za branje\r
a11y-font-default = Privzeta\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Ponastavi na privzeto\r
\r
# Language menu\r
lang-menu-title = Jezik\r
lang-search-placeholder = Išči jezike...\r
lang-search-aria = Išči jezike vmesnika\r
lang-empty = Ni ujemajočih se jezikov\r
\r
# Home page\r
site-description = VAIL je kratka, lahko berljiva oznaka dostopnosti za igre, programsko opremo in interaktivne stvari.\r
home-lead = Kratka oznaka dostopnosti za igre, programsko opremo in interaktivne stvari. Oznaka VAIL pokaže, kaj nekaj zahteva od tvojega vida, sluha, fizičnega vnosa in jezika.\r
home-example = Primer:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klikni, da vidiš, kaj pomeni, ali\r
home-example-aria = Preglej primer oznake VAIL { $tag }\r
home-browse-tags = brskaj po oznakah\r
home-create-own = ustvari svojo\r
\r
home-demands = Zahteve\r
pillar-vision = Vid\r
pillar-vision-desc = Koliko vida je potrebnega, od igranja brez vida do natrpanih zaslonov.\r
pillar-audio = Sluh\r
pillar-audio-desc = Koliko sluha je potrebnega, od uporabe brez zvoka do obveznih zvočnih signalov.\r
pillar-input = Vnos\r
pillar-input-desc = Kako hitre ali zapletene so kontrole ter katere naprave so podprte.\r
pillar-language = Jezik\r
pillar-language-desc = Kako zahteven je jezik in kateri jeziki so vključeni.\r
\r
home-scale = Lestvica\r
tier-0-label = Nepotrebno\r
tier-0-symbol-sr = Simbol 0:\r
tier-0-desc = Ni potrebno za popolno izkušnjo; brez tega se nič ne izgubi (npr. \`A0\` brez zvoka ali s celotnimi podnapisi, \`L0\` brez besed).\r
tier-1-label = Izbirno\r
tier-1-symbol-sr = Simbol 1:\r
tier-1-desc = Doda pomen, vzdušje ali občutek, vendar v celoti deluje tudi brez tega (npr. glasba pri \`A1\`, podoba pri \`V1\`).\r
tier-low-label = Nizko\r
tier-low-symbol-sr = Simbol - (vezaj):\r
tier-low-desc = Zelo blaga zahteva: velik vmesnik, miren tempo ali kratki, preprosti napisi.\r
tier-std-label = Standardno\r
tier-std-symbol-sr = Prazno (brez simbola):\r
tier-std-desc = Običajna vsakodnevna pričakovanja za programsko opremo ali igre.\r
tier-heavy-label = Visoko\r
tier-heavy-symbol-sr = Simbol ! (klicaj):\r
tier-heavy-desc = Visoka zahteva: strogi časovniki, obvezni zvočni signali, droben vmesnik ali zahteven jezik.\r
tier-assisted-label = S podporo\r
tier-assisted-symbol-sr = Simbol * (zvezdica):\r
tier-assisted-desc = Dodaj kateri koli ravni, kadar so vključene vgrajene možnosti dostopnosti.\r
\r
home-devices-title = Kode vhodnih naprav\r
home-devices-note = Skupaj = IN (\`mk\`), poševnica = ALI (\`m/t\`).\r
home-lang-codes-title = Kode jezikov\r
home-lang-codes-note = Dvočrkovne kode jezikov sledijo ravni \`L\`.\r
home-lang-code-0 = Brez besed (brez kode)\r
home-lang-code-1-3 = Kode, povezane z \`/\` (npr. \`Len/de\`)\r
home-lang-code-4-plus = Skupno število v oklepajih (npr. \`L(12)\`)\r
\r
# Input devices\r
device-m = Miška\r
device-k = Tipkovnica\r
device-t = Dotik\r
device-p = Pero\r
device-g = Igralni plošček\r
device-w = Volan\r
device-w-full = Dirkalni volan\r
device-n = Gibanje\r
device-b = Telo\r
device-c = Kamera\r
device-v = Glas\r
device-s = Stikalo\r
device-s-full = Prilagodljivo stikalo\r
device-o = Drugo\r
device-o-full = Drug vnos\r
\r
# Tag explainer & parser\r
explainer-no-tag = Oznaka VAIL ni podana\r
explainer-hint-default = Vnesi oznako VAIL za \`#\` v URL-ju.\r
explainer-invalid-title = Neveljavna oznaka VAIL\r
explainer-expected-format = Pričakovana oblika: V[raven][*]:A[raven][*]:I[raven][*][naprave]:L[raven][*][jeziki]\r
explainer-read-overview = Preberi pregled VAIL\r
tag-aria = Oznaka VAIL { $tag }\r
\r
error-empty-tag = Prazna oznaka VAIL.\r
error-slot-count = Pričakovani 4 deli, ločeni z dvopičjem (V:A:I:L), najdenih { $count }.\r
error-invalid-input-tier = Vnos (I) ne more uporabiti 0 ali 1; vnos je vedno potreben.\r
error-invalid-syntax = Eden ali več delov ne ustreza obliki VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Ta igra\r
    [s] Ta programska oprema\r
    [w] To spletno mesto\r
    [v] Ta storitev\r
    [e] Ta izkušnja\r
   *[t] Ta stvar\r
}\r
subject-mid = { $categoryType ->\r
    [g] ta igra\r
    [s] ta programska oprema\r
    [w] to spletno mesto\r
    [v] ta storitev\r
    [e] ta izkušnja\r
   *[t] ta stvar\r
}\r
\r
desc-v-0 = { $subject } sploh ne potrebuje vida. Slepi uporabniki lahko uporabljajo in se pogovarjajo o vsem v { $categoryType ->\r
    [w] njem\r
   *[other] njej\r
}.\r
desc-v-1 = { $subject } ima podobo, ki doda pomen ali občutek, vendar popolnoma deluje tudi brez vida.\r
desc-v-low = { $subject } potrebuje le osnovni vid, z velikimi oblikami, visokim kontrastom in preprostim vmesnikom.\r
desc-v-std = { $subject } uporablja običajen vid za tipične menije, besedilo in vidne signale.\r
desc-v-heavy = { $subject } ima visoke zahteve za vid, kot so droben vmesnik, signali samo z barvo ali natrpani zasloni.\r
\r
desc-a-0 = { $subject } sploh ne potrebuje zvoka. Gluhi uporabniki lahko uporabljajo in se pogovarjajo o vsem v { $categoryType ->\r
    [w] njem\r
   *[other] njej\r
}.\r
desc-a-1 = { $subject } ima zvok, ki doda pomen ali občutek, vendar popolnoma deluje tudi brez sluha.\r
desc-a-low = { $subject } potrebuje le osnovno zaznavanje zvoka.\r
desc-a-std = { $subject } uporablja običajen sluh za tipičen govor in zvočne signale.\r
desc-a-heavy = { $subject } zahteva dober sluh, na primer za ritem ali poslušanje smeri zvoka.\r
\r
desc-i-low = { $subject } uporablja mirna, preprosta dejanja.\r
desc-i-std = { $subject } uporablja običajen tempo in vsakodnevne kontrole.\r
desc-i-heavy = { $subject } zahteva hitre odzive, stroge časovnike ali intenzivne kontrole.\r
\r
desc-l-0 = { $subject } nikjer ne vsebuje besed.\r
desc-l-1 = { $subject } vsebuje besede, vendar deluje samo z ikonami in slikami.\r
desc-l-low = { $subject } uporablja le preproste besede, kratke napise in jasna navodila.\r
desc-l-std = { $subject } uporablja običajen jezik za vsakodnevne menije in pogovore.\r
desc-l-heavy = { $subject } uporablja zahteven jezik, kot so dolga besedila, besedne igre ali hiter govor.\r
\r
assisted-v = Vključuje možnosti za vid, kot so načini za barvno slepoto ali prilagodljiv vmesnik.\r
assisted-a = Vključuje možnosti za zvok, kot so podnapisi ali ločeni drsniki za glasnost.\r
assisted-i = Vključuje možnosti vnosa, kot so tipke po meri ali pomožni načini.\r
assisted-l = Vključuje jezikovne možnosti, kot so pisave za disleksijo ali preprost jezik.\r
\r
extra-accepted-input = Sprejeti vnosi: { $methods }.\r
extra-or = ali\r
extra-no-lang = Brez zapisanih ali govorjenih besed.\r
extra-lang-count = Podpira { $count } { $count ->\r
    [one] jezik\r
    [two] jezika\r
    [few] jezike\r
   *[other] jezikov\r
}.\r
extra-lang-list = { $count ->\r
    [one] Podprt jezik\r
    [two] Podprta jezika\r
   *[other] Podprti jeziki\r
}: { $list }.\r
\r
# Browse page\r
search-title = Brskaj po registru - VAIL\r
search-empty-title = Ni najdenih ujemajočih se vnosov\r
search-empty-body = Ne najdeš, kar iščeš?\r
search-empty-cta = Dodaj sam\r
search-inspect-tag = Preglej oznako VAIL\r
search-pagination = Oštevilčenje strani\r
search-prev = Prejšnja\r
search-next = Naslednja\r
search-page-of = Stran { $current } od { $total }\r
search-status = Prikazanih { $shown } od { $total } { $total ->\r
    [one] vnosa\r
    [two] vnosov\r
    [few] vnosov\r
   *[other] vnosov\r
}, stran { $current } od { $totalPages }.\r
search-status-empty = Ni najdenih ujemajočih se vnosov.\r
\r
# Quiz page\r
quiz-title = Ustvari oznako VAIL - VAIL\r
quiz-step-status = Korak { $current } od { $total }\r
quiz-cat-heading = Za kaj je to?\r
quiz-cat-game = Igra\r
quiz-cat-game-desc = Videoigra ali interaktivna igra\r
quiz-cat-software = Programska oprema\r
quiz-cat-software-desc = Aplikacija, orodje ali program\r
quiz-cat-website = Spletno mesto\r
quiz-cat-website-desc = Spletna stran ali spletna trgovina\r
quiz-cat-service = Storitev\r
quiz-cat-service-desc = Bančništvo, rezervacije, potovanja ali podpora\r
quiz-cat-experience = Izkušnja\r
quiz-cat-experience-desc = VR/AR, soba pobega ali muzej\r
quiz-cat-thing = Stvar\r
quiz-cat-thing-desc = Naprava, avtomat za vozovnice ali druga stvar\r
\r
quiz-v-tier-heading = Koliko vida potrebuje { $subject-mid }?\r
quiz-v-assisted-heading = Ali { $subject-mid } vključuje možnosti za vid?\r
quiz-v-assisted-yes-desc = Načini za barvno slepoto, prilagodljiv vmesnik, visok kontrast ali branje zaslona\r
quiz-v-assisted-no-desc = Brez vgrajenih možnosti za vid\r
\r
quiz-a-tier-heading = Koliko sluha potrebuje { $subject-mid }?\r
quiz-a-assisted-heading = Ali { $subject-mid } vključuje možnosti za zvok?\r
quiz-a-assisted-yes-desc = Podnapisi, vidni zvočni signali ali ločeni drsniki za glasnost\r
quiz-a-assisted-no-desc = Brez vgrajenih možnosti za zvok\r
\r
quiz-i-tier-heading = Kako zahtevni so nadzor in časovne omejitve { $categoryType ->\r
    [g] v tej igri\r
    [s] v tej programski opremi\r
    [w] na tem spletnem mestu\r
    [v] v tej storitvi\r
    [e] v tej izkušnji\r
   *[t] pri tej stvari\r
}?\r
quiz-i-tier-note = Vnos je vedno potreben, zato \`0\` in \`1\` ne veljata.\r
quiz-i-assisted-heading = Ali { $subject-mid } vključuje možnosti vnosa?\r
quiz-i-assisted-yes-desc = Tipke po meri, preklop namesto držanja, drsniki hitrosti ali pomožni načini\r
quiz-i-assisted-no-desc = Brez vgrajenih možnosti vnosa\r
quiz-i-methods-heading = Katere vhodne naprave delujejo { $categoryType ->\r
    [g] s to igro\r
    [s] s to programsko opremo\r
    [w] s tem spletnim mestom\r
    [v] s to storitvijo\r
    [e] s to izkušnjo\r
   *[t] s to stvarjo\r
}?\r
quiz-i-methods-placeholder = npr. Miška + Tipkovnica, Dotik\r
quiz-i-methods-group = Možnost vnosa { $index }\r
quiz-i-methods-remove = Odstrani možnost vnosa\r
quiz-i-methods-add = + Dodaj drugo možnost vnosa\r
\r
quiz-l-tier-heading = Kako zapleten je jezik { $categoryType ->\r
    [g] v tej igri\r
    [s] v tej programski opremi\r
    [w] na tem spletnem mestu\r
    [v] v tej storitvi\r
    [e] v tej izkušnji\r
   *[t] pri tej stvari\r
}?\r
quiz-l-assisted-heading = Ali { $subject-mid } vključuje jezikovne možnosti?\r
quiz-l-assisted-yes-desc = Pisave za disleksijo, preprost jezik ali vodniki za besede\r
quiz-l-assisted-no-desc = Brez vgrajenih jezikovnih možnosti\r
quiz-l-count-heading = Koliko jezikov ima { $subject-mid }?\r
quiz-l-count-aria = Število podprtih jezikov\r
quiz-l-count-error = Vnesi celo število, ki je enako ali večje od 1.\r
quiz-l-count-note = Zapiše se kot \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Kateri jezik\r
    [two] Katera jezika\r
   *[other] Katere jezike\r
} ima { $subject-mid }?\r
quiz-l-search-placeholder = Išči jezike (npr. slovenščina, ja, španščina)\r
quiz-l-search-aria = Išči jezike\r
quiz-l-selected-count = Izbrano { $selected } / { $total }\r
quiz-l-empty = Noben jezik se ne ujema z „{ $query }“.\r
\r
quiz-yes = Da\r
quiz-no = Ne\r
quiz-result-heading = Tvoja oznaka VAIL je pripravljena\r
quiz-open-explainer = Odpri v razlagalniku\r
quiz-snippet-url = Povezava do razlagalnika\r
quiz-snippet-tag = Navadna oznaka\r
quiz-copy = Kopiraj\r
quiz-copied = Kopirano!\r
quiz-back = Nazaj\r
quiz-start-over = Začni znova\r
quiz-continue = Nadaljuj\r
quiz-finish = Končaj\r
quiz-add-to-registry = Dodaj v register\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) – oznaka dostopnosti VAIL: { $vail }.\r
item-edit-entry = Uredi na GitHubu\r
item-like-this-g = Podobne igre\r
item-like-this-s = Podobna programska oprema\r
item-like-this-w = Podobna spletna mesta\r
item-like-this-v = Podobne storitve\r
item-like-this-e = Podobne izkušnje\r
item-like-this-t = Podobne stvari\r
\r
trait-across-categories = V vseh kategorijah ({ $count })\r
trait-no-vision = Vid ni potreben\r
trait-optional-vision = Izbirni vid\r
trait-low-vision = Nizke zahteve za vid\r
trait-assisted-vision = Možnosti za vid\r
trait-heavy-vision = Visoke zahteve za vid\r
trait-no-audio = Sluh ni potreben\r
trait-optional-audio = Izbirni sluh\r
trait-low-audio = Nizke zahteve za sluh\r
trait-assisted-audio = Možnosti za zvok\r
trait-heavy-audio = Visoke zahteve za sluh\r
trait-low-input = Nizke zahteve za vnos\r
trait-assisted-input = Možnosti vnosa\r
trait-heavy-input = Visoke zahteve za vnos\r
trait-no-language = Brez jezika\r
trait-optional-language = Izbirni jezik\r
trait-low-language = Osnovni jezik\r
trait-assisted-language = Jezikovne možnosti\r
trait-heavy-language = Visoke zahteve za jezik\r
\r
# Submit page\r
submit-title = Dodaj v register\r
submit-lead = Dodaj vrstico v registry.csv na GitHubu in odpri pull request.\r
submit-open-github = Uredi registry.csv na GitHubu\r
`;export{e as default};