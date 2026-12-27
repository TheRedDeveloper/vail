var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Přejít na hlavní obsah\r
nav-primary = Hlavní navigace\r
nav-create = Vytvořit\r
nav-create-aria = Vytvořit štítek VAIL\r
nav-search = Procházet\r
nav-search-aria = Procházet registr\r
nav-search-placeholder = Hledat podle názvu nebo štítku VAIL (např. Celeste, L0, I!*)\r
nav-a11y-aria = Možnosti zobrazení a čtení\r
nav-lang-aria = Jazyk: { $name }\r
opens-new-tab = (otevře se na nové kartě)\r
\r
# Accessibility menu\r
a11y-menu-title = Zobrazení a čtení\r
a11y-theme-label = Motiv\r
a11y-theme-dark = Tmavý\r
a11y-theme-light = Světlý\r
a11y-theme-high-contrast = Vysoký kontrast\r
a11y-scale-label = Velikost textu\r
a11y-font-label = Písmo pro čtení\r
a11y-font-default = Výchozí\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Obnovit výchozí\r
\r
# Language menu\r
lang-menu-title = Jazyk\r
lang-search-placeholder = Hledat jazyky...\r
lang-search-aria = Hledat jazyky rozhraní\r
lang-empty = Žádné odpovídající jazyky\r
\r
# Home page\r
site-description = VAIL je krátký, srozumitelný štítek přístupnosti pro hry, software a interaktivní věci.\r
home-lead = Krátký štítek přístupnosti pro hry, software a interaktivní věci. Štítek VAIL ukazuje, co daná věc vyžaduje od tvého zraku, sluchu, ovládání a jazyka.\r
home-example = Příklad:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klikni, ať vidíš, co znamená, nebo\r
home-example-aria = Prohlédnout ukázkový štítek VAIL { $tag }\r
home-browse-tags = procházej štítky\r
home-create-own = vytvoř vlastní\r
\r
home-demands = Požadavky\r
pillar-vision = Zrak\r
pillar-vision-desc = Kolik zraku je potřeba, od hratelnosti naslepo po nepřehledné obrazovky.\r
pillar-audio = Sluch\r
pillar-audio-desc = Kolik sluchu je potřeba, od použití bez zvuku po nutné zvukové signály.\r
pillar-input = Ovládání\r
pillar-input-desc = Jak rychlé nebo složité je ovládání a jaká zařízení jsou podporována.\r
pillar-language = Jazyk\r
pillar-language-desc = Jak náročný je jazyk a které jazyky jsou obsaženy.\r
\r
home-scale = Stupnice\r
tier-0-label = Není potřeba\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Není potřeba pro plný zážitek; bez něj nic nechybí (např. \`A0\` bez zvuku nebo s plnými titulky, \`L0\` bez slov).\r
tier-1-label = Volitelné\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Přidává význam, atmosféru nebo pocit, ale plně funguje i bez něj (např. hudba u \`A1\`, grafika u \`V1\`).\r
tier-low-label = Nízké\r
tier-low-symbol-sr = Symbol - (spojovník):\r
tier-low-desc = Velmi mírné nároky: velké rozhraní, klidné tempo nebo krátké, jednoduché popisky.\r
tier-std-label = Běžné\r
tier-std-symbol-sr = Prázdné (bez symbolu):\r
tier-std-desc = Běžné každodenní nároky u softwaru nebo her.\r
tier-heavy-label = Vysoké\r
tier-heavy-symbol-sr = Symbol ! (vykřičník):\r
tier-heavy-desc = Vysoké nároky: přísné časovače, nutné zvukové signály, drobné rozhraní nebo náročný jazyk.\r
tier-assisted-label = S podporou\r
tier-assisted-symbol-sr = Symbol * (hvězdička):\r
tier-assisted-desc = Přidej k jakékoli úrovni, pokud jsou k dispozici vestavěné možnosti přístupnosti.\r
\r
home-devices-title = Kódy vstupních zařízení\r
home-devices-note = Spolu = A (\`mk\`), lomítko = NEBO (\`m/t\`).\r
home-lang-codes-title = Kódy jazyků\r
home-lang-codes-note = Dvoupísmenné kódy jazyků následují za úrovní \`L\`.\r
home-lang-code-0 = Žádná slova (bez kódu)\r
home-lang-code-1-3 = Kódy spojené \`/\` (např. \`Len/de\`)\r
home-lang-code-4-plus = Celkový počet v závorce (např. \`L(12)\`)\r
\r
# Input devices\r
device-m = Myš\r
device-k = Klávesnice\r
device-t = Dotyk\r
device-p = Pero\r
device-g = Gamepad\r
device-w = Volant\r
device-w-full = Závodní volant\r
device-n = Pohyb\r
device-b = Tělo\r
device-c = Kamera\r
device-v = Hlas\r
device-s = Spínač\r
device-s-full = Adaptivní spínač\r
device-o = Jiné\r
device-o-full = Jiný vstup\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nebyl zadán žádný štítek VAIL\r
explainer-hint-default = Vlož štítek VAIL za \`#\` v adrese URL.\r
explainer-invalid-title = Neplatný štítek VAIL\r
explainer-expected-format = Očekávaný formát: V[úroveň][*]:A[úroveň][*]:I[úroveň][*][zařízení]:L[úroveň][*][jazyky]\r
explainer-read-overview = Přečíst přehled VAIL\r
tag-aria = Štítek VAIL { $tag }\r
\r
error-empty-tag = Prázdný štítek VAIL.\r
error-slot-count = Očekávány 4 části oddělené dvojtečkou (V:A:I:L), nalezeno { $count }.\r
error-invalid-input-tier = Ovládání (I) nemůže použít 0 ani 1; vstup je vždy potřeba.\r
error-invalid-syntax = Jedna nebo více částí neodpovídá formátu VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Tato hra\r
    [s] Tento software\r
    [w] Tento web\r
    [v] Tato služba\r
    [e] Tento zážitek\r
   *[t] Tato věc\r
}\r
subject-mid = { $categoryType ->\r
    [g] tato hra\r
    [s] tento software\r
    [w] tento web\r
    [v] tato služba\r
    [e] tento zážitek\r
   *[t] tato věc\r
}\r
\r
desc-v-0 = { $subject } vůbec nepotřebuje zrak. Nevidomí uživatelé mohou vše používat a bavit se o všem.\r
desc-v-1 = { $subject } má grafiku, která přidává význam nebo pocit, ale plně funguje i bez zraku.\r
desc-v-low = { $subject } potřebuje jen základní zrak, s velkými tvary, vysokým kontrastem a jednoduchým rozhraním.\r
desc-v-std = { $subject } používá běžný zrak pro obvyklé nabídky, texty a vizuální pokyny.\r
desc-v-heavy = { $subject } má vysoké nároky na zrak, například drobné rozhraní, pokyny jen barvou nebo přeplněné obrazovky.\r
\r
desc-a-0 = { $subject } vůbec nepotřebuje zvuk. Neslyšící uživatelé mohou vše používat a bavit se o všem.\r
desc-a-1 = { $subject } má zvuk, který přidává význam nebo pocit, ale plně funguje i bez sluchu.\r
desc-a-low = { $subject } potřebuje jen základní vnímání zvuku.\r
desc-a-std = { $subject } používá běžný sluch pro obvyklou řeč a zvukové signály.\r
desc-a-heavy = { $subject } vyžaduje dobrý sluch, například pro rytmus nebo rozpoznání směru zvuku.\r
\r
desc-i-low = { $subject } používá klidné, jednoduché akce.\r
desc-i-std = { $subject } používá běžnou rychlost a každodenní ovládání.\r
desc-i-heavy = { $subject } vyžaduje rychlé reakce, přísné časovače nebo náročné ovládání.\r
\r
desc-l-0 = { $subject } neobsahuje nikde žádná slova.\r
desc-l-1 = { $subject } obsahuje slova, ale funguje jen pomocí ikon a obrázků.\r
desc-l-low = { $subject } používá jen jednoduchá slova, krátké popisky a jasné pokyny.\r
desc-l-std = { $subject } používá běžný jazyk pro každodenní nabídky a dialogy.\r
desc-l-heavy = { $subject } používá náročný jazyk, jako jsou dlouhé texty, slovní hříčky nebo rychlá řeč.\r
\r
assisted-v = Zahrnuje zrakové možnosti, jako jsou režimy pro barvoslepé nebo změna velikosti rozhraní.\r
assisted-a = Zahrnuje zvukové možnosti, jako jsou titulky nebo samostatné posuvníky hlasitosti.\r
assisted-i = Zahrnuje možnosti ovládání, jako je vlastní nastavení kláves nebo pomocné režimy.\r
assisted-l = Zahrnuje jazykové možnosti, jako jsou písma pro dyslexii nebo srozumitelný jazyk.\r
\r
extra-accepted-input = Podporovaný vstup: { $methods }.\r
extra-or = nebo\r
extra-no-lang = Žádná psaná ani mluvená slova.\r
extra-lang-count = Podporuje { $count } { $count ->\r
    [one] jazyk\r
    [few] jazyky\r
   *[other] jazyků\r
}.\r
extra-lang-list = { $count ->\r
    [one] Podporovaný jazyk\r
   *[other] Podporované jazyky\r
}: { $list }.\r
\r
# Browse page\r
search-title = Procházet registr - VAIL\r
search-empty-title = Nenašly se žádné odpovídající záznamy\r
search-empty-body = Nemůžeš najít, co hledáš?\r
search-empty-cta = Přidej to sám\r
search-inspect-tag = Prohlédnout štítek VAIL\r
search-pagination = Stránkování\r
search-prev = Předchozí\r
search-next = Další\r
search-page-of = Strana { $current } z { $total }\r
search-status = Zobrazeno { $shown } z { $total } { $total ->\r
    [one] záznamu\r
    [few] záznamů\r
   *[other] záznamů\r
}, strana { $current } z { $totalPages }.\r
search-status-empty = Nenašly se žádné odpovídající záznamy.\r
\r
# Quiz page\r
quiz-title = Vytvořit štítek VAIL - VAIL\r
quiz-step-status = Krok { $current } z { $total }\r
quiz-cat-heading = Pro co to je?\r
quiz-cat-game = Hra\r
quiz-cat-game-desc = Videohra nebo interaktivní hra\r
quiz-cat-software = Software\r
quiz-cat-software-desc = Aplikace, nástroj nebo program\r
quiz-cat-website = Web\r
quiz-cat-website-desc = Webová stránka nebo e-shop\r
quiz-cat-service = Služba\r
quiz-cat-service-desc = Bankovnictví, rezervace, doprava nebo podpora\r
quiz-cat-experience = Zážitek\r
quiz-cat-experience-desc = VR/AR, úniková hra nebo muzeum\r
quiz-cat-thing = Věc\r
quiz-cat-thing-desc = Zařízení, automat na jízdenky nebo jiná věc\r
\r
quiz-v-tier-heading = Kolik zraku potřebuje { $subject-mid }?\r
quiz-v-assisted-heading = Obsahuje { $subject-mid } zrakové možnosti?\r
quiz-v-assisted-yes-desc = Režimy pro barvoslepé, změna velikosti rozhraní, vysoký kontrast nebo předčítání obrazovky\r
quiz-v-assisted-no-desc = Žádné vestavěné zrakové možnosti\r
\r
quiz-a-tier-heading = Kolik sluchu potřebuje { $subject-mid }?\r
quiz-a-assisted-heading = Obsahuje { $subject-mid } zvukové možnosti?\r
quiz-a-assisted-yes-desc = Titulky, vizuální zvukové signály nebo samostatné posuvníky hlasitosti\r
quiz-a-assisted-no-desc = Žádné vestavěné zvukové možnosti\r
\r
quiz-i-tier-heading = Jak náročné jsou ovládání a tempo { $categoryType ->\r
    [g] pro tuto hru\r
    [s] pro tento software\r
    [w] pro tento web\r
    [v] pro tuto službu\r
    [e] pro tento zážitek\r
   *[t] pro tuto věc\r
}?\r
quiz-i-tier-note = Vstup je vždy potřeba, takže \`0\` a \`1\` neplatí.\r
quiz-i-assisted-heading = Obsahuje { $subject-mid } možnosti ovládání?\r
quiz-i-assisted-yes-desc = Vlastní klávesy, přepínání místo držení, posuvníky rychlosti nebo pomocné režimy\r
quiz-i-assisted-no-desc = Žádné vestavěné možnosti ovládání\r
quiz-i-methods-heading = Která vstupní zařízení s tím fungují?\r
quiz-i-methods-placeholder = např. Myš + Klávesnice, Dotyk\r
quiz-i-methods-group = Možnost vstupu { $index }\r
quiz-i-methods-remove = Odebrat možnost vstupu\r
quiz-i-methods-add = + Přidat další možnost vstupu\r
\r
quiz-l-tier-heading = Jak složitý je jazyk { $categoryType ->\r
    [g] v této hře\r
    [s] v tomto softwaru\r
    [w] na tomto webu\r
    [v] v této službě\r
    [e] v tomto zážitku\r
   *[t] v této věci\r
}?\r
quiz-l-assisted-heading = Obsahuje { $subject-mid } jazykové možnosti?\r
quiz-l-assisted-yes-desc = Písma pro dyslexii, srozumitelný jazyk nebo průvodce slovy\r
quiz-l-assisted-no-desc = Žádné vestavěné jazykové možnosti\r
quiz-l-count-heading = Kolik jazyků má { $subject-mid }?\r
quiz-l-count-aria = Počet podporovaných jazyků\r
quiz-l-count-error = Zadej celé číslo od 1 výše.\r
quiz-l-count-note = Zapisuje se jako \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Který jazyk\r
   *[other] Které jazyky\r
} má { $subject-mid }?\r
quiz-l-search-placeholder = Hledat jazyky (např. Čeština, ja, Španělština)\r
quiz-l-search-aria = Hledat jazyky\r
quiz-l-selected-count = Vybráno { $selected } / { $total }\r
quiz-l-empty = Žádný jazyk neodpovídá "{ $query }".\r
\r
quiz-yes = Ano\r
quiz-no = Ne\r
quiz-result-heading = Tvůj štítek VAIL je připraven\r
quiz-open-explainer = Otevřít ve vysvětlovači\r
quiz-snippet-url = Odkaz na vysvětlovač\r
quiz-snippet-tag = Čistý štítek\r
quiz-copy = Kopírovat\r
quiz-copied = Zkopírováno!\r
quiz-back = Zpět\r
quiz-start-over = Začít znovu\r
quiz-continue = Pokračovat\r
quiz-finish = Dokončit\r
quiz-add-to-registry = Přidat do registru\r
\r
# Registry item & trait pages\r
item-meta-desc = Štítek přístupnosti VAIL pro { $title } ({ $category }): { $vail }.\r
item-edit-entry = Upravit na GitHubu\r
item-like-this-g = Podobné hry\r
item-like-this-s = Podobný software\r
item-like-this-w = Podobné weby\r
item-like-this-v = Podobné služby\r
item-like-this-e = Podobné zážitky\r
item-like-this-t = Podobné věci\r
\r
trait-across-categories = Napříč kategoriemi ({ $count })\r
trait-no-vision = Zrak není potřeba\r
trait-optional-vision = Volitelný zrak\r
trait-low-vision = Nízké nároky na zrak\r
trait-assisted-vision = Zrakové možnosti\r
trait-heavy-vision = Vysoké nároky na zrak\r
trait-no-audio = Sluch není potřeba\r
trait-optional-audio = Volitelný sluch\r
trait-low-audio = Nízké nároky na sluch\r
trait-assisted-audio = Zvukové možnosti\r
trait-heavy-audio = Vysoké nároky na sluch\r
trait-low-input = Jednoduché ovládání\r
trait-assisted-input = Možnosti ovládání\r
trait-heavy-input = Náročné ovládání\r
trait-no-language = Bez jazyka\r
trait-optional-language = Volitelný jazyk\r
trait-low-language = Jednoduchý jazyk\r
trait-assisted-language = Jazykové možnosti\r
trait-heavy-language = Náročný jazyk\r
\r
# Submit page\r
submit-title = Přidat do registru\r
submit-lead = Přidej řádek do registry.csv na GitHubu a otevři pull request.\r
submit-open-github = Upravit registry.csv na GitHubu\r
`;export{e as default};