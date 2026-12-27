# Made by me (RedDev)

# Shared / Navigation
skip-to-main = o tawa insa lipu
nav-primary = nasin lawa
nav-create = o pali
nav-create-aria = o pali e sitelen VAIL
nav-search = o lukin
nav-search-aria = o lukin e sitelen VAIL lon lipu
nav-search-placeholder = o alasa kepeken nimi anu sitelen VAIL (sama: Celeste, L0, I!*)
nav-a11y-aria = nasin lukin, nasin lipu
nav-lang-aria = toki: { $name }
opens-new-tab = (ni li open lon lipu sin)

# Accessibility menu
a11y-menu-title = lukin, lipu
a11y-theme-label = kule lipu
a11y-theme-dark = pimeja
a11y-theme-light = walo
a11y-theme-high-contrast = wawa
a11y-scale-label = suli sitelen
a11y-font-label = nasin sitelen
a11y-font-default = nasin open
a11y-font-hyperlegible = linja pi lukin pona
a11y-reset = o tawa nasin open

# Language menu
lang-menu-title = toki
lang-search-placeholder = o alasa e toki...
lang-search-aria = o alasa e toki pi ilo ni
lang-empty = toki ni li lon ala

# Home page
site-description = VAIL li sitelen lili pi lukin pona tawa musi, tawa ilo, tawa ijo ante.
home-lead = sitelen lili tawa musi, tawa ilo, tawa ijo ante. sitelen VAIL li pana e sona ni: ijo li wile e lukin seme, e kute seme, e nasin luka seme, e nasin toki seme.
home-example = ijo lukin:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = o luka nena tan wile sona anu:
home-example-aria = o lukin e sitelen VAIL { $tag }
home-browse-tags = o lukin e sitelen
home-create-own = o pali e sitelen

home-demands = wile
pillar-vision = lukin
pillar-vision-desc = ona li wile e lukin pi suli seme, tan kepeken pi lukin ala tawa sitelen mute.
pillar-audio = kute
pillar-audio-desc = ona li wile e kute pi suli seme, tan kepeken pi kalama ala tawa kalama suli.
pillar-input = luka
pillar-input-desc = nasin luka li wawa anu ike pi suli seme. ilo seme li ken.
pillar-language = toki
pillar-language-desc = ona li wile e ken toki pi suli seme. toki seme li lon.

home-scale = suli wile
tier-0-label = wile ala
tier-0-symbol-sr = sitelen 0:
tier-0-desc = kepeken ala ni la, sina ken sona e ale; ijo ala li weka (sama: `A0` kalama ala anu ken sitelen kalama ale, `L0` nimi ala).
tier-1-label = ken
tier-1-symbol-sr = sitelen 1:
tier-1-desc = ni li pana e kon anu pilin, taso kepeken ala ni la, sina ken kepeken ale (sama: kalama musi lon `A1`, sitelen lon `V1`).
tier-low-label = lili
tier-low-symbol-sr = sitelen - (palisa):
tier-low-desc = wile lili taso: sitelen suli, tenpo pona, anu nimi lili.
tier-std-label = meso
tier-std-symbol-sr = ala (sitelen ala):
tier-std-desc = wile pi tenpo ale tawa ilo anu musi.
tier-heavy-label = suli
tier-heavy-symbol-sr = sitelen ! (sitelen wawa):
tier-heavy-desc = wile wawa: tenpo lili taso, kalama wile, sitelen lili mute, anu toki suli.
tier-assisted-label = pona
tier-assisted-symbol-sr = sitelen * (sitelen mun):
tier-assisted-desc = nasin pi pona kepeken li lon la, o pana e ni lon suli wile ale.

home-devices-title = sitelen pi ilo luka
home-devices-note = poka = en (`mk`), palisa = anu (`m/t`).
home-lang-codes-title = sitelen toki
home-lang-codes-note = sitelen toki pi sitelen tu li lon poka pi suli `L`.
home-lang-code-0 = nimi ala (sitelen toki ala)
home-lang-code-1-3 = sitelen toki kepeken `/` (sama: `Len/de`)
home-lang-code-4-plus = mute ale lon insa poki (sama: `L(12)`)

# Input devices
device-m = ilo luka
device-k = ilo sitelen
device-t = luka supa
device-p = palisa
device-g = ilo musi
device-w = sike tawa
device-w-full = sike tawa tomo
device-n = tawa
device-b = sijelo
device-c = ilo lukin
device-v = uta
device-s = nena wan/tu
device-s-full = ilo nena pona wan anu tu
device-o = ante
device-o-full = nasin luka ante

# Tag explainer & parser
explainer-no-tag = sitelen VAIL li lon ala
explainer-hint-default = o pana e sitelen VAIL lon poka `#` lon nimi linluwi.
explainer-invalid-title = sitelen VAIL li pakala
explainer-expected-format = nasin wile: V[suli][*]:A[suli][*]:I[suli][*][ilo]:L[suli][*][toki]
explainer-read-overview = o lukin e sona VAIL
tag-aria = sitelen VAIL { $tag }

error-empty-tag = sitelen VAIL li jo ala e insa.
error-slot-count = mi wile e kipisi 4 kepeken sitelen ":" (V:A:I:L), taso { $count } li lon.
error-invalid-input-tier = luka (I) li ken ala kepeken 0 anu 1; pali luka li wile lon tenpo ale.
error-invalid-syntax = kipisi li sama ala nasin VAIL.

subject = { $categoryType ->
    [g] musi ni
    [s] ilo ni
    [w] lipu linluwi ni
    [v] pali ni
    [e] pilin ma ni
   *[t] ijo ni
}
subject-mid = { $categoryType ->
    [g] musi ni
    [s] ilo ni
    [w] lipu linluwi ni
    [v] pali ni
    [e] pilin ma ni
   *[t] ijo ni
}

desc-v-0 = { $subject } li wile ala e lukin. jan pi lukin ala li ken kepeken ale ni li ken toki e ale ni.
desc-v-1 = { $subject } li jo e sitelen pi pana kon anu pi pana pilin, taso kepeken ala lukin la, sina ken kepeken ale ni.
desc-v-low = { $subject } li wile e lukin lili taso, kepeken sitelen suli, kepeken kule wawa, kepeken lipu pona.
desc-v-std = { $subject } li kepeken lukin pi jan mute tawa lipu, tawa nimi, tawa sitelen.
desc-v-heavy = { $subject } li wile e lukin wawa, sama: sitelen lili mute, kule taso, anu lipu pi ijo mute.

desc-a-0 = { $subject } li wile ala e kute. jan pi kute ala li ken kepeken ale ni li ken toki e ale ni.
desc-a-1 = { $subject } li jo e kalama pi pana kon anu pi pana pilin, taso kepeken ala kute la, sina ken kepeken ale ni.
desc-a-low = { $subject } li wile e kute lili taso.
desc-a-std = { $subject } li kepeken kute pi jan mute tawa toki uta, tawa kalama sona.
desc-a-heavy = { $subject } li wile e kute wawa, sama: tenpo kalama anu sona pi ma kalama.

desc-i-low = { $subject } li kepeken pali lili pi tenpo pona.
desc-i-std = { $subject } li kepeken tenpo pi jan mute, li kepeken nasin luka pi tenpo ale.
desc-i-heavy = { $subject } li wile e pali wawa, e tenpo lili, anu e nasin luka nasa.

desc-l-0 = { $subject } li jo ala e nimi.
desc-l-1 = { $subject } li jo e nimi, taso kepeken sitelen taso la, sina ken kepeken ale ni.
desc-l-low = { $subject } li kepeken nimi pona, li kepeken toki lili.
desc-l-std = { $subject } li kepeken toki pi jan mute tawa lipu, tawa toki pi tenpo ale.
desc-l-heavy = { $subject } li kepeken toki wawa, sama: lipu suli, musi nimi, anu toki pi tenpo lili.

assisted-v = ona li jo e nasin pi pona lukin, sama: kule ante anu suli lipu ante.
assisted-a = ona li jo e nasin pi pona kute, sama: sitelen kalama anu ante suli kalama.
assisted-i = ona li jo e nasin pi pona luka, sama: ante nena anu ilo pona.
assisted-l = ona li jo e nasin pi pona toki, sama: linja pi lukin pona anu toki pi nimi pona.

extra-accepted-input = nasin luka ken: { $methods }.
extra-or = anu
extra-no-lang = nimi sitelen en nimi uta li lon ala.
extra-lang-count = ona li kepeken toki { $count }.
extra-lang-list = toki: { $list }.

# Browse page
search-title = lipu lukin - VAIL
search-empty-title = mi ken ala lukin e ijo sina
search-empty-body = sina ken ala lukin e ijo wile sina anu seme?
search-empty-cta = o pana e ona
search-inspect-tag = o lukin e sitelen VAIL
search-pagination = kipisi lipu
search-prev = pini
search-next = sin
search-page-of = lipu { $current } lon lipu { $total }
search-status = mi pana e ijo { $shown } lon ijo { $total }, lipu { $current } lon lipu { $totalPages }.
search-status-empty = mi ken ala lukin e ijo sina.

# Quiz page
quiz-title = o pali e sitelen VAIL - VAIL
quiz-step-status = pali { $current } lon { $total }
quiz-cat-heading = ni li seme?
quiz-cat-game = musi
quiz-cat-game-desc = musi ilo anu musi pali
quiz-cat-software = ilo
quiz-cat-software-desc = ilo pali anu ilo sona
quiz-cat-website = lipu linluwi
quiz-cat-website-desc = lipu linluwi anu esun linluwi
quiz-cat-service = pali
quiz-cat-service-desc = mani, tawa, anu pali pona
quiz-cat-experience = pilin ma
quiz-cat-experience-desc = musi lukin VR/AR, tomo weka, anu tomo sona
quiz-cat-thing = ijo
quiz-cat-thing-desc = ilo, ilo esun, anu ijo ante

quiz-v-tier-heading = { $subject } li wile e lukin pi suli seme?
quiz-v-assisted-heading = { $subject } li jo e nasin pi pona lukin anu seme?
quiz-v-assisted-yes-desc = kule ante, suli lipu ante, kule wawa, anu kalama lipu
quiz-v-assisted-no-desc = nasin pi pona lukin li lon ala

quiz-a-tier-heading = { $subject } li wile e kute pi suli seme?
quiz-a-assisted-heading = { $subject } li jo e nasin pi pona kute anu seme?
quiz-a-assisted-yes-desc = sitelen kalama, sitelen lukin pi sona kalama, anu ante pi suli kalama
quiz-a-assisted-no-desc = nasin pi pona kute li lon ala

quiz-i-tier-heading = { $subject } li wile e luka anu tenpo pi suli seme?
quiz-i-tier-note = luka li wile lon tenpo ale, tan ni la `0` en `1` li ken ala.
quiz-i-assisted-heading = { $subject } li jo e nasin pi pona luka anu seme?
quiz-i-assisted-yes-desc = ante nena, ken luka wan, ante tenpo, anu ilo pona
quiz-i-assisted-no-desc = nasin pi pona luka li lon ala
quiz-i-methods-heading = ilo luka seme li ken kepeken?
quiz-i-methods-placeholder = sama: ilo luka + ilo sitelen, luka supa
quiz-i-methods-group = nasin luka { $index }
quiz-i-methods-remove = o weka e nasin luka
quiz-i-methods-add = + o pana e nasin luka ante

quiz-l-tier-heading = { $subject } li wile e sona toki pi suli seme?
quiz-l-assisted-heading = { $subject } li jo e nasin pi pona toki anu seme?
quiz-l-assisted-yes-desc = linja pi lukin pona, toki pi nimi pona, anu sona nimi pona
quiz-l-assisted-no-desc = nasin pi pona toki li lon ala
quiz-l-count-heading = { $subject } li jo e toki pi mute seme?
quiz-l-count-aria = mute toki
quiz-l-count-error = o pana e nanpa tan 1.
quiz-l-count-note = sitelen ona li `({ $count })`.
quiz-l-codes-heading = { $subject } li jo e toki seme?
quiz-l-search-placeholder = o alasa e toki (sama: Inli, ja, Epanja)
quiz-l-search-aria = o alasa e toki
quiz-l-selected-count = { $selected } / { $total } li lon
quiz-l-empty = toki ala li sama "{ $query }".

quiz-yes = lon
quiz-no = ala
quiz-result-heading = sitelen VAIL sina li pini
quiz-open-explainer = o open lon ilo sona
quiz-snippet-url = linluwi pi ilo sona
quiz-snippet-tag = sitelen taso
quiz-copy = o pana tawa poki
quiz-copied = ni li lon poki!
quiz-back = o monsi
quiz-start-over = o sin
quiz-continue = o tawa
quiz-finish = o pini
quiz-add-to-registry = o pana tawa lipu

# Registry item & trait pages
item-meta-desc = sitelen VAIL pi { $title } ({ $category }): { $vail }.
item-edit-entry = o ante lon GitHub
item-like-this-g = musi sama ni
item-like-this-s = ilo sama ni
item-like-this-w = lipu linluwi sama ni
item-like-this-v = pali sama ni
item-like-this-e = pilin ma sama ni
item-like-this-t = ijo sama ni

trait-across-categories = lon kulupu ale ({ $count })
trait-no-vision = wile ala e lukin
trait-optional-vision = lukin li ken taso
trait-low-vision = wile lili e lukin
trait-assisted-vision = nasin pi pona lukin
trait-heavy-vision = wile suli e lukin
trait-no-audio = wile ala e kute
trait-optional-audio = kute li ken taso
trait-low-audio = wile lili e kute
trait-assisted-audio = nasin pi pona kute
trait-heavy-audio = wile suli e kute
trait-low-input = wile lili e luka
trait-assisted-input = nasin pi pona luka
trait-heavy-input = wile suli e luka
trait-no-language = nimi ala
trait-optional-language = toki li ken taso
trait-low-language = toki lili
trait-assisted-language = nasin pi pona toki
trait-heavy-language = wile suli e toki

# Submit page
submit-title = o pana tawa lipu
submit-lead = o pana e linja tawa registry.csv lon GitHub, o pali e lipu Pull Request.
submit-open-github = o ante e registry.csv lon GitHub

# Language name overrides (Toki Pona lacks browser CLDR data)
lang-aa = toki Apale
lang-ab = toki Apasija
lang-ae = toki Awesa
lang-af = toki Apikan
lang-ak = toki Akan
lang-am = toki Amali
lang-an = toki Alakon
lang-ar = toki Alapi
lang-as = toki Asami
lang-av = toki Awali
lang-ay = toki Ajmala
lang-az = toki Asapajan
lang-ba = toki Paskili
lang-be = toki Pelalusi
lang-bg = toki Pokasi
lang-bh = toki Populi
lang-bi = toki Pisilama
lang-bm = toki Panpala
lang-bn = toki Panla
lang-bo = toki Po
lang-br = toki Peton
lang-bs = toki Posina
lang-ca = toki Katala
lang-ce = toki Sesen
lang-ch = toki Samolo
lang-co = toki Kosika
lang-cr = toki Ki
lang-cs = toki Seki
lang-cu = toki Silowi pi tenpo pini
lang-cv = toki Suwasi
lang-cy = toki Kinla
lang-da = toki Tansi
lang-de = toki Tosi
lang-dv = toki Siwewi
lang-dz = toki Sonka pi ma Putan
lang-ee = toki Ewe
lang-el = toki Elena
lang-en = toki Inli
lang-eo = toki Epelanto
lang-es = toki Epanja
lang-et = toki Esi
lang-eu = toki Esuka
lang-fa = toki Pasi
lang-ff = toki Pula
lang-fi = toki Sumi
lang-fj = toki Pisi
lang-fo = toki Palowi
lang-fr = toki Kanse
lang-fy = toki Pelisa
lang-ga = toki Ele
lang-gd = toki Sukosi
lang-gl = toki Kalisa
lang-gn = toki Kalani
lang-gu = toki Kusala
lang-gv = toki Man
lang-ha = toki Awasa
lang-he = toki Iwisi
lang-hi = toki Insi
lang-ho = toki Ili Motu
lang-hr = toki Kowasi
lang-ht = toki Awisi
lang-hu = toki Maja
lang-hy = toki Aja
lang-hz = toki Elelo
lang-ia = toki Intalinwa
lang-id = toki Intonesija
lang-ie = toki Intalinke
lang-ig = toki Ipo
lang-ii = toki I
lang-ik = toki Inupija
lang-io = toki Ito
lang-is = toki Isilan
lang-it = toki Italija
lang-iu = toki Inukitutu
lang-ja = toki Nijon
lang-jv = toki Sawa
lang-ka = toki Katelo
lang-kg = toki Konko
lang-ki = toki Kikuju
lang-kj = toki Kanjama
lang-kk = toki Kasa
lang-kl = toki Kalalisu
lang-km = toki Kame
lang-kn = toki Kanata
lang-ko = toki Anku
lang-kr = toki Kanuli
lang-ks = toki Kasmili
lang-ku = toki Kusi
lang-kv = toki Komi
lang-kw = toki Keno
lang-ky = toki Kikisi
lang-la = toki Lasina
lang-lb = toki Lusepu
lang-lg = toki Kanta
lang-li = toki Linpuku
lang-ln = toki Linkala
lang-lo = toki Lajo
lang-lt = toki Lijatuwa
lang-lu = toki Lupa Katanka
lang-lv = toki Lawi
lang-mg = toki Malakasi
lang-mh = toki Masale
lang-mi = toki Majoli
lang-mk = toki Maketonija
lang-ml = toki Malajalan
lang-mn = toki Monko
lang-mr = toki Malasi
lang-ms = toki Malaju
lang-mt = toki Mata
lang-my = toki Mijama
lang-na = toki Nawelu
lang-nb = toki Nosiki Pokema
lang-nd = toki Netepele lete
lang-ne = toki Nepali
lang-ng = toki Tona
lang-nl = toki Netelan
lang-nn = toki Nosiki Ninosu
lang-no = toki Nosiki
lang-nr = toki Netepele anpa
lang-nv = toki Nawako
lang-ny = toki Nansa
lang-oc = toki Ositan
lang-oj = toki Osipuwe
lang-om = toki Olomo
lang-or = toki Olija
lang-os = toki Osesija
lang-pa = toki Pansapi
lang-pi = toki Pali
lang-pl = toki Posuka
lang-ps = toki Pasuto
lang-pt = toki Potuke
lang-qu = toki Kesuwa
lang-rm = toki Lomanso
lang-rn = toki Lunsi
lang-ro = toki Lomani
lang-ru = toki Losi
lang-rw = toki Kinjawanta
lang-sa = toki Sankita
lang-sc = toki Saletenja
lang-sd = toki Sinsi
lang-se = toki Sami lete
lang-sg = toki Sanko
lang-si = toki Sinala
lang-sk = toki Lowenki
lang-sl = toki Lowensina
lang-sm = toki Samowa
lang-sn = toki Sona
lang-so = toki Somali
lang-sq = toki Sipe
lang-sr = toki Sopi
lang-ss = toki Swasi
lang-st = toki Soto anpa
lang-su = toki Sunta
lang-sv = toki Wensa
lang-sw = toki Sawili
lang-ta = toki Tami
lang-te = toki Teluku
lang-tg = toki Tasiki
lang-th = toki Tawi
lang-ti = toki Sikinja
lang-tk = toki Tukimen
lang-tl = toki Takalo
lang-tn = toki Suwana
lang-to = toki Tonka
lang-tp = toki pona
lang-tr = toki Tuki
lang-ts = toki Sonka pi ma Apika
lang-tt = toki Tata
lang-tw = toki Tuwi
lang-ty = toki Tawisi
lang-ug = toki Uwiku
lang-uk = toki Ukawina
lang-ur = toki Utu
lang-uz = toki Opeki
lang-ve = toki Wenta
lang-vi = toki Wije
lang-vo = toki Olapu
lang-wa = toki Walon
lang-wo = toki Olopu
lang-xh = toki Kosa
lang-yi = toki Isisi
lang-yo = toki Jolupa
lang-za = toki Suwan
lang-zh = toki Sonko
lang-zu = toki Sulu
