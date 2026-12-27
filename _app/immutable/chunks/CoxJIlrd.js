var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Пређи на главни садржај\r
nav-primary = Главна навигација\r
nav-create = Направи\r
nav-create-aria = Направи VAIL ознаку\r
nav-search = Прегледај\r
nav-search-aria = Прегледај регистар\r
nav-search-placeholder = Претражи по називу или VAIL ознаци (нпр. Celeste, L0, I!*)\r
nav-a11y-aria = Опције приказа и читања\r
nav-lang-aria = Језик: { $name }\r
opens-new-tab = (отвара се у новој картици)\r
\r
# Accessibility menu\r
a11y-menu-title = Приказ и читање\r
a11y-theme-label = Тема\r
a11y-theme-dark = Тамна\r
a11y-theme-light = Светла\r
a11y-theme-high-contrast = Високи контраст\r
a11y-scale-label = Величина текста\r
a11y-font-label = Фонт за читање\r
a11y-font-default = Подразумевани\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Врати на подразумевано\r
\r
# Language menu\r
lang-menu-title = Језик\r
lang-search-placeholder = Претражи језике...\r
lang-search-aria = Претражи језике интерфејса\r
lang-empty = Нема подударних језика\r
\r
# Home page\r
site-description = VAIL је кратка, лако читљива ознака приступачности за игре, софтвер и интерактивне ствари.\r
home-lead = Кратка ознака приступачности за игре, софтвер и интерактивне ствари. VAIL ознака показује шта нешто захтева од твог вида, слуха, физичког уноса и језика.\r
home-example = Пример:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = кликни да видиш шта значи или\r
home-example-aria = Прегледај пример VAIL ознаке { $tag }\r
home-browse-tags = прегледај ознаке\r
home-create-own = направи своју\r
\r
home-demands = Захтеви\r
pillar-vision = Вид\r
pillar-vision-desc = Колико вида је потребно, од играња без вида до претрпаних екрана.\r
pillar-audio = Слух\r
pillar-audio-desc = Колико слуха је потребно, од коришћења без звука до обавезних звучних сигнала.\r
pillar-input = Унос\r
pillar-input-desc = Колико су контроле брзе или сложене и који су уређаји подржани.\r
pillar-language = Језик\r
pillar-language-desc = Колико је језик сложен и који су језици укључени.\r
\r
home-scale = Скала\r
tier-0-label = Непотребно\r
tier-0-symbol-sr = Симбол 0:\r
tier-0-desc = Није потребно за потпуно искуство; без тога се ништа не губи (нпр. \`A0\` без звука или са потпуним титловима, \`L0\` без речи).\r
tier-1-label = Опционо\r
tier-1-symbol-sr = Симбол 1:\r
tier-1-desc = Додаје значење, атмосферу или осећај, али ради у потпуности и без тога (нпр. музика у \`A1\`, визуелни елементи у \`V1\`).\r
tier-low-label = Ниско\r
tier-low-symbol-sr = Симбол - (цртица):\r
tier-low-desc = Веома благи захтеви: велики интерфејс, миран темпо или кратке, једноставне ознаке.\r
tier-std-label = Стандардно\r
tier-std-symbol-sr = Празно (без симбола):\r
tier-std-desc = Уобичајена свакодневна очекивања за софтвер или игре.\r
tier-heavy-label = Високо\r
tier-heavy-symbol-sr = Симбол ! (узвичник):\r
tier-heavy-desc = Високи захтеви: строги временски рокови, обавезни звучни сигнали, ситан интерфејс или захтеван језик.\r
tier-assisted-label = Уз подршку\r
tier-assisted-symbol-sr = Симбол * (звездица):\r
tier-assisted-desc = Додај било ком нивоу када су укључене уграђене опције приступачности.\r
\r
home-devices-title = Кодови улазних уређаја\r
home-devices-note = Заједно = И (\`mk\`), коса црта = ИЛИ (\`m/t\`).\r
home-lang-codes-title = Кодови језика\r
home-lang-codes-note = Двословни кодови језика долазе након нивоа \`L\`.\r
home-lang-code-0 = Без речи (без кода)\r
home-lang-code-1-3 = Кодови спојени са \`/\` (нпр. \`Len/de\`)\r
home-lang-code-4-plus = Укупан број у заградама (нпр. \`L(12)\`)\r
\r
# Input devices\r
device-m = Миш\r
device-k = Тастатура\r
device-t = Додир\r
device-p = Оловка\r
device-g = Контролер\r
device-w = Волан\r
device-w-full = Тркачки волан\r
device-n = Покрет\r
device-b = Тело\r
device-c = Камера\r
device-v = Глас\r
device-s = Прекидач\r
device-s-full = Прилагодљиви прекидач\r
device-o = Остало\r
device-o-full = Остали унос\r
\r
# Tag explainer & parser\r
explainer-no-tag = Није задата VAIL ознака\r
explainer-hint-default = Стави VAIL ознаку након \`#\` у URL адреси.\r
explainer-invalid-title = Неважећа VAIL ознака\r
explainer-expected-format = Очекивани формат: V[ниво][*]:A[ниво][*]:I[ниво][*][уређаји]:L[ниво][*][језици]\r
explainer-read-overview = Прочитај преглед VAIL-а\r
tag-aria = VAIL ознака { $tag }\r
\r
error-empty-tag = Празна VAIL ознака.\r
error-slot-count = Очекивана 4 дела одвојена двотачкама (V:A:I:L), пронађено { $count }.\r
error-invalid-input-tier = Унос (I) не може користити 0 ни 1; унос је увек потребан.\r
error-invalid-syntax = Један или више делова не одговара VAIL формату.\r
\r
subject = { $categoryType ->\r
    [g] Ова игра\r
    [s] Овај софтвер\r
    [w] Овај веб-сајт\r
    [v] Ова услуга\r
    [e] Ово искуство\r
   *[t] Ова ствар\r
}\r
subject-mid = { $categoryType ->\r
    [g] ова игра\r
    [s] овај софтвер\r
    [w] овај веб-сајт\r
    [v] ова услуга\r
    [e] ово искуство\r
   *[t] ова ствар\r
}\r
\r
desc-v-0 = { $subject } уопште не захтева вид. Слепи корисници могу да користе и разговарају о свему у { $categoryType ->\r
    [g] њој\r
    [v] њој\r
    [t] њој\r
   *[other] њему\r
}.\r
desc-v-1 = { $subject } има визуелне елементе који додају значење или осећај, али ради у потпуности и без вида.\r
desc-v-low = { $subject } захтева само основни вид, са великим облицима, високим контрастом и једноставним интерфејсом.\r
desc-v-std = { $subject } користи уобичајени вид за типичне меније, текст и визуелне сигнале.\r
desc-v-heavy = { $subject } има високе захтеве за вид, попут ситног интерфејса, сигнала само бојом или претрпаних екрана.\r
\r
desc-a-0 = { $subject } уопште не захтева звук. Глуви корисници могу да користе и разговарају о свему у { $categoryType ->\r
    [g] њој\r
    [v] њој\r
    [t] њој\r
   *[other] њему\r
}.\r
desc-a-1 = { $subject } има звук који додаје значење или осећај, али ради у потпуности и без слуха.\r
desc-a-low = { $subject } захтева само основно препознавање звука.\r
desc-a-std = { $subject } користи уобичајени слух за типичан говор и звучне сигнале.\r
desc-a-heavy = { $subject } захтева добар слух, попут праћења ритма или слушања смера звука.\r
\r
desc-i-low = { $subject } користи мирне, једноставне радње.\r
desc-i-std = { $subject } користи уобичајену брзину и свакодневне контроле.\r
desc-i-heavy = { $subject } захтева брзе реакције, строге временске рокове или интензивне контроле.\r
\r
desc-l-0 = { $subject } нигде не садржи речи.\r
desc-l-1 = { $subject } садржи речи, али ради само помоћу икона и слика.\r
desc-l-low = { $subject } користи само једноставне речи, кратке ознаке и јасна упутства.\r
desc-l-std = { $subject } користи уобичајени језик за свакодневне меније и дијалоге.\r
desc-l-heavy = { $subject } користи захтеван језик, попут дугих текстова, игара речима или брзог говора.\r
\r
assisted-v = Укључује опције за вид попут режима за далтонисте или интерфејса променљиве величине.\r
assisted-a = Укључује опције за звук попут титлова или засебних клизача јачине звука.\r
assisted-i = Укључује опције уноса попут прилагођених тастера или помоћних режима.\r
assisted-l = Укључује језичке опције попут фонтова прилагођених дислексији или једноставног језика.\r
\r
extra-accepted-input = Прихваћени унос: { $methods }.\r
extra-or = или\r
extra-no-lang = Нема писаних ни изговорених речи.\r
extra-lang-count = Подржава { $count } { $count ->\r
    [one] језик\r
    [few] језика\r
   *[other] језика\r
}.\r
extra-lang-list = { $count ->\r
    [one] Подржани језик\r
   *[other] Подржани језици\r
}: { $list }.\r
\r
# Browse page\r
search-title = Прегледај регистар - VAIL\r
search-empty-title = Нема пронађених уноса\r
search-empty-body = Не можеш да пронађеш шта тражиш?\r
search-empty-cta = Додај самостално\r
search-inspect-tag = Прегледај VAIL ознаку\r
search-pagination = Страничење\r
search-prev = Претходна\r
search-next = Следећа\r
search-page-of = Страница { $current } од { $total }\r
search-status = Приказује се { $shown } од { $total } { $total ->\r
    [one] уноса\r
    [few] уноса\r
   *[other] уноса\r
}, страница { $current } од { $totalPages }.\r
search-status-empty = Нема пронађених уноса.\r
\r
# Quiz page\r
quiz-title = Направи VAIL ознаку - VAIL\r
quiz-step-status = Корак { $current } од { $total }\r
quiz-cat-heading = За шта је ово?\r
quiz-cat-game = Игра\r
quiz-cat-game-desc = Видео-игра или интерактивна игра\r
quiz-cat-software = Софтвер\r
quiz-cat-software-desc = Апликација, алат или програм\r
quiz-cat-website = Веб-сајт\r
quiz-cat-website-desc = Веб-страница или интернет продавница\r
quiz-cat-service = Услуга\r
quiz-cat-service-desc = Банкарство, резервације, путовања или подршка\r
quiz-cat-experience = Искуство\r
quiz-cat-experience-desc = VR/AR, соба за бекство или музеј\r
quiz-cat-thing = Ствар\r
quiz-cat-thing-desc = Уређај, аутомат за карте или друга ствар\r
\r
quiz-v-tier-heading = Колико вида захтева { $subject-mid }?\r
quiz-v-assisted-heading = Да ли { $subject-mid } укључује опције за вид?\r
quiz-v-assisted-yes-desc = Режими за далтонисте, интерфејс променљиве величине, високи контраст или читање екрана\r
quiz-v-assisted-no-desc = Нема уграђених опција за вид\r
\r
quiz-a-tier-heading = Колико слуха захтева { $subject-mid }?\r
quiz-a-assisted-heading = Да ли { $subject-mid } укључује опције за звук?\r
quiz-a-assisted-yes-desc = Титлови, визуелни звучни сигнали или засебни клизачи јачине звука\r
quiz-a-assisted-no-desc = Нема уграђених опција за звук\r
\r
quiz-i-tier-heading = Колико су захтевни контроле и тајминг { $categoryType ->\r
    [g] у овој игри\r
    [s] у овом софтверу\r
    [w] на овом веб-сајту\r
    [v] у овој услузи\r
    [e] у овом искуству\r
   *[t] у овој ствари\r
}?\r
quiz-i-tier-note = Унос је увек потребан, па \`0\` и \`1\` не важе.\r
quiz-i-assisted-heading = Да ли { $subject-mid } укључује опције уноса?\r
quiz-i-assisted-yes-desc = Прилагођени тастери, пребацивање уместо држања, клизачи брзине или помоћни режими\r
quiz-i-assisted-no-desc = Нема уграђених опција уноса\r
quiz-i-methods-heading = Који улазни уређаји раде са { $categoryType ->\r
    [g] њом\r
    [v] њом\r
    [t] њом\r
   *[other] њим\r
}?\r
quiz-i-methods-placeholder = нпр. Миш + Тастатура, Додир\r
quiz-i-methods-group = Опција уноса { $index }\r
quiz-i-methods-remove = Уклони опцију уноса\r
quiz-i-methods-add = + Додај другу опцију уноса\r
\r
quiz-l-tier-heading = Колико је сложен језик { $categoryType ->\r
    [g] у овој игри\r
    [s] у овом софтверу\r
    [w] на овом веб-сајту\r
    [v] у овој услузи\r
    [e] у овом искуству\r
   *[t] у овој ствари\r
}?\r
quiz-l-assisted-heading = Да ли { $subject-mid } укључује језичке опције?\r
quiz-l-assisted-yes-desc = Фонтови прилагођени дислексији, једноставан језик или водичи за речи\r
quiz-l-assisted-no-desc = Нема уграђених језичких опција\r
quiz-l-count-heading = Колико језика има { $subject-mid }?\r
quiz-l-count-aria = Број подржаних језика\r
quiz-l-count-error = Унеси цео број 1 или већи.\r
quiz-l-count-note = Пише се као \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Који језик\r
   *[other] Које језике\r
} има { $subject-mid }?\r
quiz-l-search-placeholder = Претражи језике (нпр. српски, ja, шпански)\r
quiz-l-search-aria = Претражи језике\r
quiz-l-selected-count = Изабрано { $selected } / { $total }\r
quiz-l-empty = Ниједан језик не одговара упиту „{ $query }“.\r
\r
quiz-yes = Да\r
quiz-no = Не\r
quiz-result-heading = Твоја VAIL ознака је спремна\r
quiz-open-explainer = Отвори у објашњивачу\r
quiz-snippet-url = Линк до објашњивача\r
quiz-snippet-tag = Обична ознака\r
quiz-copy = Копирај\r
quiz-copied = Копирано!\r
quiz-back = Назад\r
quiz-start-over = Почни испочетка\r
quiz-continue = Настави\r
quiz-finish = Заврши\r
quiz-add-to-registry = Додај у регистар\r
\r
# Registry item & trait pages\r
item-meta-desc = VAIL ознака приступачности за { $title } ({ $category }): { $vail }.\r
item-edit-entry = Измени на GitHub-у\r
item-like-this-g = Игре попут ове\r
item-like-this-s = Софтвер попут овог\r
item-like-this-w = Веб-сајтови попут овог\r
item-like-this-v = Услуге попут ове\r
item-like-this-e = Искуства попут овог\r
item-like-this-t = Ствари попут ове\r
\r
trait-across-categories = У свим категоријама ({ $count })\r
trait-no-vision = Вид није потребан\r
trait-optional-vision = Опциони вид\r
trait-low-vision = Мали захтев за вид\r
trait-assisted-vision = Опције за вид\r
trait-heavy-vision = Висок захтев за вид\r
trait-no-audio = Звук није потребан\r
trait-optional-audio = Опциони слух\r
trait-low-audio = Мали захтев за слух\r
trait-assisted-audio = Опције за звук\r
trait-heavy-audio = Висок захтев за слух\r
trait-low-input = Мали захтев за унос\r
trait-assisted-input = Опције уноса\r
trait-heavy-input = Висок захтев за унос\r
trait-no-language = Без језика\r
trait-optional-language = Опциони језик\r
trait-low-language = Основни језик\r
trait-assisted-language = Језичке опције\r
trait-heavy-language = Висок захтев за језик\r
\r
# Submit page\r
submit-title = Додај у регистар\r
submit-lead = Додај ред у registry.csv на GitHub-у и отвори pull request.\r
submit-open-github = Измени registry.csv на GitHub-у\r
`;export{e as default};