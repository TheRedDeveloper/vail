# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Пређи на главни садржај
nav-primary = Главна навигација
nav-create = Направи
nav-create-aria = Направи VAIL ознаку
nav-search = Прегледај
nav-search-aria = Прегледај регистар
nav-search-placeholder = Претражи по називу или VAIL ознаци (нпр. Celeste, L0, I!*)
nav-a11y-aria = Опције приказа и читања
nav-lang-aria = Језик: { $name }
opens-new-tab = (отвара се у новој картици)

# Accessibility menu
a11y-menu-title = Приказ и читање
a11y-theme-label = Тема
a11y-theme-dark = Тамна
a11y-theme-light = Светла
a11y-theme-high-contrast = Високи контраст
a11y-scale-label = Величина текста
a11y-font-label = Фонт за читање
a11y-font-default = Подразумевани
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Врати на подразумевано

# Language menu
lang-menu-title = Језик
lang-search-placeholder = Претражи језике...
lang-search-aria = Претражи језике интерфејса
lang-empty = Нема подударних језика

# Home page
site-description = VAIL је кратка, лако читљива ознака приступачности за игре, софтвер и интерактивне ствари.
home-lead = Кратка ознака приступачности за игре, софтвер и интерактивне ствари. VAIL ознака показује шта нешто захтева од твог вида, слуха, физичког уноса и језика.
home-example = Пример:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = кликни да видиш шта значи или
home-example-aria = Прегледај пример VAIL ознаке { $tag }
home-browse-tags = прегледај ознаке
home-create-own = направи своју

home-demands = Захтеви
pillar-vision = Вид
pillar-vision-desc = Колико вида је потребно, од играња без вида до претрпаних екрана.
pillar-audio = Слух
pillar-audio-desc = Колико слуха је потребно, од коришћења без звука до обавезних звучних сигнала.
pillar-input = Унос
pillar-input-desc = Колико су контроле брзе или сложене и који су уређаји подржани.
pillar-language = Језик
pillar-language-desc = Колико је језик сложен и који су језици укључени.

home-scale = Скала
tier-0-label = Непотребно
tier-0-symbol-sr = Симбол 0:
tier-0-desc = Није потребно за потпуно искуство; без тога се ништа не губи (нпр. `A0` без звука или са потпуним титловима, `L0` без речи).
tier-1-label = Опционо
tier-1-symbol-sr = Симбол 1:
tier-1-desc = Додаје значење, атмосферу или осећај, али ради у потпуности и без тога (нпр. музика у `A1`, визуелни елементи у `V1`).
tier-low-label = Ниско
tier-low-symbol-sr = Симбол - (цртица):
tier-low-desc = Веома благи захтеви: велики интерфејс, миран темпо или кратке, једноставне ознаке.
tier-std-label = Стандардно
tier-std-symbol-sr = Празно (без симбола):
tier-std-desc = Уобичајена свакодневна очекивања за софтвер или игре.
tier-heavy-label = Високо
tier-heavy-symbol-sr = Симбол ! (узвичник):
tier-heavy-desc = Високи захтеви: строги временски рокови, обавезни звучни сигнали, ситан интерфејс или захтеван језик.
tier-assisted-label = Уз подршку
tier-assisted-symbol-sr = Симбол * (звездица):
tier-assisted-desc = Додај било ком нивоу када су укључене уграђене опције приступачности.

home-devices-title = Кодови улазних уређаја
home-devices-note = Заједно = И (`mk`), коса црта = ИЛИ (`m/t`).
home-lang-codes-title = Кодови језика
home-lang-codes-note = Двословни кодови језика долазе након нивоа `L`.
home-lang-code-0 = Без речи (без кода)
home-lang-code-1-3 = Кодови спојени са `/` (нпр. `Len/de`)
home-lang-code-4-plus = Укупан број у заградама (нпр. `L(12)`)

# Input devices
device-m = Миш
device-k = Тастатура
device-t = Додир
device-p = Оловка
device-g = Контролер
device-w = Волан
device-w-full = Тркачки волан
device-n = Покрет
device-b = Тело
device-c = Камера
device-v = Глас
device-s = Прекидач
device-s-full = Прилагодљиви прекидач
device-o = Остало
device-o-full = Остали унос

# Tag explainer & parser
explainer-no-tag = Није задата VAIL ознака
explainer-hint-default = Стави VAIL ознаку након `#` у URL адреси.
explainer-invalid-title = Неважећа VAIL ознака
explainer-expected-format = Очекивани формат: V[ниво][*]:A[ниво][*]:I[ниво][*][уређаји]:L[ниво][*][језици]
explainer-read-overview = Прочитај преглед VAIL-а
tag-aria = VAIL ознака { $tag }

error-empty-tag = Празна VAIL ознака.
error-slot-count = Очекивана 4 дела одвојена двотачкама (V:A:I:L), пронађено { $count }.
error-invalid-input-tier = Унос (I) не може користити 0 ни 1; унос је увек потребан.
error-invalid-syntax = Један или више делова не одговара VAIL формату.

subject = { $categoryType ->
    [g] Ова игра
    [s] Овај софтвер
    [w] Овај веб-сајт
    [v] Ова услуга
    [e] Ово искуство
   *[t] Ова ствар
}
subject-mid = { $categoryType ->
    [g] ова игра
    [s] овај софтвер
    [w] овај веб-сајт
    [v] ова услуга
    [e] ово искуство
   *[t] ова ствар
}

desc-v-0 = { $subject } уопште не захтева вид. Слепи корисници могу да користе и разговарају о свему у { $categoryType ->
    [g] њој
    [v] њој
    [t] њој
   *[other] њему
}.
desc-v-1 = { $subject } има визуелне елементе који додају значење или осећај, али ради у потпуности и без вида.
desc-v-low = { $subject } захтева само основни вид, са великим облицима, високим контрастом и једноставним интерфејсом.
desc-v-std = { $subject } користи уобичајени вид за типичне меније, текст и визуелне сигнале.
desc-v-heavy = { $subject } има високе захтеве за вид, попут ситног интерфејса, сигнала само бојом или претрпаних екрана.

desc-a-0 = { $subject } уопште не захтева звук. Глуви корисници могу да користе и разговарају о свему у { $categoryType ->
    [g] њој
    [v] њој
    [t] њој
   *[other] њему
}.
desc-a-1 = { $subject } има звук који додаје значење или осећај, али ради у потпуности и без слуха.
desc-a-low = { $subject } захтева само основно препознавање звука.
desc-a-std = { $subject } користи уобичајени слух за типичан говор и звучне сигнале.
desc-a-heavy = { $subject } захтева добар слух, попут праћења ритма или слушања смера звука.

desc-i-low = { $subject } користи мирне, једноставне радње.
desc-i-std = { $subject } користи уобичајену брзину и свакодневне контроле.
desc-i-heavy = { $subject } захтева брзе реакције, строге временске рокове или интензивне контроле.

desc-l-0 = { $subject } нигде не садржи речи.
desc-l-1 = { $subject } садржи речи, али ради само помоћу икона и слика.
desc-l-low = { $subject } користи само једноставне речи, кратке ознаке и јасна упутства.
desc-l-std = { $subject } користи уобичајени језик за свакодневне меније и дијалоге.
desc-l-heavy = { $subject } користи захтеван језик, попут дугих текстова, игара речима или брзог говора.

assisted-v = Укључује опције за вид попут режима за далтонисте или интерфејса променљиве величине.
assisted-a = Укључује опције за звук попут титлова или засебних клизача јачине звука.
assisted-i = Укључује опције уноса попут прилагођених тастера или помоћних режима.
assisted-l = Укључује језичке опције попут фонтова прилагођених дислексији или једноставног језика.

extra-accepted-input = Прихваћени унос: { $methods }.
extra-or = или
extra-no-lang = Нема писаних ни изговорених речи.
extra-lang-count = Подржава { $count } { $count ->
    [one] језик
    [few] језика
   *[other] језика
}.
extra-lang-list = { $count ->
    [one] Подржани језик
   *[other] Подржани језици
}: { $list }.

# Browse page
search-title = Прегледај регистар - VAIL
search-empty-title = Нема пронађених уноса
search-empty-body = Не можеш да пронађеш шта тражиш?
search-empty-cta = Додај самостално
search-inspect-tag = Прегледај VAIL ознаку
search-pagination = Страничење
search-prev = Претходна
search-next = Следећа
search-page-of = Страница { $current } од { $total }
search-status = Приказује се { $shown } од { $total } { $total ->
    [one] уноса
    [few] уноса
   *[other] уноса
}, страница { $current } од { $totalPages }.
search-status-empty = Нема пронађених уноса.

# Quiz page
quiz-title = Направи VAIL ознаку - VAIL
quiz-step-status = Корак { $current } од { $total }
quiz-cat-heading = За шта је ово?
quiz-cat-game = Игра
quiz-cat-game-desc = Видео-игра или интерактивна игра
quiz-cat-software = Софтвер
quiz-cat-software-desc = Апликација, алат или програм
quiz-cat-website = Веб-сајт
quiz-cat-website-desc = Веб-страница или интернет продавница
quiz-cat-service = Услуга
quiz-cat-service-desc = Банкарство, резервације, путовања или подршка
quiz-cat-experience = Искуство
quiz-cat-experience-desc = VR/AR, соба за бекство или музеј
quiz-cat-thing = Ствар
quiz-cat-thing-desc = Уређај, аутомат за карте или друга ствар

quiz-v-tier-heading = Колико вида захтева { $subject-mid }?
quiz-v-assisted-heading = Да ли { $subject-mid } укључује опције за вид?
quiz-v-assisted-yes-desc = Режими за далтонисте, интерфејс променљиве величине, високи контраст или читање екрана
quiz-v-assisted-no-desc = Нема уграђених опција за вид

quiz-a-tier-heading = Колико слуха захтева { $subject-mid }?
quiz-a-assisted-heading = Да ли { $subject-mid } укључује опције за звук?
quiz-a-assisted-yes-desc = Титлови, визуелни звучни сигнали или засебни клизачи јачине звука
quiz-a-assisted-no-desc = Нема уграђених опција за звук

quiz-i-tier-heading = Колико су захтевни контроле и тајминг { $categoryType ->
    [g] у овој игри
    [s] у овом софтверу
    [w] на овом веб-сајту
    [v] у овој услузи
    [e] у овом искуству
   *[t] у овој ствари
}?
quiz-i-tier-note = Унос је увек потребан, па `0` и `1` не важе.
quiz-i-assisted-heading = Да ли { $subject-mid } укључује опције уноса?
quiz-i-assisted-yes-desc = Прилагођени тастери, пребацивање уместо држања, клизачи брзине или помоћни режими
quiz-i-assisted-no-desc = Нема уграђених опција уноса
quiz-i-methods-heading = Који улазни уређаји раде са { $categoryType ->
    [g] њом
    [v] њом
    [t] њом
   *[other] њим
}?
quiz-i-methods-placeholder = нпр. Миш + Тастатура, Додир
quiz-i-methods-group = Опција уноса { $index }
quiz-i-methods-remove = Уклони опцију уноса
quiz-i-methods-add = + Додај другу опцију уноса

quiz-l-tier-heading = Колико је сложен језик { $categoryType ->
    [g] у овој игри
    [s] у овом софтверу
    [w] на овом веб-сајту
    [v] у овој услузи
    [e] у овом искуству
   *[t] у овој ствари
}?
quiz-l-assisted-heading = Да ли { $subject-mid } укључује језичке опције?
quiz-l-assisted-yes-desc = Фонтови прилагођени дислексији, једноставан језик или водичи за речи
quiz-l-assisted-no-desc = Нема уграђених језичких опција
quiz-l-count-heading = Колико језика има { $subject-mid }?
quiz-l-count-aria = Број подржаних језика
quiz-l-count-error = Унеси цео број 1 или већи.
quiz-l-count-note = Пише се као `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Који језик
   *[other] Које језике
} има { $subject-mid }?
quiz-l-search-placeholder = Претражи језике (нпр. српски, ja, шпански)
quiz-l-search-aria = Претражи језике
quiz-l-selected-count = Изабрано { $selected } / { $total }
quiz-l-empty = Ниједан језик не одговара упиту „{ $query }“.

quiz-yes = Да
quiz-no = Не
quiz-result-heading = Твоја VAIL ознака је спремна
quiz-open-explainer = Отвори у објашњивачу
quiz-snippet-url = Линк до објашњивача
quiz-snippet-tag = Обична ознака
quiz-copy = Копирај
quiz-copied = Копирано!
quiz-back = Назад
quiz-start-over = Почни испочетка
quiz-continue = Настави
quiz-finish = Заврши
quiz-add-to-registry = Додај у регистар

# Registry item & trait pages
item-meta-desc = VAIL ознака приступачности за { $title } ({ $category }): { $vail }.
item-edit-entry = Измени на GitHub-у
item-like-this-g = Игре попут ове
item-like-this-s = Софтвер попут овог
item-like-this-w = Веб-сајтови попут овог
item-like-this-v = Услуге попут ове
item-like-this-e = Искуства попут овог
item-like-this-t = Ствари попут ове

trait-across-categories = У свим категоријама ({ $count })
trait-no-vision = Вид није потребан
trait-optional-vision = Опциони вид
trait-low-vision = Мали захтев за вид
trait-assisted-vision = Опције за вид
trait-heavy-vision = Висок захтев за вид
trait-no-audio = Звук није потребан
trait-optional-audio = Опциони слух
trait-low-audio = Мали захтев за слух
trait-assisted-audio = Опције за звук
trait-heavy-audio = Висок захтев за слух
trait-low-input = Мали захтев за унос
trait-assisted-input = Опције уноса
trait-heavy-input = Висок захтев за унос
trait-no-language = Без језика
trait-optional-language = Опциони језик
trait-low-language = Основни језик
trait-assisted-language = Језичке опције
trait-heavy-language = Висок захтев за језик

# Submit page
submit-title = Додај у регистар
submit-lead = Додај ред у registry.csv на GitHub-у и отвори pull request.
submit-open-github = Измени registry.csv на GitHub-у
