var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Перейти к основному содержанию\r
nav-primary = Основная навигация\r
nav-create = Создать\r
nav-create-aria = Создать тег VAIL\r
nav-search = Обзор\r
nav-search-aria = Обзор реестра\r
nav-search-placeholder = Поиск по названию или тегу VAIL (напр. Celeste, L0, I!*)\r
nav-a11y-aria = Настройки отображения и чтения\r
nav-lang-aria = Язык: { $name }\r
opens-new-tab = (откроется в новой вкладке)\r
\r
# Accessibility menu\r
a11y-menu-title = Отображение и чтение\r
a11y-theme-label = Тема\r
a11y-theme-dark = Тёмная\r
a11y-theme-light = Светлая\r
a11y-theme-high-contrast = Высокий контраст\r
a11y-scale-label = Размер текста\r
a11y-font-label = Шрифт для чтения\r
a11y-font-default = По умолчанию\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Сбросить настройки\r
\r
# Language menu\r
lang-menu-title = Язык\r
lang-search-placeholder = Поиск языков...\r
lang-search-aria = Поиск языков интерфейса\r
lang-empty = Подходящих языков не найдено\r
\r
# Home page\r
site-description = VAIL — это короткий, понятный тег доступности для игр, программ и интерактивных вещей.\r
home-lead = Короткий тег доступности для игр, программ и интерактивных вещей. Тег VAIL показывает, что требуется от твоего зрения, слуха, управления и знания языка.\r
home-example = Пример:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = нажми, чтобы узнать, что он значит, или\r
home-example-aria = Изучить пример тега VAIL { $tag }\r
home-browse-tags = полистай теги\r
home-create-own = создай свой\r
\r
home-demands = Требования\r
pillar-vision = Зрение\r
pillar-vision-desc = Насколько нужно зрение: от игр для незрячих до перегруженных экранов.\r
pillar-audio = Слух\r
pillar-audio-desc = Насколько нужен слух: от игры без звука до обязательных звуковых подсказок.\r
pillar-input = Управление\r
pillar-input-desc = Насколько быстрое или сложное управление, а также поддерживаемые устройства.\r
pillar-language = Язык\r
pillar-language-desc = Насколько сложен язык и какие языки поддерживаются.\r
\r
home-scale = Шкала\r
tier-0-label = Не нужно\r
tier-0-symbol-sr = Символ 0:\r
tier-0-desc = Не требуется для полного опыта; без этого ничего не теряется (напр. \`A0\` без звука или с полными субтитрами, \`L0\` без слов).\r
tier-1-label = Необязательно\r
tier-1-symbol-sr = Символ 1:\r
tier-1-desc = Добавляет смысл, атмосферу или ощущения, но полностью работает и без этого (напр. музыка в \`A1\`, графика в \`V1\`).\r
tier-low-label = Низкий\r
tier-low-symbol-sr = Символ - (дефис):\r
tier-low-desc = Совсем лёгкие требования: крупный интерфейс, спокойный темп или короткие простые подписи.\r
tier-std-label = Стандартный\r
tier-std-symbol-sr = Пусто (без символа):\r
tier-std-desc = Обычные повседневные требования для программ или игр.\r
tier-heavy-label = Высокий\r
tier-heavy-symbol-sr = Символ ! (восклицательный знак):\r
tier-heavy-desc = Высокие требования: жёсткие таймеры, обязательные звуковые сигналы, мелкий интерфейс или сложный язык.\r
tier-assisted-label = С поддержкой\r
tier-assisted-symbol-sr = Символ * (звёздочка):\r
tier-assisted-desc = Добавляется к любому уровню, если встроены настройки доступности.\r
\r
home-devices-title = Коды устройств ввода\r
home-devices-note = Вместе = И (\`mk\`), слэш = ИЛИ (\`m/t\`).\r
home-lang-codes-title = Коды языков\r
home-lang-codes-note = Двухбуквенные коды языков ставятся после уровня \`L\`.\r
home-lang-code-0 = Без слов (без кода)\r
home-lang-code-1-3 = Коды через \`/\` (напр. \`Len/de\`)\r
home-lang-code-4-plus = Общее число в скобках (напр. \`L(12)\`)\r
\r
# Input devices\r
device-m = Мышь\r
device-k = Клавиатура\r
device-t = Сенсор\r
device-p = Стилус\r
device-g = Геймпад\r
device-w = Руль\r
device-w-full = Игровой руль\r
device-n = Движение\r
device-b = Тело\r
device-c = Камера\r
device-v = Голос\r
device-s = Переключатель\r
device-s-full = Адаптивный переключатель\r
device-o = Другое\r
device-o-full = Другой ввод\r
\r
# Tag explainer & parser\r
explainer-no-tag = Тег VAIL не указан\r
explainer-hint-default = Добавь тег VAIL после \`#\` в адресной строке.\r
explainer-invalid-title = Неверный тег VAIL\r
explainer-expected-format = Ожидаемый формат: V[уровень][*]:A[уровень][*]:I[уровень][*][устройства]:L[уровень][*][языки]\r
explainer-read-overview = Читать обзор VAIL\r
tag-aria = Тег VAIL { $tag }\r
\r
error-empty-tag = Пустой тег VAIL.\r
error-slot-count = Ожидалось 4 части через двоеточие (V:A:I:L), найдено: { $count }.\r
error-invalid-input-tier = Управление (I) не может использовать 0 или 1; ввод нужен всегда.\r
error-invalid-syntax = Одна или несколько частей не соответствуют формату VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Эта игра\r
    [s] Эта программа\r
    [w] Этот сайт\r
    [v] Этот сервис\r
    [e] Этот опыт\r
   *[t] Эта вещь\r
}\r
subject-mid = { $categoryType ->\r
    [g] эта игра\r
    [s] эта программа\r
    [w] этот сайт\r
    [v] этот сервис\r
    [e] этот опыт\r
   *[t] эта вещь\r
}\r
\r
desc-v-0 = { $subject } совсем не требует зрения. Незрячие люди могут пользоваться всем и обсуждать всё наравне со всеми.\r
desc-v-1 = { $subject } содержит графику для смысла или атмосферы, но полностью работает и без зрения.\r
desc-v-low = { $subject } требует лишь базового зрения: крупные формы, высокий контраст и простой интерфейс.\r
desc-v-std = { $subject } использует обычное зрение для привычных меню, текста и визуальных подсказок.\r
desc-v-heavy = { $subject } предъявляет высокие требования к зрению: мелкий интерфейс, подсказки только цветом или перегруженные экраны.\r
\r
desc-a-0 = { $subject } совсем не требует звука. Глухие люди могут пользоваться всем и обсуждать всё наравне со всеми.\r
desc-a-1 = { $subject } содержит звук для смысла или атмосферы, но полностью работает и без слуха.\r
desc-a-low = { $subject } требует лишь базового восприятия звука.\r
desc-a-std = { $subject } использует обычный слух для привычной речи и звуковых подсказок.\r
desc-a-heavy = { $subject } требует хорошего слуха, например для чувства ритма или определения направления звука.\r
\r
desc-i-low = { $subject } использует спокойные, простые действия.\r
desc-i-std = { $subject } использует обычный темп и привычное управление.\r
desc-i-heavy = { $subject } требует быстрой реакции, жёстких таймеров или сложного управления.\r
\r
desc-l-0 = { $subject } вообще не содержит слов.\r
desc-l-1 = { $subject } содержит слова, но полностью работает по значкам и картинкам.\r
desc-l-low = { $subject } использует только простые слова, короткие подписи и понятные подсказки.\r
desc-l-std = { $subject } использует обычный язык для привычных меню и диалогов.\r
desc-l-heavy = { $subject } использует сложный язык: длинные тексты, игру слов или быструю речь.\r
\r
assisted-v = Включает настройки зрения, такие как режимы для дальтоников или масштабируемый интерфейс.\r
assisted-a = Включает настройки звука, такие как субтитры или раздельные регуляторы громкости.\r
assisted-i = Включает настройки управления, такие как переназначение клавиш или режимы помощи.\r
assisted-l = Включает языковые настройки, такие как шрифты для дислексии или упрощённый язык.\r
\r
extra-accepted-input = Поддерживаемый ввод: { $methods }.\r
extra-or = или\r
extra-no-lang = Нет письменных или устных слов.\r
extra-lang-count = Поддерживается языков: { $count }.\r
extra-lang-list = { $count ->\r
    [one] Поддерживаемый язык\r
   *[other] Поддерживаемые языки\r
}: { $list }.\r
\r
# Browse page\r
search-title = Обзор реестра - VAIL\r
search-empty-title = Подходящих записей не найдено\r
search-empty-body = Не можешь найти то, что нужно?\r
search-empty-cta = Добавь сам\r
search-inspect-tag = Изучить тег VAIL\r
search-pagination = Навигация по страницам\r
search-prev = Назад\r
search-next = Вперёд\r
search-page-of = Страница { $current } из { $total }\r
search-status = Показано { $shown } из { $total } { $total ->\r
    [one] записи\r
    [few] записей\r
    [many] записей\r
   *[other] записей\r
}, страница { $current } из { $totalPages }.\r
search-status-empty = Подходящих записей не найдено.\r
\r
# Quiz page\r
quiz-title = Создать тег VAIL - VAIL\r
quiz-step-status = Шаг { $current } из { $total }\r
quiz-cat-heading = Для чего это?\r
quiz-cat-game = Игра\r
quiz-cat-game-desc = Видеоигра или интерактивная игра\r
quiz-cat-software = Программа\r
quiz-cat-software-desc = Приложение, инструмент или утилита\r
quiz-cat-website = Сайт\r
quiz-cat-website-desc = Веб-страница или интернет-магазин\r
quiz-cat-service = Сервис\r
quiz-cat-service-desc = Банк, бронирование, транспорт или поддержка\r
quiz-cat-experience = Опыт\r
quiz-cat-experience-desc = VR/AR, квест-комната или музей\r
quiz-cat-thing = Вещь\r
quiz-cat-thing-desc = Устройство, билетный автомат или что-то ещё\r
\r
quiz-v-tier-heading = Насколько нужно зрение { $categoryType ->\r
    [g] для этой игры\r
    [s] для этой программы\r
    [w] для этого сайта\r
    [v] для этого сервиса\r
    [e] для этого опыта\r
   *[t] для этой вещи\r
}?\r
quiz-v-assisted-heading = Включает ли { $subject-mid } настройки зрения?\r
quiz-v-assisted-yes-desc = Режимы для дальтоников, масштабируемый интерфейс, высокий контраст или озвучивание экрана\r
quiz-v-assisted-no-desc = Нет встроенных настроек зрения\r
\r
quiz-a-tier-heading = Насколько нужен слух { $categoryType ->\r
    [g] для этой игры\r
    [s] для этой программы\r
    [w] для этого сайта\r
    [v] для этого сервиса\r
    [e] для этого опыта\r
   *[t] для этой вещи\r
}?\r
quiz-a-assisted-heading = Включает ли { $subject-mid } настройки звука?\r
quiz-a-assisted-yes-desc = Субтитры, визуальные индикаторы звука или раздельные регуляторы громкости\r
quiz-a-assisted-no-desc = Нет встроенных настроек звука\r
\r
quiz-i-tier-heading = Насколько требовательны управление и темп { $categoryType ->\r
    [g] в этой игре\r
    [s] в этой программе\r
    [w] на этом сайте\r
    [v] в этом сервисе\r
    [e] в этом опыте\r
   *[t] у этой вещи\r
}?\r
quiz-i-tier-note = Ввод нужен всегда, поэтому \`0\` и \`1\` не применяются.\r
quiz-i-assisted-heading = Включает ли { $subject-mid } настройки управления?\r
quiz-i-assisted-yes-desc = Назначение клавиш, переключение вместо удержания, настройка скорости или помощь\r
quiz-i-assisted-no-desc = Нет встроенных настроек управления\r
quiz-i-methods-heading = Какие устройства ввода с этим работают?\r
quiz-i-methods-placeholder = напр. Мышь + Клавиатура, Сенсор\r
quiz-i-methods-group = Вариант ввода { $index }\r
quiz-i-methods-remove = Удалить вариант ввода\r
quiz-i-methods-add = + Добавить ещё вариант ввода\r
\r
quiz-l-tier-heading = Насколько сложен язык { $categoryType ->\r
    [g] в этой игре\r
    [s] в этой программе\r
    [w] на этом сайте\r
    [v] в этом сервисе\r
    [e] в этом опыте\r
   *[t] в этой вещи\r
}?\r
quiz-l-assisted-heading = Включает ли { $subject-mid } языковые настройки?\r
quiz-l-assisted-yes-desc = Шрифты для дислексии, упрощённый язык или пояснения слов\r
quiz-l-assisted-no-desc = Нет встроенных языковых настроек\r
quiz-l-count-heading = Сколько языков есть { $categoryType ->\r
    [g] в этой игре\r
    [s] в этой программе\r
    [w] на этом сайте\r
    [v] в этом сервисе\r
    [e] в этом опыте\r
   *[t] в этой вещи\r
}?\r
quiz-l-count-aria = Количество поддерживаемых языков\r
quiz-l-count-error = Введи целое число от 1 и больше.\r
quiz-l-count-note = Записывается как \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Какой язык есть\r
   *[other] Какие языки есть\r
} { $categoryType ->\r
    [g] в этой игре\r
    [s] в этой программе\r
    [w] на этом сайте\r
    [v] в этом сервисе\r
    [e] в этом опыте\r
   *[t] в этой вещи\r
}?\r
quiz-l-search-placeholder = Поиск языков (напр. Русский, ja, Испанский)\r
quiz-l-search-aria = Поиск языков\r
quiz-l-selected-count = Выбрано { $selected } / { $total }\r
quiz-l-empty = Нет языков по запросу «{ $query }».\r
\r
quiz-yes = Да\r
quiz-no = Нет\r
quiz-result-heading = Твой тег VAIL готов\r
quiz-open-explainer = Открыть в расшифровщике\r
quiz-snippet-url = Ссылка на расшифровщик\r
quiz-snippet-tag = Обычный тег\r
quiz-copy = Копировать\r
quiz-copied = Скопировано!\r
quiz-back = Назад\r
quiz-start-over = Начать заново\r
quiz-continue = Далее\r
quiz-finish = Готово\r
quiz-add-to-registry = Добавить в реестр\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) — тег доступности VAIL: { $vail }.\r
item-edit-entry = Редактировать на GitHub\r
item-like-this-g = Похожие игры\r
item-like-this-s = Похожие программы\r
item-like-this-w = Похожие сайты\r
item-like-this-v = Похожие сервисы\r
item-like-this-e = Похожий опыт\r
item-like-this-t = Похожие вещи\r
\r
trait-across-categories = По всем категориям ({ $count })\r
trait-no-vision = Зрение не нужно\r
trait-optional-vision = Необязательное зрение\r
trait-low-vision = Низкие требования к зрению\r
trait-assisted-vision = Настройки зрения\r
trait-heavy-vision = Высокие требования к зрению\r
trait-no-audio = Слух не нужен\r
trait-optional-audio = Необязательный слух\r
trait-low-audio = Низкие требования к слуху\r
trait-assisted-audio = Настройки звука\r
trait-heavy-audio = Высокие требования к слуху\r
trait-low-input = Простое управление\r
trait-assisted-input = Настройки управления\r
trait-heavy-input = Сложное управление\r
trait-no-language = Без языка\r
trait-optional-language = Необязательный язык\r
trait-low-language = Простой язык\r
trait-assisted-language = Языковые настройки\r
trait-heavy-language = Сложный язык\r
\r
# Submit page\r
submit-title = Добавить в реестр\r
submit-lead = Добавь строку в registry.csv на GitHub и открой pull request.\r
submit-open-github = Редактировать registry.csv на GitHub\r
`;export{e as default};