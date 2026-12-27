var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Neidio i'r prif gynnwys\r
nav-primary = Prif lywio\r
nav-create = Creu\r
nav-create-aria = Creu tag VAIL\r
nav-search = Pori\r
nav-search-aria = Pori drwy'r gofrestrfa\r
nav-search-placeholder = Chwilio yn ôl teitl neu dag VAIL (e.e. Celeste, L0, I!*)\r
nav-a11y-aria = Opsiynau arddangos a darllen\r
nav-lang-aria = Iaith: { $name }\r
opens-new-tab = (yn agor mewn tab newydd)\r
\r
# Accessibility menu\r
a11y-menu-title = Arddangos a Darllen\r
a11y-theme-label = Thema\r
a11y-theme-dark = Tywyll\r
a11y-theme-light = Golau\r
a11y-theme-high-contrast = Cyferbyniad Uchel\r
a11y-scale-label = Maint y testun\r
a11y-font-label = Ffont darllen\r
a11y-font-default = Rhagosodedig\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Ailosod i'r rhagosodiadau\r
\r
# Language menu\r
lang-menu-title = Iaith\r
lang-search-placeholder = Chwilio ieithoedd...\r
lang-search-aria = Chwilio ieithoedd y rhyngwyneb\r
lang-empty = Dim ieithoedd yn cyfateb\r
\r
# Home page\r
site-description = Mae VAIL yn dag hygyrchedd byr a hawdd ei ddarllen ar gyfer gemau, meddalwedd a phethau rhyngweithiol.\r
home-lead = Tag hygyrchedd byr ar gyfer gemau, meddalwedd a phethau rhyngweithiol. Mae tag VAIL yn dangos beth mae rhywbeth ei angen gan dy olwg, dy glyw, mewnbwn corfforol ac iaith.\r
home-example = Enghraifft:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = clicia i weld beth mae'n ei olygu neu\r
home-example-aria = Archwilio tag VAIL enghreifftiol { $tag }\r
home-browse-tags = pora tagiau\r
home-create-own = crea dy un dy hun\r
\r
home-demands = Gofynion\r
pillar-vision = Golwg\r
pillar-vision-desc = Faint o olwg sydd ei angen, o chwarae heb olwg i sgriniau prysur.\r
pillar-audio = Clyw\r
pillar-audio-desc = Faint o glyw sydd ei angen, o ddefnydd di-sain i arwyddion sain gorfodol.\r
pillar-input = Mewnbwn\r
pillar-input-desc = Pa mor gyflym neu gymhleth yw'r rheolyddion, ynghyd â'r dyfeisiau a gefnogir.\r
pillar-language = Iaith\r
pillar-language-desc = Pa mor gymhleth yw'r iaith a pha ieithoedd sydd wedi'u cynnwys.\r
\r
home-scale = Graddfa\r
tier-0-label = Ddim yn angenrheidiol\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Ddim yn angenrheidiol ar gyfer y profiad llawn; ni chollir dim hebddo (e.e. \`A0\` yn dawel neu gyda chapsiynau llawn, \`L0\` dim geiriau).\r
tier-1-label = Dewisol\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Yn ychwanegu ystyr, awyrgylch neu deimlad, ond mae'n gweithio'n llawn hebddo (e.e. cerddoriaeth yn \`A1\`, delweddau yn \`V1\`).\r
tier-low-label = Isel\r
tier-low-symbol-sr = Symbol - (cysylltnod):\r
tier-low-desc = Angen ysgafn iawn: rhyngwyneb mawr, cyflymder hamddenol neu labeli byr, syml.\r
tier-std-label = Safonol\r
tier-std-symbol-sr = Gwag (dim symbol):\r
tier-std-desc = Disgwyliadau bob dydd arferol ar gyfer meddalwedd neu gemau.\r
tier-heavy-label = Trwm\r
tier-heavy-symbol-sr = Symbol ! (ebychod):\r
tier-heavy-desc = Galw uchel: amseryddion llym, arwyddion sain gorfodol, rhyngwyneb bach iawn neu iaith anodd.\r
tier-assisted-label = Gyda chymorth\r
tier-assisted-symbol-sr = Symbol * (seren):\r
tier-assisted-desc = Ychwanega at unrhyw lefel pan fydd opsiynau hygyrchedd adeiledig wedi'u cynnwys.\r
\r
home-devices-title = Codau Dyfeisiau Mewnbwn\r
home-devices-note = Gyda'i gilydd = A (\`mk\`), slaes = NEU (\`m/t\`).\r
home-lang-codes-title = Codau Iaith\r
home-lang-codes-note = Mae codau iaith dwy lythyren yn dilyn y lefel \`L\`.\r
home-lang-code-0 = Dim geiriau (dim cod)\r
home-lang-code-1-3 = Codau wedi'u cysylltu â \`/\` (e.e. \`Len/de\`)\r
home-lang-code-4-plus = Cyfanswm mewn cromfachau (e.e. \`L(12)\`)\r
\r
# Input devices\r
device-m = Llygoden\r
device-k = Bysellfwrdd\r
device-t = Cyffwrdd\r
device-p = Pin\r
device-g = Rheolydd gêm\r
device-w = Olwyn llywio\r
device-w-full = Olwyn rasio\r
device-n = Symudiad\r
device-b = Corff\r
device-c = Camera\r
device-v = Llais\r
device-s = Switsh\r
device-s-full = Switsh addasol\r
device-o = Arall\r
device-o-full = Mewnbwn arall\r
\r
# Tag explainer & parser\r
explainer-no-tag = Ni roddwyd tag VAIL\r
explainer-hint-default = Rho'r tag VAIL ar ôl \`#\` yn yr URL.\r
explainer-invalid-title = Tag VAIL annilys\r
explainer-expected-format = Fformat disgwyliedig: V[lefel][*]:A[lefel][*]:I[lefel][*][dyfeisiau]:L[lefel][*][ieithoedd]\r
explainer-read-overview = Darllen trosolwg VAIL\r
tag-aria = Tag VAIL { $tag }\r
\r
error-empty-tag = Tag VAIL gwag.\r
error-slot-count = Disgwyliwyd 4 rhan wedi'u gwahanu gan golonau (V:A:I:L), cafwyd { $count }.\r
error-invalid-input-tier = Ni all Mewnbwn (I) ddefnyddio 0 nac 1; mae angen mewnbwn bob amser.\r
error-invalid-syntax = Nid yw un neu fwy o rannau yn cyd-fynd â'r fformat VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Y gêm hon\r
    [s] Y feddalwedd hon\r
    [w] Y wefan hon\r
    [v] Y gwasanaeth hwn\r
    [e] Y profiad hwn\r
   *[t] Y peth hwn\r
}\r
subject-mid = { $categoryType ->\r
    [g] y gêm hon\r
    [s] y feddalwedd hon\r
    [w] y wefan hon\r
    [v] y gwasanaeth hwn\r
    [e] y profiad hwn\r
   *[t] y peth hwn\r
}\r
\r
desc-v-0 = Nid oes angen golwg o gwbl ar { $subject-mid }. Gall defnyddwyr dall ddefnyddio a siarad am bopeth sydd { $categoryType ->\r
    [g] ynddi\r
    [s] ynddi\r
    [w] ynddi\r
   *[other] ynddo\r
}.\r
desc-v-1 = Mae gan { $subject-mid } ddelweddau sy'n ychwanegu ystyr neu deimlad, ond mae'n gweithio'n llawn heb olwg.\r
desc-v-low = Dim ond golwg sylfaenol sydd ei angen ar { $subject-mid }, gyda siapiau mawr, cyferbyniad uchel a rhyngwyneb syml.\r
desc-v-std = Mae { $subject-mid } yn defnyddio golwg arferol ar gyfer dewislenni, testun ac arwyddion gweledol nodweddiadol.\r
desc-v-heavy = Mae gan { $subject-mid } alw uchel ar olwg, fel rhyngwyneb bach iawn, arwyddion lliw yn unig neu sgriniau prysur.\r
\r
desc-a-0 = Nid oes angen sain o gwbl ar { $subject-mid }. Gall defnyddwyr byddar ddefnyddio a siarad am bopeth sydd { $categoryType ->\r
    [g] ynddi\r
    [s] ynddi\r
    [w] ynddi\r
   *[other] ynddo\r
}.\r
desc-a-1 = Mae gan { $subject-mid } sain sy'n ychwanegu ystyr neu deimlad, ond mae'n gweithio'n llawn heb glyw.\r
desc-a-low = Dim ond ymwybyddiaeth sylfaenol o sain sydd ei angen ar { $subject-mid }.\r
desc-a-std = Mae { $subject-mid } yn defnyddio clyw arferol ar gyfer lleferydd ac arwyddion sain nodweddiadol.\r
desc-a-heavy = Mae angen clyw da ar { $subject-mid }, fel amseru rhythm neu wrando am gyfeiriad sain.\r
\r
desc-i-low = Mae { $subject-mid } yn defnyddio gweithredoedd tawel a syml.\r
desc-i-std = Mae { $subject-mid } yn defnyddio cyflymder arferol a rheolyddion bob dydd.\r
desc-i-heavy = Mae angen ymatebion cyflym, amseryddion llym neu reolyddion dwys ar { $subject-mid }.\r
\r
desc-l-0 = Nid oes gan { $subject-mid } unrhyw eiriau yn unman.\r
desc-l-1 = Mae gan { $subject-mid } eiriau, ond mae'n gweithio gydag eiconau a lluniau yn unig.\r
desc-l-low = Dim ond geiriau syml, labeli byr a chyfarwyddiadau clir y mae { $subject-mid } yn eu defnyddio.\r
desc-l-std = Mae { $subject-mid } yn defnyddio iaith arferol ar gyfer dewislenni ac ymgomion bob dydd.\r
desc-l-heavy = Mae { $subject-mid } yn defnyddio iaith anodd, fel testunau hir, chwarae ar eiriau neu leferydd cyflym.\r
\r
assisted-v = Yn cynnwys opsiynau golwg fel moddau dallineb lliw neu ryngwyneb y gellir ei ailfeintio.\r
assisted-a = Yn cynnwys opsiynau sain fel capsiynau neu lithryddion sain ar wahân.\r
assisted-i = Yn cynnwys opsiynau mewnbwn fel bysellau wedi'u haddasu neu foddau cymorth.\r
assisted-l = Yn cynnwys opsiynau iaith fel ffontiau cyfeillgar i ddyslecsia neu iaith glir.\r
\r
extra-accepted-input = Mewnbwn a dderbynnir: { $methods }.\r
extra-or = neu\r
extra-no-lang = Dim geiriau ysgrifenedig na llafar.\r
extra-lang-count = Yn cefnogi { $count } { $count ->\r
    [zero] iaith\r
    [one] iaith\r
    [two] iaith\r
    [few] iaith\r
    [many] iaith\r
   *[other] iaith\r
}.\r
extra-lang-list = { $count ->\r
    [one] Iaith a gefnogir\r
   *[other] Ieithoedd a gefnogir\r
}: { $list }.\r
\r
# Browse page\r
search-title = Pori drwy'r Gofrestrfa - VAIL\r
search-empty-title = Ni chanfuwyd unrhyw gofnodion yn cyfateb\r
search-empty-body = Methu dod o hyd i'r hyn sydd ei angen arnat?\r
search-empty-cta = Ychwanega dy hun\r
search-inspect-tag = Archwilio tag VAIL\r
search-pagination = Tudalennaeth\r
search-prev = Blaenorol\r
search-next = Nesaf\r
search-page-of = Tudalen { $current } o { $total }\r
search-status = Yn dangos { $shown } o { $total } { $total ->\r
    [one] cofnod\r
   *[other] cofnod\r
}, tudalen { $current } o { $totalPages }.\r
search-status-empty = Ni chanfuwyd unrhyw gofnodion yn cyfateb.\r
\r
# Quiz page\r
quiz-title = Creu Tag VAIL - VAIL\r
quiz-step-status = Cam { $current } o { $total }\r
quiz-cat-heading = Ar gyfer beth mae hwn?\r
quiz-cat-game = Gêm\r
quiz-cat-game-desc = Gêm fideo neu gêm ryngweithiol\r
quiz-cat-software = Meddalwedd\r
quiz-cat-software-desc = Ap, teclyn neu raglen\r
quiz-cat-website = Gwefan\r
quiz-cat-website-desc = Tudalen we neu siop ar-lein\r
quiz-cat-service = Gwasanaeth\r
quiz-cat-service-desc = Bancio, archebu, teithio neu gymorth\r
quiz-cat-experience = Profiad\r
quiz-cat-experience-desc = VR/AR, ystafell ddianc neu amgueddfa\r
quiz-cat-thing = Peth\r
quiz-cat-thing-desc = Dyfais, peiriant tocynnau neu beth arall\r
\r
quiz-v-tier-heading = Faint o olwg sydd ei angen ar { $subject-mid }?\r
quiz-v-assisted-heading = A yw { $subject-mid } yn cynnwys opsiynau golwg?\r
quiz-v-assisted-yes-desc = Moddau dallineb lliw, rhyngwyneb y gellir ei ailfeintio, cyferbyniad uchel neu ddarllen sgrin\r
quiz-v-assisted-no-desc = Dim opsiynau golwg adeiledig\r
\r
quiz-a-tier-heading = Faint o glyw sydd ei angen ar { $subject-mid }?\r
quiz-a-assisted-heading = A yw { $subject-mid } yn cynnwys opsiynau sain?\r
quiz-a-assisted-yes-desc = Capsiynau, arwyddion sain gweledol neu lithryddion sain ar wahân\r
quiz-a-assisted-no-desc = Dim opsiynau sain adeiledig\r
\r
quiz-i-tier-heading = Pa mor heriol yw'r rheolyddion a'r amseru ar gyfer { $subject-mid }?\r
quiz-i-tier-note = Mae angen mewnbwn bob amser, felly nid yw \`0\` nac \`1\` yn berthnasol.\r
quiz-i-assisted-heading = A yw { $subject-mid } yn cynnwys opsiynau mewnbwn?\r
quiz-i-assisted-yes-desc = Bysellau wedi'u haddasu, toglio yn lle dal, llithryddion cyflymder neu foddau cymorth\r
quiz-i-assisted-no-desc = Dim opsiynau mewnbwn adeiledig\r
quiz-i-methods-heading = Pa ddyfeisiau mewnbwn sy'n gweithio gyda { $categoryType ->\r
    [g] hi\r
    [s] hi\r
    [w] hi\r
   *[other] fo\r
}?\r
quiz-i-methods-placeholder = e.e. Llygoden + Bysellfwrdd, Cyffwrdd\r
quiz-i-methods-group = Opsiwn mewnbwn { $index }\r
quiz-i-methods-remove = Tynnu opsiwn mewnbwn\r
quiz-i-methods-add = + Ychwanegu opsiwn mewnbwn arall\r
\r
quiz-l-tier-heading = Pa mor gymhleth yw'r iaith yn { $subject-mid }?\r
quiz-l-assisted-heading = A yw { $subject-mid } yn cynnwys opsiynau iaith?\r
quiz-l-assisted-yes-desc = Ffontiau cyfeillgar i ddyslecsia, iaith glir neu ganllawiau geiriau\r
quiz-l-assisted-no-desc = Dim opsiynau iaith adeiledig\r
quiz-l-count-heading = Faint o ieithoedd sydd gan { $subject-mid }?\r
quiz-l-count-aria = Nifer yr ieithoedd a gefnogir\r
quiz-l-count-error = Rho rif cyfan o 1 neu fwy.\r
quiz-l-count-note = Ysgrifennir fel \`({ $count })\`.\r
quiz-l-codes-heading = Pa { $count ->\r
    [one] iaith\r
   *[other] ieithoedd\r
} sydd gan { $subject-mid }?\r
quiz-l-search-placeholder = Chwilio ieithoedd (e.e. Cymraeg, ja, Sbaeneg)\r
quiz-l-search-aria = Chwilio ieithoedd\r
quiz-l-selected-count = Dewiswyd { $selected } / { $total }\r
quiz-l-empty = Nid oes unrhyw iaith yn cyfateb i "{ $query }".\r
\r
quiz-yes = Ydy\r
quiz-no = Na\r
quiz-result-heading = Mae dy dag VAIL yn barod\r
quiz-open-explainer = Agor yn yr esboniwr\r
quiz-snippet-url = Dolen yr esboniwr\r
quiz-snippet-tag = Tag plaen\r
quiz-copy = Copïo\r
quiz-copied = Wedi'i gopïo!\r
quiz-back = Nôl\r
quiz-start-over = Dechrau eto\r
quiz-continue = Parhau\r
quiz-finish = Gorffen\r
quiz-add-to-registry = Ychwanegu i'r gofrestrfa\r
\r
# Registry item & trait pages\r
item-meta-desc = Tag hygyrchedd VAIL { $title } ({ $category }): { $vail }.\r
item-edit-entry = Golygu ar GitHub\r
item-like-this-g = Gemau fel hyn\r
item-like-this-s = Meddalwedd fel hyn\r
item-like-this-w = Gwefannau fel hyn\r
item-like-this-v = Gwasanaethau fel hyn\r
item-like-this-e = Profiadau fel hyn\r
item-like-this-t = Pethau fel hyn\r
\r
trait-across-categories = Ar draws categorïau ({ $count })\r
trait-no-vision = Dim angen golwg\r
trait-optional-vision = Golwg dewisol\r
trait-low-vision = Galw isel am olwg\r
trait-assisted-vision = Opsiynau golwg\r
trait-heavy-vision = Galw uchel am olwg\r
trait-no-audio = Dim angen clyw\r
trait-optional-audio = Clyw dewisol\r
trait-low-audio = Galw isel am glyw\r
trait-assisted-audio = Opsiynau sain\r
trait-heavy-audio = Galw uchel am glyw\r
trait-low-input = Rheolyddion syml\r
trait-assisted-input = Opsiynau mewnbwn\r
trait-heavy-input = Rheolyddion dwys\r
trait-no-language = Heb iaith\r
trait-optional-language = Iaith ddewisol\r
trait-low-language = Iaith syml\r
trait-assisted-language = Opsiynau iaith\r
trait-heavy-language = Iaith anodd\r
\r
# Submit page\r
submit-title = Ychwanegu i'r Gofrestrfa\r
submit-lead = Ychwanega linell at registry.csv ar GitHub ac agor pull request.\r
submit-open-github = Golygu registry.csv ar GitHub\r
`;export{e as default};