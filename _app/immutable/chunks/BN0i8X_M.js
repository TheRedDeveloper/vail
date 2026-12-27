var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Spring til hovedindholdet\r
nav-primary = Hovednavigation\r
nav-create = Opret\r
nav-create-aria = Opret VAIL-tag\r
nav-search = Gennemse\r
nav-search-aria = Gennemse registret\r
nav-search-placeholder = Søg efter titel eller VAIL-tag (f.eks. Celeste, L0, I!*)\r
nav-a11y-aria = Visnings- og læseindstillinger\r
nav-lang-aria = Sprog: { $name }\r
opens-new-tab = (åbner i en ny fane)\r
\r
# Accessibility menu\r
a11y-menu-title = Visning og læsning\r
a11y-theme-label = Tema\r
a11y-theme-dark = Mørkt\r
a11y-theme-light = Lyst\r
a11y-theme-high-contrast = Høj kontrast\r
a11y-scale-label = Tekststørrelse\r
a11y-font-label = Læseskrifttype\r
a11y-font-default = Standard\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Nulstil til standard\r
\r
# Language menu\r
lang-menu-title = Sprog\r
lang-search-placeholder = Søg sprog...\r
lang-search-aria = Søg grænsefladesprog\r
lang-empty = Ingen matchende sprog\r
\r
# Home page\r
site-description = VAIL er et kort, letlæseligt tilgængelighedstag til spil, software og interaktive ting.\r
home-lead = Et kort tilgængelighedstag til spil, software og interaktive ting. Et VAIL-tag viser, hvad noget kræver af dit syn, din hørelse, fysisk input og sprog.\r
home-example = Eksempel:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klik for at se, hvad det betyder, eller\r
home-example-aria = Undersøg eksempel på VAIL-tag { $tag }\r
home-browse-tags = gennemse tags\r
home-create-own = opret dit eget\r
\r
home-demands = Krav\r
pillar-vision = Syn\r
pillar-vision-desc = Hvor meget syn der kræves, fra spilbart uden syn til travle skærme.\r
pillar-audio = Hørelse\r
pillar-audio-desc = Hvor meget hørelse der kræves, fra lydløst til nødvendige lydsignaler.\r
pillar-input = Input\r
pillar-input-desc = Hvor hurtig eller kompleks styringen er, samt understøttede enheder.\r
pillar-language = Sprog\r
pillar-language-desc = Hvor komplekst sproget er, og hvilke sprog der er inkluderet.\r
\r
home-scale = Skala\r
tier-0-label = Ikke nødvendigt\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Ikke nødvendigt for den fulde oplevelse; intet går tabt uden det (f.eks. \`A0\` lydløst eller fuldt tekstet, \`L0\` uden ord).\r
tier-1-label = Valgfrit\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Tilføjer betydning, stemning eller følelse, men fungerer fuldt ud uden det (f.eks. musik i \`A1\`, grafik i \`V1\`).\r
tier-low-label = Lavt\r
tier-low-symbol-sr = Symbol - (bindestreg):\r
tier-low-desc = Meget let behov: stor brugerflade, roligt tempo eller korte, enkle etiketter.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Tomt (intet symbol):\r
tier-std-desc = Almindelige hverdagsforventninger til software eller spil.\r
tier-heavy-label = Højt\r
tier-heavy-symbol-sr = Symbol ! (udråbstegn):\r
tier-heavy-desc = Højt krav: stramme tidsfrister, påkrævede lydsignaler, meget lille brugerflade eller tungt sprog.\r
tier-assisted-label = Assisteret\r
tier-assisted-symbol-sr = Symbol * (stjerne):\r
tier-assisted-desc = Tilføj til ethvert niveau, når der medfølger indbyggede tilgængelighedsindstillinger.\r
\r
home-devices-title = Koder for inputenheder\r
home-devices-note = Sammen = OG (\`mk\`), skråstreg = ELLER (\`m/t\`).\r
home-lang-codes-title = Sprogkoder\r
home-lang-codes-note = Sprogkoder på to bogstaver følger efter \`L\`-niveauet.\r
home-lang-code-0 = Ingen ord (ingen kode)\r
home-lang-code-1-3 = Koder forbundet med \`/\` (f.eks. \`Len/de\`)\r
home-lang-code-4-plus = Samlet antal i parentes (f.eks. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mus\r
device-k = Tastatur\r
device-t = Touch\r
device-p = Pen\r
device-g = Controller\r
device-w = Rat\r
device-w-full = Racerrat\r
device-n = Bevægelse\r
device-b = Krop\r
device-c = Kamera\r
device-v = Stemme\r
device-s = Kontakt\r
device-s-full = Tilpasset kontakt\r
device-o = Andet\r
device-o-full = Andet input\r
\r
# Tag explainer & parser\r
explainer-no-tag = Intet VAIL-tag angivet\r
explainer-hint-default = Sæt VAIL-tagget efter \`#\` i URL'en.\r
explainer-invalid-title = Ugyldigt VAIL-tag\r
explainer-expected-format = Forventet format: V[niveau][*]:A[niveau][*]:I[niveau][*][enheder]:L[niveau][*][sprog]\r
explainer-read-overview = Læs VAIL-oversigten\r
tag-aria = VAIL-tag { $tag }\r
\r
error-empty-tag = Tomt VAIL-tag.\r
error-slot-count = Forventede 4 dele adskilt af kolon (V:A:I:L), fandt { $count }.\r
error-invalid-input-tier = Input (I) kan ikke bruge 0 eller 1; input er altid nødvendigt.\r
error-invalid-syntax = En eller flere dele passer ikke til VAIL-formatet.\r
\r
subject = { $categoryType ->\r
    [g] Dette spil\r
    [s] Denne software\r
    [w] Dette websted\r
    [v] Denne tjeneste\r
    [e] Denne oplevelse\r
   *[t] Denne ting\r
}\r
subject-mid = { $categoryType ->\r
    [g] dette spil\r
    [s] denne software\r
    [w] dette websted\r
    [v] denne tjeneste\r
    [e] denne oplevelse\r
   *[t] denne ting\r
}\r
\r
desc-v-0 = { $subject } kræver slet intet syn. Blinde brugere kan bruge og tale om alt i { $categoryType ->\r
    [g] det\r
    [w] det\r
   *[other] den\r
}.\r
desc-v-1 = { $subject } har grafik, der tilføjer betydning eller følelse, men fungerer fuldt ud uden syn.\r
desc-v-low = { $subject } kræver kun grundlæggende syn med store former, høj kontrast og en enkel brugerflade.\r
desc-v-std = { $subject } bruger normalt syn til almindelige menuer, tekst og visuelle signaler.\r
desc-v-heavy = { $subject } har høje synskrav, som meget lille brugerflade, signaler kun med farve eller travle skærme.\r
\r
desc-a-0 = { $subject } kræver slet ingen lyd. Døve brugere kan bruge og tale om alt i { $categoryType ->\r
    [g] det\r
    [w] det\r
   *[other] den\r
}.\r
desc-a-1 = { $subject } har lyd, der tilføjer betydning eller følelse, men fungerer fuldt ud uden hørelse.\r
desc-a-low = { $subject } kræver kun grundlæggende lydopfattelse.\r
desc-a-std = { $subject } bruger normal hørelse til almindelig tale og lydsignaler.\r
desc-a-heavy = { $subject } kræver god hørelse, som rytmesans eller at høre lydens retning.\r
\r
desc-i-low = { $subject } bruger rolige, enkle handlinger.\r
desc-i-std = { $subject } bruger normalt tempo og dagligdags styring.\r
desc-i-heavy = { $subject } kræver hurtige reaktioner, stramme tidsfrister eller intensiv styring.\r
\r
desc-l-0 = { $subject } har ingen ord nogen steder.\r
desc-l-1 = { $subject } har ord, men fungerer med ikoner og billeder alene.\r
desc-l-low = { $subject } bruger kun enkle ord, korte etiketter og tydelige anvisninger.\r
desc-l-std = { $subject } bruger normalt sprog til hverdagens menuer og dialoger.\r
desc-l-heavy = { $subject } bruger tungt sprog, som lange tekster, ordspil eller hurtig tale.\r
\r
assisted-v = Indeholder synsindstillinger som farveblindetilstande eller skalérbar brugerflade.\r
assisted-a = Indeholder lydindstillinger som undertekster eller separate lydstyrkeregulatorer.\r
assisted-i = Indeholder styringsindstillinger som egne tastebindinger eller hjælpetilstande.\r
assisted-l = Indeholder sprogindstillinger som ordblindevenlige skrifttyper eller let sprog.\r
\r
extra-accepted-input = Accepteret input: { $methods }.\r
extra-or = eller\r
extra-no-lang = Ingen skrevne eller talte ord.\r
extra-lang-count = Understøtter { $count } sprog.\r
extra-lang-list = { $count ->\r
    [one] Understøttet sprog\r
   *[other] Understøttede sprog\r
}: { $list }.\r
\r
# Browse page\r
search-title = Gennemse registret - VAIL\r
search-empty-title = Ingen matchende opslag fundet\r
search-empty-body = Kan du ikke finde det, du leder efter?\r
search-empty-cta = Tilføj det selv\r
search-inspect-tag = Undersøg VAIL-tag\r
search-pagination = Sideinddeling\r
search-prev = Forrige\r
search-next = Næste\r
search-page-of = Side { $current } af { $total }\r
search-status = Viser { $shown } af { $total } { $total ->\r
    [one] opslag\r
   *[other] opslag\r
}, side { $current } af { $totalPages }.\r
search-status-empty = Ingen matchende opslag fundet.\r
\r
# Quiz page\r
quiz-title = Opret et VAIL-tag - VAIL\r
quiz-step-status = Trin { $current } af { $total }\r
quiz-cat-heading = Hvad er dette til?\r
quiz-cat-game = Spil\r
quiz-cat-game-desc = Computerspil eller interaktivt spil\r
quiz-cat-software = Software\r
quiz-cat-software-desc = App, værktøj eller program\r
quiz-cat-website = Websted\r
quiz-cat-website-desc = Webside eller netbutik\r
quiz-cat-service = Tjeneste\r
quiz-cat-service-desc = Bank, booking, rejser eller support\r
quiz-cat-experience = Oplevelse\r
quiz-cat-experience-desc = VR/AR, escape room eller museum\r
quiz-cat-thing = Ting\r
quiz-cat-thing-desc = Enhed, billetautomat eller anden ting\r
\r
quiz-v-tier-heading = Hvor meget syn kræver { $subject-mid }?\r
quiz-v-assisted-heading = Indeholder { $subject-mid } synsindstillinger?\r
quiz-v-assisted-yes-desc = Farveblindetilstande, skalérbar brugerflade, høj kontrast eller skærmoplæsning\r
quiz-v-assisted-no-desc = Ingen indbyggede synsindstillinger\r
\r
quiz-a-tier-heading = Hvor meget hørelse kræver { $subject-mid }?\r
quiz-a-assisted-heading = Indeholder { $subject-mid } lydindstillinger?\r
quiz-a-assisted-yes-desc = Undertekster, visuelle lydsignaler eller separate lydstyrkeregulatorer\r
quiz-a-assisted-no-desc = Ingen indbyggede lydindstillinger\r
\r
quiz-i-tier-heading = Hvor krævende er styring og timing for { $subject-mid }?\r
quiz-i-tier-note = Input er altid nødvendigt, så \`0\` og \`1\` gælder ikke.\r
quiz-i-assisted-heading = Indeholder { $subject-mid } styringsindstillinger?\r
quiz-i-assisted-yes-desc = Egne tastebindinger, skift i stedet for at holde inde, hastighedsregulatorer eller hjælpetilstande\r
quiz-i-assisted-no-desc = Ingen indbyggede styringsindstillinger\r
quiz-i-methods-heading = Hvilke inputenheder virker med { $categoryType ->\r
    [g] det\r
    [w] det\r
   *[other] den\r
}?\r
quiz-i-methods-placeholder = f.eks. Mus + Tastatur, Touch\r
quiz-i-methods-group = Inputmulighed { $index }\r
quiz-i-methods-remove = Fjern inputmulighed\r
quiz-i-methods-add = + Tilføj endnu en inputmulighed\r
\r
quiz-l-tier-heading = Hvor komplekst er sproget i { $subject-mid }?\r
quiz-l-assisted-heading = Indeholder { $subject-mid } sprogindstillinger?\r
quiz-l-assisted-yes-desc = Ordblindevenlige skrifttyper, let sprog eller ordguider\r
quiz-l-assisted-no-desc = Ingen indbyggede sprogindstillinger\r
quiz-l-count-heading = Hvor mange sprog har { $subject-mid }?\r
quiz-l-count-aria = Antal understøttede sprog\r
quiz-l-count-error = Indtast et helt tal på 1 eller derover.\r
quiz-l-count-note = Skrives som \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Hvilket sprog\r
   *[other] Hvilke sprog\r
} har { $subject-mid }?\r
quiz-l-search-placeholder = Søg sprog (f.eks. Dansk, ja, Spansk)\r
quiz-l-search-aria = Søg sprog\r
quiz-l-selected-count = { $selected } / { $total } valgt\r
quiz-l-empty = Ingen sprog matcher "{ $query }".\r
\r
quiz-yes = Ja\r
quiz-no = Nej\r
quiz-result-heading = Dit VAIL-tag er klar\r
quiz-open-explainer = Åbn i forklaringen\r
quiz-snippet-url = Link til forklaring\r
quiz-snippet-tag = Rent tag\r
quiz-copy = Kopiér\r
quiz-copied = Kopieret!\r
quiz-back = Tilbage\r
quiz-start-over = Start forfra\r
quiz-continue = Fortsæt\r
quiz-finish = Afslut\r
quiz-add-to-registry = Tilføj til registret\r
\r
# Registry item & trait pages\r
item-meta-desc = VAIL-tilgængelighedstag for { $title } ({ $category }): { $vail }.\r
item-edit-entry = Rediger på GitHub\r
item-like-this-g = Lignende spil\r
item-like-this-s = Lignende software\r
item-like-this-w = Lignende websteder\r
item-like-this-v = Lignende tjenester\r
item-like-this-e = Lignende oplevelser\r
item-like-this-t = Lignende ting\r
\r
trait-across-categories = På tværs af kategorier ({ $count })\r
trait-no-vision = Intet syn påkrævet\r
trait-optional-vision = Valgfrit syn\r
trait-low-vision = Lave synskrav\r
trait-assisted-vision = Synsindstillinger\r
trait-heavy-vision = Høje synskrav\r
trait-no-audio = Ingen hørelse påkrævet\r
trait-optional-audio = Valgfri hørelse\r
trait-low-audio = Lavt krav til hørelse\r
trait-assisted-audio = Lydindstillinger\r
trait-heavy-audio = Højt krav til hørelse\r
trait-low-input = Enkel styring\r
trait-assisted-input = Styringsindstillinger\r
trait-heavy-input = Intensiv styring\r
trait-no-language = Uden sprog\r
trait-optional-language = Valgfrit sprog\r
trait-low-language = Enkelt sprog\r
trait-assisted-language = Sprogindstillinger\r
trait-heavy-language = Tungt sprog\r
\r
# Submit page\r
submit-title = Tilføj til registret\r
submit-lead = Tilføj en linje til registry.csv på GitHub, og åbn en pull request.\r
submit-open-github = Rediger registry.csv på GitHub\r
`;export{e as default};