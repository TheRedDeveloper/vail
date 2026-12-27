var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Към основното съдържание\r
nav-primary = Основна навигация\r
nav-create = Създай\r
nav-create-aria = Създай VAIL етикет\r
nav-search = Разгледай\r
nav-search-aria = Разгледай регистъра\r
nav-search-placeholder = Търси по заглавие или VAIL етикет (напр. Celeste, L0, I!*)\r
nav-a11y-aria = Опции за изглед и четене\r
nav-lang-aria = Език: { $name }\r
opens-new-tab = (отваря се в нов раздел)\r
\r
# Accessibility menu\r
a11y-menu-title = Изглед и четене\r
a11y-theme-label = Тема\r
a11y-theme-dark = Тъмна\r
a11y-theme-light = Светла\r
a11y-theme-high-contrast = Висок контраст\r
a11y-scale-label = Размер на текста\r
a11y-font-label = Шрифт за четене\r
a11y-font-default = По подразбиране\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Върни по подразбиране\r
\r
# Language menu\r
lang-menu-title = Език\r
lang-search-placeholder = Търси езици...\r
lang-search-aria = Търси езици на интерфейса\r
lang-empty = Няма съвпадащи езици\r
\r
# Home page\r
site-description = VAIL е кратък, лесен за четене етикет за достъпност за игри, софтуер и интерактивни неща.\r
home-lead = Кратък етикет за достъпност за игри, софтуер и интерактивни неща. VAIL етикетът показва какво изисква нещо от твоето зрение, слух, физически контрол и език.\r
home-example = Пример:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = кликни, за да видиш какво значи, или\r
home-example-aria = Разгледай примерния VAIL етикет { $tag }\r
home-browse-tags = разгледай етикетите\r
home-create-own = създай свой\r
\r
home-demands = Изисквания\r
pillar-vision = Зрение\r
pillar-vision-desc = Колко зрение е нужно, от игра без зрение до претрупани екрани.\r
pillar-audio = Слух\r
pillar-audio-desc = Колко слух е нужен, от използване без звук до задължителни звукови сигнали.\r
pillar-input = Контрол\r
pillar-input-desc = Колко бързо или сложно е управлението и какви устройства се поддържат.\r
pillar-language = Език\r
pillar-language-desc = Колко сложен е езикът и кои езици са включени.\r
\r
home-scale = Скала\r
tier-0-label = Не е нужно\r
tier-0-symbol-sr = Символ 0:\r
tier-0-desc = Не е нужно за пълното изживяване; нищо не се губи без него (напр. \`A0\` без звук или с пълни субтитри, \`L0\` без думи).\r
tier-1-label = По избор\r
tier-1-symbol-sr = Символ 1:\r
tier-1-desc = Добавя смисъл, атмосфера или усещане, но работи напълно и без него (напр. музика в \`A1\`, графика във \`V1\`).\r
tier-low-label = Ниско\r
tier-low-symbol-sr = Символ - (тире):\r
tier-low-desc = Много леко изискване: голям интерфейс, спокойно темпо или кратки, прости надписи.\r
tier-std-label = Стандартно\r
tier-std-symbol-sr = Празно (без символ):\r
tier-std-desc = Обичайни ежедневни очаквания за софтуер или игри.\r
tier-heavy-label = Високо\r
tier-heavy-symbol-sr = Символ ! (удивителна):\r
tier-heavy-desc = Високо изискване: строги таймери, задължителни звукови сигнали, много дребен интерфейс или труден език.\r
tier-assisted-label = С поддръжка\r
tier-assisted-symbol-sr = Символ * (звездичка):\r
tier-assisted-desc = Добави към всяко ниво, когато има вградени опции за достъпност.\r
\r
home-devices-title = Кодове за входни устройства\r
home-devices-note = Заедно = И (\`mk\`), наклонена черта = ИЛИ (\`m/t\`).\r
home-lang-codes-title = Езикови кодове\r
home-lang-codes-note = Двубуквените езикови кодове следват нивото \`L\`.\r
home-lang-code-0 = Без думи (без код)\r
home-lang-code-1-3 = Кодове, свързани с \`/\` (напр. \`Len/de\`)\r
home-lang-code-4-plus = Общ брой в скоби (напр. \`L(12)\`)\r
\r
# Input devices\r
device-m = Мишка\r
device-k = Клавиатура\r
device-t = Докосване\r
device-p = Писалка\r
device-g = Геймпад\r
device-w = Волан\r
device-w-full = Състезателен волан\r
device-n = Движение\r
device-b = Тяло\r
device-c = Камера\r
device-v = Глас\r
device-s = Превключвател\r
device-s-full = Адаптивен превключвател\r
device-o = Друго\r
device-o-full = Друг вход\r
\r
# Tag explainer & parser\r
explainer-no-tag = Не е зададен VAIL етикет\r
explainer-hint-default = Сложи VAIL етикета след \`#\` в URL адреса.\r
explainer-invalid-title = Невалиден VAIL етикет\r
explainer-expected-format = Очакван формат: V[ниво][*]:A[ниво][*]:I[ниво][*][устройства]:L[ниво][*][езици]\r
explainer-read-overview = Прочети обзора на VAIL\r
tag-aria = VAIL етикет { $tag }\r
\r
error-empty-tag = Празен VAIL етикет.\r
error-slot-count = Очаквани са 4 части, разделени с двоеточия (V:A:I:L), намерени са { $count }.\r
error-invalid-input-tier = Контролът (I) не може да използва 0 или 1; входът винаги е нужен.\r
error-invalid-syntax = Една или повече части не съответстват на формата VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Тази игра\r
    [s] Този софтуер\r
    [w] Този уебсайт\r
    [v] Тази услуга\r
    [e] Това преживяване\r
   *[t] Това нещо\r
}\r
subject-mid = { $categoryType ->\r
    [g] тази игра\r
    [s] този софтуер\r
    [w] този уебсайт\r
    [v] тази услуга\r
    [e] това преживяване\r
   *[t] това нещо\r
}\r
\r
desc-v-0 = { $subject } изобщо не изисква зрение. Незрящите потребители могат да използват и обсъждат всичко в { $categoryType ->\r
    [g] нея\r
    [v] нея\r
    [s] него\r
    [w] него\r
    [e] него\r
   *[t] него\r
}.\r
desc-v-1 = { $subject } има графика, която добавя смисъл или усещане, но работи напълно и без зрение.\r
desc-v-low = { $subject } изисква само основно зрение, с големи форми, висок контраст и прост интерфейс.\r
desc-v-std = { $subject } използва нормално зрение за обичайни менюта, текст и визуални сигнали.\r
desc-v-heavy = { $subject } има високи визуални изисквания, като много дребен интерфейс, сигнали само с цвят или претрупани екрани.\r
\r
desc-a-0 = { $subject } изобщо не изисква звук. Глухите потребители могат да използват и обсъждат всичко в { $categoryType ->\r
    [g] нея\r
    [v] нея\r
    [s] него\r
    [w] него\r
    [e] него\r
   *[t] него\r
}.\r
desc-a-1 = { $subject } има звук, който добавя смисъл или усещане, но работи напълно и без слух.\r
desc-a-low = { $subject } изисква само основно усещане за звук.\r
desc-a-std = { $subject } използва нормален слух за обичайна реч и звукови сигнали.\r
desc-a-heavy = { $subject } изисква добър слух, например за ритъм или посока на звука.\r
\r
desc-i-low = { $subject } използва спокойни, прости действия.\r
desc-i-std = { $subject } използва нормално темпо и ежедневно управление.\r
desc-i-heavy = { $subject } изисква бързи реакции, строги таймери или интензивно управление.\r
\r
desc-l-0 = { $subject } не съдържа думи никъде.\r
desc-l-1 = { $subject } съдържа думи, но работи само с икони и изображения.\r
desc-l-low = { $subject } използва само прости думи, кратки надписи и ясни указания.\r
desc-l-std = { $subject } използва обикновен език за ежедневни менюта и диалози.\r
desc-l-heavy = { $subject } използва тежък език, като дълги текстове, игри на думи или бърза реч.\r
\r
assisted-v = Включва опции за зрение, като режими за далтонизъм или мащабируем интерфейс.\r
assisted-a = Включва опции за звук, като субтитри или отделни плъзгачи за сила на звука.\r
assisted-i = Включва опции за управление, като собствени клавиши или помощни режими.\r
assisted-l = Включва езикови опции, като шрифтове за дислексия или опростен език.\r
\r
extra-accepted-input = Поддържан вход: { $methods }.\r
extra-or = или\r
extra-no-lang = Няма писмени или изговорени думи.\r
extra-lang-count = Поддържа { $count } { $count ->\r
    [one] език\r
   *[other] езика\r
}.\r
extra-lang-list = { $count ->\r
    [one] Поддържан език\r
   *[other] Поддържани езици\r
}: { $list }.\r
\r
# Browse page\r
search-title = Разгледай регистъра - VAIL\r
search-empty-title = Няма намерени съвпадащи записи\r
search-empty-body = Не намираш това, което търсиш?\r
search-empty-cta = Добави го сам\r
search-inspect-tag = Разгледай VAIL етикета\r
search-pagination = Страниране\r
search-prev = Предишна\r
search-next = Следваща\r
search-page-of = Страница { $current } от { $total }\r
search-status = Показани са { $shown } от { $total } { $total ->\r
    [one] запис\r
   *[other] записа\r
}, страница { $current } от { $totalPages }.\r
search-status-empty = Няма намерени съвпадащи записи.\r
\r
# Quiz page\r
quiz-title = Създай VAIL етикет - VAIL\r
quiz-step-status = Стъпка { $current } от { $total }\r
quiz-cat-heading = За какво е това?\r
quiz-cat-game = Игра\r
quiz-cat-game-desc = Видеоигра или интерактивна игра\r
quiz-cat-software = Софтуер\r
quiz-cat-software-desc = Приложение, инструмент или програма\r
quiz-cat-website = Уебсайт\r
quiz-cat-website-desc = Уеб страница или онлайн магазин\r
quiz-cat-service = Услуга\r
quiz-cat-service-desc = Банкиране, резервации, пътуване или поддръжка\r
quiz-cat-experience = Преживяване\r
quiz-cat-experience-desc = VR/AR, ескейп стая или музей\r
quiz-cat-thing = Нещо\r
quiz-cat-thing-desc = Устройство, автомат за билети или друго нещо\r
\r
quiz-v-tier-heading = Колко зрение изисква { $subject-mid }?\r
quiz-v-assisted-heading = Включва ли { $subject-mid } опции за зрение?\r
quiz-v-assisted-yes-desc = Режими за далтонизъм, мащабируем интерфейс, висок контраст или четене на екрана\r
quiz-v-assisted-no-desc = Няма вградени опции за зрение\r
\r
quiz-a-tier-heading = Колко слух изисква { $subject-mid }?\r
quiz-a-assisted-heading = Включва ли { $subject-mid } опции за звук?\r
quiz-a-assisted-yes-desc = Субтитри, визуални звукови сигнали или отделни плъзгачи за сила на звука\r
quiz-a-assisted-no-desc = Няма вградени опции за звук\r
\r
quiz-i-tier-heading = Колко трудни са управлението и времето за реакция за { $subject-mid }?\r
quiz-i-tier-note = Входът винаги е нужен, така че \`0\` и \`1\` не се прилагат.\r
quiz-i-assisted-heading = Включва ли { $subject-mid } опции за управление?\r
quiz-i-assisted-yes-desc = Собствени клавиши, превключване вместо задържане, плъзгачи за скорост или помощни режими\r
quiz-i-assisted-no-desc = Няма вградени опции за управление\r
quiz-i-methods-heading = Кои входни устройства работят с { $categoryType ->\r
    [g] нея\r
    [v] нея\r
   *[other] него\r
}?\r
quiz-i-methods-placeholder = напр. Мишка + Клавиатура, Докосване\r
quiz-i-methods-group = Опция за вход { $index }\r
quiz-i-methods-remove = Премахни опцията за вход\r
quiz-i-methods-add = + Добави друга опция за вход\r
\r
quiz-l-tier-heading = Колко сложен е езикът в { $subject-mid }?\r
quiz-l-assisted-heading = Включва ли { $subject-mid } езикови опции?\r
quiz-l-assisted-yes-desc = Шрифтове за дислексия, опростен език или наръчници за думи\r
quiz-l-assisted-no-desc = Няма вградени езикови опции\r
quiz-l-count-heading = Колко езика има { $subject-mid }?\r
quiz-l-count-aria = Брой поддържани езици\r
quiz-l-count-error = Въведи цяло число, по-голямо или равно на 1.\r
quiz-l-count-note = Записва се като \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Кой език\r
   *[other] Кои езици\r
} има { $subject-mid }?\r
quiz-l-search-placeholder = Търси езици (напр. Български, ja, Испански)\r
quiz-l-search-aria = Търси езици\r
quiz-l-selected-count = { $selected } / { $total } избрани\r
quiz-l-empty = Няма езици, съвпадащи с „{ $query }“.\r
\r
quiz-yes = Да\r
quiz-no = Не\r
quiz-result-heading = Твоят VAIL етикет е готов\r
quiz-open-explainer = Отвори в обяснителя\r
quiz-snippet-url = Връзка към обяснителя\r
quiz-snippet-tag = Само етикет\r
quiz-copy = Копирай\r
quiz-copied = Копирано!\r
quiz-back = Назад\r
quiz-start-over = Започни отначало\r
quiz-continue = Продължи\r
quiz-finish = Завърши\r
quiz-add-to-registry = Добави в регистъра\r
\r
# Registry item & trait pages\r
item-meta-desc = Етикет за достъпност VAIL за { $title } ({ $category }): { $vail }.\r
item-edit-entry = Редактирай в GitHub\r
item-like-this-g = Подобни игри\r
item-like-this-s = Подобен софтуер\r
item-like-this-w = Подобни уебсайтове\r
item-like-this-v = Подобни услуги\r
item-like-this-e = Подобни преживявания\r
item-like-this-t = Подобни неща\r
\r
trait-across-categories = Във всички категории ({ $count })\r
trait-no-vision = Не е нужно зрение\r
trait-optional-vision = Зрението е по избор\r
trait-low-vision = Ниски изисквания към зрението\r
trait-assisted-vision = Опции за зрение\r
trait-heavy-vision = Високи изисквания към зрението\r
trait-no-audio = Не е нужен слух\r
trait-optional-audio = Слухът е по избор\r
trait-low-audio = Ниски изисквания към слуха\r
trait-assisted-audio = Опции за звук\r
trait-heavy-audio = Високи изисквания към слуха\r
trait-low-input = Просто управление\r
trait-assisted-input = Опции за управление\r
trait-heavy-input = Интензивно управление\r
trait-no-language = Без език\r
trait-optional-language = Езикът е по избор\r
trait-low-language = Прост език\r
trait-assisted-language = Езикови опции\r
trait-heavy-language = Тежък език\r
\r
# Submit page\r
submit-title = Добави в регистъра\r
submit-lead = Добави ред в registry.csv в GitHub и отвори pull request.\r
submit-open-github = Редактирай registry.csv в GitHub\r
`;export{e as default};