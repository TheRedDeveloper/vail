# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Към основното съдържание
nav-primary = Основна навигация
nav-create = Създай
nav-create-aria = Създай VAIL етикет
nav-search = Разгледай
nav-search-aria = Разгледай регистъра
nav-search-placeholder = Търси по заглавие или VAIL етикет (напр. Celeste, L0, I!*)
nav-a11y-aria = Опции за изглед и четене
nav-lang-aria = Език: { $name }
opens-new-tab = (отваря се в нов раздел)

# Accessibility menu
a11y-menu-title = Изглед и четене
a11y-theme-label = Тема
a11y-theme-dark = Тъмна
a11y-theme-light = Светла
a11y-theme-high-contrast = Висок контраст
a11y-scale-label = Размер на текста
a11y-font-label = Шрифт за четене
a11y-font-default = По подразбиране
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Върни по подразбиране

# Language menu
lang-menu-title = Език
lang-search-placeholder = Търси езици...
lang-search-aria = Търси езици на интерфейса
lang-empty = Няма съвпадащи езици

# Home page
site-description = VAIL е кратък, лесен за четене етикет за достъпност за игри, софтуер и интерактивни неща.
home-lead = Кратък етикет за достъпност за игри, софтуер и интерактивни неща. VAIL етикетът показва какво изисква нещо от твоето зрение, слух, физически контрол и език.
home-example = Пример:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = кликни, за да видиш какво значи, или
home-example-aria = Разгледай примерния VAIL етикет { $tag }
home-browse-tags = разгледай етикетите
home-create-own = създай свой

home-demands = Изисквания
pillar-vision = Зрение
pillar-vision-desc = Колко зрение е нужно, от игра без зрение до претрупани екрани.
pillar-audio = Слух
pillar-audio-desc = Колко слух е нужен, от използване без звук до задължителни звукови сигнали.
pillar-input = Контрол
pillar-input-desc = Колко бързо или сложно е управлението и какви устройства се поддържат.
pillar-language = Език
pillar-language-desc = Колко сложен е езикът и кои езици са включени.

home-scale = Скала
tier-0-label = Не е нужно
tier-0-symbol-sr = Символ 0:
tier-0-desc = Не е нужно за пълното изживяване; нищо не се губи без него (напр. `A0` без звук или с пълни субтитри, `L0` без думи).
tier-1-label = По избор
tier-1-symbol-sr = Символ 1:
tier-1-desc = Добавя смисъл, атмосфера или усещане, но работи напълно и без него (напр. музика в `A1`, графика във `V1`).
tier-low-label = Ниско
tier-low-symbol-sr = Символ - (тире):
tier-low-desc = Много леко изискване: голям интерфейс, спокойно темпо или кратки, прости надписи.
tier-std-label = Стандартно
tier-std-symbol-sr = Празно (без символ):
tier-std-desc = Обичайни ежедневни очаквания за софтуер или игри.
tier-heavy-label = Високо
tier-heavy-symbol-sr = Символ ! (удивителна):
tier-heavy-desc = Високо изискване: строги таймери, задължителни звукови сигнали, много дребен интерфейс или труден език.
tier-assisted-label = С поддръжка
tier-assisted-symbol-sr = Символ * (звездичка):
tier-assisted-desc = Добави към всяко ниво, когато има вградени опции за достъпност.

home-devices-title = Кодове за входни устройства
home-devices-note = Заедно = И (`mk`), наклонена черта = ИЛИ (`m/t`).
home-lang-codes-title = Езикови кодове
home-lang-codes-note = Двубуквените езикови кодове следват нивото `L`.
home-lang-code-0 = Без думи (без код)
home-lang-code-1-3 = Кодове, свързани с `/` (напр. `Len/de`)
home-lang-code-4-plus = Общ брой в скоби (напр. `L(12)`)

# Input devices
device-m = Мишка
device-k = Клавиатура
device-t = Докосване
device-p = Писалка
device-g = Геймпад
device-w = Волан
device-w-full = Състезателен волан
device-n = Движение
device-b = Тяло
device-c = Камера
device-v = Глас
device-s = Превключвател
device-s-full = Адаптивен превключвател
device-o = Друго
device-o-full = Друг вход

# Tag explainer & parser
explainer-no-tag = Не е зададен VAIL етикет
explainer-hint-default = Сложи VAIL етикета след `#` в URL адреса.
explainer-invalid-title = Невалиден VAIL етикет
explainer-expected-format = Очакван формат: V[ниво][*]:A[ниво][*]:I[ниво][*][устройства]:L[ниво][*][езици]
explainer-read-overview = Прочети обзора на VAIL
tag-aria = VAIL етикет { $tag }

error-empty-tag = Празен VAIL етикет.
error-slot-count = Очаквани са 4 части, разделени с двоеточия (V:A:I:L), намерени са { $count }.
error-invalid-input-tier = Контролът (I) не може да използва 0 или 1; входът винаги е нужен.
error-invalid-syntax = Една или повече части не съответстват на формата VAIL.

subject = { $categoryType ->
    [g] Тази игра
    [s] Този софтуер
    [w] Този уебсайт
    [v] Тази услуга
    [e] Това преживяване
   *[t] Това нещо
}
subject-mid = { $categoryType ->
    [g] тази игра
    [s] този софтуер
    [w] този уебсайт
    [v] тази услуга
    [e] това преживяване
   *[t] това нещо
}

desc-v-0 = { $subject } изобщо не изисква зрение. Незрящите потребители могат да използват и обсъждат всичко в { $categoryType ->
    [g] нея
    [v] нея
    [s] него
    [w] него
    [e] него
   *[t] него
}.
desc-v-1 = { $subject } има графика, която добавя смисъл или усещане, но работи напълно и без зрение.
desc-v-low = { $subject } изисква само основно зрение, с големи форми, висок контраст и прост интерфейс.
desc-v-std = { $subject } използва нормално зрение за обичайни менюта, текст и визуални сигнали.
desc-v-heavy = { $subject } има високи визуални изисквания, като много дребен интерфейс, сигнали само с цвят или претрупани екрани.

desc-a-0 = { $subject } изобщо не изисква звук. Глухите потребители могат да използват и обсъждат всичко в { $categoryType ->
    [g] нея
    [v] нея
    [s] него
    [w] него
    [e] него
   *[t] него
}.
desc-a-1 = { $subject } има звук, който добавя смисъл или усещане, но работи напълно и без слух.
desc-a-low = { $subject } изисква само основно усещане за звук.
desc-a-std = { $subject } използва нормален слух за обичайна реч и звукови сигнали.
desc-a-heavy = { $subject } изисква добър слух, например за ритъм или посока на звука.

desc-i-low = { $subject } използва спокойни, прости действия.
desc-i-std = { $subject } използва нормално темпо и ежедневно управление.
desc-i-heavy = { $subject } изисква бързи реакции, строги таймери или интензивно управление.

desc-l-0 = { $subject } не съдържа думи никъде.
desc-l-1 = { $subject } съдържа думи, но работи само с икони и изображения.
desc-l-low = { $subject } използва само прости думи, кратки надписи и ясни указания.
desc-l-std = { $subject } използва обикновен език за ежедневни менюта и диалози.
desc-l-heavy = { $subject } използва тежък език, като дълги текстове, игри на думи или бърза реч.

assisted-v = Включва опции за зрение, като режими за далтонизъм или мащабируем интерфейс.
assisted-a = Включва опции за звук, като субтитри или отделни плъзгачи за сила на звука.
assisted-i = Включва опции за управление, като собствени клавиши или помощни режими.
assisted-l = Включва езикови опции, като шрифтове за дислексия или опростен език.

extra-accepted-input = Поддържан вход: { $methods }.
extra-or = или
extra-no-lang = Няма писмени или изговорени думи.
extra-lang-count = Поддържа { $count } { $count ->
    [one] език
   *[other] езика
}.
extra-lang-list = { $count ->
    [one] Поддържан език
   *[other] Поддържани езици
}: { $list }.

# Browse page
search-title = Разгледай регистъра - VAIL
search-empty-title = Няма намерени съвпадащи записи
search-empty-body = Не намираш това, което търсиш?
search-empty-cta = Добави го сам
search-inspect-tag = Разгледай VAIL етикета
search-pagination = Страниране
search-prev = Предишна
search-next = Следваща
search-page-of = Страница { $current } от { $total }
search-status = Показани са { $shown } от { $total } { $total ->
    [one] запис
   *[other] записа
}, страница { $current } от { $totalPages }.
search-status-empty = Няма намерени съвпадащи записи.

# Quiz page
quiz-title = Създай VAIL етикет - VAIL
quiz-step-status = Стъпка { $current } от { $total }
quiz-cat-heading = За какво е това?
quiz-cat-game = Игра
quiz-cat-game-desc = Видеоигра или интерактивна игра
quiz-cat-software = Софтуер
quiz-cat-software-desc = Приложение, инструмент или програма
quiz-cat-website = Уебсайт
quiz-cat-website-desc = Уеб страница или онлайн магазин
quiz-cat-service = Услуга
quiz-cat-service-desc = Банкиране, резервации, пътуване или поддръжка
quiz-cat-experience = Преживяване
quiz-cat-experience-desc = VR/AR, ескейп стая или музей
quiz-cat-thing = Нещо
quiz-cat-thing-desc = Устройство, автомат за билети или друго нещо

quiz-v-tier-heading = Колко зрение изисква { $subject-mid }?
quiz-v-assisted-heading = Включва ли { $subject-mid } опции за зрение?
quiz-v-assisted-yes-desc = Режими за далтонизъм, мащабируем интерфейс, висок контраст или четене на екрана
quiz-v-assisted-no-desc = Няма вградени опции за зрение

quiz-a-tier-heading = Колко слух изисква { $subject-mid }?
quiz-a-assisted-heading = Включва ли { $subject-mid } опции за звук?
quiz-a-assisted-yes-desc = Субтитри, визуални звукови сигнали или отделни плъзгачи за сила на звука
quiz-a-assisted-no-desc = Няма вградени опции за звук

quiz-i-tier-heading = Колко трудни са управлението и времето за реакция за { $subject-mid }?
quiz-i-tier-note = Входът винаги е нужен, така че `0` и `1` не се прилагат.
quiz-i-assisted-heading = Включва ли { $subject-mid } опции за управление?
quiz-i-assisted-yes-desc = Собствени клавиши, превключване вместо задържане, плъзгачи за скорост или помощни режими
quiz-i-assisted-no-desc = Няма вградени опции за управление
quiz-i-methods-heading = Кои входни устройства работят с { $categoryType ->
    [g] нея
    [v] нея
   *[other] него
}?
quiz-i-methods-placeholder = напр. Мишка + Клавиатура, Докосване
quiz-i-methods-group = Опция за вход { $index }
quiz-i-methods-remove = Премахни опцията за вход
quiz-i-methods-add = + Добави друга опция за вход

quiz-l-tier-heading = Колко сложен е езикът в { $subject-mid }?
quiz-l-assisted-heading = Включва ли { $subject-mid } езикови опции?
quiz-l-assisted-yes-desc = Шрифтове за дислексия, опростен език или наръчници за думи
quiz-l-assisted-no-desc = Няма вградени езикови опции
quiz-l-count-heading = Колко езика има { $subject-mid }?
quiz-l-count-aria = Брой поддържани езици
quiz-l-count-error = Въведи цяло число, по-голямо или равно на 1.
quiz-l-count-note = Записва се като `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Кой език
   *[other] Кои езици
} има { $subject-mid }?
quiz-l-search-placeholder = Търси езици (напр. Български, ja, Испански)
quiz-l-search-aria = Търси езици
quiz-l-selected-count = { $selected } / { $total } избрани
quiz-l-empty = Няма езици, съвпадащи с „{ $query }“.

quiz-yes = Да
quiz-no = Не
quiz-result-heading = Твоят VAIL етикет е готов
quiz-open-explainer = Отвори в обяснителя
quiz-snippet-url = Връзка към обяснителя
quiz-snippet-tag = Само етикет
quiz-copy = Копирай
quiz-copied = Копирано!
quiz-back = Назад
quiz-start-over = Започни отначало
quiz-continue = Продължи
quiz-finish = Завърши
quiz-add-to-registry = Добави в регистъра

# Registry item & trait pages
item-meta-desc = Етикет за достъпност VAIL за { $title } ({ $category }): { $vail }.
item-edit-entry = Редактирай в GitHub
item-like-this-g = Подобни игри
item-like-this-s = Подобен софтуер
item-like-this-w = Подобни уебсайтове
item-like-this-v = Подобни услуги
item-like-this-e = Подобни преживявания
item-like-this-t = Подобни неща

trait-across-categories = Във всички категории ({ $count })
trait-no-vision = Не е нужно зрение
trait-optional-vision = Зрението е по избор
trait-low-vision = Ниски изисквания към зрението
trait-assisted-vision = Опции за зрение
trait-heavy-vision = Високи изисквания към зрението
trait-no-audio = Не е нужен слух
trait-optional-audio = Слухът е по избор
trait-low-audio = Ниски изисквания към слуха
trait-assisted-audio = Опции за звук
trait-heavy-audio = Високи изисквания към слуха
trait-low-input = Просто управление
trait-assisted-input = Опции за управление
trait-heavy-input = Интензивно управление
trait-no-language = Без език
trait-optional-language = Езикът е по избор
trait-low-language = Прост език
trait-assisted-language = Езикови опции
trait-heavy-language = Тежък език

# Submit page
submit-title = Добави в регистъра
submit-lead = Добави ред в registry.csv в GitHub и отвори pull request.
submit-open-github = Редактирай registry.csv в GitHub
