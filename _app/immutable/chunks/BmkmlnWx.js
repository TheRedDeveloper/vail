var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Премини на главната содржина\r
nav-primary = Главна навигација\r
nav-create = Создади\r
nav-create-aria = Создади VAIL ознака\r
nav-search = Разгледај\r
nav-search-aria = Разгледај го регистарот\r
nav-search-placeholder = Пребарај по наслов или VAIL ознака (на пр. Celeste, L0, I!*)\r
nav-a11y-aria = Опции за приказ и читање\r
nav-lang-aria = Јазик: { $name }\r
opens-new-tab = (се отвора во ново јазиче)\r
\r
# Accessibility menu\r
a11y-menu-title = Приказ и читање\r
a11y-theme-label = Тема\r
a11y-theme-dark = Темна\r
a11y-theme-light = Светла\r
a11y-theme-high-contrast = Висок контраст\r
a11y-scale-label = Големина на текст\r
a11y-font-label = Фонт за читање\r
a11y-font-default = Стандарден\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Врати на стандардно\r
\r
# Language menu\r
lang-menu-title = Јазик\r
lang-search-placeholder = Пребарај јазици...\r
lang-search-aria = Пребарај јазици на интерфејсот\r
lang-empty = Нема соодветни јазици\r
\r
# Home page\r
site-description = VAIL е кратка, лесно читлива ознака за пристапност за игри, софтвер и интерактивни нешта.\r
home-lead = Кратка ознака за пристапност за игри, софтвер и интерактивни нешта. VAIL ознаката покажува што бара нешто од твојот вид, слух, физички внес и јазик.\r
home-example = Пример:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = кликни за да видиш што значи или\r
home-example-aria = Провери ја примерната VAIL ознака { $tag }\r
home-browse-tags = разгледај ознаки\r
home-create-own = создади своја\r
\r
home-demands = Барања\r
pillar-vision = Вид\r
pillar-vision-desc = Колку вид е потребен, од играње без вид до пренатрупани екрани.\r
pillar-audio = Слух\r
pillar-audio-desc = Колку слух е потребен, од користење без звук до задолжителни звучни сигнали.\r
pillar-input = Внес\r
pillar-input-desc = Колку се брзи или сложени контролите и кои уреди се поддржани.\r
pillar-language = Јазик\r
pillar-language-desc = Колку е сложен јазикот и кои јазици се вклучени.\r
\r
home-scale = Скала\r
tier-0-label = Непотребно\r
tier-0-symbol-sr = Симбол 0:\r
tier-0-desc = Не е потребно за целосно искуство; без него ништо не се губи (на пр. \`A0\` без звук или со целосни титлови, \`L0\` без зборови).\r
tier-1-label = Опционално\r
tier-1-symbol-sr = Симбол 1:\r
tier-1-desc = Додава значење, атмосфера или чувство, но целосно функционира и без него (на пр. музика во \`A1\`, визуели во \`V1\`).\r
tier-low-label = Ниско\r
tier-low-symbol-sr = Симбол - (цртичка):\r
tier-low-desc = Многу лесно барање: голем интерфејс, мирен ритам или кратки, едноставни натписи.\r
tier-std-label = Стандардно\r
tier-std-symbol-sr = Празно (без симбол):\r
tier-std-desc = Вообичаени секојдневни очекувања за софтвер или игри.\r
tier-heavy-label = Високо\r
tier-heavy-symbol-sr = Симбол ! (извичник):\r
tier-heavy-desc = Високо барање: строги тајмери, задолжителни звучни сигнали, ситен интерфејс или тежок јазик.\r
tier-assisted-label = Со поддршка\r
tier-assisted-symbol-sr = Симбол * (ѕвездичка):\r
tier-assisted-desc = Додај на кое било ниво кога има вградени опции за пристапност.\r
\r
home-devices-title = Кодови на уреди за внес\r
home-devices-note = Заедно = И (\`mk\`), коса црта = ИЛИ (\`m/t\`).\r
home-lang-codes-title = Јазични кодови\r
home-lang-codes-note = Двобуквените јазични кодови следуваат по нивото \`L\`.\r
home-lang-code-0 = Без зборови (без код)\r
home-lang-code-1-3 = Кодови поврзани со \`/\` (на пр. \`Len/de\`)\r
home-lang-code-4-plus = Вкупен број во загради (на пр. \`L(12)\`)\r
\r
# Input devices\r
device-m = Глувче\r
device-k = Тастатура\r
device-t = Допир\r
device-p = Пенкало\r
device-g = Контролер\r
device-w = Волан\r
device-w-full = Тркачки волан\r
device-n = Движење\r
device-b = Тело\r
device-c = Камера\r
device-v = Глас\r
device-s = Прекинувач\r
device-s-full = Прилагодлив прекинувач\r
device-o = Друго\r
device-o-full = Друг внес\r
\r
# Tag explainer & parser\r
explainer-no-tag = Не е дадена VAIL ознака\r
explainer-hint-default = Стави ја VAIL ознаката по \`#\` во URL-то.\r
explainer-invalid-title = Неважечка VAIL ознака\r
explainer-expected-format = Очекуван формат: V[ниво][*]:A[ниво][*]:I[ниво][*][уреди]:L[ниво][*][јазици]\r
explainer-read-overview = Прочитај го прегледот на VAIL\r
tag-aria = VAIL ознака { $tag }\r
\r
error-empty-tag = Празна VAIL ознака.\r
error-slot-count = Се очекуваа 4 дела одделени со две точки (V:A:I:L), пронајдени се { $count }.\r
error-invalid-input-tier = Внесот (I) не може да користи 0 или 1; внесот е секогаш потребен.\r
error-invalid-syntax = Еден или повеќе делови не одговараат на форматот VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Оваа игра\r
    [s] Овој софтвер\r
    [w] Оваа веб-страница\r
    [v] Оваа услуга\r
    [e] Ова искуство\r
   *[t] Ова нешто\r
}\r
subject-mid = { $categoryType ->\r
    [g] оваа игра\r
    [s] овој софтвер\r
    [w] оваа веб-страница\r
    [v] оваа услуга\r
    [e] ова искуство\r
   *[t] ова нешто\r
}\r
\r
desc-v-0 = { $subject } воопшто не бара вид. Слепите корисници можат да користат и да зборуваат за сè во { $categoryType ->\r
    [g] неа\r
    [w] неа\r
    [v] неа\r
   *[other] него\r
}.\r
desc-v-1 = { $subject } има визуелни елементи што додаваат значење или чувство, но целосно функционира и без вид.\r
desc-v-low = { $subject } бара само основен вид, со големи форми, висок контраст и едноставен интерфејс.\r
desc-v-std = { $subject } користи нормален вид за вообичаени менија, текст и визуелни сигнали.\r
desc-v-heavy = { $subject } има високо барање за вид, како ситен интерфејс, сигнали само со боја или пренатрупани екрани.\r
\r
desc-a-0 = { $subject } воопшто не бара звук. Глувите корисници можат да користат и да зборуваат за сè во { $categoryType ->\r
    [g] неа\r
    [w] неа\r
    [v] неа\r
   *[other] него\r
}.\r
desc-a-1 = { $subject } има звук што додава значење или чувство, но целосно функционира и без слух.\r
desc-a-low = { $subject } бара само основно забележување на звук.\r
desc-a-std = { $subject } користи нормален слух за вообичаен говор и звучни сигнали.\r
desc-a-heavy = { $subject } бара добар слух, како следење ритам или слушање на насоката на звукот.\r
\r
desc-i-low = { $subject } користи мирни, едноставни дејства.\r
desc-i-std = { $subject } користи нормална брзина и секојдневни контроли.\r
desc-i-heavy = { $subject } бара брзи реакции, строги тајмери или интензивни контроли.\r
\r
desc-l-0 = { $subject } нема зборови никаде.\r
desc-l-1 = { $subject } има зборови, но функционира само со икони и слики.\r
desc-l-low = { $subject } користи само едноставни зборови, кратки натписи и јасни насоки.\r
desc-l-std = { $subject } користи нормален јазик за секојдневни менија и дијалози.\r
desc-l-heavy = { $subject } користи тежок јазик, како долги текстови, игри со зборови или брз говор.\r
\r
assisted-v = Вклучува опции за вид како режими за далтонизам или променлив интерфејс.\r
assisted-a = Вклучува опции за звук како титлови или посебни лизгачи за јачина.\r
assisted-i = Вклучува опции за внес како сопствени копчиња или режими за помош.\r
assisted-l = Вклучува јазични опции како фонтови за дислексија или едноставен јазик.\r
\r
extra-accepted-input = Прифатен внес: { $methods }.\r
extra-or = или\r
extra-no-lang = Нема напишани или изговорени зборови.\r
extra-lang-count = Поддржува { $count } { $count ->\r
    [one] јазик\r
   *[other] јазици\r
}.\r
extra-lang-list = { $count ->\r
    [one] Поддржан јазик\r
   *[other] Поддржани јазици\r
}: { $list }.\r
\r
# Browse page\r
search-title = Разгледај го регистарот - VAIL\r
search-empty-title = Не се пронајдени соодветни записи\r
search-empty-body = Не можеш да го најдеш тоа што го бараш?\r
search-empty-cta = Додај го сам\r
search-inspect-tag = Провери VAIL ознака\r
search-pagination = Страничење\r
search-prev = Претходна\r
search-next = Следна\r
search-page-of = Страница { $current } од { $total }\r
search-status = Се прикажуваат { $shown } од { $total } { $total ->\r
    [one] запис\r
   *[other] записи\r
}, страница { $current } од { $totalPages }.\r
search-status-empty = Не се пронајдени соодветни записи.\r
\r
# Quiz page\r
quiz-title = Создади VAIL ознака - VAIL\r
quiz-step-status = Чекор { $current } од { $total }\r
quiz-cat-heading = За што е ова?\r
quiz-cat-game = Игра\r
quiz-cat-game-desc = Видеоигра или интерактивна игра\r
quiz-cat-software = Софтвер\r
quiz-cat-software-desc = Апликација, алатка или програма\r
quiz-cat-website = Веб-страница\r
quiz-cat-website-desc = Веб-страница или онлајн продавница\r
quiz-cat-service = Услуга\r
quiz-cat-service-desc = Банкарство, резервации, патување или поддршка\r
quiz-cat-experience = Искуство\r
quiz-cat-experience-desc = VR/AR, соба за бегство или музеј\r
quiz-cat-thing = Нешто\r
quiz-cat-thing-desc = Уред, автомат за билети или друго нешто\r
\r
quiz-v-tier-heading = Колку вид бара { $subject-mid }?\r
quiz-v-assisted-heading = Дали { $subject-mid } вклучува опции за вид?\r
quiz-v-assisted-yes-desc = Режими за далтонизам, променлив интерфејс, висок контраст или читање на екранот\r
quiz-v-assisted-no-desc = Нема вградени опции за вид\r
\r
quiz-a-tier-heading = Колку слух бара { $subject-mid }?\r
quiz-a-assisted-heading = Дали { $subject-mid } вклучува опции за звук?\r
quiz-a-assisted-yes-desc = Титлови, визуелни звучни сигнали или посебни лизгачи за јачина\r
quiz-a-assisted-no-desc = Нема вградени опции за звук\r
\r
quiz-i-tier-heading = Колку се тешки контролите и времето за { $subject-mid }?\r
quiz-i-tier-note = Внесот е секогаш потребен, па \`0\` и \`1\` не важат.\r
quiz-i-assisted-heading = Дали { $subject-mid } вклучува опции за внес?\r
quiz-i-assisted-yes-desc = Сопствени копчиња, вклучување наместо држење, лизгачи за брзина или режими за помош\r
quiz-i-assisted-no-desc = Нема вградени опции за внес\r
quiz-i-methods-heading = Кои уреди за внес работат со { $categoryType ->\r
    [g] неа\r
    [w] неа\r
    [v] неа\r
   *[other] него\r
}?\r
quiz-i-methods-placeholder = на пр. Глувче + Тастатура, Допир\r
quiz-i-methods-group = Опција за внес { $index }\r
quiz-i-methods-remove = Отстрани опција за внес\r
quiz-i-methods-add = + Додај друга опција за внес\r
\r
quiz-l-tier-heading = Колку е сложен јазикот во { $subject-mid }?\r
quiz-l-assisted-heading = Дали { $subject-mid } вклучува јазични опции?\r
quiz-l-assisted-yes-desc = Фонтови за дислексија, едноставен јазик или водичи за зборови\r
quiz-l-assisted-no-desc = Нема вградени јазични опции\r
quiz-l-count-heading = Колку јазици има { $subject-mid }?\r
quiz-l-count-aria = Број на поддржани јазици\r
quiz-l-count-error = Внеси цел број 1 или поголем.\r
quiz-l-count-note = Се пишува како \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Кој јазик\r
   *[other] Кои јазици\r
} ги има { $subject-mid }?\r
quiz-l-search-placeholder = Пребарај јазици (на пр. македонски, ja, шпански)\r
quiz-l-search-aria = Пребарај јазици\r
quiz-l-selected-count = Избрани { $selected } / { $total }\r
quiz-l-empty = Ниту еден јазик не одговара на „{ $query }“.\r
\r
quiz-yes = Да\r
quiz-no = Не\r
quiz-result-heading = Твојата VAIL ознака е подготвена\r
quiz-open-explainer = Отвори во објаснувачот\r
quiz-snippet-url = Линк до објаснувачот\r
quiz-snippet-tag = Обична ознака\r
quiz-copy = Копирај\r
quiz-copied = Копирано!\r
quiz-back = Назад\r
quiz-start-over = Почни од почеток\r
quiz-continue = Продолжи\r
quiz-finish = Заврши\r
quiz-add-to-registry = Додај во регистарот\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL ознака за пристапност: { $vail }.\r
item-edit-entry = Уреди на GitHub\r
item-like-this-g = Слични игри\r
item-like-this-s = Сличен софтвер\r
item-like-this-w = Слични веб-страници\r
item-like-this-v = Слични услуги\r
item-like-this-e = Слични искуства\r
item-like-this-t = Слични нешта\r
\r
trait-across-categories = Низ сите категории ({ $count })\r
trait-no-vision = Не е потребен вид\r
trait-optional-vision = Опционален вид\r
trait-low-vision = Мала потреба од вид\r
trait-assisted-vision = Опции за вид\r
trait-heavy-vision = Голема потреба од вид\r
trait-no-audio = Не е потребен слух\r
trait-optional-audio = Опционален слух\r
trait-low-audio = Мала потреба од слух\r
trait-assisted-audio = Опции за звук\r
trait-heavy-audio = Голема потреба од слух\r
trait-low-input = Мала потреба од внес\r
trait-assisted-input = Опции за внес\r
trait-heavy-input = Голема потреба од внес\r
trait-no-language = Без јазик\r
trait-optional-language = Опционален јазик\r
trait-low-language = Основен јазик\r
trait-assisted-language = Јазични опции\r
trait-heavy-language = Голема потреба од јазик\r
\r
# Submit page\r
submit-title = Додај во регистарот\r
submit-lead = Додај ред во registry.csv на GitHub и отвори pull request.\r
submit-open-github = Уреди го registry.csv на GitHub\r
`;export{e as default};