# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Neidio i'r prif gynnwys
nav-primary = Prif lywio
nav-create = Creu
nav-create-aria = Creu tag VAIL
nav-search = Pori
nav-search-aria = Pori drwy'r gofrestrfa
nav-search-placeholder = Chwilio yn ôl teitl neu dag VAIL (e.e. Celeste, L0, I!*)
nav-a11y-aria = Opsiynau arddangos a darllen
nav-lang-aria = Iaith: { $name }
opens-new-tab = (yn agor mewn tab newydd)

# Accessibility menu
a11y-menu-title = Arddangos a Darllen
a11y-theme-label = Thema
a11y-theme-dark = Tywyll
a11y-theme-light = Golau
a11y-theme-high-contrast = Cyferbyniad Uchel
a11y-scale-label = Maint y testun
a11y-font-label = Ffont darllen
a11y-font-default = Rhagosodedig
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Ailosod i'r rhagosodiadau

# Language menu
lang-menu-title = Iaith
lang-search-placeholder = Chwilio ieithoedd...
lang-search-aria = Chwilio ieithoedd y rhyngwyneb
lang-empty = Dim ieithoedd yn cyfateb

# Home page
site-description = Mae VAIL yn dag hygyrchedd byr a hawdd ei ddarllen ar gyfer gemau, meddalwedd a phethau rhyngweithiol.
home-lead = Tag hygyrchedd byr ar gyfer gemau, meddalwedd a phethau rhyngweithiol. Mae tag VAIL yn dangos beth mae rhywbeth ei angen gan dy olwg, dy glyw, mewnbwn corfforol ac iaith.
home-example = Enghraifft:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = clicia i weld beth mae'n ei olygu neu
home-example-aria = Archwilio tag VAIL enghreifftiol { $tag }
home-browse-tags = pora tagiau
home-create-own = crea dy un dy hun

home-demands = Gofynion
pillar-vision = Golwg
pillar-vision-desc = Faint o olwg sydd ei angen, o chwarae heb olwg i sgriniau prysur.
pillar-audio = Clyw
pillar-audio-desc = Faint o glyw sydd ei angen, o ddefnydd di-sain i arwyddion sain gorfodol.
pillar-input = Mewnbwn
pillar-input-desc = Pa mor gyflym neu gymhleth yw'r rheolyddion, ynghyd â'r dyfeisiau a gefnogir.
pillar-language = Iaith
pillar-language-desc = Pa mor gymhleth yw'r iaith a pha ieithoedd sydd wedi'u cynnwys.

home-scale = Graddfa
tier-0-label = Ddim yn angenrheidiol
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Ddim yn angenrheidiol ar gyfer y profiad llawn; ni chollir dim hebddo (e.e. `A0` yn dawel neu gyda chapsiynau llawn, `L0` dim geiriau).
tier-1-label = Dewisol
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Yn ychwanegu ystyr, awyrgylch neu deimlad, ond mae'n gweithio'n llawn hebddo (e.e. cerddoriaeth yn `A1`, delweddau yn `V1`).
tier-low-label = Isel
tier-low-symbol-sr = Symbol - (cysylltnod):
tier-low-desc = Angen ysgafn iawn: rhyngwyneb mawr, cyflymder hamddenol neu labeli byr, syml.
tier-std-label = Safonol
tier-std-symbol-sr = Gwag (dim symbol):
tier-std-desc = Disgwyliadau bob dydd arferol ar gyfer meddalwedd neu gemau.
tier-heavy-label = Trwm
tier-heavy-symbol-sr = Symbol ! (ebychod):
tier-heavy-desc = Galw uchel: amseryddion llym, arwyddion sain gorfodol, rhyngwyneb bach iawn neu iaith anodd.
tier-assisted-label = Gyda chymorth
tier-assisted-symbol-sr = Symbol * (seren):
tier-assisted-desc = Ychwanega at unrhyw lefel pan fydd opsiynau hygyrchedd adeiledig wedi'u cynnwys.

home-devices-title = Codau Dyfeisiau Mewnbwn
home-devices-note = Gyda'i gilydd = A (`mk`), slaes = NEU (`m/t`).
home-lang-codes-title = Codau Iaith
home-lang-codes-note = Mae codau iaith dwy lythyren yn dilyn y lefel `L`.
home-lang-code-0 = Dim geiriau (dim cod)
home-lang-code-1-3 = Codau wedi'u cysylltu â `/` (e.e. `Len/de`)
home-lang-code-4-plus = Cyfanswm mewn cromfachau (e.e. `L(12)`)

# Input devices
device-m = Llygoden
device-k = Bysellfwrdd
device-t = Cyffwrdd
device-p = Pin
device-g = Rheolydd gêm
device-w = Olwyn llywio
device-w-full = Olwyn rasio
device-n = Symudiad
device-b = Corff
device-c = Camera
device-v = Llais
device-s = Switsh
device-s-full = Switsh addasol
device-o = Arall
device-o-full = Mewnbwn arall

# Tag explainer & parser
explainer-no-tag = Ni roddwyd tag VAIL
explainer-hint-default = Rho'r tag VAIL ar ôl `#` yn yr URL.
explainer-invalid-title = Tag VAIL annilys
explainer-expected-format = Fformat disgwyliedig: V[lefel][*]:A[lefel][*]:I[lefel][*][dyfeisiau]:L[lefel][*][ieithoedd]
explainer-read-overview = Darllen trosolwg VAIL
tag-aria = Tag VAIL { $tag }

error-empty-tag = Tag VAIL gwag.
error-slot-count = Disgwyliwyd 4 rhan wedi'u gwahanu gan golonau (V:A:I:L), cafwyd { $count }.
error-invalid-input-tier = Ni all Mewnbwn (I) ddefnyddio 0 nac 1; mae angen mewnbwn bob amser.
error-invalid-syntax = Nid yw un neu fwy o rannau yn cyd-fynd â'r fformat VAIL.

subject = { $categoryType ->
    [g] Y gêm hon
    [s] Y feddalwedd hon
    [w] Y wefan hon
    [v] Y gwasanaeth hwn
    [e] Y profiad hwn
   *[t] Y peth hwn
}
subject-mid = { $categoryType ->
    [g] y gêm hon
    [s] y feddalwedd hon
    [w] y wefan hon
    [v] y gwasanaeth hwn
    [e] y profiad hwn
   *[t] y peth hwn
}

desc-v-0 = Nid oes angen golwg o gwbl ar { $subject-mid }. Gall defnyddwyr dall ddefnyddio a siarad am bopeth sydd { $categoryType ->
    [g] ynddi
    [s] ynddi
    [w] ynddi
   *[other] ynddo
}.
desc-v-1 = Mae gan { $subject-mid } ddelweddau sy'n ychwanegu ystyr neu deimlad, ond mae'n gweithio'n llawn heb olwg.
desc-v-low = Dim ond golwg sylfaenol sydd ei angen ar { $subject-mid }, gyda siapiau mawr, cyferbyniad uchel a rhyngwyneb syml.
desc-v-std = Mae { $subject-mid } yn defnyddio golwg arferol ar gyfer dewislenni, testun ac arwyddion gweledol nodweddiadol.
desc-v-heavy = Mae gan { $subject-mid } alw uchel ar olwg, fel rhyngwyneb bach iawn, arwyddion lliw yn unig neu sgriniau prysur.

desc-a-0 = Nid oes angen sain o gwbl ar { $subject-mid }. Gall defnyddwyr byddar ddefnyddio a siarad am bopeth sydd { $categoryType ->
    [g] ynddi
    [s] ynddi
    [w] ynddi
   *[other] ynddo
}.
desc-a-1 = Mae gan { $subject-mid } sain sy'n ychwanegu ystyr neu deimlad, ond mae'n gweithio'n llawn heb glyw.
desc-a-low = Dim ond ymwybyddiaeth sylfaenol o sain sydd ei angen ar { $subject-mid }.
desc-a-std = Mae { $subject-mid } yn defnyddio clyw arferol ar gyfer lleferydd ac arwyddion sain nodweddiadol.
desc-a-heavy = Mae angen clyw da ar { $subject-mid }, fel amseru rhythm neu wrando am gyfeiriad sain.

desc-i-low = Mae { $subject-mid } yn defnyddio gweithredoedd tawel a syml.
desc-i-std = Mae { $subject-mid } yn defnyddio cyflymder arferol a rheolyddion bob dydd.
desc-i-heavy = Mae angen ymatebion cyflym, amseryddion llym neu reolyddion dwys ar { $subject-mid }.

desc-l-0 = Nid oes gan { $subject-mid } unrhyw eiriau yn unman.
desc-l-1 = Mae gan { $subject-mid } eiriau, ond mae'n gweithio gydag eiconau a lluniau yn unig.
desc-l-low = Dim ond geiriau syml, labeli byr a chyfarwyddiadau clir y mae { $subject-mid } yn eu defnyddio.
desc-l-std = Mae { $subject-mid } yn defnyddio iaith arferol ar gyfer dewislenni ac ymgomion bob dydd.
desc-l-heavy = Mae { $subject-mid } yn defnyddio iaith anodd, fel testunau hir, chwarae ar eiriau neu leferydd cyflym.

assisted-v = Yn cynnwys opsiynau golwg fel moddau dallineb lliw neu ryngwyneb y gellir ei ailfeintio.
assisted-a = Yn cynnwys opsiynau sain fel capsiynau neu lithryddion sain ar wahân.
assisted-i = Yn cynnwys opsiynau mewnbwn fel bysellau wedi'u haddasu neu foddau cymorth.
assisted-l = Yn cynnwys opsiynau iaith fel ffontiau cyfeillgar i ddyslecsia neu iaith glir.

extra-accepted-input = Mewnbwn a dderbynnir: { $methods }.
extra-or = neu
extra-no-lang = Dim geiriau ysgrifenedig na llafar.
extra-lang-count = Yn cefnogi { $count } { $count ->
    [zero] iaith
    [one] iaith
    [two] iaith
    [few] iaith
    [many] iaith
   *[other] iaith
}.
extra-lang-list = { $count ->
    [one] Iaith a gefnogir
   *[other] Ieithoedd a gefnogir
}: { $list }.

# Browse page
search-title = Pori drwy'r Gofrestrfa - VAIL
search-empty-title = Ni chanfuwyd unrhyw gofnodion yn cyfateb
search-empty-body = Methu dod o hyd i'r hyn sydd ei angen arnat?
search-empty-cta = Ychwanega dy hun
search-inspect-tag = Archwilio tag VAIL
search-pagination = Tudalennaeth
search-prev = Blaenorol
search-next = Nesaf
search-page-of = Tudalen { $current } o { $total }
search-status = Yn dangos { $shown } o { $total } { $total ->
    [one] cofnod
   *[other] cofnod
}, tudalen { $current } o { $totalPages }.
search-status-empty = Ni chanfuwyd unrhyw gofnodion yn cyfateb.

# Quiz page
quiz-title = Creu Tag VAIL - VAIL
quiz-step-status = Cam { $current } o { $total }
quiz-cat-heading = Ar gyfer beth mae hwn?
quiz-cat-game = Gêm
quiz-cat-game-desc = Gêm fideo neu gêm ryngweithiol
quiz-cat-software = Meddalwedd
quiz-cat-software-desc = Ap, teclyn neu raglen
quiz-cat-website = Gwefan
quiz-cat-website-desc = Tudalen we neu siop ar-lein
quiz-cat-service = Gwasanaeth
quiz-cat-service-desc = Bancio, archebu, teithio neu gymorth
quiz-cat-experience = Profiad
quiz-cat-experience-desc = VR/AR, ystafell ddianc neu amgueddfa
quiz-cat-thing = Peth
quiz-cat-thing-desc = Dyfais, peiriant tocynnau neu beth arall

quiz-v-tier-heading = Faint o olwg sydd ei angen ar { $subject-mid }?
quiz-v-assisted-heading = A yw { $subject-mid } yn cynnwys opsiynau golwg?
quiz-v-assisted-yes-desc = Moddau dallineb lliw, rhyngwyneb y gellir ei ailfeintio, cyferbyniad uchel neu ddarllen sgrin
quiz-v-assisted-no-desc = Dim opsiynau golwg adeiledig

quiz-a-tier-heading = Faint o glyw sydd ei angen ar { $subject-mid }?
quiz-a-assisted-heading = A yw { $subject-mid } yn cynnwys opsiynau sain?
quiz-a-assisted-yes-desc = Capsiynau, arwyddion sain gweledol neu lithryddion sain ar wahân
quiz-a-assisted-no-desc = Dim opsiynau sain adeiledig

quiz-i-tier-heading = Pa mor heriol yw'r rheolyddion a'r amseru ar gyfer { $subject-mid }?
quiz-i-tier-note = Mae angen mewnbwn bob amser, felly nid yw `0` nac `1` yn berthnasol.
quiz-i-assisted-heading = A yw { $subject-mid } yn cynnwys opsiynau mewnbwn?
quiz-i-assisted-yes-desc = Bysellau wedi'u haddasu, toglio yn lle dal, llithryddion cyflymder neu foddau cymorth
quiz-i-assisted-no-desc = Dim opsiynau mewnbwn adeiledig
quiz-i-methods-heading = Pa ddyfeisiau mewnbwn sy'n gweithio gyda { $categoryType ->
    [g] hi
    [s] hi
    [w] hi
   *[other] fo
}?
quiz-i-methods-placeholder = e.e. Llygoden + Bysellfwrdd, Cyffwrdd
quiz-i-methods-group = Opsiwn mewnbwn { $index }
quiz-i-methods-remove = Tynnu opsiwn mewnbwn
quiz-i-methods-add = + Ychwanegu opsiwn mewnbwn arall

quiz-l-tier-heading = Pa mor gymhleth yw'r iaith yn { $subject-mid }?
quiz-l-assisted-heading = A yw { $subject-mid } yn cynnwys opsiynau iaith?
quiz-l-assisted-yes-desc = Ffontiau cyfeillgar i ddyslecsia, iaith glir neu ganllawiau geiriau
quiz-l-assisted-no-desc = Dim opsiynau iaith adeiledig
quiz-l-count-heading = Faint o ieithoedd sydd gan { $subject-mid }?
quiz-l-count-aria = Nifer yr ieithoedd a gefnogir
quiz-l-count-error = Rho rif cyfan o 1 neu fwy.
quiz-l-count-note = Ysgrifennir fel `({ $count })`.
quiz-l-codes-heading = Pa { $count ->
    [one] iaith
   *[other] ieithoedd
} sydd gan { $subject-mid }?
quiz-l-search-placeholder = Chwilio ieithoedd (e.e. Cymraeg, ja, Sbaeneg)
quiz-l-search-aria = Chwilio ieithoedd
quiz-l-selected-count = Dewiswyd { $selected } / { $total }
quiz-l-empty = Nid oes unrhyw iaith yn cyfateb i "{ $query }".

quiz-yes = Ydy
quiz-no = Na
quiz-result-heading = Mae dy dag VAIL yn barod
quiz-open-explainer = Agor yn yr esboniwr
quiz-snippet-url = Dolen yr esboniwr
quiz-snippet-tag = Tag plaen
quiz-copy = Copïo
quiz-copied = Wedi'i gopïo!
quiz-back = Nôl
quiz-start-over = Dechrau eto
quiz-continue = Parhau
quiz-finish = Gorffen
quiz-add-to-registry = Ychwanegu i'r gofrestrfa

# Registry item & trait pages
item-meta-desc = Tag hygyrchedd VAIL { $title } ({ $category }): { $vail }.
item-edit-entry = Golygu ar GitHub
item-like-this-g = Gemau fel hyn
item-like-this-s = Meddalwedd fel hyn
item-like-this-w = Gwefannau fel hyn
item-like-this-v = Gwasanaethau fel hyn
item-like-this-e = Profiadau fel hyn
item-like-this-t = Pethau fel hyn

trait-across-categories = Ar draws categorïau ({ $count })
trait-no-vision = Dim angen golwg
trait-optional-vision = Golwg dewisol
trait-low-vision = Galw isel am olwg
trait-assisted-vision = Opsiynau golwg
trait-heavy-vision = Galw uchel am olwg
trait-no-audio = Dim angen clyw
trait-optional-audio = Clyw dewisol
trait-low-audio = Galw isel am glyw
trait-assisted-audio = Opsiynau sain
trait-heavy-audio = Galw uchel am glyw
trait-low-input = Rheolyddion syml
trait-assisted-input = Opsiynau mewnbwn
trait-heavy-input = Rheolyddion dwys
trait-no-language = Heb iaith
trait-optional-language = Iaith ddewisol
trait-low-language = Iaith syml
trait-assisted-language = Opsiynau iaith
trait-heavy-language = Iaith anodd

# Submit page
submit-title = Ychwanegu i'r Gofrestrfa
submit-lead = Ychwanega linell at registry.csv ar GitHub ac agor pull request.
submit-open-github = Golygu registry.csv ar GitHub
