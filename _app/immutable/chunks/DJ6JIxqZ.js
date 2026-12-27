var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Перейти до основного вмісту\r
nav-primary = Головна навігація\r
nav-create = Створити\r
nav-create-aria = Створити тег VAIL\r
nav-search = Огляд\r
nav-search-aria = Оглянути реєстр\r
nav-search-placeholder = Шукати за назвою або тегом VAIL (напр. Celeste, L0, I!*)\r
nav-a11y-aria = Параметри показу та читання\r
nav-lang-aria = Мова: { $name }\r
opens-new-tab = (відкриється в новій вкладці)\r
\r
# Accessibility menu\r
a11y-menu-title = Показ і читання\r
a11y-theme-label = Тема\r
a11y-theme-dark = Темна\r
a11y-theme-light = Світла\r
a11y-theme-high-contrast = Високий контраст\r
a11y-scale-label = Розмір тексту\r
a11y-font-label = Шрифт для читання\r
a11y-font-default = Типовий\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Скинути до типових\r
\r
# Language menu\r
lang-menu-title = Мова\r
lang-search-placeholder = Пошук мов...\r
lang-search-aria = Пошук мов інтерфейсу\r
lang-empty = Відповідних мов не знайдено\r
\r
# Home page\r
site-description = VAIL — це короткий, зручний для читання тег доступності для ігор, програм та інтерактивних речей.\r
home-lead = Короткий тег доступності для ігор, програм та інтерактивних речей. Тег VAIL показує, чого щось вимагає від твого зору, слуху, керування та мови.\r
home-example = Приклад:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = натисни, щоб дізнатися значення, або\r
home-example-aria = Оглянути приклад тегу VAIL { $tag }\r
home-browse-tags = оглянь теги\r
home-create-own = створи власний\r
\r
home-demands = Вимоги\r
pillar-vision = Зір\r
pillar-vision-desc = Наскільки потрібен зір: від ігор для незрячих до насичених екранів.\r
pillar-audio = Слух\r
pillar-audio-desc = Наскільки потрібен слух: від роботи без звуку до обов'язкових звукових підказок.\r
pillar-input = Керування\r
pillar-input-desc = Наскільки швидке чи складне керування, а також підтримувані пристрої.\r
pillar-language = Мова\r
pillar-language-desc = Наскільки складна мова та які мови включено.\r
\r
home-scale = Шкала\r
tier-0-label = Не потрібно\r
tier-0-symbol-sr = Символ 0:\r
tier-0-desc = Не потрібно для повного досвіду; без цього нічого не втрачається (напр. \`A0\` без звуку або з повними субтитрами, \`L0\` без слів).\r
tier-1-label = Необов'язково\r
tier-1-symbol-sr = Символ 1:\r
tier-1-desc = Додає змісту, атмосфери чи відчуття, але повністю працює і без цього (напр. музика в \`A1\`, візуал у \`V1\`).\r
tier-low-label = Низький\r
tier-low-symbol-sr = Символ - (дефіс):\r
tier-low-desc = Дуже легкі вимоги: великий інтерфейс, спокійний темп або короткі прості підписи.\r
tier-std-label = Стандартний\r
tier-std-symbol-sr = Порожньо (без символу):\r
tier-std-desc = Звичайні повсякденні очікування для програм чи ігор.\r
tier-heavy-label = Високий\r
tier-heavy-symbol-sr = Символ ! (знак оклику):\r
tier-heavy-desc = Високі вимоги: жорсткі таймери, обов'язкові звукові сигнали, дрібний інтерфейс або складна мова.\r
tier-assisted-label = З підтримкою\r
tier-assisted-symbol-sr = Символ * (зірочка):\r
tier-assisted-desc = Додається до будь-якого рівня, якщо є вбудовані параметри доступності.\r
\r
home-devices-title = Коди пристроїв введення\r
home-devices-note = Разом = І (\`mk\`), скісна риска = АБО (\`m/t\`).\r
home-lang-codes-title = Коди мов\r
home-lang-codes-note = Дволітерні коди мов ідуть після рівня \`L\`.\r
home-lang-code-0 = Без слів (без коду)\r
home-lang-code-1-3 = Коди через \`/\` (напр. \`Len/de\`)\r
home-lang-code-4-plus = Загальна кількість у дужках (напр. \`L(12)\`)\r
\r
# Input devices\r
device-m = Миша\r
device-k = Клавіатура\r
device-t = Сенсор\r
device-p = Стилус\r
device-g = Геймпад\r
device-w = Кермо\r
device-w-full = Ігрове кермо\r
device-n = Рух\r
device-b = Тіло\r
device-c = Камера\r
device-v = Голос\r
device-s = Перемикач\r
device-s-full = Адаптивний перемикач\r
device-o = Інше\r
device-o-full = Інше введення\r
\r
# Tag explainer & parser\r
explainer-no-tag = Тег VAIL не вказано\r
explainer-hint-default = Додай тег VAIL після \`#\` в URL.\r
explainer-invalid-title = Недійсний тег VAIL\r
explainer-expected-format = Очікуваний формат: V[рівень][*]:A[рівень][*]:I[рівень][*][пристрої]:L[рівень][*][мови]\r
explainer-read-overview = Прочитати огляд VAIL\r
tag-aria = Тег VAIL { $tag }\r
\r
error-empty-tag = Порожній тег VAIL.\r
error-slot-count = Очікувалося 4 частини через двокрапку (V:A:I:L), знайдено { $count }.\r
error-invalid-input-tier = Керування (I) не може використовувати 0 або 1; введення потрібне завжди.\r
error-invalid-syntax = Одна або кілька частин не відповідають формату VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Ця гра\r
    [s] Ця програма\r
    [w] Цей сайт\r
    [v] Цей сервіс\r
    [e] Цей досвід\r
   *[t] Ця річ\r
}\r
subject-mid = { $categoryType ->\r
    [g] ця гра\r
    [s] ця програма\r
    [w] цей сайт\r
    [v] цей сервіс\r
    [e] цей досвід\r
   *[t] ця річ\r
}\r
\r
desc-v-0 = { $subject } зовсім не потребує зору. Незрячі користувачі можуть користуватися всім і обговорювати все.\r
desc-v-1 = { $subject } містить візуальні елементи, які додають змісту чи відчуття, але повністю працює без зору.\r
desc-v-low = { $subject } потребує лише базового зору: великі форми, високий контраст і простий інтерфейс.\r
desc-v-std = { $subject } використовує звичайний зір для типових меню, тексту та візуальних підказок.\r
desc-v-heavy = { $subject } має високі візуальні вимоги: дрібний інтерфейс, підказки лише кольором або перевантажені екрани.\r
\r
desc-a-0 = { $subject } зовсім не потребує звуку. Нечуючі користувачі можуть користуватися всім і обговорювати все.\r
desc-a-1 = { $subject } містить звук, який додає змісту чи відчуття, але повністю працює без слуху.\r
desc-a-low = { $subject } потребує лише базового сприйняття звуку.\r
desc-a-std = { $subject } використовує звичайний слух для типового мовлення та звукових підказок.\r
desc-a-heavy = { $subject } потребує доброго слуху, наприклад для відчуття ритму чи визначення напрямку звуку.\r
\r
desc-i-low = { $subject } використовує спокійні, прості дії.\r
desc-i-std = { $subject } використовує звичайний темп і повсякденне керування.\r
desc-i-heavy = { $subject } потребує швидкої реакції, жорстких таймерів або інтенсивного керування.\r
\r
desc-l-0 = { $subject } не містить жодних слів.\r
desc-l-1 = { $subject } містить слова, але працює лише за значками та зображеннями.\r
desc-l-low = { $subject } використовує лише прості слова, короткі підписи та зрозумілі підказки.\r
desc-l-std = { $subject } використовує звичайну мову для повсякденних меню та діалогів.\r
desc-l-heavy = { $subject } використовує складну мову: довгі тексти, гру слів або швидке мовлення.\r
\r
assisted-v = Містить параметри зору, як-от режими для дальтоніків або масштабований інтерфейс.\r
assisted-a = Містить параметри звуку, як-от субтитри або окремі повзунки гучності.\r
assisted-i = Містить параметри керування, як-от перепризначення клавіш або режими допомоги.\r
assisted-l = Містить мовні параметри, як-от шрифти для дислексії або спрощена мова.\r
\r
extra-accepted-input = Підтримуване введення: { $methods }.\r
extra-or = або\r
extra-no-lang = Без письмових чи усних слів.\r
extra-lang-count = Підтримується мов: { $count }.\r
extra-lang-list = { $count ->\r
    [one] Підтримувана мова\r
   *[other] Підтримувані мови\r
}: { $list }.\r
\r
# Browse page\r
search-title = Огляд реєстру - VAIL\r
search-empty-title = Відповідних записів не знайдено\r
search-empty-body = Не можеш знайти те, що шукаєш?\r
search-empty-cta = Додай самостійно\r
search-inspect-tag = Оглянути тег VAIL\r
search-pagination = Навігація сторінками\r
search-prev = Назад\r
search-next = Далі\r
search-page-of = Сторінка { $current } із { $total }\r
search-status = Показано { $shown } із { $total } { $total ->\r
    [one] запису\r
    [few] записів\r
    [many] записів\r
   *[other] записів\r
}, сторінка { $current } із { $totalPages }.\r
search-status-empty = Відповідних записів не знайдено.\r
\r
# Quiz page\r
quiz-title = Створити тег VAIL - VAIL\r
quiz-step-status = Крок { $current } із { $total }\r
quiz-cat-heading = Для чого це?\r
quiz-cat-game = Гра\r
quiz-cat-game-desc = Відеогра або інтерактивна гра\r
quiz-cat-software = Програма\r
quiz-cat-software-desc = Застосунок, інструмент або утиліта\r
quiz-cat-website = Сайт\r
quiz-cat-website-desc = Вебсторінка або інтернет-магазин\r
quiz-cat-service = Сервіс\r
quiz-cat-service-desc = Банкінг, бронювання, транспорт або підтримка\r
quiz-cat-experience = Досвід\r
quiz-cat-experience-desc = VR/AR, квест-кімната або музей\r
quiz-cat-thing = Річ\r
quiz-cat-thing-desc = Пристрій, квитковий автомат або щось інше\r
\r
quiz-v-tier-heading = Наскільки потрібен зір { $categoryType ->\r
    [g] для цієї гри\r
    [s] для цієї програми\r
    [w] для цього сайту\r
    [v] для цього сервісу\r
    [e] для цього досвіду\r
   *[t] для цієї речі\r
}?\r
quiz-v-assisted-heading = Чи містить { $subject-mid } параметри зору?\r
quiz-v-assisted-yes-desc = Режими для дальтоніків, масштабований інтерфейс, високий контраст або озвучування екрана\r
quiz-v-assisted-no-desc = Немає вбудованих параметрів зору\r
\r
quiz-a-tier-heading = Наскільки потрібен слух { $categoryType ->\r
    [g] для цієї гри\r
    [s] для цієї програми\r
    [w] для цього сайту\r
    [v] для цього сервісу\r
    [e] для цього досвіду\r
   *[t] для цієї речі\r
}?\r
quiz-a-assisted-heading = Чи містить { $subject-mid } параметри звуку?\r
quiz-a-assisted-yes-desc = Субтитри, візуальні підказки звуку або окремі повзунки гучності\r
quiz-a-assisted-no-desc = Немає вбудованих параметрів звуку\r
\r
quiz-i-tier-heading = Наскільки вимогливими є керування та темп { $categoryType ->\r
    [g] у цій грі\r
    [s] у цій програмі\r
    [w] на цьому сайті\r
    [v] у цьому сервісі\r
    [e] у цьому досвіді\r
   *[t] у цій речі\r
}?\r
quiz-i-tier-note = Введення потрібне завжди, тому \`0\` і \`1\` не застосовуються.\r
quiz-i-assisted-heading = Чи містить { $subject-mid } параметри керування?\r
quiz-i-assisted-yes-desc = Власні клавіші, перемикання замість утримання, регулятори швидкості або режими допомоги\r
quiz-i-assisted-no-desc = Немає вбудованих параметрів керування\r
quiz-i-methods-heading = Які пристрої введення з цим працюють?\r
quiz-i-methods-placeholder = напр. Миша + Клавіатура, Сенсор\r
quiz-i-methods-group = Варіант введення { $index }\r
quiz-i-methods-remove = Видалити варіант введення\r
quiz-i-methods-add = + Додати ще варіант введення\r
\r
quiz-l-tier-heading = Наскільки складною є мова { $categoryType ->\r
    [g] у цій грі\r
    [s] у цій програмі\r
    [w] на цьому сайті\r
    [v] у цьому сервісі\r
    [e] у цьому досвіді\r
   *[t] у цій речі\r
}?\r
quiz-l-assisted-heading = Чи містить { $subject-mid } мовні параметри?\r
quiz-l-assisted-yes-desc = Шрифти для дислексії, спрощена мова або пояснення слів\r
quiz-l-assisted-no-desc = Немає вбудованих мовних параметрів\r
quiz-l-count-heading = Скільки мов є { $categoryType ->\r
    [g] у цій грі\r
    [s] у цій програмі\r
    [w] на цьому сайті\r
    [v] у цьому сервісі\r
    [e] у цьому досвіді\r
   *[t] у цій речі\r
}?\r
quiz-l-count-aria = Кількість підтримуваних мов\r
quiz-l-count-error = Введи ціле число від 1 і більше.\r
quiz-l-count-note = Записується як \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Яка мова є\r
   *[other] Які мови є\r
} { $categoryType ->\r
    [g] у цій грі\r
    [s] у цій програмі\r
    [w] на цьому сайті\r
    [v] у цьому сервісі\r
    [e] у цьому досвіді\r
   *[t] у цій речі\r
}?\r
quiz-l-search-placeholder = Пошук мов (напр. Українська, ja, Іспанська)\r
quiz-l-search-aria = Пошук мов\r
quiz-l-selected-count = Вибрано { $selected } / { $total }\r
quiz-l-empty = Жодна мова не відповідає запиту «{ $query }».\r
\r
quiz-yes = Так\r
quiz-no = Ні\r
quiz-result-heading = Твій тег VAIL готовий\r
quiz-open-explainer = Відкрити в пояснювачі\r
quiz-snippet-url = Посилання на пояснювач\r
quiz-snippet-tag = Простий тег\r
quiz-copy = Копіювати\r
quiz-copied = Скопійовано!\r
quiz-back = Назад\r
quiz-start-over = Почати спочатку\r
quiz-continue = Далі\r
quiz-finish = Завершити\r
quiz-add-to-registry = Додати до реєстру\r
\r
# Registry item & trait pages\r
item-meta-desc = Тег доступності VAIL для { $title } ({ $category }): { $vail }.\r
item-edit-entry = Редагувати на GitHub\r
item-like-this-g = Схожі ігри\r
item-like-this-s = Схожі програми\r
item-like-this-w = Схожі сайти\r
item-like-this-v = Схожі сервіси\r
item-like-this-e = Схожі досвіди\r
item-like-this-t = Схожі речі\r
\r
trait-across-categories = У всіх категоріях ({ $count })\r
trait-no-vision = Зір не потрібен\r
trait-optional-vision = Необов'язковий зір\r
trait-low-vision = Низькі вимоги до зору\r
trait-assisted-vision = Параметри зору\r
trait-heavy-vision = Високі вимоги до зору\r
trait-no-audio = Звук не потрібен\r
trait-optional-audio = Необов'язковий слух\r
trait-low-audio = Низькі вимоги до слуху\r
trait-assisted-audio = Параметри звуку\r
trait-heavy-audio = Високі вимоги до слуху\r
trait-low-input = Низькі вимоги до керування\r
trait-assisted-input = Параметри керування\r
trait-heavy-input = Високі вимоги до керування\r
trait-no-language = Без мови\r
trait-optional-language = Необов'язкова мова\r
trait-low-language = Базова мова\r
trait-assisted-language = Мовні параметри\r
trait-heavy-language = Високі вимоги до мови\r
\r
# Submit page\r
submit-title = Додати до реєстру\r
submit-lead = Додай рядок до registry.csv на GitHub і відкрий pull request.\r
submit-open-github = Редагувати registry.csv на GitHub\r
`;export{e as default};