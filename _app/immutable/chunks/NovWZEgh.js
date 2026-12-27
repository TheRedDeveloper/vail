var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Prejsť na hlavný obsah\r
nav-primary = Hlavná navigácia\r
nav-create = Vytvoriť\r
nav-create-aria = Vytvoriť značku VAIL\r
nav-search = Prehliadať\r
nav-search-aria = Prehliadať register\r
nav-search-placeholder = Hľadať podľa názvu alebo značky VAIL (napr. Celeste, L0, I!*)\r
nav-a11y-aria = Možnosti zobrazenia a čítania\r
nav-lang-aria = Jazyk: { $name }\r
opens-new-tab = (otvorí sa na novej karte)\r
\r
# Accessibility menu\r
a11y-menu-title = Zobrazenie a čítanie\r
a11y-theme-label = Motív\r
a11y-theme-dark = Tmavý\r
a11y-theme-light = Svetlý\r
a11y-theme-high-contrast = Vysoký kontrast\r
a11y-scale-label = Veľkosť textu\r
a11y-font-label = Písmo na čítanie\r
a11y-font-default = Predvolené\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Obnoviť predvolené\r
\r
# Language menu\r
lang-menu-title = Jazyk\r
lang-search-placeholder = Hľadať jazyky...\r
lang-search-aria = Hľadať jazyky rozhrania\r
lang-empty = Žiadne zodpovedajúce jazyky\r
\r
# Home page\r
site-description = VAIL je krátka, ľahko čitateľná značka prístupnosti pre hry, softvér a interaktívne veci.\r
home-lead = Krátka značka prístupnosti pre hry, softvér a interaktívne veci. Značka VAIL ukazuje, čo niečo vyžaduje od tvojho zraku, sluchu, ovládania a jazyka.\r
home-example = Príklad:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klikni a zisti, čo znamená, alebo\r
home-example-aria = Preskúmať ukážkovú značku VAIL { $tag }\r
home-browse-tags = prehliadaj značky\r
home-create-own = vytvor vlastnú\r
\r
home-demands = Nároky\r
pillar-vision = Zrak\r
pillar-vision-desc = Koľko zraku je potrebné, od hrania bez zraku až po preplnené obrazovky.\r
pillar-audio = Sluch\r
pillar-audio-desc = Koľko sluchu je potrebné, od používania bez zvuku až po nutné zvukové signály.\r
pillar-input = Ovládanie\r
pillar-input-desc = Aké rýchle alebo zložité je ovládanie a ktoré zariadenia sú podporované.\r
pillar-language = Jazyk\r
pillar-language-desc = Aký zložitý je jazyk a ktoré jazyky sú zahrnuté.\r
\r
home-scale = Stupnica\r
tier-0-label = Nepotrebné\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Nepotrebné pre plný zážitok; bez toho sa nič nestratí (napr. \`A0\` bez zvuku alebo s úplnými titulkami, \`L0\` bez slov).\r
tier-1-label = Voliteľné\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Pridáva význam, atmosféru alebo pocit, ale funguje naplno aj bez toho (napr. hudba v \`A1\`, grafika vo \`V1\`).\r
tier-low-label = Nízke\r
tier-low-symbol-sr = Symbol - (spojovník):\r
tier-low-desc = Veľmi malé nároky: veľké rozhranie, pokojné tempo alebo krátke, jednoduché popisy.\r
tier-std-label = Štandardné\r
tier-std-symbol-sr = Prázdne (bez symbolu):\r
tier-std-desc = Bežné každodenné očakávania pre softvér alebo hry.\r
tier-heavy-label = Vysoké\r
tier-heavy-symbol-sr = Symbol ! (výkričník):\r
tier-heavy-desc = Vysoké nároky: prísne časové limity, povinné zvukové signály, drobné rozhranie alebo náročný jazyk.\r
tier-assisted-label = S podporou\r
tier-assisted-symbol-sr = Symbol * (hviezdička):\r
tier-assisted-desc = Pridaj ku ktorejkoľvek úrovni, ak sú súčasťou vstavané možnosti prístupnosti.\r
\r
home-devices-title = Kódy vstupných zariadení\r
home-devices-note = Spolu = A (\`mk\`), lomka = ALEBO (\`m/t\`).\r
home-lang-codes-title = Kódy jazykov\r
home-lang-codes-note = Dvojpísmenové kódy jazykov nasledujú za úrovňou \`L\`.\r
home-lang-code-0 = Žiadne slová (bez kódu)\r
home-lang-code-1-3 = Kódy spojené \`/\` (napr. \`Len/de\`)\r
home-lang-code-4-plus = Celkový počet v zátvorkách (napr. \`L(12)\`)\r
\r
# Input devices\r
device-m = Myš\r
device-k = Klávesnica\r
device-t = Dotyk\r
device-p = Pero\r
device-g = Ovládač\r
device-w = Volant\r
device-w-full = Pretekársky volant\r
device-n = Pohyb\r
device-b = Telo\r
device-c = Kamera\r
device-v = Hlas\r
device-s = Spínač\r
device-s-full = Adaptívny spínač\r
device-o = Iné\r
device-o-full = Iný vstup\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nebola zadaná žiadna značka VAIL\r
explainer-hint-default = Zadaj značku VAIL za \`#\` v adrese URL.\r
explainer-invalid-title = Neplatná značka VAIL\r
explainer-expected-format = Očakávaný formát: V[úroveň][*]:A[úroveň][*]:I[úroveň][*][zariadenia]:L[úroveň][*][jazyky]\r
explainer-read-overview = Prečítať prehľad VAIL\r
tag-aria = Značka VAIL { $tag }\r
\r
error-empty-tag = Prázdna značka VAIL.\r
error-slot-count = Očakávali sa 4 časti oddelené dvojbodkami (V:A:I:L), našli sa { $count }.\r
error-invalid-input-tier = Ovládanie (I) nemôže používať 0 ani 1; vstup je vždy potrebný.\r
error-invalid-syntax = Jedna alebo viac častí nezodpovedá formátu VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Táto hra\r
    [s] Tento softvér\r
    [w] Táto webstránka\r
    [v] Táto služba\r
    [e] Tento zážitok\r
   *[t] Táto vec\r
}\r
subject-mid = { $categoryType ->\r
    [g] táto hra\r
    [s] tento softvér\r
    [w] táto webstránka\r
    [v] táto služba\r
    [e] tento zážitok\r
   *[t] táto vec\r
}\r
\r
desc-v-0 = { $subject } nepotrebuje zrak vôbec. Nevidiaci používatelia môžu všetko používať a rozprávať sa o tom.\r
desc-v-1 = { $subject } má grafiku, ktorá pridáva význam alebo pocit, ale funguje naplno aj bez zraku.\r
desc-v-low = { $subject } potrebuje len základný zrak, s veľkými tvarmi, vysokým kontrastom a jednoduchým rozhraním.\r
desc-v-std = { $subject } využíva bežný zrak na zvyčajné ponuky, texty a vizuálne signály.\r
desc-v-heavy = { $subject } má vysoké nároky na zrak, ako veľmi malé rozhranie, signály len farbou alebo preplnené obrazovky.\r
\r
desc-a-0 = { $subject } nepotrebuje zvuk vôbec. Nepočujúci používatelia môžu všetko používať a rozprávať sa o tom.\r
desc-a-1 = { $subject } má zvuk, ktorý pridáva význam alebo pocit, ale funguje naplno aj bez sluchu.\r
desc-a-low = { $subject } potrebuje len základné vnímanie zvuku.\r
desc-a-std = { $subject } využíva bežný sluch na zvyčajnú reč a zvukové signály.\r
desc-a-heavy = { $subject } vyžaduje dobrý sluch, napríklad na rytmus alebo určovanie smeru zvuku.\r
\r
desc-i-low = { $subject } využíva pokojné, jednoduché činnosti.\r
desc-i-std = { $subject } využíva bežné tempo a každodenné ovládanie.\r
desc-i-heavy = { $subject } vyžaduje rýchle reakcie, prísne časové limity alebo náročné ovládanie.\r
\r
desc-l-0 = { $subject } neobsahuje nikde žiadne slová.\r
desc-l-1 = { $subject } obsahuje slová, ale funguje len pomocou ikon a obrázkov.\r
desc-l-low = { $subject } používa len jednoduché slová, krátke popisy a jasné pokyny.\r
desc-l-std = { $subject } používa bežný jazyk pre každodenné ponuky a dialógy.\r
desc-l-heavy = { $subject } používa náročný jazyk, ako dlhé texty, slovné hračky alebo rýchlu reč.\r
\r
assisted-v = Zahŕňa možnosti zraku, ako režimy pre farboslepých alebo zväčšiteľné rozhranie.\r
assisted-a = Zahŕňa možnosti zvuku, ako titulky alebo samostatné posuvníky hlasitosti.\r
assisted-i = Zahŕňa možnosti ovládania, ako vlastné klávesy alebo asistenčné režimy.\r
assisted-l = Zahŕňa jazykové možnosti, ako písma pre dyslektikov alebo jednoduchý jazyk.\r
\r
extra-accepted-input = Podporovaný vstup: { $methods }.\r
extra-or = alebo\r
extra-no-lang = Žiadne písané ani hovorené slová.\r
extra-lang-count = Podporuje { $count } { $count ->\r
    [one] jazyk\r
    [few] jazyky\r
    [many] jazyka\r
   *[other] jazykov\r
}.\r
extra-lang-list = { $count ->\r
    [one] Podporovaný jazyk\r
   *[other] Podporované jazyky\r
}: { $list }.\r
\r
# Browse page\r
search-title = Prehliadať register - VAIL\r
search-empty-title = Nenašli sa žiadne zodpovedajúce položky\r
search-empty-body = Nevieš nájsť, čo hľadáš?\r
search-empty-cta = Pridaj to sám\r
search-inspect-tag = Preskúmať značku VAIL\r
search-pagination = Stránkovanie\r
search-prev = Predošlá\r
search-next = Ďalšia\r
search-page-of = Strana { $current } z { $total }\r
search-status = Zobrazuje sa { $shown } z { $total } { $total ->\r
    [one] položky\r
    [few] položiek\r
    [many] položky\r
   *[other] položiek\r
}, strana { $current } z { $totalPages }.\r
search-status-empty = Nenašli sa žiadne zodpovedajúce položky.\r
\r
# Quiz page\r
quiz-title = Vytvoriť značku VAIL - VAIL\r
quiz-step-status = Krok { $current } z { $total }\r
quiz-cat-heading = Pre čo je to?\r
quiz-cat-game = Hra\r
quiz-cat-game-desc = Videohra alebo interaktívna hra\r
quiz-cat-software = Softvér\r
quiz-cat-software-desc = Aplikácia, nástroj alebo program\r
quiz-cat-website = Webstránka\r
quiz-cat-website-desc = Webová stránka alebo internetový obchod\r
quiz-cat-service = Služba\r
quiz-cat-service-desc = Bankovníctvo, rezervácie, cestovanie alebo podpora\r
quiz-cat-experience = Zážitok\r
quiz-cat-experience-desc = VR/AR, úniková hra alebo múzeum\r
quiz-cat-thing = Vec\r
quiz-cat-thing-desc = Zariadenie, automat na lístky alebo iná vec\r
\r
quiz-v-tier-heading = Koľko zraku potrebuje { $subject-mid }?\r
quiz-v-assisted-heading = Zahŕňa { $subject-mid } možnosti zraku?\r
quiz-v-assisted-yes-desc = Režimy pre farboslepých, zväčšiteľné rozhranie, vysoký kontrast alebo čítanie obrazovky\r
quiz-v-assisted-no-desc = Žiadne vstavané možnosti zraku\r
\r
quiz-a-tier-heading = Koľko sluchu potrebuje { $subject-mid }?\r
quiz-a-assisted-heading = Zahŕňa { $subject-mid } možnosti zvuku?\r
quiz-a-assisted-yes-desc = Titulky, vizuálne zvukové signály alebo samostatné posuvníky hlasitosti\r
quiz-a-assisted-no-desc = Žiadne vstavané možnosti zvuku\r
\r
quiz-i-tier-heading = Aké náročné sú ovládanie a načasovanie { $categoryType ->\r
    [g] v tejto hre\r
    [s] v tomto softvéri\r
    [w] na tejto webstránke\r
    [v] v tejto službe\r
    [e] v tomto zážitku\r
   *[t] v tejto veci\r
}?\r
quiz-i-tier-note = Vstup je vždy potrebný, preto \`0\` a \`1\` neplatia.\r
quiz-i-assisted-heading = Zahŕňa { $subject-mid } možnosti ovládania?\r
quiz-i-assisted-yes-desc = Vlastné klávesy, prepínanie namiesto držania, posuvníky rýchlosti alebo asistenčné režimy\r
quiz-i-assisted-no-desc = Žiadne vstavané možnosti ovládania\r
quiz-i-methods-heading = Ktoré vstupné zariadenia s tým fungujú?\r
quiz-i-methods-placeholder = napr. Myš + Klávesnica, Dotyk\r
quiz-i-methods-group = Možnosť vstupu { $index }\r
quiz-i-methods-remove = Odstrániť možnosť vstupu\r
quiz-i-methods-add = + Pridať ďalšiu možnosť vstupu\r
\r
quiz-l-tier-heading = Aký zložitý je jazyk { $categoryType ->\r
    [g] v tejto hre\r
    [s] v tomto softvéri\r
    [w] na tejto webstránke\r
    [v] v tejto službe\r
    [e] v tomto zážitku\r
   *[t] v tejto veci\r
}?\r
quiz-l-assisted-heading = Zahŕňa { $subject-mid } jazykové možnosti?\r
quiz-l-assisted-yes-desc = Písma pre dyslektikov, jednoduchý jazyk alebo vysvetlivky slov\r
quiz-l-assisted-no-desc = Žiadne vstavané jazykové možnosti\r
quiz-l-count-heading = Koľko jazykov má { $subject-mid }?\r
quiz-l-count-aria = Počet podporovaných jazykov\r
quiz-l-count-error = Zadaj celé číslo 1 alebo väčšie.\r
quiz-l-count-note = Zapisuje sa ako \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Aký jazyk\r
   *[other] Aké jazyky\r
} má { $subject-mid }?\r
quiz-l-search-placeholder = Hľadať jazyky (napr. Slovenčina, ja, Španielčina)\r
quiz-l-search-aria = Hľadať jazyky\r
quiz-l-selected-count = Vybrané { $selected } / { $total }\r
quiz-l-empty = Žiadny jazyk nezodpovedá „{ $query }“.\r
\r
quiz-yes = Áno\r
quiz-no = Nie\r
quiz-result-heading = Tvoja značka VAIL je pripravená\r
quiz-open-explainer = Otvoriť vo vysvetľovači\r
quiz-snippet-url = Odkaz na vysvetľovač\r
quiz-snippet-tag = Samotná značka\r
quiz-copy = Kopírovať\r
quiz-copied = Skopírované!\r
quiz-back = Späť\r
quiz-start-over = Začať odznova\r
quiz-continue = Pokračovať\r
quiz-finish = Dokončiť\r
quiz-add-to-registry = Pridať do registra\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) – značka prístupnosti VAIL: { $vail }.\r
item-edit-entry = Upraviť na GitHube\r
item-like-this-g = Podobné hry\r
item-like-this-s = Podobný softvér\r
item-like-this-w = Podobné webstránky\r
item-like-this-v = Podobné služby\r
item-like-this-e = Podobné zážitky\r
item-like-this-t = Podobné veci\r
\r
trait-across-categories = Naprieč kategóriami ({ $count })\r
trait-no-vision = Zrak nie je potrebný\r
trait-optional-vision = Voliteľný zrak\r
trait-low-vision = Nízke nároky na zrak\r
trait-assisted-vision = Možnosti zraku\r
trait-heavy-vision = Vysoké nároky na zrak\r
trait-no-audio = Sluch nie je potrebný\r
trait-optional-audio = Voliteľný sluch\r
trait-low-audio = Nízke nároky na sluch\r
trait-assisted-audio = Možnosti zvuku\r
trait-heavy-audio = Vysoké nároky na sluch\r
trait-low-input = Nízke nároky na ovládanie\r
trait-assisted-input = Možnosti ovládania\r
trait-heavy-input = Vysoké nároky na ovládanie\r
trait-no-language = Bez jazyka\r
trait-optional-language = Voliteľný jazyk\r
trait-low-language = Základný jazyk\r
trait-assisted-language = Jazykové možnosti\r
trait-heavy-language = Vysoké nároky na jazyk\r
\r
# Submit page\r
submit-title = Pridať do registra\r
submit-lead = Pridaj riadok do registry.csv na GitHube a otvor pull request.\r
submit-open-github = Upraviť registry.csv na GitHube\r
`;export{e as default};