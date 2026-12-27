# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Přejít na hlavní obsah
nav-primary = Hlavní navigace
nav-create = Vytvořit
nav-create-aria = Vytvořit štítek VAIL
nav-search = Procházet
nav-search-aria = Procházet registr
nav-search-placeholder = Hledat podle názvu nebo štítku VAIL (např. Celeste, L0, I!*)
nav-a11y-aria = Možnosti zobrazení a čtení
nav-lang-aria = Jazyk: { $name }
opens-new-tab = (otevře se na nové kartě)

# Accessibility menu
a11y-menu-title = Zobrazení a čtení
a11y-theme-label = Motiv
a11y-theme-dark = Tmavý
a11y-theme-light = Světlý
a11y-theme-high-contrast = Vysoký kontrast
a11y-scale-label = Velikost textu
a11y-font-label = Písmo pro čtení
a11y-font-default = Výchozí
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Obnovit výchozí

# Language menu
lang-menu-title = Jazyk
lang-search-placeholder = Hledat jazyky...
lang-search-aria = Hledat jazyky rozhraní
lang-empty = Žádné odpovídající jazyky

# Home page
site-description = VAIL je krátký, srozumitelný štítek přístupnosti pro hry, software a interaktivní věci.
home-lead = Krátký štítek přístupnosti pro hry, software a interaktivní věci. Štítek VAIL ukazuje, co daná věc vyžaduje od tvého zraku, sluchu, ovládání a jazyka.
home-example = Příklad:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klikni, ať vidíš, co znamená, nebo
home-example-aria = Prohlédnout ukázkový štítek VAIL { $tag }
home-browse-tags = procházej štítky
home-create-own = vytvoř vlastní

home-demands = Požadavky
pillar-vision = Zrak
pillar-vision-desc = Kolik zraku je potřeba, od hratelnosti naslepo po nepřehledné obrazovky.
pillar-audio = Sluch
pillar-audio-desc = Kolik sluchu je potřeba, od použití bez zvuku po nutné zvukové signály.
pillar-input = Ovládání
pillar-input-desc = Jak rychlé nebo složité je ovládání a jaká zařízení jsou podporována.
pillar-language = Jazyk
pillar-language-desc = Jak náročný je jazyk a které jazyky jsou obsaženy.

home-scale = Stupnice
tier-0-label = Není potřeba
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Není potřeba pro plný zážitek; bez něj nic nechybí (např. `A0` bez zvuku nebo s plnými titulky, `L0` bez slov).
tier-1-label = Volitelné
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Přidává význam, atmosféru nebo pocit, ale plně funguje i bez něj (např. hudba u `A1`, grafika u `V1`).
tier-low-label = Nízké
tier-low-symbol-sr = Symbol - (spojovník):
tier-low-desc = Velmi mírné nároky: velké rozhraní, klidné tempo nebo krátké, jednoduché popisky.
tier-std-label = Běžné
tier-std-symbol-sr = Prázdné (bez symbolu):
tier-std-desc = Běžné každodenní nároky u softwaru nebo her.
tier-heavy-label = Vysoké
tier-heavy-symbol-sr = Symbol ! (vykřičník):
tier-heavy-desc = Vysoké nároky: přísné časovače, nutné zvukové signály, drobné rozhraní nebo náročný jazyk.
tier-assisted-label = S podporou
tier-assisted-symbol-sr = Symbol * (hvězdička):
tier-assisted-desc = Přidej k jakékoli úrovni, pokud jsou k dispozici vestavěné možnosti přístupnosti.

home-devices-title = Kódy vstupních zařízení
home-devices-note = Spolu = A (`mk`), lomítko = NEBO (`m/t`).
home-lang-codes-title = Kódy jazyků
home-lang-codes-note = Dvoupísmenné kódy jazyků následují za úrovní `L`.
home-lang-code-0 = Žádná slova (bez kódu)
home-lang-code-1-3 = Kódy spojené `/` (např. `Len/de`)
home-lang-code-4-plus = Celkový počet v závorce (např. `L(12)`)

# Input devices
device-m = Myš
device-k = Klávesnice
device-t = Dotyk
device-p = Pero
device-g = Gamepad
device-w = Volant
device-w-full = Závodní volant
device-n = Pohyb
device-b = Tělo
device-c = Kamera
device-v = Hlas
device-s = Spínač
device-s-full = Adaptivní spínač
device-o = Jiné
device-o-full = Jiný vstup

# Tag explainer & parser
explainer-no-tag = Nebyl zadán žádný štítek VAIL
explainer-hint-default = Vlož štítek VAIL za `#` v adrese URL.
explainer-invalid-title = Neplatný štítek VAIL
explainer-expected-format = Očekávaný formát: V[úroveň][*]:A[úroveň][*]:I[úroveň][*][zařízení]:L[úroveň][*][jazyky]
explainer-read-overview = Přečíst přehled VAIL
tag-aria = Štítek VAIL { $tag }

error-empty-tag = Prázdný štítek VAIL.
error-slot-count = Očekávány 4 části oddělené dvojtečkou (V:A:I:L), nalezeno { $count }.
error-invalid-input-tier = Ovládání (I) nemůže použít 0 ani 1; vstup je vždy potřeba.
error-invalid-syntax = Jedna nebo více částí neodpovídá formátu VAIL.

subject = { $categoryType ->
    [g] Tato hra
    [s] Tento software
    [w] Tento web
    [v] Tato služba
    [e] Tento zážitek
   *[t] Tato věc
}
subject-mid = { $categoryType ->
    [g] tato hra
    [s] tento software
    [w] tento web
    [v] tato služba
    [e] tento zážitek
   *[t] tato věc
}

desc-v-0 = { $subject } vůbec nepotřebuje zrak. Nevidomí uživatelé mohou vše používat a bavit se o všem.
desc-v-1 = { $subject } má grafiku, která přidává význam nebo pocit, ale plně funguje i bez zraku.
desc-v-low = { $subject } potřebuje jen základní zrak, s velkými tvary, vysokým kontrastem a jednoduchým rozhraním.
desc-v-std = { $subject } používá běžný zrak pro obvyklé nabídky, texty a vizuální pokyny.
desc-v-heavy = { $subject } má vysoké nároky na zrak, například drobné rozhraní, pokyny jen barvou nebo přeplněné obrazovky.

desc-a-0 = { $subject } vůbec nepotřebuje zvuk. Neslyšící uživatelé mohou vše používat a bavit se o všem.
desc-a-1 = { $subject } má zvuk, který přidává význam nebo pocit, ale plně funguje i bez sluchu.
desc-a-low = { $subject } potřebuje jen základní vnímání zvuku.
desc-a-std = { $subject } používá běžný sluch pro obvyklou řeč a zvukové signály.
desc-a-heavy = { $subject } vyžaduje dobrý sluch, například pro rytmus nebo rozpoznání směru zvuku.

desc-i-low = { $subject } používá klidné, jednoduché akce.
desc-i-std = { $subject } používá běžnou rychlost a každodenní ovládání.
desc-i-heavy = { $subject } vyžaduje rychlé reakce, přísné časovače nebo náročné ovládání.

desc-l-0 = { $subject } neobsahuje nikde žádná slova.
desc-l-1 = { $subject } obsahuje slova, ale funguje jen pomocí ikon a obrázků.
desc-l-low = { $subject } používá jen jednoduchá slova, krátké popisky a jasné pokyny.
desc-l-std = { $subject } používá běžný jazyk pro každodenní nabídky a dialogy.
desc-l-heavy = { $subject } používá náročný jazyk, jako jsou dlouhé texty, slovní hříčky nebo rychlá řeč.

assisted-v = Zahrnuje zrakové možnosti, jako jsou režimy pro barvoslepé nebo změna velikosti rozhraní.
assisted-a = Zahrnuje zvukové možnosti, jako jsou titulky nebo samostatné posuvníky hlasitosti.
assisted-i = Zahrnuje možnosti ovládání, jako je vlastní nastavení kláves nebo pomocné režimy.
assisted-l = Zahrnuje jazykové možnosti, jako jsou písma pro dyslexii nebo srozumitelný jazyk.

extra-accepted-input = Podporovaný vstup: { $methods }.
extra-or = nebo
extra-no-lang = Žádná psaná ani mluvená slova.
extra-lang-count = Podporuje { $count } { $count ->
    [one] jazyk
    [few] jazyky
   *[other] jazyků
}.
extra-lang-list = { $count ->
    [one] Podporovaný jazyk
   *[other] Podporované jazyky
}: { $list }.

# Browse page
search-title = Procházet registr - VAIL
search-empty-title = Nenašly se žádné odpovídající záznamy
search-empty-body = Nemůžeš najít, co hledáš?
search-empty-cta = Přidej to sám
search-inspect-tag = Prohlédnout štítek VAIL
search-pagination = Stránkování
search-prev = Předchozí
search-next = Další
search-page-of = Strana { $current } z { $total }
search-status = Zobrazeno { $shown } z { $total } { $total ->
    [one] záznamu
    [few] záznamů
   *[other] záznamů
}, strana { $current } z { $totalPages }.
search-status-empty = Nenašly se žádné odpovídající záznamy.

# Quiz page
quiz-title = Vytvořit štítek VAIL - VAIL
quiz-step-status = Krok { $current } z { $total }
quiz-cat-heading = Pro co to je?
quiz-cat-game = Hra
quiz-cat-game-desc = Videohra nebo interaktivní hra
quiz-cat-software = Software
quiz-cat-software-desc = Aplikace, nástroj nebo program
quiz-cat-website = Web
quiz-cat-website-desc = Webová stránka nebo e-shop
quiz-cat-service = Služba
quiz-cat-service-desc = Bankovnictví, rezervace, doprava nebo podpora
quiz-cat-experience = Zážitek
quiz-cat-experience-desc = VR/AR, úniková hra nebo muzeum
quiz-cat-thing = Věc
quiz-cat-thing-desc = Zařízení, automat na jízdenky nebo jiná věc

quiz-v-tier-heading = Kolik zraku potřebuje { $subject-mid }?
quiz-v-assisted-heading = Obsahuje { $subject-mid } zrakové možnosti?
quiz-v-assisted-yes-desc = Režimy pro barvoslepé, změna velikosti rozhraní, vysoký kontrast nebo předčítání obrazovky
quiz-v-assisted-no-desc = Žádné vestavěné zrakové možnosti

quiz-a-tier-heading = Kolik sluchu potřebuje { $subject-mid }?
quiz-a-assisted-heading = Obsahuje { $subject-mid } zvukové možnosti?
quiz-a-assisted-yes-desc = Titulky, vizuální zvukové signály nebo samostatné posuvníky hlasitosti
quiz-a-assisted-no-desc = Žádné vestavěné zvukové možnosti

quiz-i-tier-heading = Jak náročné jsou ovládání a tempo { $categoryType ->
    [g] pro tuto hru
    [s] pro tento software
    [w] pro tento web
    [v] pro tuto službu
    [e] pro tento zážitek
   *[t] pro tuto věc
}?
quiz-i-tier-note = Vstup je vždy potřeba, takže `0` a `1` neplatí.
quiz-i-assisted-heading = Obsahuje { $subject-mid } možnosti ovládání?
quiz-i-assisted-yes-desc = Vlastní klávesy, přepínání místo držení, posuvníky rychlosti nebo pomocné režimy
quiz-i-assisted-no-desc = Žádné vestavěné možnosti ovládání
quiz-i-methods-heading = Která vstupní zařízení s tím fungují?
quiz-i-methods-placeholder = např. Myš + Klávesnice, Dotyk
quiz-i-methods-group = Možnost vstupu { $index }
quiz-i-methods-remove = Odebrat možnost vstupu
quiz-i-methods-add = + Přidat další možnost vstupu

quiz-l-tier-heading = Jak složitý je jazyk { $categoryType ->
    [g] v této hře
    [s] v tomto softwaru
    [w] na tomto webu
    [v] v této službě
    [e] v tomto zážitku
   *[t] v této věci
}?
quiz-l-assisted-heading = Obsahuje { $subject-mid } jazykové možnosti?
quiz-l-assisted-yes-desc = Písma pro dyslexii, srozumitelný jazyk nebo průvodce slovy
quiz-l-assisted-no-desc = Žádné vestavěné jazykové možnosti
quiz-l-count-heading = Kolik jazyků má { $subject-mid }?
quiz-l-count-aria = Počet podporovaných jazyků
quiz-l-count-error = Zadej celé číslo od 1 výše.
quiz-l-count-note = Zapisuje se jako `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Který jazyk
   *[other] Které jazyky
} má { $subject-mid }?
quiz-l-search-placeholder = Hledat jazyky (např. Čeština, ja, Španělština)
quiz-l-search-aria = Hledat jazyky
quiz-l-selected-count = Vybráno { $selected } / { $total }
quiz-l-empty = Žádný jazyk neodpovídá "{ $query }".

quiz-yes = Ano
quiz-no = Ne
quiz-result-heading = Tvůj štítek VAIL je připraven
quiz-open-explainer = Otevřít ve vysvětlovači
quiz-snippet-url = Odkaz na vysvětlovač
quiz-snippet-tag = Čistý štítek
quiz-copy = Kopírovat
quiz-copied = Zkopírováno!
quiz-back = Zpět
quiz-start-over = Začít znovu
quiz-continue = Pokračovat
quiz-finish = Dokončit
quiz-add-to-registry = Přidat do registru

# Registry item & trait pages
item-meta-desc = Štítek přístupnosti VAIL pro { $title } ({ $category }): { $vail }.
item-edit-entry = Upravit na GitHubu
item-like-this-g = Podobné hry
item-like-this-s = Podobný software
item-like-this-w = Podobné weby
item-like-this-v = Podobné služby
item-like-this-e = Podobné zážitky
item-like-this-t = Podobné věci

trait-across-categories = Napříč kategoriemi ({ $count })
trait-no-vision = Zrak není potřeba
trait-optional-vision = Volitelný zrak
trait-low-vision = Nízké nároky na zrak
trait-assisted-vision = Zrakové možnosti
trait-heavy-vision = Vysoké nároky na zrak
trait-no-audio = Sluch není potřeba
trait-optional-audio = Volitelný sluch
trait-low-audio = Nízké nároky na sluch
trait-assisted-audio = Zvukové možnosti
trait-heavy-audio = Vysoké nároky na sluch
trait-low-input = Jednoduché ovládání
trait-assisted-input = Možnosti ovládání
trait-heavy-input = Náročné ovládání
trait-no-language = Bez jazyka
trait-optional-language = Volitelný jazyk
trait-low-language = Jednoduchý jazyk
trait-assisted-language = Jazykové možnosti
trait-heavy-language = Náročný jazyk

# Submit page
submit-title = Přidat do registru
submit-lead = Přidej řádek do registry.csv na GitHubu a otevři pull request.
submit-open-github = Upravit registry.csv na GitHubu
