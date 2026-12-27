var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Hoppa till huvudinnehållet\r
nav-primary = Huvudnavigering\r
nav-create = Skapa\r
nav-create-aria = Skapa VAIL-tagg\r
nav-search = Bläddra\r
nav-search-aria = Bläddra i registret\r
nav-search-placeholder = Sök på titel eller VAIL-tagg (t.ex. Celeste, L0, I!*)\r
nav-a11y-aria = Visnings- och läsalternativ\r
nav-lang-aria = Språk: { $name }\r
opens-new-tab = (öppnas i en ny flik)\r
\r
# Accessibility menu\r
a11y-menu-title = Visning och läsning\r
a11y-theme-label = Tema\r
a11y-theme-dark = Mörkt\r
a11y-theme-light = Ljust\r
a11y-theme-high-contrast = Hög kontrast\r
a11y-scale-label = Textstorlek\r
a11y-font-label = Lästypsnitt\r
a11y-font-default = Standard\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Återställ till standard\r
\r
# Language menu\r
lang-menu-title = Språk\r
lang-search-placeholder = Sök språk...\r
lang-search-aria = Sök gränssnittsspråk\r
lang-empty = Inga matchande språk\r
\r
# Home page\r
site-description = VAIL är en kort, lättläst tillgänglighetstagg för spel, programvara och interaktiva saker.\r
home-lead = En kort tillgänglighetstagg för spel, programvara och interaktiva saker. En VAIL-tagg visar vad något kräver av din syn, hörsel, fysiska inmatning och språk.\r
home-example = Exempel:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klicka för att se vad den betyder eller\r
home-example-aria = Granska exempel på VAIL-taggen { $tag }\r
home-browse-tags = bläddra bland taggar\r
home-create-own = skapa din egen\r
\r
home-demands = Krav\r
pillar-vision = Syn\r
pillar-vision-desc = Hur mycket syn som behövs, från spelbart utan syn till plottriga skärmar.\r
pillar-audio = Hörsel\r
pillar-audio-desc = Hur mycket hörsel som behövs, från ljudlöst till nödvändiga ljudsignaler.\r
pillar-input = Inmatning\r
pillar-input-desc = Hur snabba eller komplicerade kontrollerna är, plus enheter som stöds.\r
pillar-language = Språk\r
pillar-language-desc = Hur svårt språket är och vilka språk som ingår.\r
\r
home-scale = Skala\r
tier-0-label = Behövs inte\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Behövs inte för hela upplevelsen; inget går förlorat utan det (t.ex. \`A0\` ljudlöst eller helt textat, \`L0\` utan ord).\r
tier-1-label = Valfritt\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Tillför mening, stämning eller känsla, men fungerar helt utan det (t.ex. musik i \`A1\`, grafik i \`V1\`).\r
tier-low-label = Låg\r
tier-low-symbol-sr = Symbol - (bindestreck):\r
tier-low-desc = Mycket litet behov: stort gränssnitt, lugnt tempo eller korta, enkla etiketter.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Tom (ingen symbol):\r
tier-std-desc = Normala vardagsförväntningar för programvara eller spel.\r
tier-heavy-label = Hög\r
tier-heavy-symbol-sr = Symbol ! (utropstecken):\r
tier-heavy-desc = Högt krav: snäva tidsgränser, nödvändiga ljudsignaler, pyttelitet gränssnitt eller tungt språk.\r
tier-assisted-label = Assisterad\r
tier-assisted-symbol-sr = Symbol * (asterisk):\r
tier-assisted-desc = Lägg till på valfri nivå när inbyggda tillgänglighetsalternativ ingår.\r
\r
home-devices-title = Koder för inmatningsenheter\r
home-devices-note = Tillsammans = OCH (\`mk\`), snedstreck = ELLER (\`m/t\`).\r
home-lang-codes-title = Språkkoder\r
home-lang-codes-note = Språkkoder med två bokstäver följer efter \`L\`-nivån.\r
home-lang-code-0 = Inga ord (ingen kod)\r
home-lang-code-1-3 = Koder förenade med \`/\` (t.ex. \`Len/de\`)\r
home-lang-code-4-plus = Totalt antal inom parentes (t.ex. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mus\r
device-k = Tangentbord\r
device-t = Tryck\r
device-p = Penna\r
device-g = Handkontroll\r
device-w = Ratt\r
device-w-full = Racingratt\r
device-n = Rörelse\r
device-b = Kropp\r
device-c = Kamera\r
device-v = Röst\r
device-s = Strömbrytare\r
device-s-full = Anpassad strömbrytare\r
device-o = Annat\r
device-o-full = Annan inmatning\r
\r
# Tag explainer & parser\r
explainer-no-tag = Ingen VAIL-tagg angiven\r
explainer-hint-default = Lägg till VAIL-taggen efter \`#\` i webbadressen.\r
explainer-invalid-title = Ogiltig VAIL-tagg\r
explainer-expected-format = Förväntat format: V[nivå][*]:A[nivå][*]:I[nivå][*][enheter]:L[nivå][*][språk]\r
explainer-read-overview = Läs översikten för VAIL\r
tag-aria = VAIL-tagg { $tag }\r
\r
error-empty-tag = Tom VAIL-tagg.\r
error-slot-count = Förväntade 4 delar åtskilda av kolon (V:A:I:L), hittade { $count }.\r
error-invalid-input-tier = Inmatning (I) kan inte använda 0 eller 1; inmatning behövs alltid.\r
error-invalid-syntax = En eller flera delar stämmer inte med VAIL-formatet.\r
\r
subject = { $categoryType ->\r
    [g] Det här spelet\r
    [s] Den här programvaran\r
    [w] Den här webbplatsen\r
    [v] Den här tjänsten\r
    [e] Den här upplevelsen\r
   *[t] Den här saken\r
}\r
subject-mid = { $categoryType ->\r
    [g] det här spelet\r
    [s] den här programvaran\r
    [w] den här webbplatsen\r
    [v] den här tjänsten\r
    [e] den här upplevelsen\r
   *[t] den här saken\r
}\r
\r
desc-v-0 = { $subject } behöver ingen syn alls. Blinda användare kan använda och prata om allt i { $categoryType ->\r
    [g] det\r
   *[other] den\r
}.\r
desc-v-1 = { $subject } har grafik som tillför mening eller känsla, men { $categoryType ->\r
    [g] det\r
   *[other] den\r
} fungerar helt utan syn.\r
desc-v-low = { $subject } behöver bara grundläggande syn, med stora former, hög kontrast och enkelt gränssnitt.\r
desc-v-std = { $subject } använder normal syn för vanliga menyer, texter och visuella ledtrådar.\r
desc-v-heavy = { $subject } har höga synkrav, som pyttelitet gränssnitt, ledtrådar enbart i färg eller plottriga skärmar.\r
\r
desc-a-0 = { $subject } behöver inget ljud alls. Döva användare kan använda och prata om allt i { $categoryType ->\r
    [g] det\r
   *[other] den\r
}.\r
desc-a-1 = { $subject } har ljud som tillför mening eller känsla, men { $categoryType ->\r
    [g] det\r
   *[other] den\r
} fungerar helt utan hörsel.\r
desc-a-low = { $subject } behöver bara grundläggande ljuduppfattning.\r
desc-a-std = { $subject } använder normal hörsel för vanligt tal och ljudsignaler.\r
desc-a-heavy = { $subject } kräver god hörsel, som rytmkänsla eller att höra riktning på ljud.\r
\r
desc-i-low = { $subject } använder lugna, enkla handlingar.\r
desc-i-std = { $subject } använder normalt tempo och vardagliga kontroller.\r
desc-i-heavy = { $subject } kräver snabba reaktioner, snäva tidsgränser eller intensiva kontroller.\r
\r
desc-l-0 = { $subject } har inga ord någonstans.\r
desc-l-1 = { $subject } har ord, men fungerar med enbart ikoner och bilder.\r
desc-l-low = { $subject } använder bara enkla ord, korta etiketter och tydliga anvisningar.\r
desc-l-std = { $subject } använder normalt språk för vardagliga menyer och dialoger.\r
desc-l-heavy = { $subject } använder tungt språk, som långa texter, ordlekar eller snabbt tal.\r
\r
assisted-v = Innehåller synalternativ som färgblindlägen eller skalbart gränssnitt.\r
assisted-a = Innehåller ljudalternativ som undertexter eller separata volymreglage.\r
assisted-i = Innehåller kontrollalternativ som egna knappbindningar eller hjälplägen.\r
assisted-l = Innehåller språkalternativ som dyslexivänliga typsnitt eller enkelt språk.\r
\r
extra-accepted-input = Godkänd inmatning: { $methods }.\r
extra-or = eller\r
extra-no-lang = Inga skrivna eller talade ord.\r
extra-lang-count = Stöder { $count } språk.\r
extra-lang-list = { $count ->\r
    [one] Språk som stöds\r
   *[other] Språk som stöds\r
}: { $list }.\r
\r
# Browse page\r
search-title = Bläddra i registret - VAIL\r
search-empty-title = Inga matchande poster hittades\r
search-empty-body = Hittar du inte det du behöver?\r
search-empty-cta = Lägg till det själv\r
search-inspect-tag = Granska VAIL-tagg\r
search-pagination = Sidnavigering\r
search-prev = Föregående\r
search-next = Nästa\r
search-page-of = Sida { $current } av { $total }\r
search-status = Visar { $shown } av { $total } { $total ->\r
    [one] post\r
   *[other] poster\r
}, sida { $current } av { $totalPages }.\r
search-status-empty = Inga matchande poster hittades.\r
\r
# Quiz page\r
quiz-title = Skapa en VAIL-tagg - VAIL\r
quiz-step-status = Steg { $current } av { $total }\r
quiz-cat-heading = Vad gäller detta?\r
quiz-cat-game = Spel\r
quiz-cat-game-desc = Dataspel, tv-spel eller interaktivt spel\r
quiz-cat-software = Programvara\r
quiz-cat-software-desc = App, verktyg eller program\r
quiz-cat-website = Webbplats\r
quiz-cat-website-desc = Webbsida eller webbutik\r
quiz-cat-service = Tjänst\r
quiz-cat-service-desc = Bank, bokning, resor eller support\r
quiz-cat-experience = Upplevelse\r
quiz-cat-experience-desc = VR/AR, escape room eller museum\r
quiz-cat-thing = Sak\r
quiz-cat-thing-desc = Enhet, biljettautomat eller annan sak\r
\r
quiz-v-tier-heading = Hur mycket syn behöver { $subject-mid }?\r
quiz-v-assisted-heading = Innehåller { $subject-mid } synalternativ?\r
quiz-v-assisted-yes-desc = Färgblindlägen, skalbart gränssnitt, hög kontrast eller skärmuppläsning\r
quiz-v-assisted-no-desc = Inga inbyggda synalternativ\r
\r
quiz-a-tier-heading = Hur mycket hörsel behöver { $subject-mid }?\r
quiz-a-assisted-heading = Innehåller { $subject-mid } ljudalternativ?\r
quiz-a-assisted-yes-desc = Undertexter, visuella ljudsignaler eller separata volymreglage\r
quiz-a-assisted-no-desc = Inga inbyggda ljudalternativ\r
\r
quiz-i-tier-heading = Hur krävande är kontroller och tempo för { $subject-mid }?\r
quiz-i-tier-note = Inmatning behövs alltid, så \`0\` och \`1\` gäller inte.\r
quiz-i-assisted-heading = Innehåller { $subject-mid } kontrollalternativ?\r
quiz-i-assisted-yes-desc = Egna knappbindningar, växla i stället för att hålla ned, hastighetsreglage eller hjälplägen\r
quiz-i-assisted-no-desc = Inga inbyggda kontrollalternativ\r
quiz-i-methods-heading = Vilka inmatningsenheter fungerar med { $categoryType ->\r
    [g] det\r
   *[other] den\r
}?\r
quiz-i-methods-placeholder = t.ex. Mus + Tangentbord, Tryck\r
quiz-i-methods-group = Inmatningsalternativ { $index }\r
quiz-i-methods-remove = Ta bort inmatningsalternativ\r
quiz-i-methods-add = + Lägg till ett annat inmatningsalternativ\r
\r
quiz-l-tier-heading = Hur svårt är språket i { $subject-mid }?\r
quiz-l-assisted-heading = Innehåller { $subject-mid } språkalternativ?\r
quiz-l-assisted-yes-desc = Dyslexivänliga typsnitt, enkelt språk eller ordguider\r
quiz-l-assisted-no-desc = Inga inbyggda språkalternativ\r
quiz-l-count-heading = Hur många språk har { $subject-mid }?\r
quiz-l-count-aria = Antal språk som stöds\r
quiz-l-count-error = Ange ett heltal på 1 eller mer.\r
quiz-l-count-note = Skrivs som \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Vilket språk\r
   *[other] Vilka språk\r
} har { $subject-mid }?\r
quiz-l-search-placeholder = Sök språk (t.ex. Svenska, ja, Spanska)\r
quiz-l-search-aria = Sök språk\r
quiz-l-selected-count = { $selected } / { $total } valda\r
quiz-l-empty = Inga språk matchar "{ $query }".\r
\r
quiz-yes = Ja\r
quiz-no = Nej\r
quiz-result-heading = Din VAIL-tagg är klar\r
quiz-open-explainer = Öppna i förklararen\r
quiz-snippet-url = Länk till förklarare\r
quiz-snippet-tag = Ren tagg\r
quiz-copy = Kopiera\r
quiz-copied = Kopierad!\r
quiz-back = Tillbaka\r
quiz-start-over = Börja om\r
quiz-continue = Fortsätt\r
quiz-finish = Slutför\r
quiz-add-to-registry = Lägg till i registret\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL-tillgänglighetstagg: { $vail }.\r
item-edit-entry = Redigera på GitHub\r
item-like-this-g = Spel som detta\r
item-like-this-s = Programvara som denna\r
item-like-this-w = Webbplatser som denna\r
item-like-this-v = Tjänster som denna\r
item-like-this-e = Upplevelser som denna\r
item-like-this-t = Saker som denna\r
\r
trait-across-categories = Över alla kategorier ({ $count })\r
trait-no-vision = Ingen syn behövs\r
trait-optional-vision = Valfri syn\r
trait-low-vision = Lågt synkrav\r
trait-assisted-vision = Synalternativ\r
trait-heavy-vision = Högt synkrav\r
trait-no-audio = Inget ljud behövs\r
trait-optional-audio = Valfri hörsel\r
trait-low-audio = Lågt ljudkrav\r
trait-assisted-audio = Ljudalternativ\r
trait-heavy-audio = Högt ljudkrav\r
trait-low-input = Lågt kontrollkrav\r
trait-assisted-input = Kontrollalternativ\r
trait-heavy-input = Högt kontrollkrav\r
trait-no-language = Utan språk\r
trait-optional-language = Valfritt språk\r
trait-low-language = Enkelt språk\r
trait-assisted-language = Språkalternativ\r
trait-heavy-language = Högt språkkrav\r
\r
# Submit page\r
submit-title = Lägg till i registret\r
submit-lead = Lägg till en rad i registry.csv på GitHub och öppna en pull request.\r
submit-open-github = Redigera registry.csv på GitHub\r
`;export{e as default};