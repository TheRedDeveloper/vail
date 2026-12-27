# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Перейти к основному содержанию
nav-primary = Основная навигация
nav-create = Создать
nav-create-aria = Создать тег VAIL
nav-search = Обзор
nav-search-aria = Обзор реестра
nav-search-placeholder = Поиск по названию или тегу VAIL (напр. Celeste, L0, I!*)
nav-a11y-aria = Настройки отображения и чтения
nav-lang-aria = Язык: { $name }
opens-new-tab = (откроется в новой вкладке)

# Accessibility menu
a11y-menu-title = Отображение и чтение
a11y-theme-label = Тема
a11y-theme-dark = Тёмная
a11y-theme-light = Светлая
a11y-theme-high-contrast = Высокий контраст
a11y-scale-label = Размер текста
a11y-font-label = Шрифт для чтения
a11y-font-default = По умолчанию
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Сбросить настройки

# Language menu
lang-menu-title = Язык
lang-search-placeholder = Поиск языков...
lang-search-aria = Поиск языков интерфейса
lang-empty = Подходящих языков не найдено

# Home page
site-description = VAIL — это короткий, понятный тег доступности для игр, программ и интерактивных вещей.
home-lead = Короткий тег доступности для игр, программ и интерактивных вещей. Тег VAIL показывает, что требуется от твоего зрения, слуха, управления и знания языка.
home-example = Пример:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = нажми, чтобы узнать, что он значит, или
home-example-aria = Изучить пример тега VAIL { $tag }
home-browse-tags = полистай теги
home-create-own = создай свой

home-demands = Требования
pillar-vision = Зрение
pillar-vision-desc = Насколько нужно зрение: от игр для незрячих до перегруженных экранов.
pillar-audio = Слух
pillar-audio-desc = Насколько нужен слух: от игры без звука до обязательных звуковых подсказок.
pillar-input = Управление
pillar-input-desc = Насколько быстрое или сложное управление, а также поддерживаемые устройства.
pillar-language = Язык
pillar-language-desc = Насколько сложен язык и какие языки поддерживаются.

home-scale = Шкала
tier-0-label = Не нужно
tier-0-symbol-sr = Символ 0:
tier-0-desc = Не требуется для полного опыта; без этого ничего не теряется (напр. `A0` без звука или с полными субтитрами, `L0` без слов).
tier-1-label = Необязательно
tier-1-symbol-sr = Символ 1:
tier-1-desc = Добавляет смысл, атмосферу или ощущения, но полностью работает и без этого (напр. музыка в `A1`, графика в `V1`).
tier-low-label = Низкий
tier-low-symbol-sr = Символ - (дефис):
tier-low-desc = Совсем лёгкие требования: крупный интерфейс, спокойный темп или короткие простые подписи.
tier-std-label = Стандартный
tier-std-symbol-sr = Пусто (без символа):
tier-std-desc = Обычные повседневные требования для программ или игр.
tier-heavy-label = Высокий
tier-heavy-symbol-sr = Символ ! (восклицательный знак):
tier-heavy-desc = Высокие требования: жёсткие таймеры, обязательные звуковые сигналы, мелкий интерфейс или сложный язык.
tier-assisted-label = С поддержкой
tier-assisted-symbol-sr = Символ * (звёздочка):
tier-assisted-desc = Добавляется к любому уровню, если встроены настройки доступности.

home-devices-title = Коды устройств ввода
home-devices-note = Вместе = И (`mk`), слэш = ИЛИ (`m/t`).
home-lang-codes-title = Коды языков
home-lang-codes-note = Двухбуквенные коды языков ставятся после уровня `L`.
home-lang-code-0 = Без слов (без кода)
home-lang-code-1-3 = Коды через `/` (напр. `Len/de`)
home-lang-code-4-plus = Общее число в скобках (напр. `L(12)`)

# Input devices
device-m = Мышь
device-k = Клавиатура
device-t = Сенсор
device-p = Стилус
device-g = Геймпад
device-w = Руль
device-w-full = Игровой руль
device-n = Движение
device-b = Тело
device-c = Камера
device-v = Голос
device-s = Переключатель
device-s-full = Адаптивный переключатель
device-o = Другое
device-o-full = Другой ввод

# Tag explainer & parser
explainer-no-tag = Тег VAIL не указан
explainer-hint-default = Добавь тег VAIL после `#` в адресной строке.
explainer-invalid-title = Неверный тег VAIL
explainer-expected-format = Ожидаемый формат: V[уровень][*]:A[уровень][*]:I[уровень][*][устройства]:L[уровень][*][языки]
explainer-read-overview = Читать обзор VAIL
tag-aria = Тег VAIL { $tag }

error-empty-tag = Пустой тег VAIL.
error-slot-count = Ожидалось 4 части через двоеточие (V:A:I:L), найдено: { $count }.
error-invalid-input-tier = Управление (I) не может использовать 0 или 1; ввод нужен всегда.
error-invalid-syntax = Одна или несколько частей не соответствуют формату VAIL.

subject = { $categoryType ->
    [g] Эта игра
    [s] Эта программа
    [w] Этот сайт
    [v] Этот сервис
    [e] Этот опыт
   *[t] Эта вещь
}
subject-mid = { $categoryType ->
    [g] эта игра
    [s] эта программа
    [w] этот сайт
    [v] этот сервис
    [e] этот опыт
   *[t] эта вещь
}

desc-v-0 = { $subject } совсем не требует зрения. Незрячие люди могут пользоваться всем и обсуждать всё наравне со всеми.
desc-v-1 = { $subject } содержит графику для смысла или атмосферы, но полностью работает и без зрения.
desc-v-low = { $subject } требует лишь базового зрения: крупные формы, высокий контраст и простой интерфейс.
desc-v-std = { $subject } использует обычное зрение для привычных меню, текста и визуальных подсказок.
desc-v-heavy = { $subject } предъявляет высокие требования к зрению: мелкий интерфейс, подсказки только цветом или перегруженные экраны.

desc-a-0 = { $subject } совсем не требует звука. Глухие люди могут пользоваться всем и обсуждать всё наравне со всеми.
desc-a-1 = { $subject } содержит звук для смысла или атмосферы, но полностью работает и без слуха.
desc-a-low = { $subject } требует лишь базового восприятия звука.
desc-a-std = { $subject } использует обычный слух для привычной речи и звуковых подсказок.
desc-a-heavy = { $subject } требует хорошего слуха, например для чувства ритма или определения направления звука.

desc-i-low = { $subject } использует спокойные, простые действия.
desc-i-std = { $subject } использует обычный темп и привычное управление.
desc-i-heavy = { $subject } требует быстрой реакции, жёстких таймеров или сложного управления.

desc-l-0 = { $subject } вообще не содержит слов.
desc-l-1 = { $subject } содержит слова, но полностью работает по значкам и картинкам.
desc-l-low = { $subject } использует только простые слова, короткие подписи и понятные подсказки.
desc-l-std = { $subject } использует обычный язык для привычных меню и диалогов.
desc-l-heavy = { $subject } использует сложный язык: длинные тексты, игру слов или быструю речь.

assisted-v = Включает настройки зрения, такие как режимы для дальтоников или масштабируемый интерфейс.
assisted-a = Включает настройки звука, такие как субтитры или раздельные регуляторы громкости.
assisted-i = Включает настройки управления, такие как переназначение клавиш или режимы помощи.
assisted-l = Включает языковые настройки, такие как шрифты для дислексии или упрощённый язык.

extra-accepted-input = Поддерживаемый ввод: { $methods }.
extra-or = или
extra-no-lang = Нет письменных или устных слов.
extra-lang-count = Поддерживается языков: { $count }.
extra-lang-list = { $count ->
    [one] Поддерживаемый язык
   *[other] Поддерживаемые языки
}: { $list }.

# Browse page
search-title = Обзор реестра - VAIL
search-empty-title = Подходящих записей не найдено
search-empty-body = Не можешь найти то, что нужно?
search-empty-cta = Добавь сам
search-inspect-tag = Изучить тег VAIL
search-pagination = Навигация по страницам
search-prev = Назад
search-next = Вперёд
search-page-of = Страница { $current } из { $total }
search-status = Показано { $shown } из { $total } { $total ->
    [one] записи
    [few] записей
    [many] записей
   *[other] записей
}, страница { $current } из { $totalPages }.
search-status-empty = Подходящих записей не найдено.

# Quiz page
quiz-title = Создать тег VAIL - VAIL
quiz-step-status = Шаг { $current } из { $total }
quiz-cat-heading = Для чего это?
quiz-cat-game = Игра
quiz-cat-game-desc = Видеоигра или интерактивная игра
quiz-cat-software = Программа
quiz-cat-software-desc = Приложение, инструмент или утилита
quiz-cat-website = Сайт
quiz-cat-website-desc = Веб-страница или интернет-магазин
quiz-cat-service = Сервис
quiz-cat-service-desc = Банк, бронирование, транспорт или поддержка
quiz-cat-experience = Опыт
quiz-cat-experience-desc = VR/AR, квест-комната или музей
quiz-cat-thing = Вещь
quiz-cat-thing-desc = Устройство, билетный автомат или что-то ещё

quiz-v-tier-heading = Насколько нужно зрение { $categoryType ->
    [g] для этой игры
    [s] для этой программы
    [w] для этого сайта
    [v] для этого сервиса
    [e] для этого опыта
   *[t] для этой вещи
}?
quiz-v-assisted-heading = Включает ли { $subject-mid } настройки зрения?
quiz-v-assisted-yes-desc = Режимы для дальтоников, масштабируемый интерфейс, высокий контраст или озвучивание экрана
quiz-v-assisted-no-desc = Нет встроенных настроек зрения

quiz-a-tier-heading = Насколько нужен слух { $categoryType ->
    [g] для этой игры
    [s] для этой программы
    [w] для этого сайта
    [v] для этого сервиса
    [e] для этого опыта
   *[t] для этой вещи
}?
quiz-a-assisted-heading = Включает ли { $subject-mid } настройки звука?
quiz-a-assisted-yes-desc = Субтитры, визуальные индикаторы звука или раздельные регуляторы громкости
quiz-a-assisted-no-desc = Нет встроенных настроек звука

quiz-i-tier-heading = Насколько требовательны управление и темп { $categoryType ->
    [g] в этой игре
    [s] в этой программе
    [w] на этом сайте
    [v] в этом сервисе
    [e] в этом опыте
   *[t] у этой вещи
}?
quiz-i-tier-note = Ввод нужен всегда, поэтому `0` и `1` не применяются.
quiz-i-assisted-heading = Включает ли { $subject-mid } настройки управления?
quiz-i-assisted-yes-desc = Назначение клавиш, переключение вместо удержания, настройка скорости или помощь
quiz-i-assisted-no-desc = Нет встроенных настроек управления
quiz-i-methods-heading = Какие устройства ввода с этим работают?
quiz-i-methods-placeholder = напр. Мышь + Клавиатура, Сенсор
quiz-i-methods-group = Вариант ввода { $index }
quiz-i-methods-remove = Удалить вариант ввода
quiz-i-methods-add = + Добавить ещё вариант ввода

quiz-l-tier-heading = Насколько сложен язык { $categoryType ->
    [g] в этой игре
    [s] в этой программе
    [w] на этом сайте
    [v] в этом сервисе
    [e] в этом опыте
   *[t] в этой вещи
}?
quiz-l-assisted-heading = Включает ли { $subject-mid } языковые настройки?
quiz-l-assisted-yes-desc = Шрифты для дислексии, упрощённый язык или пояснения слов
quiz-l-assisted-no-desc = Нет встроенных языковых настроек
quiz-l-count-heading = Сколько языков есть { $categoryType ->
    [g] в этой игре
    [s] в этой программе
    [w] на этом сайте
    [v] в этом сервисе
    [e] в этом опыте
   *[t] в этой вещи
}?
quiz-l-count-aria = Количество поддерживаемых языков
quiz-l-count-error = Введи целое число от 1 и больше.
quiz-l-count-note = Записывается как `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Какой язык есть
   *[other] Какие языки есть
} { $categoryType ->
    [g] в этой игре
    [s] в этой программе
    [w] на этом сайте
    [v] в этом сервисе
    [e] в этом опыте
   *[t] в этой вещи
}?
quiz-l-search-placeholder = Поиск языков (напр. Русский, ja, Испанский)
quiz-l-search-aria = Поиск языков
quiz-l-selected-count = Выбрано { $selected } / { $total }
quiz-l-empty = Нет языков по запросу «{ $query }».

quiz-yes = Да
quiz-no = Нет
quiz-result-heading = Твой тег VAIL готов
quiz-open-explainer = Открыть в расшифровщике
quiz-snippet-url = Ссылка на расшифровщик
quiz-snippet-tag = Обычный тег
quiz-copy = Копировать
quiz-copied = Скопировано!
quiz-back = Назад
quiz-start-over = Начать заново
quiz-continue = Далее
quiz-finish = Готово
quiz-add-to-registry = Добавить в реестр

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) — тег доступности VAIL: { $vail }.
item-edit-entry = Редактировать на GitHub
item-like-this-g = Похожие игры
item-like-this-s = Похожие программы
item-like-this-w = Похожие сайты
item-like-this-v = Похожие сервисы
item-like-this-e = Похожий опыт
item-like-this-t = Похожие вещи

trait-across-categories = По всем категориям ({ $count })
trait-no-vision = Зрение не нужно
trait-optional-vision = Необязательное зрение
trait-low-vision = Низкие требования к зрению
trait-assisted-vision = Настройки зрения
trait-heavy-vision = Высокие требования к зрению
trait-no-audio = Слух не нужен
trait-optional-audio = Необязательный слух
trait-low-audio = Низкие требования к слуху
trait-assisted-audio = Настройки звука
trait-heavy-audio = Высокие требования к слуху
trait-low-input = Простое управление
trait-assisted-input = Настройки управления
trait-heavy-input = Сложное управление
trait-no-language = Без языка
trait-optional-language = Необязательный язык
trait-low-language = Простой язык
trait-assisted-language = Языковые настройки
trait-heavy-language = Сложный язык

# Submit page
submit-title = Добавить в реестр
submit-lead = Добавь строку в registry.csv на GitHub и открой pull request.
submit-open-github = Редактировать registry.csv на GitHub
