# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Перайсці да асноўнага зместу
nav-primary = Галоўная навігацыя
nav-create = Стварыць
nav-create-aria = Стварыць метку VAIL
nav-search = Агляд
nav-search-aria = Агляд рэестра
nav-search-placeholder = Пошук па назве або метцы VAIL (напр. Celeste, L0, I!*)
nav-a11y-aria = Налады паказу і чытання
nav-lang-aria = Мова: { $name }
opens-new-tab = (адкрыецца ў новай укладцы)

# Accessibility menu
a11y-menu-title = Паказ і чытанне
a11y-theme-label = Тэма
a11y-theme-dark = Цёмная
a11y-theme-light = Светлая
a11y-theme-high-contrast = Высокі кантраст
a11y-scale-label = Памер тэксту
a11y-font-label = Шрыфт для чытання
a11y-font-default = Стандартны
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Скінуць да стандартных

# Language menu
lang-menu-title = Мова
lang-search-placeholder = Пошук моў...
lang-search-aria = Пошук моў інтэрфейсу
lang-empty = Няма адпаведных моў

# Home page
site-description = VAIL — гэта кароткая, зразумелая метка даступнасці для гульняў, праграм і інтэрактыўных рэчаў.
home-lead = Кароткая метка даступнасці для гульняў, праграм і інтэрактыўных рэчаў. Метка VAIL паказвае, чаго нешта патрабуе ад твайго зроку, слыху, фізічнага ўводу і мовы.
home-example = Прыклад:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = націсні, каб убачыць, што яна значыць, або
home-example-aria = Праглядзець прыклад меткі VAIL { $tag }
home-browse-tags = агледзець меткі
home-create-own = стварыць сваю

home-demands = Патрабаванні
pillar-vision = Зрок
pillar-vision-desc = Колькі зроку патрэбна: ад гульні без зроку да перагружаных экранаў.
pillar-audio = Слых
pillar-audio-desc = Колькі слыху патрэбна: ад карыстання без гуку да абавязковых гукавых сігналаў.
pillar-input = Увод
pillar-input-desc = Наколькі хуткае або складанае кіраванне і якія прылады падтрымліваюцца.
pillar-language = Мова
pillar-language-desc = Наколькі складаная мова і якія мовы ўключаны.

home-scale = Шкала
tier-0-label = Не патрэбна
tier-0-symbol-sr = Сімвал 0:
tier-0-desc = Не патрэбна для поўнага досведу; без гэтага нічога не губляецца (напр. `A0` без гуку або з поўнымі субцітрамі, `L0` без слоў).
tier-1-label = Неабавязкова
tier-1-symbol-sr = Сімвал 1:
tier-1-desc = Дадае сэнс, атмасферу або адчуванне, але поўнасцю працуе і без гэтага (напр. музыка ў `A1`, візуал у `V1`).
tier-low-label = Нізкі
tier-low-symbol-sr = Сімвал - (злучок):
tier-low-desc = Вельмі лёгкая патрэба: буйны інтэрфейс, спакойны тэмп або кароткія, простыя подпісы.
tier-std-label = Стандартны
tier-std-symbol-sr = Пуста (без сімвала):
tier-std-desc = Звычайныя штодзённыя чаканні для праграм або гульняў.
tier-heavy-label = Высокі
tier-heavy-symbol-sr = Сімвал ! (клічнік):
tier-heavy-desc = Высокае патрабаванне: строгія таймеры, абавязковыя гукавыя сігналы, дробны інтэрфейс або складаная мова.
tier-assisted-label = З падтрымкай
tier-assisted-symbol-sr = Сімвал * (зорачка):
tier-assisted-desc = Дадай да любога ўзроўню, калі ёсць убудаваныя опцыі даступнасці.

home-devices-title = Коды прылад уводу
home-devices-note = Разам = І (`mk`), касая рыса = АБО (`m/t`).
home-lang-codes-title = Коды моў
home-lang-codes-note = Двухлітарныя коды моў ідуць пасля ўзроўню `L`.
home-lang-code-0 = Без слоў (без кода)
home-lang-code-1-3 = Коды, злучаныя праз `/` (напр. `Len/de`)
home-lang-code-4-plus = Агульная колькасць у дужках (напр. `L(12)`)

# Input devices
device-m = Мыш
device-k = Клавіятура
device-t = Сэнсар
device-p = Пяро
device-g = Геймпад
device-w = Руль
device-w-full = Гоначны руль
device-n = Рух
device-b = Цела
device-c = Камера
device-v = Голас
device-s = Пераключальнік
device-s-full = Адаптыўны пераключальнік
device-o = Іншае
device-o-full = Іншы ўвод

# Tag explainer & parser
explainer-no-tag = Метка VAIL не пазначана
explainer-hint-default = Устаў метку VAIL пасля `#` у URL.
explainer-invalid-title = Няправільная метка VAIL
explainer-expected-format = Чаканы фармат: V[узровень][*]:A[узровень][*]:I[узровень][*][прылады]:L[узровень][*][мовы]
explainer-read-overview = Прачытаць агляд VAIL
tag-aria = Метка VAIL { $tag }

error-empty-tag = Пустая метка VAIL.
error-slot-count = Чакаліся 4 часткі, падзеленыя двукроп'ем (V:A:I:L), знойдзена { $count }.
error-invalid-input-tier = Увод (I) не можа выкарыстоўваць 0 або 1; увод заўсёды патрэбны.
error-invalid-syntax = Адна або некалькі частак не адпавядаюць фармату VAIL.

subject = { $categoryType ->
    [g] Гэтая гульня
    [s] Гэтая праграма
    [w] Гэты сайт
    [v] Гэты сэрвіс
    [e] Гэты досвед
   *[t] Гэтая рэч
}
subject-mid = { $categoryType ->
    [g] гэтая гульня
    [s] гэтая праграма
    [w] гэты сайт
    [v] гэты сэрвіс
    [e] гэты досвед
   *[t] гэтая рэч
}

desc-v-0 = { $subject } зусім не патрабуе зроку. Сляпыя карыстальнікі могуць карыстацца і абмяркоўваць усё, што ёсць у { $categoryType ->
    [w] ім
    [v] ім
    [e] ім
   *[other] ёй
}.
desc-v-1 = { $subject } мае візуальныя элементы, якія дадаюць сэнс або адчуванне, але поўнасцю працуе і без зроку.
desc-v-low = { $subject } патрабуе толькі базавага зроку, з буйнымі формамі, высокім кантрастам і простым інтэрфейсам.
desc-v-std = { $subject } выкарыстоўвае звычайны зрок для тыповых меню, тэксту і візуальных сігналаў.
desc-v-heavy = { $subject } мае высокія патрабаванні да зроку, напрыклад дробны інтэрфейс, сігналы толькі колерам або перагружаныя экраны.

desc-a-0 = { $subject } зусім не патрабуе гуку. Глухія карыстальнікі могуць карыстацца і абмяркоўваць усё, што ёсць у { $categoryType ->
    [w] ім
    [v] ім
    [e] ім
   *[other] ёй
}.
desc-a-1 = { $subject } мае гук, які дадае сэнс або адчуванне, але поўнасцю працуе і без слыху.
desc-a-low = { $subject } патрабуе толькі базавага ўспрымання гуку.
desc-a-std = { $subject } выкарыстоўвае звычайны слых для тыповай мовы і гукавых сігналаў.
desc-a-heavy = { $subject } патрабуе добрага слыху, напрыклад для пачуцця рытму або напрамку гуку.

desc-i-low = { $subject } выкарыстоўвае спакойныя, простыя дзеянні.
desc-i-std = { $subject } выкарыстоўвае звычайную хуткасць і штодзённае кіраванне.
desc-i-heavy = { $subject } патрабуе хуткай рэакцыі, строгіх таймераў або інтэнсіўнага кіравання.

desc-l-0 = { $categoryType ->
    [g] У гэтай гульні
    [s] У гэтай праграме
    [w] На гэтым сайце
    [v] У гэтым сэрвісе
    [e] У гэтым досведзе
   *[t] У гэтай рэчы
} нідзе няма слоў.
desc-l-1 = { $subject } змяшчае словы, але працуе толькі з дапамогай значкоў і малюнкаў.
desc-l-low = { $subject } выкарыстоўвае толькі простыя словы, кароткія подпісы і зразумелыя падказкі.
desc-l-std = { $subject } выкарыстоўвае звычайную мову для штодзённых меню і дыялогаў.
desc-l-heavy = { $subject } выкарыстоўвае складаную мову, напрыклад доўгія тэксты, гульню слоў або хуткае маўленне.

assisted-v = Уключае опцыі для зроку, такія як рэжымы для дальтонікаў або маштабаваны інтэрфейс.
assisted-a = Уключае опцыі для гуку, такія як субцітры або асобныя паўзункі гучнасці.
assisted-i = Уключае опцыі ўводу, такія як уласныя клавішы або дапаможныя рэжымы.
assisted-l = Уключае моўныя опцыі, такія як шрыфты для дыслексіі або простая мова.

extra-accepted-input = Падтрыманы ўвод: { $methods }.
extra-or = або
extra-no-lang = Няма пісьмовых або вусных слоў.
extra-lang-count = Падтрымлівае { $count } { $count ->
    [one] мову
    [few] мовы
    [many] моў
   *[other] мовы
}.
extra-lang-list = { $count ->
    [one] Падтрыманая мова
   *[other] Падтрыманыя мовы
}: { $list }.

# Browse page
search-title = Агляд рэестра - VAIL
search-empty-title = Адпаведных запісаў не знойдзена
search-empty-body = Не можаш знайсці тое, што шукаеш?
search-empty-cta = Дадаць самастойна
search-inspect-tag = Праглядзець метку VAIL
search-pagination = Старонкі
search-prev = Папярэдняя
search-next = Наступная
search-page-of = Старонка { $current } з { $total }
search-status = Паказана { $shown } з { $total } { $total ->
    [one] запісу
    [few] запісаў
    [many] запісаў
   *[other] запісу
}, старонка { $current } з { $totalPages }.
search-status-empty = Адпаведных запісаў не знойдзена.

# Quiz page
quiz-title = Стварыць метку VAIL - VAIL
quiz-step-status = Крок { $current } з { $total }
quiz-cat-heading = Для чаго гэта?
quiz-cat-game = Гульня
quiz-cat-game-desc = Відэагульня або інтэрактыўная гульня
quiz-cat-software = Праграма
quiz-cat-software-desc = Дадатак, інструмент або праграма
quiz-cat-website = Сайт
quiz-cat-website-desc = Вэб-старонка або інтэрнэт-крама
quiz-cat-service = Сэрвіс
quiz-cat-service-desc = Банкінг, браніраванне, падарожжы або падтрымка
quiz-cat-experience = Досвед
quiz-cat-experience-desc = VR/AR, квэст-пакой або музей
quiz-cat-thing = Рэч
quiz-cat-thing-desc = Прылада, білетны аўтамат або іншая рэч

quiz-v-tier-heading = Колькі зроку патрабуе { $subject-mid }?
quiz-v-assisted-heading = Ці ўключае { $subject-mid } опцыі для зроку?
quiz-v-assisted-yes-desc = Рэжымы для дальтонікаў, маштабаваны інтэрфейс, высокі кантраст або чытанне экрана
quiz-v-assisted-no-desc = Няма ўбудаваных опцый для зроку

quiz-a-tier-heading = Колькі слыху патрабуе { $subject-mid }?
quiz-a-assisted-heading = Ці ўключае { $subject-mid } опцыі для гуку?
quiz-a-assisted-yes-desc = Субцітры, візуальныя гукавыя сігналы або асобныя паўзункі гучнасці
quiz-a-assisted-no-desc = Няма ўбудаваных опцый для гуку

quiz-i-tier-heading = Наколькі патрабавальныя кіраванне і таймінг { $categoryType ->
    [g] у гэтай гульні
    [s] у гэтай праграме
    [w] на гэтым сайце
    [v] у гэтым сэрвісе
    [e] у гэтым досведзе
   *[t] у гэтай рэчы
}?
quiz-i-tier-note = Увод заўсёды патрэбны, таму `0` і `1` не дзейнічаюць.
quiz-i-assisted-heading = Ці ўключае { $subject-mid } опцыі ўводу?
quiz-i-assisted-yes-desc = Уласныя клавішы, пераключэнне замест утрымання, паўзункі хуткасці або дапаможныя рэжымы
quiz-i-assisted-no-desc = Няма ўбудаваных опцый уводу
quiz-i-methods-heading = Якія прылады ўводу працуюць з { $categoryType ->
    [w] ім
    [v] ім
    [e] ім
   *[other] ёю
}?
quiz-i-methods-placeholder = напр. Мыш + Клавіятура, Сэнсар
quiz-i-methods-group = Варыянт уводу { $index }
quiz-i-methods-remove = Выдаліць варыянт уводу
quiz-i-methods-add = + Дадаць яшчэ варыянт уводу

quiz-l-tier-heading = Наколькі складаная мова { $categoryType ->
    [g] у гэтай гульні
    [s] у гэтай праграме
    [w] на гэтым сайце
    [v] у гэтым сэрвісе
    [e] у гэтым досведзе
   *[t] у гэтай рэчы
}?
quiz-l-assisted-heading = Ці ўключае { $subject-mid } моўныя опцыі?
quiz-l-assisted-yes-desc = Шрыфты для дыслексіі, простая мова або тлумачэнні слоў
quiz-l-assisted-no-desc = Няма ўбудаваных моўных опцый
quiz-l-count-heading = Колькі моў мае { $subject-mid }?
quiz-l-count-aria = Колькасць падтрыманых моў
quiz-l-count-error = Увядзі цэлы лік 1 або большы.
quiz-l-count-note = Пішацца як `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Якую мову
   *[other] Якія мовы
} мае { $subject-mid }?
quiz-l-search-placeholder = Пошук моў (напр. беларуская, ja, іспанская)
quiz-l-search-aria = Пошук моў
quiz-l-selected-count = Выбрана { $selected } / { $total }
quiz-l-empty = Няма моў, якія адпавядаюць «{ $query }».

quiz-yes = Так
quiz-no = Не
quiz-result-heading = Твая метка VAIL гатовая
quiz-open-explainer = Адкрыць у тлумачальніку
quiz-snippet-url = Спасылка на тлумачальнік
quiz-snippet-tag = Простая метка
quiz-copy = Скапіраваць
quiz-copied = Скапіравана!
quiz-back = Назад
quiz-start-over = Пачаць спачатку
quiz-continue = Працягнуць
quiz-finish = Завяршыць
quiz-add-to-registry = Дадаць у рэестр

# Registry item & trait pages
item-meta-desc = Метка даступнасці VAIL для { $title } ({ $category }): { $vail }.
item-edit-entry = Рэдагаваць на GitHub
item-like-this-g = Падобныя гульні
item-like-this-s = Падобныя праграмы
item-like-this-w = Падобныя сайты
item-like-this-v = Падобныя сэрвісы
item-like-this-e = Падобны досвед
item-like-this-t = Падобныя рэчы

trait-across-categories = Па ўсіх катэгорыях ({ $count })
trait-no-vision = Зрок не патрэбны
trait-optional-vision = Зрок неабавязковы
trait-low-vision = Нізкія патрабаванні да зроку
trait-assisted-vision = Опцыі для зроку
trait-heavy-vision = Высокія патрабаванні да зроку
trait-no-audio = Слых не патрэбны
trait-optional-audio = Слых неабавязковы
trait-low-audio = Нізкія патрабаванні да слыху
trait-assisted-audio = Опцыі для гуку
trait-heavy-audio = Высокія патрабаванні да слыху
trait-low-input = Простае кіраванне
trait-assisted-input = Опцыі ўводу
trait-heavy-input = Інтэнсіўнае кіраванне
trait-no-language = Без мовы
trait-optional-language = Мова неабавязковая
trait-low-language = Простая мова
trait-assisted-language = Моўныя опцыі
trait-heavy-language = Складаная мова

# Submit page
submit-title = Дадаць у рэестр
submit-lead = Дадай радок у registry.csv на GitHub і адкрый pull request.
submit-open-github = Рэдагаваць registry.csv на GitHub
