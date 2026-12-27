# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Премини на главната содржина
nav-primary = Главна навигација
nav-create = Создади
nav-create-aria = Создади VAIL ознака
nav-search = Разгледај
nav-search-aria = Разгледај го регистарот
nav-search-placeholder = Пребарај по наслов или VAIL ознака (на пр. Celeste, L0, I!*)
nav-a11y-aria = Опции за приказ и читање
nav-lang-aria = Јазик: { $name }
opens-new-tab = (се отвора во ново јазиче)

# Accessibility menu
a11y-menu-title = Приказ и читање
a11y-theme-label = Тема
a11y-theme-dark = Темна
a11y-theme-light = Светла
a11y-theme-high-contrast = Висок контраст
a11y-scale-label = Големина на текст
a11y-font-label = Фонт за читање
a11y-font-default = Стандарден
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Врати на стандардно

# Language menu
lang-menu-title = Јазик
lang-search-placeholder = Пребарај јазици...
lang-search-aria = Пребарај јазици на интерфејсот
lang-empty = Нема соодветни јазици

# Home page
site-description = VAIL е кратка, лесно читлива ознака за пристапност за игри, софтвер и интерактивни нешта.
home-lead = Кратка ознака за пристапност за игри, софтвер и интерактивни нешта. VAIL ознаката покажува што бара нешто од твојот вид, слух, физички внес и јазик.
home-example = Пример:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = кликни за да видиш што значи или
home-example-aria = Провери ја примерната VAIL ознака { $tag }
home-browse-tags = разгледај ознаки
home-create-own = создади своја

home-demands = Барања
pillar-vision = Вид
pillar-vision-desc = Колку вид е потребен, од играње без вид до пренатрупани екрани.
pillar-audio = Слух
pillar-audio-desc = Колку слух е потребен, од користење без звук до задолжителни звучни сигнали.
pillar-input = Внес
pillar-input-desc = Колку се брзи или сложени контролите и кои уреди се поддржани.
pillar-language = Јазик
pillar-language-desc = Колку е сложен јазикот и кои јазици се вклучени.

home-scale = Скала
tier-0-label = Непотребно
tier-0-symbol-sr = Симбол 0:
tier-0-desc = Не е потребно за целосно искуство; без него ништо не се губи (на пр. `A0` без звук или со целосни титлови, `L0` без зборови).
tier-1-label = Опционално
tier-1-symbol-sr = Симбол 1:
tier-1-desc = Додава значење, атмосфера или чувство, но целосно функционира и без него (на пр. музика во `A1`, визуели во `V1`).
tier-low-label = Ниско
tier-low-symbol-sr = Симбол - (цртичка):
tier-low-desc = Многу лесно барање: голем интерфејс, мирен ритам или кратки, едноставни натписи.
tier-std-label = Стандардно
tier-std-symbol-sr = Празно (без симбол):
tier-std-desc = Вообичаени секојдневни очекувања за софтвер или игри.
tier-heavy-label = Високо
tier-heavy-symbol-sr = Симбол ! (извичник):
tier-heavy-desc = Високо барање: строги тајмери, задолжителни звучни сигнали, ситен интерфејс или тежок јазик.
tier-assisted-label = Со поддршка
tier-assisted-symbol-sr = Симбол * (ѕвездичка):
tier-assisted-desc = Додај на кое било ниво кога има вградени опции за пристапност.

home-devices-title = Кодови на уреди за внес
home-devices-note = Заедно = И (`mk`), коса црта = ИЛИ (`m/t`).
home-lang-codes-title = Јазични кодови
home-lang-codes-note = Двобуквените јазични кодови следуваат по нивото `L`.
home-lang-code-0 = Без зборови (без код)
home-lang-code-1-3 = Кодови поврзани со `/` (на пр. `Len/de`)
home-lang-code-4-plus = Вкупен број во загради (на пр. `L(12)`)

# Input devices
device-m = Глувче
device-k = Тастатура
device-t = Допир
device-p = Пенкало
device-g = Контролер
device-w = Волан
device-w-full = Тркачки волан
device-n = Движење
device-b = Тело
device-c = Камера
device-v = Глас
device-s = Прекинувач
device-s-full = Прилагодлив прекинувач
device-o = Друго
device-o-full = Друг внес

# Tag explainer & parser
explainer-no-tag = Не е дадена VAIL ознака
explainer-hint-default = Стави ја VAIL ознаката по `#` во URL-то.
explainer-invalid-title = Неважечка VAIL ознака
explainer-expected-format = Очекуван формат: V[ниво][*]:A[ниво][*]:I[ниво][*][уреди]:L[ниво][*][јазици]
explainer-read-overview = Прочитај го прегледот на VAIL
tag-aria = VAIL ознака { $tag }

error-empty-tag = Празна VAIL ознака.
error-slot-count = Се очекуваа 4 дела одделени со две точки (V:A:I:L), пронајдени се { $count }.
error-invalid-input-tier = Внесот (I) не може да користи 0 или 1; внесот е секогаш потребен.
error-invalid-syntax = Еден или повеќе делови не одговараат на форматот VAIL.

subject = { $categoryType ->
    [g] Оваа игра
    [s] Овој софтвер
    [w] Оваа веб-страница
    [v] Оваа услуга
    [e] Ова искуство
   *[t] Ова нешто
}
subject-mid = { $categoryType ->
    [g] оваа игра
    [s] овој софтвер
    [w] оваа веб-страница
    [v] оваа услуга
    [e] ова искуство
   *[t] ова нешто
}

desc-v-0 = { $subject } воопшто не бара вид. Слепите корисници можат да користат и да зборуваат за сè во { $categoryType ->
    [g] неа
    [w] неа
    [v] неа
   *[other] него
}.
desc-v-1 = { $subject } има визуелни елементи што додаваат значење или чувство, но целосно функционира и без вид.
desc-v-low = { $subject } бара само основен вид, со големи форми, висок контраст и едноставен интерфејс.
desc-v-std = { $subject } користи нормален вид за вообичаени менија, текст и визуелни сигнали.
desc-v-heavy = { $subject } има високо барање за вид, како ситен интерфејс, сигнали само со боја или пренатрупани екрани.

desc-a-0 = { $subject } воопшто не бара звук. Глувите корисници можат да користат и да зборуваат за сè во { $categoryType ->
    [g] неа
    [w] неа
    [v] неа
   *[other] него
}.
desc-a-1 = { $subject } има звук што додава значење или чувство, но целосно функционира и без слух.
desc-a-low = { $subject } бара само основно забележување на звук.
desc-a-std = { $subject } користи нормален слух за вообичаен говор и звучни сигнали.
desc-a-heavy = { $subject } бара добар слух, како следење ритам или слушање на насоката на звукот.

desc-i-low = { $subject } користи мирни, едноставни дејства.
desc-i-std = { $subject } користи нормална брзина и секојдневни контроли.
desc-i-heavy = { $subject } бара брзи реакции, строги тајмери или интензивни контроли.

desc-l-0 = { $subject } нема зборови никаде.
desc-l-1 = { $subject } има зборови, но функционира само со икони и слики.
desc-l-low = { $subject } користи само едноставни зборови, кратки натписи и јасни насоки.
desc-l-std = { $subject } користи нормален јазик за секојдневни менија и дијалози.
desc-l-heavy = { $subject } користи тежок јазик, како долги текстови, игри со зборови или брз говор.

assisted-v = Вклучува опции за вид како режими за далтонизам или променлив интерфејс.
assisted-a = Вклучува опции за звук како титлови или посебни лизгачи за јачина.
assisted-i = Вклучува опции за внес како сопствени копчиња или режими за помош.
assisted-l = Вклучува јазични опции како фонтови за дислексија или едноставен јазик.

extra-accepted-input = Прифатен внес: { $methods }.
extra-or = или
extra-no-lang = Нема напишани или изговорени зборови.
extra-lang-count = Поддржува { $count } { $count ->
    [one] јазик
   *[other] јазици
}.
extra-lang-list = { $count ->
    [one] Поддржан јазик
   *[other] Поддржани јазици
}: { $list }.

# Browse page
search-title = Разгледај го регистарот - VAIL
search-empty-title = Не се пронајдени соодветни записи
search-empty-body = Не можеш да го најдеш тоа што го бараш?
search-empty-cta = Додај го сам
search-inspect-tag = Провери VAIL ознака
search-pagination = Страничење
search-prev = Претходна
search-next = Следна
search-page-of = Страница { $current } од { $total }
search-status = Се прикажуваат { $shown } од { $total } { $total ->
    [one] запис
   *[other] записи
}, страница { $current } од { $totalPages }.
search-status-empty = Не се пронајдени соодветни записи.

# Quiz page
quiz-title = Создади VAIL ознака - VAIL
quiz-step-status = Чекор { $current } од { $total }
quiz-cat-heading = За што е ова?
quiz-cat-game = Игра
quiz-cat-game-desc = Видеоигра или интерактивна игра
quiz-cat-software = Софтвер
quiz-cat-software-desc = Апликација, алатка или програма
quiz-cat-website = Веб-страница
quiz-cat-website-desc = Веб-страница или онлајн продавница
quiz-cat-service = Услуга
quiz-cat-service-desc = Банкарство, резервации, патување или поддршка
quiz-cat-experience = Искуство
quiz-cat-experience-desc = VR/AR, соба за бегство или музеј
quiz-cat-thing = Нешто
quiz-cat-thing-desc = Уред, автомат за билети или друго нешто

quiz-v-tier-heading = Колку вид бара { $subject-mid }?
quiz-v-assisted-heading = Дали { $subject-mid } вклучува опции за вид?
quiz-v-assisted-yes-desc = Режими за далтонизам, променлив интерфејс, висок контраст или читање на екранот
quiz-v-assisted-no-desc = Нема вградени опции за вид

quiz-a-tier-heading = Колку слух бара { $subject-mid }?
quiz-a-assisted-heading = Дали { $subject-mid } вклучува опции за звук?
quiz-a-assisted-yes-desc = Титлови, визуелни звучни сигнали или посебни лизгачи за јачина
quiz-a-assisted-no-desc = Нема вградени опции за звук

quiz-i-tier-heading = Колку се тешки контролите и времето за { $subject-mid }?
quiz-i-tier-note = Внесот е секогаш потребен, па `0` и `1` не важат.
quiz-i-assisted-heading = Дали { $subject-mid } вклучува опции за внес?
quiz-i-assisted-yes-desc = Сопствени копчиња, вклучување наместо држење, лизгачи за брзина или режими за помош
quiz-i-assisted-no-desc = Нема вградени опции за внес
quiz-i-methods-heading = Кои уреди за внес работат со { $categoryType ->
    [g] неа
    [w] неа
    [v] неа
   *[other] него
}?
quiz-i-methods-placeholder = на пр. Глувче + Тастатура, Допир
quiz-i-methods-group = Опција за внес { $index }
quiz-i-methods-remove = Отстрани опција за внес
quiz-i-methods-add = + Додај друга опција за внес

quiz-l-tier-heading = Колку е сложен јазикот во { $subject-mid }?
quiz-l-assisted-heading = Дали { $subject-mid } вклучува јазични опции?
quiz-l-assisted-yes-desc = Фонтови за дислексија, едноставен јазик или водичи за зборови
quiz-l-assisted-no-desc = Нема вградени јазични опции
quiz-l-count-heading = Колку јазици има { $subject-mid }?
quiz-l-count-aria = Број на поддржани јазици
quiz-l-count-error = Внеси цел број 1 или поголем.
quiz-l-count-note = Се пишува како `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Кој јазик
   *[other] Кои јазици
} ги има { $subject-mid }?
quiz-l-search-placeholder = Пребарај јазици (на пр. македонски, ja, шпански)
quiz-l-search-aria = Пребарај јазици
quiz-l-selected-count = Избрани { $selected } / { $total }
quiz-l-empty = Ниту еден јазик не одговара на „{ $query }“.

quiz-yes = Да
quiz-no = Не
quiz-result-heading = Твојата VAIL ознака е подготвена
quiz-open-explainer = Отвори во објаснувачот
quiz-snippet-url = Линк до објаснувачот
quiz-snippet-tag = Обична ознака
quiz-copy = Копирај
quiz-copied = Копирано!
quiz-back = Назад
quiz-start-over = Почни од почеток
quiz-continue = Продолжи
quiz-finish = Заврши
quiz-add-to-registry = Додај во регистарот

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL ознака за пристапност: { $vail }.
item-edit-entry = Уреди на GitHub
item-like-this-g = Слични игри
item-like-this-s = Сличен софтвер
item-like-this-w = Слични веб-страници
item-like-this-v = Слични услуги
item-like-this-e = Слични искуства
item-like-this-t = Слични нешта

trait-across-categories = Низ сите категории ({ $count })
trait-no-vision = Не е потребен вид
trait-optional-vision = Опционален вид
trait-low-vision = Мала потреба од вид
trait-assisted-vision = Опции за вид
trait-heavy-vision = Голема потреба од вид
trait-no-audio = Не е потребен слух
trait-optional-audio = Опционален слух
trait-low-audio = Мала потреба од слух
trait-assisted-audio = Опции за звук
trait-heavy-audio = Голема потреба од слух
trait-low-input = Мала потреба од внес
trait-assisted-input = Опции за внес
trait-heavy-input = Голема потреба од внес
trait-no-language = Без јазик
trait-optional-language = Опционален јазик
trait-low-language = Основен јазик
trait-assisted-language = Јазични опции
trait-heavy-language = Голема потреба од јазик

# Submit page
submit-title = Додај во регистарот
submit-lead = Додај ред во registry.csv на GitHub и отвори pull request.
submit-open-github = Уреди го registry.csv на GitHub
