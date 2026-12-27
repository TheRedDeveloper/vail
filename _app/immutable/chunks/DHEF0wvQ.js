var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Перайсці да асноўнага зместу\r
nav-primary = Галоўная навігацыя\r
nav-create = Стварыць\r
nav-create-aria = Стварыць метку VAIL\r
nav-search = Агляд\r
nav-search-aria = Агляд рэестра\r
nav-search-placeholder = Пошук па назве або метцы VAIL (напр. Celeste, L0, I!*)\r
nav-a11y-aria = Налады паказу і чытання\r
nav-lang-aria = Мова: { $name }\r
opens-new-tab = (адкрыецца ў новай укладцы)\r
\r
# Accessibility menu\r
a11y-menu-title = Паказ і чытанне\r
a11y-theme-label = Тэма\r
a11y-theme-dark = Цёмная\r
a11y-theme-light = Светлая\r
a11y-theme-high-contrast = Высокі кантраст\r
a11y-scale-label = Памер тэксту\r
a11y-font-label = Шрыфт для чытання\r
a11y-font-default = Стандартны\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Скінуць да стандартных\r
\r
# Language menu\r
lang-menu-title = Мова\r
lang-search-placeholder = Пошук моў...\r
lang-search-aria = Пошук моў інтэрфейсу\r
lang-empty = Няма адпаведных моў\r
\r
# Home page\r
site-description = VAIL — гэта кароткая, зразумелая метка даступнасці для гульняў, праграм і інтэрактыўных рэчаў.\r
home-lead = Кароткая метка даступнасці для гульняў, праграм і інтэрактыўных рэчаў. Метка VAIL паказвае, чаго нешта патрабуе ад твайго зроку, слыху, фізічнага ўводу і мовы.\r
home-example = Прыклад:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = націсні, каб убачыць, што яна значыць, або\r
home-example-aria = Праглядзець прыклад меткі VAIL { $tag }\r
home-browse-tags = агледзець меткі\r
home-create-own = стварыць сваю\r
\r
home-demands = Патрабаванні\r
pillar-vision = Зрок\r
pillar-vision-desc = Колькі зроку патрэбна: ад гульні без зроку да перагружаных экранаў.\r
pillar-audio = Слых\r
pillar-audio-desc = Колькі слыху патрэбна: ад карыстання без гуку да абавязковых гукавых сігналаў.\r
pillar-input = Увод\r
pillar-input-desc = Наколькі хуткае або складанае кіраванне і якія прылады падтрымліваюцца.\r
pillar-language = Мова\r
pillar-language-desc = Наколькі складаная мова і якія мовы ўключаны.\r
\r
home-scale = Шкала\r
tier-0-label = Не патрэбна\r
tier-0-symbol-sr = Сімвал 0:\r
tier-0-desc = Не патрэбна для поўнага досведу; без гэтага нічога не губляецца (напр. \`A0\` без гуку або з поўнымі субцітрамі, \`L0\` без слоў).\r
tier-1-label = Неабавязкова\r
tier-1-symbol-sr = Сімвал 1:\r
tier-1-desc = Дадае сэнс, атмасферу або адчуванне, але поўнасцю працуе і без гэтага (напр. музыка ў \`A1\`, візуал у \`V1\`).\r
tier-low-label = Нізкі\r
tier-low-symbol-sr = Сімвал - (злучок):\r
tier-low-desc = Вельмі лёгкая патрэба: буйны інтэрфейс, спакойны тэмп або кароткія, простыя подпісы.\r
tier-std-label = Стандартны\r
tier-std-symbol-sr = Пуста (без сімвала):\r
tier-std-desc = Звычайныя штодзённыя чаканні для праграм або гульняў.\r
tier-heavy-label = Высокі\r
tier-heavy-symbol-sr = Сімвал ! (клічнік):\r
tier-heavy-desc = Высокае патрабаванне: строгія таймеры, абавязковыя гукавыя сігналы, дробны інтэрфейс або складаная мова.\r
tier-assisted-label = З падтрымкай\r
tier-assisted-symbol-sr = Сімвал * (зорачка):\r
tier-assisted-desc = Дадай да любога ўзроўню, калі ёсць убудаваныя опцыі даступнасці.\r
\r
home-devices-title = Коды прылад уводу\r
home-devices-note = Разам = І (\`mk\`), касая рыса = АБО (\`m/t\`).\r
home-lang-codes-title = Коды моў\r
home-lang-codes-note = Двухлітарныя коды моў ідуць пасля ўзроўню \`L\`.\r
home-lang-code-0 = Без слоў (без кода)\r
home-lang-code-1-3 = Коды, злучаныя праз \`/\` (напр. \`Len/de\`)\r
home-lang-code-4-plus = Агульная колькасць у дужках (напр. \`L(12)\`)\r
\r
# Input devices\r
device-m = Мыш\r
device-k = Клавіятура\r
device-t = Сэнсар\r
device-p = Пяро\r
device-g = Геймпад\r
device-w = Руль\r
device-w-full = Гоначны руль\r
device-n = Рух\r
device-b = Цела\r
device-c = Камера\r
device-v = Голас\r
device-s = Пераключальнік\r
device-s-full = Адаптыўны пераключальнік\r
device-o = Іншае\r
device-o-full = Іншы ўвод\r
\r
# Tag explainer & parser\r
explainer-no-tag = Метка VAIL не пазначана\r
explainer-hint-default = Устаў метку VAIL пасля \`#\` у URL.\r
explainer-invalid-title = Няправільная метка VAIL\r
explainer-expected-format = Чаканы фармат: V[узровень][*]:A[узровень][*]:I[узровень][*][прылады]:L[узровень][*][мовы]\r
explainer-read-overview = Прачытаць агляд VAIL\r
tag-aria = Метка VAIL { $tag }\r
\r
error-empty-tag = Пустая метка VAIL.\r
error-slot-count = Чакаліся 4 часткі, падзеленыя двукроп'ем (V:A:I:L), знойдзена { $count }.\r
error-invalid-input-tier = Увод (I) не можа выкарыстоўваць 0 або 1; увод заўсёды патрэбны.\r
error-invalid-syntax = Адна або некалькі частак не адпавядаюць фармату VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Гэтая гульня\r
    [s] Гэтая праграма\r
    [w] Гэты сайт\r
    [v] Гэты сэрвіс\r
    [e] Гэты досвед\r
   *[t] Гэтая рэч\r
}\r
subject-mid = { $categoryType ->\r
    [g] гэтая гульня\r
    [s] гэтая праграма\r
    [w] гэты сайт\r
    [v] гэты сэрвіс\r
    [e] гэты досвед\r
   *[t] гэтая рэч\r
}\r
\r
desc-v-0 = { $subject } зусім не патрабуе зроку. Сляпыя карыстальнікі могуць карыстацца і абмяркоўваць усё, што ёсць у { $categoryType ->\r
    [w] ім\r
    [v] ім\r
    [e] ім\r
   *[other] ёй\r
}.\r
desc-v-1 = { $subject } мае візуальныя элементы, якія дадаюць сэнс або адчуванне, але поўнасцю працуе і без зроку.\r
desc-v-low = { $subject } патрабуе толькі базавага зроку, з буйнымі формамі, высокім кантрастам і простым інтэрфейсам.\r
desc-v-std = { $subject } выкарыстоўвае звычайны зрок для тыповых меню, тэксту і візуальных сігналаў.\r
desc-v-heavy = { $subject } мае высокія патрабаванні да зроку, напрыклад дробны інтэрфейс, сігналы толькі колерам або перагружаныя экраны.\r
\r
desc-a-0 = { $subject } зусім не патрабуе гуку. Глухія карыстальнікі могуць карыстацца і абмяркоўваць усё, што ёсць у { $categoryType ->\r
    [w] ім\r
    [v] ім\r
    [e] ім\r
   *[other] ёй\r
}.\r
desc-a-1 = { $subject } мае гук, які дадае сэнс або адчуванне, але поўнасцю працуе і без слыху.\r
desc-a-low = { $subject } патрабуе толькі базавага ўспрымання гуку.\r
desc-a-std = { $subject } выкарыстоўвае звычайны слых для тыповай мовы і гукавых сігналаў.\r
desc-a-heavy = { $subject } патрабуе добрага слыху, напрыклад для пачуцця рытму або напрамку гуку.\r
\r
desc-i-low = { $subject } выкарыстоўвае спакойныя, простыя дзеянні.\r
desc-i-std = { $subject } выкарыстоўвае звычайную хуткасць і штодзённае кіраванне.\r
desc-i-heavy = { $subject } патрабуе хуткай рэакцыі, строгіх таймераў або інтэнсіўнага кіравання.\r
\r
desc-l-0 = { $categoryType ->\r
    [g] У гэтай гульні\r
    [s] У гэтай праграме\r
    [w] На гэтым сайце\r
    [v] У гэтым сэрвісе\r
    [e] У гэтым досведзе\r
   *[t] У гэтай рэчы\r
} нідзе няма слоў.\r
desc-l-1 = { $subject } змяшчае словы, але працуе толькі з дапамогай значкоў і малюнкаў.\r
desc-l-low = { $subject } выкарыстоўвае толькі простыя словы, кароткія подпісы і зразумелыя падказкі.\r
desc-l-std = { $subject } выкарыстоўвае звычайную мову для штодзённых меню і дыялогаў.\r
desc-l-heavy = { $subject } выкарыстоўвае складаную мову, напрыклад доўгія тэксты, гульню слоў або хуткае маўленне.\r
\r
assisted-v = Уключае опцыі для зроку, такія як рэжымы для дальтонікаў або маштабаваны інтэрфейс.\r
assisted-a = Уключае опцыі для гуку, такія як субцітры або асобныя паўзункі гучнасці.\r
assisted-i = Уключае опцыі ўводу, такія як уласныя клавішы або дапаможныя рэжымы.\r
assisted-l = Уключае моўныя опцыі, такія як шрыфты для дыслексіі або простая мова.\r
\r
extra-accepted-input = Падтрыманы ўвод: { $methods }.\r
extra-or = або\r
extra-no-lang = Няма пісьмовых або вусных слоў.\r
extra-lang-count = Падтрымлівае { $count } { $count ->\r
    [one] мову\r
    [few] мовы\r
    [many] моў\r
   *[other] мовы\r
}.\r
extra-lang-list = { $count ->\r
    [one] Падтрыманая мова\r
   *[other] Падтрыманыя мовы\r
}: { $list }.\r
\r
# Browse page\r
search-title = Агляд рэестра - VAIL\r
search-empty-title = Адпаведных запісаў не знойдзена\r
search-empty-body = Не можаш знайсці тое, што шукаеш?\r
search-empty-cta = Дадаць самастойна\r
search-inspect-tag = Праглядзець метку VAIL\r
search-pagination = Старонкі\r
search-prev = Папярэдняя\r
search-next = Наступная\r
search-page-of = Старонка { $current } з { $total }\r
search-status = Паказана { $shown } з { $total } { $total ->\r
    [one] запісу\r
    [few] запісаў\r
    [many] запісаў\r
   *[other] запісу\r
}, старонка { $current } з { $totalPages }.\r
search-status-empty = Адпаведных запісаў не знойдзена.\r
\r
# Quiz page\r
quiz-title = Стварыць метку VAIL - VAIL\r
quiz-step-status = Крок { $current } з { $total }\r
quiz-cat-heading = Для чаго гэта?\r
quiz-cat-game = Гульня\r
quiz-cat-game-desc = Відэагульня або інтэрактыўная гульня\r
quiz-cat-software = Праграма\r
quiz-cat-software-desc = Дадатак, інструмент або праграма\r
quiz-cat-website = Сайт\r
quiz-cat-website-desc = Вэб-старонка або інтэрнэт-крама\r
quiz-cat-service = Сэрвіс\r
quiz-cat-service-desc = Банкінг, браніраванне, падарожжы або падтрымка\r
quiz-cat-experience = Досвед\r
quiz-cat-experience-desc = VR/AR, квэст-пакой або музей\r
quiz-cat-thing = Рэч\r
quiz-cat-thing-desc = Прылада, білетны аўтамат або іншая рэч\r
\r
quiz-v-tier-heading = Колькі зроку патрабуе { $subject-mid }?\r
quiz-v-assisted-heading = Ці ўключае { $subject-mid } опцыі для зроку?\r
quiz-v-assisted-yes-desc = Рэжымы для дальтонікаў, маштабаваны інтэрфейс, высокі кантраст або чытанне экрана\r
quiz-v-assisted-no-desc = Няма ўбудаваных опцый для зроку\r
\r
quiz-a-tier-heading = Колькі слыху патрабуе { $subject-mid }?\r
quiz-a-assisted-heading = Ці ўключае { $subject-mid } опцыі для гуку?\r
quiz-a-assisted-yes-desc = Субцітры, візуальныя гукавыя сігналы або асобныя паўзункі гучнасці\r
quiz-a-assisted-no-desc = Няма ўбудаваных опцый для гуку\r
\r
quiz-i-tier-heading = Наколькі патрабавальныя кіраванне і таймінг { $categoryType ->\r
    [g] у гэтай гульні\r
    [s] у гэтай праграме\r
    [w] на гэтым сайце\r
    [v] у гэтым сэрвісе\r
    [e] у гэтым досведзе\r
   *[t] у гэтай рэчы\r
}?\r
quiz-i-tier-note = Увод заўсёды патрэбны, таму \`0\` і \`1\` не дзейнічаюць.\r
quiz-i-assisted-heading = Ці ўключае { $subject-mid } опцыі ўводу?\r
quiz-i-assisted-yes-desc = Уласныя клавішы, пераключэнне замест утрымання, паўзункі хуткасці або дапаможныя рэжымы\r
quiz-i-assisted-no-desc = Няма ўбудаваных опцый уводу\r
quiz-i-methods-heading = Якія прылады ўводу працуюць з { $categoryType ->\r
    [w] ім\r
    [v] ім\r
    [e] ім\r
   *[other] ёю\r
}?\r
quiz-i-methods-placeholder = напр. Мыш + Клавіятура, Сэнсар\r
quiz-i-methods-group = Варыянт уводу { $index }\r
quiz-i-methods-remove = Выдаліць варыянт уводу\r
quiz-i-methods-add = + Дадаць яшчэ варыянт уводу\r
\r
quiz-l-tier-heading = Наколькі складаная мова { $categoryType ->\r
    [g] у гэтай гульні\r
    [s] у гэтай праграме\r
    [w] на гэтым сайце\r
    [v] у гэтым сэрвісе\r
    [e] у гэтым досведзе\r
   *[t] у гэтай рэчы\r
}?\r
quiz-l-assisted-heading = Ці ўключае { $subject-mid } моўныя опцыі?\r
quiz-l-assisted-yes-desc = Шрыфты для дыслексіі, простая мова або тлумачэнні слоў\r
quiz-l-assisted-no-desc = Няма ўбудаваных моўных опцый\r
quiz-l-count-heading = Колькі моў мае { $subject-mid }?\r
quiz-l-count-aria = Колькасць падтрыманых моў\r
quiz-l-count-error = Увядзі цэлы лік 1 або большы.\r
quiz-l-count-note = Пішацца як \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Якую мову\r
   *[other] Якія мовы\r
} мае { $subject-mid }?\r
quiz-l-search-placeholder = Пошук моў (напр. беларуская, ja, іспанская)\r
quiz-l-search-aria = Пошук моў\r
quiz-l-selected-count = Выбрана { $selected } / { $total }\r
quiz-l-empty = Няма моў, якія адпавядаюць «{ $query }».\r
\r
quiz-yes = Так\r
quiz-no = Не\r
quiz-result-heading = Твая метка VAIL гатовая\r
quiz-open-explainer = Адкрыць у тлумачальніку\r
quiz-snippet-url = Спасылка на тлумачальнік\r
quiz-snippet-tag = Простая метка\r
quiz-copy = Скапіраваць\r
quiz-copied = Скапіравана!\r
quiz-back = Назад\r
quiz-start-over = Пачаць спачатку\r
quiz-continue = Працягнуць\r
quiz-finish = Завяршыць\r
quiz-add-to-registry = Дадаць у рэестр\r
\r
# Registry item & trait pages\r
item-meta-desc = Метка даступнасці VAIL для { $title } ({ $category }): { $vail }.\r
item-edit-entry = Рэдагаваць на GitHub\r
item-like-this-g = Падобныя гульні\r
item-like-this-s = Падобныя праграмы\r
item-like-this-w = Падобныя сайты\r
item-like-this-v = Падобныя сэрвісы\r
item-like-this-e = Падобны досвед\r
item-like-this-t = Падобныя рэчы\r
\r
trait-across-categories = Па ўсіх катэгорыях ({ $count })\r
trait-no-vision = Зрок не патрэбны\r
trait-optional-vision = Зрок неабавязковы\r
trait-low-vision = Нізкія патрабаванні да зроку\r
trait-assisted-vision = Опцыі для зроку\r
trait-heavy-vision = Высокія патрабаванні да зроку\r
trait-no-audio = Слых не патрэбны\r
trait-optional-audio = Слых неабавязковы\r
trait-low-audio = Нізкія патрабаванні да слыху\r
trait-assisted-audio = Опцыі для гуку\r
trait-heavy-audio = Высокія патрабаванні да слыху\r
trait-low-input = Простае кіраванне\r
trait-assisted-input = Опцыі ўводу\r
trait-heavy-input = Інтэнсіўнае кіраванне\r
trait-no-language = Без мовы\r
trait-optional-language = Мова неабавязковая\r
trait-low-language = Простая мова\r
trait-assisted-language = Моўныя опцыі\r
trait-heavy-language = Складаная мова\r
\r
# Submit page\r
submit-title = Дадаць у рэестр\r
submit-lead = Дадай радок у registry.csv на GitHub і адкрый pull request.\r
submit-open-github = Рэдагаваць registry.csv на GitHub\r
`;export{e as default};