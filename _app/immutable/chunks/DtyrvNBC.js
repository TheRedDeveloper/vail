var e=`# Made by me (RedDev)\r
\r
# Shared / Navigation\r
skip-to-main = o tawa insa lipu\r
nav-primary = nasin lawa\r
nav-create = o pali\r
nav-create-aria = o pali e sitelen VAIL\r
nav-search = o lukin\r
nav-search-aria = o lukin e sitelen VAIL lon lipu\r
nav-search-placeholder = o alasa kepeken nimi anu sitelen VAIL (sama: Celeste, L0, I!*)\r
nav-a11y-aria = nasin lukin, nasin lipu\r
nav-lang-aria = toki: { $name }\r
opens-new-tab = (ni li open lon lipu sin)\r
\r
# Accessibility menu\r
a11y-menu-title = lukin, lipu\r
a11y-theme-label = kule lipu\r
a11y-theme-dark = pimeja\r
a11y-theme-light = walo\r
a11y-theme-high-contrast = wawa\r
a11y-scale-label = suli sitelen\r
a11y-font-label = nasin sitelen\r
a11y-font-default = nasin open\r
a11y-font-hyperlegible = linja pi lukin pona\r
a11y-reset = o tawa nasin open\r
\r
# Language menu\r
lang-menu-title = toki\r
lang-search-placeholder = o alasa e toki...\r
lang-search-aria = o alasa e toki pi ilo ni\r
lang-empty = toki ni li lon ala\r
\r
# Home page\r
site-description = VAIL li sitelen lili pi lukin pona tawa musi, tawa ilo, tawa ijo ante.\r
home-lead = sitelen lili tawa musi, tawa ilo, tawa ijo ante. sitelen VAIL li pana e sona ni: ijo li wile e lukin seme, e kute seme, e nasin luka seme, e nasin toki seme.\r
home-example = ijo lukin:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = o luka nena tan wile sona anu:\r
home-example-aria = o lukin e sitelen VAIL { $tag }\r
home-browse-tags = o lukin e sitelen\r
home-create-own = o pali e sitelen\r
\r
home-demands = wile\r
pillar-vision = lukin\r
pillar-vision-desc = ona li wile e lukin pi suli seme, tan kepeken pi lukin ala tawa sitelen mute.\r
pillar-audio = kute\r
pillar-audio-desc = ona li wile e kute pi suli seme, tan kepeken pi kalama ala tawa kalama suli.\r
pillar-input = luka\r
pillar-input-desc = nasin luka li wawa anu ike pi suli seme. ilo seme li ken.\r
pillar-language = toki\r
pillar-language-desc = ona li wile e ken toki pi suli seme. toki seme li lon.\r
\r
home-scale = suli wile\r
tier-0-label = wile ala\r
tier-0-symbol-sr = sitelen 0:\r
tier-0-desc = kepeken ala ni la, sina ken sona e ale; ijo ala li weka (sama: \`A0\` kalama ala anu ken sitelen kalama ale, \`L0\` nimi ala).\r
tier-1-label = ken\r
tier-1-symbol-sr = sitelen 1:\r
tier-1-desc = ni li pana e kon anu pilin, taso kepeken ala ni la, sina ken kepeken ale (sama: kalama musi lon \`A1\`, sitelen lon \`V1\`).\r
tier-low-label = lili\r
tier-low-symbol-sr = sitelen - (palisa):\r
tier-low-desc = wile lili taso: sitelen suli, tenpo pona, anu nimi lili.\r
tier-std-label = meso\r
tier-std-symbol-sr = ala (sitelen ala):\r
tier-std-desc = wile pi tenpo ale tawa ilo anu musi.\r
tier-heavy-label = suli\r
tier-heavy-symbol-sr = sitelen ! (sitelen wawa):\r
tier-heavy-desc = wile wawa: tenpo lili taso, kalama wile, sitelen lili mute, anu toki suli.\r
tier-assisted-label = pona\r
tier-assisted-symbol-sr = sitelen * (sitelen mun):\r
tier-assisted-desc = nasin pi pona kepeken li lon la, o pana e ni lon suli wile ale.\r
\r
home-devices-title = sitelen pi ilo luka\r
home-devices-note = poka = en (\`mk\`), palisa = anu (\`m/t\`).\r
home-lang-codes-title = sitelen toki\r
home-lang-codes-note = sitelen toki pi sitelen tu li lon poka pi suli \`L\`.\r
home-lang-code-0 = nimi ala (sitelen toki ala)\r
home-lang-code-1-3 = sitelen toki kepeken \`/\` (sama: \`Len/de\`)\r
home-lang-code-4-plus = mute ale lon insa poki (sama: \`L(12)\`)\r
\r
# Input devices\r
device-m = ilo luka\r
device-k = ilo sitelen\r
device-t = luka supa\r
device-p = palisa\r
device-g = ilo musi\r
device-w = sike tawa\r
device-w-full = sike tawa tomo\r
device-n = tawa\r
device-b = sijelo\r
device-c = ilo lukin\r
device-v = uta\r
device-s = nena wan/tu\r
device-s-full = ilo nena pona wan anu tu\r
device-o = ante\r
device-o-full = nasin luka ante\r
\r
# Tag explainer & parser\r
explainer-no-tag = sitelen VAIL li lon ala\r
explainer-hint-default = o pana e sitelen VAIL lon poka \`#\` lon nimi linluwi.\r
explainer-invalid-title = sitelen VAIL li pakala\r
explainer-expected-format = nasin wile: V[suli][*]:A[suli][*]:I[suli][*][ilo]:L[suli][*][toki]\r
explainer-read-overview = o lukin e sona VAIL\r
tag-aria = sitelen VAIL { $tag }\r
\r
error-empty-tag = sitelen VAIL li jo ala e insa.\r
error-slot-count = mi wile e kipisi 4 kepeken sitelen ":" (V:A:I:L), taso { $count } li lon.\r
error-invalid-input-tier = luka (I) li ken ala kepeken 0 anu 1; pali luka li wile lon tenpo ale.\r
error-invalid-syntax = kipisi li sama ala nasin VAIL.\r
\r
subject = { $categoryType ->\r
    [g] musi ni\r
    [s] ilo ni\r
    [w] lipu linluwi ni\r
    [v] pali ni\r
    [e] pilin ma ni\r
   *[t] ijo ni\r
}\r
subject-mid = { $categoryType ->\r
    [g] musi ni\r
    [s] ilo ni\r
    [w] lipu linluwi ni\r
    [v] pali ni\r
    [e] pilin ma ni\r
   *[t] ijo ni\r
}\r
\r
desc-v-0 = { $subject } li wile ala e lukin. jan pi lukin ala li ken kepeken ale ni li ken toki e ale ni.\r
desc-v-1 = { $subject } li jo e sitelen pi pana kon anu pi pana pilin, taso kepeken ala lukin la, sina ken kepeken ale ni.\r
desc-v-low = { $subject } li wile e lukin lili taso, kepeken sitelen suli, kepeken kule wawa, kepeken lipu pona.\r
desc-v-std = { $subject } li kepeken lukin pi jan mute tawa lipu, tawa nimi, tawa sitelen.\r
desc-v-heavy = { $subject } li wile e lukin wawa, sama: sitelen lili mute, kule taso, anu lipu pi ijo mute.\r
\r
desc-a-0 = { $subject } li wile ala e kute. jan pi kute ala li ken kepeken ale ni li ken toki e ale ni.\r
desc-a-1 = { $subject } li jo e kalama pi pana kon anu pi pana pilin, taso kepeken ala kute la, sina ken kepeken ale ni.\r
desc-a-low = { $subject } li wile e kute lili taso.\r
desc-a-std = { $subject } li kepeken kute pi jan mute tawa toki uta, tawa kalama sona.\r
desc-a-heavy = { $subject } li wile e kute wawa, sama: tenpo kalama anu sona pi ma kalama.\r
\r
desc-i-low = { $subject } li kepeken pali lili pi tenpo pona.\r
desc-i-std = { $subject } li kepeken tenpo pi jan mute, li kepeken nasin luka pi tenpo ale.\r
desc-i-heavy = { $subject } li wile e pali wawa, e tenpo lili, anu e nasin luka nasa.\r
\r
desc-l-0 = { $subject } li jo ala e nimi.\r
desc-l-1 = { $subject } li jo e nimi, taso kepeken sitelen taso la, sina ken kepeken ale ni.\r
desc-l-low = { $subject } li kepeken nimi pona, li kepeken toki lili.\r
desc-l-std = { $subject } li kepeken toki pi jan mute tawa lipu, tawa toki pi tenpo ale.\r
desc-l-heavy = { $subject } li kepeken toki wawa, sama: lipu suli, musi nimi, anu toki pi tenpo lili.\r
\r
assisted-v = ona li jo e nasin pi pona lukin, sama: kule ante anu suli lipu ante.\r
assisted-a = ona li jo e nasin pi pona kute, sama: sitelen kalama anu ante suli kalama.\r
assisted-i = ona li jo e nasin pi pona luka, sama: ante nena anu ilo pona.\r
assisted-l = ona li jo e nasin pi pona toki, sama: linja pi lukin pona anu toki pi nimi pona.\r
\r
extra-accepted-input = nasin luka ken: { $methods }.\r
extra-or = anu\r
extra-no-lang = nimi sitelen en nimi uta li lon ala.\r
extra-lang-count = ona li kepeken toki { $count }.\r
extra-lang-list = toki: { $list }.\r
\r
# Browse page\r
search-title = lipu lukin - VAIL\r
search-empty-title = mi ken ala lukin e ijo sina\r
search-empty-body = sina ken ala lukin e ijo wile sina anu seme?\r
search-empty-cta = o pana e ona\r
search-inspect-tag = o lukin e sitelen VAIL\r
search-pagination = kipisi lipu\r
search-prev = pini\r
search-next = sin\r
search-page-of = lipu { $current } lon lipu { $total }\r
search-status = mi pana e ijo { $shown } lon ijo { $total }, lipu { $current } lon lipu { $totalPages }.\r
search-status-empty = mi ken ala lukin e ijo sina.\r
\r
# Quiz page\r
quiz-title = o pali e sitelen VAIL - VAIL\r
quiz-step-status = pali { $current } lon { $total }\r
quiz-cat-heading = ni li seme?\r
quiz-cat-game = musi\r
quiz-cat-game-desc = musi ilo anu musi pali\r
quiz-cat-software = ilo\r
quiz-cat-software-desc = ilo pali anu ilo sona\r
quiz-cat-website = lipu linluwi\r
quiz-cat-website-desc = lipu linluwi anu esun linluwi\r
quiz-cat-service = pali\r
quiz-cat-service-desc = mani, tawa, anu pali pona\r
quiz-cat-experience = pilin ma\r
quiz-cat-experience-desc = musi lukin VR/AR, tomo weka, anu tomo sona\r
quiz-cat-thing = ijo\r
quiz-cat-thing-desc = ilo, ilo esun, anu ijo ante\r
\r
quiz-v-tier-heading = { $subject } li wile e lukin pi suli seme?\r
quiz-v-assisted-heading = { $subject } li jo e nasin pi pona lukin anu seme?\r
quiz-v-assisted-yes-desc = kule ante, suli lipu ante, kule wawa, anu kalama lipu\r
quiz-v-assisted-no-desc = nasin pi pona lukin li lon ala\r
\r
quiz-a-tier-heading = { $subject } li wile e kute pi suli seme?\r
quiz-a-assisted-heading = { $subject } li jo e nasin pi pona kute anu seme?\r
quiz-a-assisted-yes-desc = sitelen kalama, sitelen lukin pi sona kalama, anu ante pi suli kalama\r
quiz-a-assisted-no-desc = nasin pi pona kute li lon ala\r
\r
quiz-i-tier-heading = { $subject } li wile e luka anu tenpo pi suli seme?\r
quiz-i-tier-note = luka li wile lon tenpo ale, tan ni la \`0\` en \`1\` li ken ala.\r
quiz-i-assisted-heading = { $subject } li jo e nasin pi pona luka anu seme?\r
quiz-i-assisted-yes-desc = ante nena, ken luka wan, ante tenpo, anu ilo pona\r
quiz-i-assisted-no-desc = nasin pi pona luka li lon ala\r
quiz-i-methods-heading = ilo luka seme li ken kepeken?\r
quiz-i-methods-placeholder = sama: ilo luka + ilo sitelen, luka supa\r
quiz-i-methods-group = nasin luka { $index }\r
quiz-i-methods-remove = o weka e nasin luka\r
quiz-i-methods-add = + o pana e nasin luka ante\r
\r
quiz-l-tier-heading = { $subject } li wile e sona toki pi suli seme?\r
quiz-l-assisted-heading = { $subject } li jo e nasin pi pona toki anu seme?\r
quiz-l-assisted-yes-desc = linja pi lukin pona, toki pi nimi pona, anu sona nimi pona\r
quiz-l-assisted-no-desc = nasin pi pona toki li lon ala\r
quiz-l-count-heading = { $subject } li jo e toki pi mute seme?\r
quiz-l-count-aria = mute toki\r
quiz-l-count-error = o pana e nanpa tan 1.\r
quiz-l-count-note = sitelen ona li \`({ $count })\`.\r
quiz-l-codes-heading = { $subject } li jo e toki seme?\r
quiz-l-search-placeholder = o alasa e toki (sama: Inli, ja, Epanja)\r
quiz-l-search-aria = o alasa e toki\r
quiz-l-selected-count = { $selected } / { $total } li lon\r
quiz-l-empty = toki ala li sama "{ $query }".\r
\r
quiz-yes = lon\r
quiz-no = ala\r
quiz-result-heading = sitelen VAIL sina li pini\r
quiz-open-explainer = o open lon ilo sona\r
quiz-snippet-url = linluwi pi ilo sona\r
quiz-snippet-tag = sitelen taso\r
quiz-copy = o pana tawa poki\r
quiz-copied = ni li lon poki!\r
quiz-back = o monsi\r
quiz-start-over = o sin\r
quiz-continue = o tawa\r
quiz-finish = o pini\r
quiz-add-to-registry = o pana tawa lipu\r
\r
# Registry item & trait pages\r
item-meta-desc = sitelen VAIL pi { $title } ({ $category }): { $vail }.\r
item-edit-entry = o ante lon GitHub\r
item-like-this-g = musi sama ni\r
item-like-this-s = ilo sama ni\r
item-like-this-w = lipu linluwi sama ni\r
item-like-this-v = pali sama ni\r
item-like-this-e = pilin ma sama ni\r
item-like-this-t = ijo sama ni\r
\r
trait-across-categories = lon kulupu ale ({ $count })\r
trait-no-vision = wile ala e lukin\r
trait-optional-vision = lukin li ken taso\r
trait-low-vision = wile lili e lukin\r
trait-assisted-vision = nasin pi pona lukin\r
trait-heavy-vision = wile suli e lukin\r
trait-no-audio = wile ala e kute\r
trait-optional-audio = kute li ken taso\r
trait-low-audio = wile lili e kute\r
trait-assisted-audio = nasin pi pona kute\r
trait-heavy-audio = wile suli e kute\r
trait-low-input = wile lili e luka\r
trait-assisted-input = nasin pi pona luka\r
trait-heavy-input = wile suli e luka\r
trait-no-language = nimi ala\r
trait-optional-language = toki li ken taso\r
trait-low-language = toki lili\r
trait-assisted-language = nasin pi pona toki\r
trait-heavy-language = wile suli e toki\r
\r
# Submit page\r
submit-title = o pana tawa lipu\r
submit-lead = o pana e linja tawa registry.csv lon GitHub, o pali e lipu Pull Request.\r
submit-open-github = o ante e registry.csv lon GitHub\r
\r
# Language name overrides (Toki Pona lacks browser CLDR data)\r
lang-aa = toki Apale\r
lang-ab = toki Apasija\r
lang-ae = toki Awesa\r
lang-af = toki Apikan\r
lang-ak = toki Akan\r
lang-am = toki Amali\r
lang-an = toki Alakon\r
lang-ar = toki Alapi\r
lang-as = toki Asami\r
lang-av = toki Awali\r
lang-ay = toki Ajmala\r
lang-az = toki Asapajan\r
lang-ba = toki Paskili\r
lang-be = toki Pelalusi\r
lang-bg = toki Pokasi\r
lang-bh = toki Populi\r
lang-bi = toki Pisilama\r
lang-bm = toki Panpala\r
lang-bn = toki Panla\r
lang-bo = toki Po\r
lang-br = toki Peton\r
lang-bs = toki Posina\r
lang-ca = toki Katala\r
lang-ce = toki Sesen\r
lang-ch = toki Samolo\r
lang-co = toki Kosika\r
lang-cr = toki Ki\r
lang-cs = toki Seki\r
lang-cu = toki Silowi pi tenpo pini\r
lang-cv = toki Suwasi\r
lang-cy = toki Kinla\r
lang-da = toki Tansi\r
lang-de = toki Tosi\r
lang-dv = toki Siwewi\r
lang-dz = toki Sonka pi ma Putan\r
lang-ee = toki Ewe\r
lang-el = toki Elena\r
lang-en = toki Inli\r
lang-eo = toki Epelanto\r
lang-es = toki Epanja\r
lang-et = toki Esi\r
lang-eu = toki Esuka\r
lang-fa = toki Pasi\r
lang-ff = toki Pula\r
lang-fi = toki Sumi\r
lang-fj = toki Pisi\r
lang-fo = toki Palowi\r
lang-fr = toki Kanse\r
lang-fy = toki Pelisa\r
lang-ga = toki Ele\r
lang-gd = toki Sukosi\r
lang-gl = toki Kalisa\r
lang-gn = toki Kalani\r
lang-gu = toki Kusala\r
lang-gv = toki Man\r
lang-ha = toki Awasa\r
lang-he = toki Iwisi\r
lang-hi = toki Insi\r
lang-ho = toki Ili Motu\r
lang-hr = toki Kowasi\r
lang-ht = toki Awisi\r
lang-hu = toki Maja\r
lang-hy = toki Aja\r
lang-hz = toki Elelo\r
lang-ia = toki Intalinwa\r
lang-id = toki Intonesija\r
lang-ie = toki Intalinke\r
lang-ig = toki Ipo\r
lang-ii = toki I\r
lang-ik = toki Inupija\r
lang-io = toki Ito\r
lang-is = toki Isilan\r
lang-it = toki Italija\r
lang-iu = toki Inukitutu\r
lang-ja = toki Nijon\r
lang-jv = toki Sawa\r
lang-ka = toki Katelo\r
lang-kg = toki Konko\r
lang-ki = toki Kikuju\r
lang-kj = toki Kanjama\r
lang-kk = toki Kasa\r
lang-kl = toki Kalalisu\r
lang-km = toki Kame\r
lang-kn = toki Kanata\r
lang-ko = toki Anku\r
lang-kr = toki Kanuli\r
lang-ks = toki Kasmili\r
lang-ku = toki Kusi\r
lang-kv = toki Komi\r
lang-kw = toki Keno\r
lang-ky = toki Kikisi\r
lang-la = toki Lasina\r
lang-lb = toki Lusepu\r
lang-lg = toki Kanta\r
lang-li = toki Linpuku\r
lang-ln = toki Linkala\r
lang-lo = toki Lajo\r
lang-lt = toki Lijatuwa\r
lang-lu = toki Lupa Katanka\r
lang-lv = toki Lawi\r
lang-mg = toki Malakasi\r
lang-mh = toki Masale\r
lang-mi = toki Majoli\r
lang-mk = toki Maketonija\r
lang-ml = toki Malajalan\r
lang-mn = toki Monko\r
lang-mr = toki Malasi\r
lang-ms = toki Malaju\r
lang-mt = toki Mata\r
lang-my = toki Mijama\r
lang-na = toki Nawelu\r
lang-nb = toki Nosiki Pokema\r
lang-nd = toki Netepele lete\r
lang-ne = toki Nepali\r
lang-ng = toki Tona\r
lang-nl = toki Netelan\r
lang-nn = toki Nosiki Ninosu\r
lang-no = toki Nosiki\r
lang-nr = toki Netepele anpa\r
lang-nv = toki Nawako\r
lang-ny = toki Nansa\r
lang-oc = toki Ositan\r
lang-oj = toki Osipuwe\r
lang-om = toki Olomo\r
lang-or = toki Olija\r
lang-os = toki Osesija\r
lang-pa = toki Pansapi\r
lang-pi = toki Pali\r
lang-pl = toki Posuka\r
lang-ps = toki Pasuto\r
lang-pt = toki Potuke\r
lang-qu = toki Kesuwa\r
lang-rm = toki Lomanso\r
lang-rn = toki Lunsi\r
lang-ro = toki Lomani\r
lang-ru = toki Losi\r
lang-rw = toki Kinjawanta\r
lang-sa = toki Sankita\r
lang-sc = toki Saletenja\r
lang-sd = toki Sinsi\r
lang-se = toki Sami lete\r
lang-sg = toki Sanko\r
lang-si = toki Sinala\r
lang-sk = toki Lowenki\r
lang-sl = toki Lowensina\r
lang-sm = toki Samowa\r
lang-sn = toki Sona\r
lang-so = toki Somali\r
lang-sq = toki Sipe\r
lang-sr = toki Sopi\r
lang-ss = toki Swasi\r
lang-st = toki Soto anpa\r
lang-su = toki Sunta\r
lang-sv = toki Wensa\r
lang-sw = toki Sawili\r
lang-ta = toki Tami\r
lang-te = toki Teluku\r
lang-tg = toki Tasiki\r
lang-th = toki Tawi\r
lang-ti = toki Sikinja\r
lang-tk = toki Tukimen\r
lang-tl = toki Takalo\r
lang-tn = toki Suwana\r
lang-to = toki Tonka\r
lang-tp = toki pona\r
lang-tr = toki Tuki\r
lang-ts = toki Sonka pi ma Apika\r
lang-tt = toki Tata\r
lang-tw = toki Tuwi\r
lang-ty = toki Tawisi\r
lang-ug = toki Uwiku\r
lang-uk = toki Ukawina\r
lang-ur = toki Utu\r
lang-uz = toki Opeki\r
lang-ve = toki Wenta\r
lang-vi = toki Wije\r
lang-vo = toki Olapu\r
lang-wa = toki Walon\r
lang-wo = toki Olopu\r
lang-xh = toki Kosa\r
lang-yi = toki Isisi\r
lang-yo = toki Jolupa\r
lang-za = toki Suwan\r
lang-zh = toki Sonko\r
lang-zu = toki Sulu\r
`;export{e as default};