# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Prejsť na hlavný obsah
nav-primary = Hlavná navigácia
nav-create = Vytvoriť
nav-create-aria = Vytvoriť značku VAIL
nav-search = Prehliadať
nav-search-aria = Prehliadať register
nav-search-placeholder = Hľadať podľa názvu alebo značky VAIL (napr. Celeste, L0, I!*)
nav-a11y-aria = Možnosti zobrazenia a čítania
nav-lang-aria = Jazyk: { $name }
opens-new-tab = (otvorí sa na novej karte)

# Accessibility menu
a11y-menu-title = Zobrazenie a čítanie
a11y-theme-label = Motív
a11y-theme-dark = Tmavý
a11y-theme-light = Svetlý
a11y-theme-high-contrast = Vysoký kontrast
a11y-scale-label = Veľkosť textu
a11y-font-label = Písmo na čítanie
a11y-font-default = Predvolené
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Obnoviť predvolené

# Language menu
lang-menu-title = Jazyk
lang-search-placeholder = Hľadať jazyky...
lang-search-aria = Hľadať jazyky rozhrania
lang-empty = Žiadne zodpovedajúce jazyky

# Home page
site-description = VAIL je krátka, ľahko čitateľná značka prístupnosti pre hry, softvér a interaktívne veci.
home-lead = Krátka značka prístupnosti pre hry, softvér a interaktívne veci. Značka VAIL ukazuje, čo niečo vyžaduje od tvojho zraku, sluchu, ovládania a jazyka.
home-example = Príklad:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klikni a zisti, čo znamená, alebo
home-example-aria = Preskúmať ukážkovú značku VAIL { $tag }
home-browse-tags = prehliadaj značky
home-create-own = vytvor vlastnú

home-demands = Nároky
pillar-vision = Zrak
pillar-vision-desc = Koľko zraku je potrebné, od hrania bez zraku až po preplnené obrazovky.
pillar-audio = Sluch
pillar-audio-desc = Koľko sluchu je potrebné, od používania bez zvuku až po nutné zvukové signály.
pillar-input = Ovládanie
pillar-input-desc = Aké rýchle alebo zložité je ovládanie a ktoré zariadenia sú podporované.
pillar-language = Jazyk
pillar-language-desc = Aký zložitý je jazyk a ktoré jazyky sú zahrnuté.

home-scale = Stupnica
tier-0-label = Nepotrebné
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Nepotrebné pre plný zážitok; bez toho sa nič nestratí (napr. `A0` bez zvuku alebo s úplnými titulkami, `L0` bez slov).
tier-1-label = Voliteľné
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Pridáva význam, atmosféru alebo pocit, ale funguje naplno aj bez toho (napr. hudba v `A1`, grafika vo `V1`).
tier-low-label = Nízke
tier-low-symbol-sr = Symbol - (spojovník):
tier-low-desc = Veľmi malé nároky: veľké rozhranie, pokojné tempo alebo krátke, jednoduché popisy.
tier-std-label = Štandardné
tier-std-symbol-sr = Prázdne (bez symbolu):
tier-std-desc = Bežné každodenné očakávania pre softvér alebo hry.
tier-heavy-label = Vysoké
tier-heavy-symbol-sr = Symbol ! (výkričník):
tier-heavy-desc = Vysoké nároky: prísne časové limity, povinné zvukové signály, drobné rozhranie alebo náročný jazyk.
tier-assisted-label = S podporou
tier-assisted-symbol-sr = Symbol * (hviezdička):
tier-assisted-desc = Pridaj ku ktorejkoľvek úrovni, ak sú súčasťou vstavané možnosti prístupnosti.

home-devices-title = Kódy vstupných zariadení
home-devices-note = Spolu = A (`mk`), lomka = ALEBO (`m/t`).
home-lang-codes-title = Kódy jazykov
home-lang-codes-note = Dvojpísmenové kódy jazykov nasledujú za úrovňou `L`.
home-lang-code-0 = Žiadne slová (bez kódu)
home-lang-code-1-3 = Kódy spojené `/` (napr. `Len/de`)
home-lang-code-4-plus = Celkový počet v zátvorkách (napr. `L(12)`)

# Input devices
device-m = Myš
device-k = Klávesnica
device-t = Dotyk
device-p = Pero
device-g = Ovládač
device-w = Volant
device-w-full = Pretekársky volant
device-n = Pohyb
device-b = Telo
device-c = Kamera
device-v = Hlas
device-s = Spínač
device-s-full = Adaptívny spínač
device-o = Iné
device-o-full = Iný vstup

# Tag explainer & parser
explainer-no-tag = Nebola zadaná žiadna značka VAIL
explainer-hint-default = Zadaj značku VAIL za `#` v adrese URL.
explainer-invalid-title = Neplatná značka VAIL
explainer-expected-format = Očakávaný formát: V[úroveň][*]:A[úroveň][*]:I[úroveň][*][zariadenia]:L[úroveň][*][jazyky]
explainer-read-overview = Prečítať prehľad VAIL
tag-aria = Značka VAIL { $tag }

error-empty-tag = Prázdna značka VAIL.
error-slot-count = Očakávali sa 4 časti oddelené dvojbodkami (V:A:I:L), našli sa { $count }.
error-invalid-input-tier = Ovládanie (I) nemôže používať 0 ani 1; vstup je vždy potrebný.
error-invalid-syntax = Jedna alebo viac častí nezodpovedá formátu VAIL.

subject = { $categoryType ->
    [g] Táto hra
    [s] Tento softvér
    [w] Táto webstránka
    [v] Táto služba
    [e] Tento zážitok
   *[t] Táto vec
}
subject-mid = { $categoryType ->
    [g] táto hra
    [s] tento softvér
    [w] táto webstránka
    [v] táto služba
    [e] tento zážitok
   *[t] táto vec
}

desc-v-0 = { $subject } nepotrebuje zrak vôbec. Nevidiaci používatelia môžu všetko používať a rozprávať sa o tom.
desc-v-1 = { $subject } má grafiku, ktorá pridáva význam alebo pocit, ale funguje naplno aj bez zraku.
desc-v-low = { $subject } potrebuje len základný zrak, s veľkými tvarmi, vysokým kontrastom a jednoduchým rozhraním.
desc-v-std = { $subject } využíva bežný zrak na zvyčajné ponuky, texty a vizuálne signály.
desc-v-heavy = { $subject } má vysoké nároky na zrak, ako veľmi malé rozhranie, signály len farbou alebo preplnené obrazovky.

desc-a-0 = { $subject } nepotrebuje zvuk vôbec. Nepočujúci používatelia môžu všetko používať a rozprávať sa o tom.
desc-a-1 = { $subject } má zvuk, ktorý pridáva význam alebo pocit, ale funguje naplno aj bez sluchu.
desc-a-low = { $subject } potrebuje len základné vnímanie zvuku.
desc-a-std = { $subject } využíva bežný sluch na zvyčajnú reč a zvukové signály.
desc-a-heavy = { $subject } vyžaduje dobrý sluch, napríklad na rytmus alebo určovanie smeru zvuku.

desc-i-low = { $subject } využíva pokojné, jednoduché činnosti.
desc-i-std = { $subject } využíva bežné tempo a každodenné ovládanie.
desc-i-heavy = { $subject } vyžaduje rýchle reakcie, prísne časové limity alebo náročné ovládanie.

desc-l-0 = { $subject } neobsahuje nikde žiadne slová.
desc-l-1 = { $subject } obsahuje slová, ale funguje len pomocou ikon a obrázkov.
desc-l-low = { $subject } používa len jednoduché slová, krátke popisy a jasné pokyny.
desc-l-std = { $subject } používa bežný jazyk pre každodenné ponuky a dialógy.
desc-l-heavy = { $subject } používa náročný jazyk, ako dlhé texty, slovné hračky alebo rýchlu reč.

assisted-v = Zahŕňa možnosti zraku, ako režimy pre farboslepých alebo zväčšiteľné rozhranie.
assisted-a = Zahŕňa možnosti zvuku, ako titulky alebo samostatné posuvníky hlasitosti.
assisted-i = Zahŕňa možnosti ovládania, ako vlastné klávesy alebo asistenčné režimy.
assisted-l = Zahŕňa jazykové možnosti, ako písma pre dyslektikov alebo jednoduchý jazyk.

extra-accepted-input = Podporovaný vstup: { $methods }.
extra-or = alebo
extra-no-lang = Žiadne písané ani hovorené slová.
extra-lang-count = Podporuje { $count } { $count ->
    [one] jazyk
    [few] jazyky
    [many] jazyka
   *[other] jazykov
}.
extra-lang-list = { $count ->
    [one] Podporovaný jazyk
   *[other] Podporované jazyky
}: { $list }.

# Browse page
search-title = Prehliadať register - VAIL
search-empty-title = Nenašli sa žiadne zodpovedajúce položky
search-empty-body = Nevieš nájsť, čo hľadáš?
search-empty-cta = Pridaj to sám
search-inspect-tag = Preskúmať značku VAIL
search-pagination = Stránkovanie
search-prev = Predošlá
search-next = Ďalšia
search-page-of = Strana { $current } z { $total }
search-status = Zobrazuje sa { $shown } z { $total } { $total ->
    [one] položky
    [few] položiek
    [many] položky
   *[other] položiek
}, strana { $current } z { $totalPages }.
search-status-empty = Nenašli sa žiadne zodpovedajúce položky.

# Quiz page
quiz-title = Vytvoriť značku VAIL - VAIL
quiz-step-status = Krok { $current } z { $total }
quiz-cat-heading = Pre čo je to?
quiz-cat-game = Hra
quiz-cat-game-desc = Videohra alebo interaktívna hra
quiz-cat-software = Softvér
quiz-cat-software-desc = Aplikácia, nástroj alebo program
quiz-cat-website = Webstránka
quiz-cat-website-desc = Webová stránka alebo internetový obchod
quiz-cat-service = Služba
quiz-cat-service-desc = Bankovníctvo, rezervácie, cestovanie alebo podpora
quiz-cat-experience = Zážitok
quiz-cat-experience-desc = VR/AR, úniková hra alebo múzeum
quiz-cat-thing = Vec
quiz-cat-thing-desc = Zariadenie, automat na lístky alebo iná vec

quiz-v-tier-heading = Koľko zraku potrebuje { $subject-mid }?
quiz-v-assisted-heading = Zahŕňa { $subject-mid } možnosti zraku?
quiz-v-assisted-yes-desc = Režimy pre farboslepých, zväčšiteľné rozhranie, vysoký kontrast alebo čítanie obrazovky
quiz-v-assisted-no-desc = Žiadne vstavané možnosti zraku

quiz-a-tier-heading = Koľko sluchu potrebuje { $subject-mid }?
quiz-a-assisted-heading = Zahŕňa { $subject-mid } možnosti zvuku?
quiz-a-assisted-yes-desc = Titulky, vizuálne zvukové signály alebo samostatné posuvníky hlasitosti
quiz-a-assisted-no-desc = Žiadne vstavané možnosti zvuku

quiz-i-tier-heading = Aké náročné sú ovládanie a načasovanie { $categoryType ->
    [g] v tejto hre
    [s] v tomto softvéri
    [w] na tejto webstránke
    [v] v tejto službe
    [e] v tomto zážitku
   *[t] v tejto veci
}?
quiz-i-tier-note = Vstup je vždy potrebný, preto `0` a `1` neplatia.
quiz-i-assisted-heading = Zahŕňa { $subject-mid } možnosti ovládania?
quiz-i-assisted-yes-desc = Vlastné klávesy, prepínanie namiesto držania, posuvníky rýchlosti alebo asistenčné režimy
quiz-i-assisted-no-desc = Žiadne vstavané možnosti ovládania
quiz-i-methods-heading = Ktoré vstupné zariadenia s tým fungujú?
quiz-i-methods-placeholder = napr. Myš + Klávesnica, Dotyk
quiz-i-methods-group = Možnosť vstupu { $index }
quiz-i-methods-remove = Odstrániť možnosť vstupu
quiz-i-methods-add = + Pridať ďalšiu možnosť vstupu

quiz-l-tier-heading = Aký zložitý je jazyk { $categoryType ->
    [g] v tejto hre
    [s] v tomto softvéri
    [w] na tejto webstránke
    [v] v tejto službe
    [e] v tomto zážitku
   *[t] v tejto veci
}?
quiz-l-assisted-heading = Zahŕňa { $subject-mid } jazykové možnosti?
quiz-l-assisted-yes-desc = Písma pre dyslektikov, jednoduchý jazyk alebo vysvetlivky slov
quiz-l-assisted-no-desc = Žiadne vstavané jazykové možnosti
quiz-l-count-heading = Koľko jazykov má { $subject-mid }?
quiz-l-count-aria = Počet podporovaných jazykov
quiz-l-count-error = Zadaj celé číslo 1 alebo väčšie.
quiz-l-count-note = Zapisuje sa ako `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Aký jazyk
   *[other] Aké jazyky
} má { $subject-mid }?
quiz-l-search-placeholder = Hľadať jazyky (napr. Slovenčina, ja, Španielčina)
quiz-l-search-aria = Hľadať jazyky
quiz-l-selected-count = Vybrané { $selected } / { $total }
quiz-l-empty = Žiadny jazyk nezodpovedá „{ $query }“.

quiz-yes = Áno
quiz-no = Nie
quiz-result-heading = Tvoja značka VAIL je pripravená
quiz-open-explainer = Otvoriť vo vysvetľovači
quiz-snippet-url = Odkaz na vysvetľovač
quiz-snippet-tag = Samotná značka
quiz-copy = Kopírovať
quiz-copied = Skopírované!
quiz-back = Späť
quiz-start-over = Začať odznova
quiz-continue = Pokračovať
quiz-finish = Dokončiť
quiz-add-to-registry = Pridať do registra

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) – značka prístupnosti VAIL: { $vail }.
item-edit-entry = Upraviť na GitHube
item-like-this-g = Podobné hry
item-like-this-s = Podobný softvér
item-like-this-w = Podobné webstránky
item-like-this-v = Podobné služby
item-like-this-e = Podobné zážitky
item-like-this-t = Podobné veci

trait-across-categories = Naprieč kategóriami ({ $count })
trait-no-vision = Zrak nie je potrebný
trait-optional-vision = Voliteľný zrak
trait-low-vision = Nízke nároky na zrak
trait-assisted-vision = Možnosti zraku
trait-heavy-vision = Vysoké nároky na zrak
trait-no-audio = Sluch nie je potrebný
trait-optional-audio = Voliteľný sluch
trait-low-audio = Nízke nároky na sluch
trait-assisted-audio = Možnosti zvuku
trait-heavy-audio = Vysoké nároky na sluch
trait-low-input = Nízke nároky na ovládanie
trait-assisted-input = Možnosti ovládania
trait-heavy-input = Vysoké nároky na ovládanie
trait-no-language = Bez jazyka
trait-optional-language = Voliteľný jazyk
trait-low-language = Základný jazyk
trait-assisted-language = Jazykové možnosti
trait-heavy-language = Vysoké nároky na jazyk

# Submit page
submit-title = Pridať do registra
submit-lead = Pridaj riadok do registry.csv na GitHube a otvor pull request.
submit-open-github = Upraviť registry.csv na GitHube
