# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Перейти до основного вмісту
nav-primary = Головна навігація
nav-create = Створити
nav-create-aria = Створити тег VAIL
nav-search = Огляд
nav-search-aria = Оглянути реєстр
nav-search-placeholder = Шукати за назвою або тегом VAIL (напр. Celeste, L0, I!*)
nav-a11y-aria = Параметри показу та читання
nav-lang-aria = Мова: { $name }
opens-new-tab = (відкриється в новій вкладці)

# Accessibility menu
a11y-menu-title = Показ і читання
a11y-theme-label = Тема
a11y-theme-dark = Темна
a11y-theme-light = Світла
a11y-theme-high-contrast = Високий контраст
a11y-scale-label = Розмір тексту
a11y-font-label = Шрифт для читання
a11y-font-default = Типовий
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Скинути до типових

# Language menu
lang-menu-title = Мова
lang-search-placeholder = Пошук мов...
lang-search-aria = Пошук мов інтерфейсу
lang-empty = Відповідних мов не знайдено

# Home page
site-description = VAIL — це короткий, зручний для читання тег доступності для ігор, програм та інтерактивних речей.
home-lead = Короткий тег доступності для ігор, програм та інтерактивних речей. Тег VAIL показує, чого щось вимагає від твого зору, слуху, керування та мови.
home-example = Приклад:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = натисни, щоб дізнатися значення, або
home-example-aria = Оглянути приклад тегу VAIL { $tag }
home-browse-tags = оглянь теги
home-create-own = створи власний

home-demands = Вимоги
pillar-vision = Зір
pillar-vision-desc = Наскільки потрібен зір: від ігор для незрячих до насичених екранів.
pillar-audio = Слух
pillar-audio-desc = Наскільки потрібен слух: від роботи без звуку до обов'язкових звукових підказок.
pillar-input = Керування
pillar-input-desc = Наскільки швидке чи складне керування, а також підтримувані пристрої.
pillar-language = Мова
pillar-language-desc = Наскільки складна мова та які мови включено.

home-scale = Шкала
tier-0-label = Не потрібно
tier-0-symbol-sr = Символ 0:
tier-0-desc = Не потрібно для повного досвіду; без цього нічого не втрачається (напр. `A0` без звуку або з повними субтитрами, `L0` без слів).
tier-1-label = Необов'язково
tier-1-symbol-sr = Символ 1:
tier-1-desc = Додає змісту, атмосфери чи відчуття, але повністю працює і без цього (напр. музика в `A1`, візуал у `V1`).
tier-low-label = Низький
tier-low-symbol-sr = Символ - (дефіс):
tier-low-desc = Дуже легкі вимоги: великий інтерфейс, спокійний темп або короткі прості підписи.
tier-std-label = Стандартний
tier-std-symbol-sr = Порожньо (без символу):
tier-std-desc = Звичайні повсякденні очікування для програм чи ігор.
tier-heavy-label = Високий
tier-heavy-symbol-sr = Символ ! (знак оклику):
tier-heavy-desc = Високі вимоги: жорсткі таймери, обов'язкові звукові сигнали, дрібний інтерфейс або складна мова.
tier-assisted-label = З підтримкою
tier-assisted-symbol-sr = Символ * (зірочка):
tier-assisted-desc = Додається до будь-якого рівня, якщо є вбудовані параметри доступності.

home-devices-title = Коди пристроїв введення
home-devices-note = Разом = І (`mk`), скісна риска = АБО (`m/t`).
home-lang-codes-title = Коди мов
home-lang-codes-note = Дволітерні коди мов ідуть після рівня `L`.
home-lang-code-0 = Без слів (без коду)
home-lang-code-1-3 = Коди через `/` (напр. `Len/de`)
home-lang-code-4-plus = Загальна кількість у дужках (напр. `L(12)`)

# Input devices
device-m = Миша
device-k = Клавіатура
device-t = Сенсор
device-p = Стилус
device-g = Геймпад
device-w = Кермо
device-w-full = Ігрове кермо
device-n = Рух
device-b = Тіло
device-c = Камера
device-v = Голос
device-s = Перемикач
device-s-full = Адаптивний перемикач
device-o = Інше
device-o-full = Інше введення

# Tag explainer & parser
explainer-no-tag = Тег VAIL не вказано
explainer-hint-default = Додай тег VAIL після `#` в URL.
explainer-invalid-title = Недійсний тег VAIL
explainer-expected-format = Очікуваний формат: V[рівень][*]:A[рівень][*]:I[рівень][*][пристрої]:L[рівень][*][мови]
explainer-read-overview = Прочитати огляд VAIL
tag-aria = Тег VAIL { $tag }

error-empty-tag = Порожній тег VAIL.
error-slot-count = Очікувалося 4 частини через двокрапку (V:A:I:L), знайдено { $count }.
error-invalid-input-tier = Керування (I) не може використовувати 0 або 1; введення потрібне завжди.
error-invalid-syntax = Одна або кілька частин не відповідають формату VAIL.

subject = { $categoryType ->
    [g] Ця гра
    [s] Ця програма
    [w] Цей сайт
    [v] Цей сервіс
    [e] Цей досвід
   *[t] Ця річ
}
subject-mid = { $categoryType ->
    [g] ця гра
    [s] ця програма
    [w] цей сайт
    [v] цей сервіс
    [e] цей досвід
   *[t] ця річ
}

desc-v-0 = { $subject } зовсім не потребує зору. Незрячі користувачі можуть користуватися всім і обговорювати все.
desc-v-1 = { $subject } містить візуальні елементи, які додають змісту чи відчуття, але повністю працює без зору.
desc-v-low = { $subject } потребує лише базового зору: великі форми, високий контраст і простий інтерфейс.
desc-v-std = { $subject } використовує звичайний зір для типових меню, тексту та візуальних підказок.
desc-v-heavy = { $subject } має високі візуальні вимоги: дрібний інтерфейс, підказки лише кольором або перевантажені екрани.

desc-a-0 = { $subject } зовсім не потребує звуку. Нечуючі користувачі можуть користуватися всім і обговорювати все.
desc-a-1 = { $subject } містить звук, який додає змісту чи відчуття, але повністю працює без слуху.
desc-a-low = { $subject } потребує лише базового сприйняття звуку.
desc-a-std = { $subject } використовує звичайний слух для типового мовлення та звукових підказок.
desc-a-heavy = { $subject } потребує доброго слуху, наприклад для відчуття ритму чи визначення напрямку звуку.

desc-i-low = { $subject } використовує спокійні, прості дії.
desc-i-std = { $subject } використовує звичайний темп і повсякденне керування.
desc-i-heavy = { $subject } потребує швидкої реакції, жорстких таймерів або інтенсивного керування.

desc-l-0 = { $subject } не містить жодних слів.
desc-l-1 = { $subject } містить слова, але працює лише за значками та зображеннями.
desc-l-low = { $subject } використовує лише прості слова, короткі підписи та зрозумілі підказки.
desc-l-std = { $subject } використовує звичайну мову для повсякденних меню та діалогів.
desc-l-heavy = { $subject } використовує складну мову: довгі тексти, гру слів або швидке мовлення.

assisted-v = Містить параметри зору, як-от режими для дальтоніків або масштабований інтерфейс.
assisted-a = Містить параметри звуку, як-от субтитри або окремі повзунки гучності.
assisted-i = Містить параметри керування, як-от перепризначення клавіш або режими допомоги.
assisted-l = Містить мовні параметри, як-от шрифти для дислексії або спрощена мова.

extra-accepted-input = Підтримуване введення: { $methods }.
extra-or = або
extra-no-lang = Без письмових чи усних слів.
extra-lang-count = Підтримується мов: { $count }.
extra-lang-list = { $count ->
    [one] Підтримувана мова
   *[other] Підтримувані мови
}: { $list }.

# Browse page
search-title = Огляд реєстру - VAIL
search-empty-title = Відповідних записів не знайдено
search-empty-body = Не можеш знайти те, що шукаєш?
search-empty-cta = Додай самостійно
search-inspect-tag = Оглянути тег VAIL
search-pagination = Навігація сторінками
search-prev = Назад
search-next = Далі
search-page-of = Сторінка { $current } із { $total }
search-status = Показано { $shown } із { $total } { $total ->
    [one] запису
    [few] записів
    [many] записів
   *[other] записів
}, сторінка { $current } із { $totalPages }.
search-status-empty = Відповідних записів не знайдено.

# Quiz page
quiz-title = Створити тег VAIL - VAIL
quiz-step-status = Крок { $current } із { $total }
quiz-cat-heading = Для чого це?
quiz-cat-game = Гра
quiz-cat-game-desc = Відеогра або інтерактивна гра
quiz-cat-software = Програма
quiz-cat-software-desc = Застосунок, інструмент або утиліта
quiz-cat-website = Сайт
quiz-cat-website-desc = Вебсторінка або інтернет-магазин
quiz-cat-service = Сервіс
quiz-cat-service-desc = Банкінг, бронювання, транспорт або підтримка
quiz-cat-experience = Досвід
quiz-cat-experience-desc = VR/AR, квест-кімната або музей
quiz-cat-thing = Річ
quiz-cat-thing-desc = Пристрій, квитковий автомат або щось інше

quiz-v-tier-heading = Наскільки потрібен зір { $categoryType ->
    [g] для цієї гри
    [s] для цієї програми
    [w] для цього сайту
    [v] для цього сервісу
    [e] для цього досвіду
   *[t] для цієї речі
}?
quiz-v-assisted-heading = Чи містить { $subject-mid } параметри зору?
quiz-v-assisted-yes-desc = Режими для дальтоніків, масштабований інтерфейс, високий контраст або озвучування екрана
quiz-v-assisted-no-desc = Немає вбудованих параметрів зору

quiz-a-tier-heading = Наскільки потрібен слух { $categoryType ->
    [g] для цієї гри
    [s] для цієї програми
    [w] для цього сайту
    [v] для цього сервісу
    [e] для цього досвіду
   *[t] для цієї речі
}?
quiz-a-assisted-heading = Чи містить { $subject-mid } параметри звуку?
quiz-a-assisted-yes-desc = Субтитри, візуальні підказки звуку або окремі повзунки гучності
quiz-a-assisted-no-desc = Немає вбудованих параметрів звуку

quiz-i-tier-heading = Наскільки вимогливими є керування та темп { $categoryType ->
    [g] у цій грі
    [s] у цій програмі
    [w] на цьому сайті
    [v] у цьому сервісі
    [e] у цьому досвіді
   *[t] у цій речі
}?
quiz-i-tier-note = Введення потрібне завжди, тому `0` і `1` не застосовуються.
quiz-i-assisted-heading = Чи містить { $subject-mid } параметри керування?
quiz-i-assisted-yes-desc = Власні клавіші, перемикання замість утримання, регулятори швидкості або режими допомоги
quiz-i-assisted-no-desc = Немає вбудованих параметрів керування
quiz-i-methods-heading = Які пристрої введення з цим працюють?
quiz-i-methods-placeholder = напр. Миша + Клавіатура, Сенсор
quiz-i-methods-group = Варіант введення { $index }
quiz-i-methods-remove = Видалити варіант введення
quiz-i-methods-add = + Додати ще варіант введення

quiz-l-tier-heading = Наскільки складною є мова { $categoryType ->
    [g] у цій грі
    [s] у цій програмі
    [w] на цьому сайті
    [v] у цьому сервісі
    [e] у цьому досвіді
   *[t] у цій речі
}?
quiz-l-assisted-heading = Чи містить { $subject-mid } мовні параметри?
quiz-l-assisted-yes-desc = Шрифти для дислексії, спрощена мова або пояснення слів
quiz-l-assisted-no-desc = Немає вбудованих мовних параметрів
quiz-l-count-heading = Скільки мов є { $categoryType ->
    [g] у цій грі
    [s] у цій програмі
    [w] на цьому сайті
    [v] у цьому сервісі
    [e] у цьому досвіді
   *[t] у цій речі
}?
quiz-l-count-aria = Кількість підтримуваних мов
quiz-l-count-error = Введи ціле число від 1 і більше.
quiz-l-count-note = Записується як `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Яка мова є
   *[other] Які мови є
} { $categoryType ->
    [g] у цій грі
    [s] у цій програмі
    [w] на цьому сайті
    [v] у цьому сервісі
    [e] у цьому досвіді
   *[t] у цій речі
}?
quiz-l-search-placeholder = Пошук мов (напр. Українська, ja, Іспанська)
quiz-l-search-aria = Пошук мов
quiz-l-selected-count = Вибрано { $selected } / { $total }
quiz-l-empty = Жодна мова не відповідає запиту «{ $query }».

quiz-yes = Так
quiz-no = Ні
quiz-result-heading = Твій тег VAIL готовий
quiz-open-explainer = Відкрити в пояснювачі
quiz-snippet-url = Посилання на пояснювач
quiz-snippet-tag = Простий тег
quiz-copy = Копіювати
quiz-copied = Скопійовано!
quiz-back = Назад
quiz-start-over = Почати спочатку
quiz-continue = Далі
quiz-finish = Завершити
quiz-add-to-registry = Додати до реєстру

# Registry item & trait pages
item-meta-desc = Тег доступності VAIL для { $title } ({ $category }): { $vail }.
item-edit-entry = Редагувати на GitHub
item-like-this-g = Схожі ігри
item-like-this-s = Схожі програми
item-like-this-w = Схожі сайти
item-like-this-v = Схожі сервіси
item-like-this-e = Схожі досвіди
item-like-this-t = Схожі речі

trait-across-categories = У всіх категоріях ({ $count })
trait-no-vision = Зір не потрібен
trait-optional-vision = Необов'язковий зір
trait-low-vision = Низькі вимоги до зору
trait-assisted-vision = Параметри зору
trait-heavy-vision = Високі вимоги до зору
trait-no-audio = Звук не потрібен
trait-optional-audio = Необов'язковий слух
trait-low-audio = Низькі вимоги до слуху
trait-assisted-audio = Параметри звуку
trait-heavy-audio = Високі вимоги до слуху
trait-low-input = Низькі вимоги до керування
trait-assisted-input = Параметри керування
trait-heavy-input = Високі вимоги до керування
trait-no-language = Без мови
trait-optional-language = Необов'язкова мова
trait-low-language = Базова мова
trait-assisted-language = Мовні параметри
trait-heavy-language = Високі вимоги до мови

# Submit page
submit-title = Додати до реєстру
submit-lead = Додай рядок до registry.csv на GitHub і відкрий pull request.
submit-open-github = Редагувати registry.csv на GitHub
