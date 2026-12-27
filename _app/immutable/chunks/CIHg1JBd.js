var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Ga naar hoofdinhoud\r
nav-primary = Hoofdnavigatie\r
nav-create = Maken\r
nav-create-aria = VAIL-tag maken\r
nav-search = Bladeren\r
nav-search-aria = Register doorbladeren\r
nav-search-placeholder = Zoek op titel of VAIL-tag (bijv. Celeste, L0, I!*)\r
nav-a11y-aria = Weergave- en leesopties\r
nav-lang-aria = Taal: { $name }\r
opens-new-tab = (opent in een nieuw tabblad)\r
\r
# Accessibility menu\r
a11y-menu-title = Weergave & lezen\r
a11y-theme-label = Thema\r
a11y-theme-dark = Donker\r
a11y-theme-light = Licht\r
a11y-theme-high-contrast = Hoog contrast\r
a11y-scale-label = Tekstgrootte\r
a11y-font-label = Leeslettertype\r
a11y-font-default = Standaard\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Standaardwaarden herstellen\r
\r
# Language menu\r
lang-menu-title = Taal\r
lang-search-placeholder = Talen zoeken...\r
lang-search-aria = Interfacetalen zoeken\r
lang-empty = Geen overeenkomende talen\r
\r
# Home page\r
site-description = VAIL is een korte, makkelijk leesbare toegankelijkheidstag voor games, software en interactieve dingen.\r
home-lead = Een korte toegankelijkheidstag voor games, software en interactieve dingen. Een VAIL-tag laat zien wat iets vraagt van je zicht, gehoor, bediening en taal.\r
home-example = Voorbeeld:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klik om te zien wat het betekent of\r
home-example-aria = Bekijk voorbeeld-VAIL-tag { $tag }\r
home-browse-tags = blader door tags\r
home-create-own = maak er zelf een\r
\r
home-demands = Vereisten\r
pillar-vision = Zicht\r
pillar-vision-desc = Hoeveel zicht nodig is, van blind speelbaar tot drukke schermen.\r
pillar-audio = Gehoor\r
pillar-audio-desc = Hoeveel gehoor nodig is, van zonder geluid te gebruiken tot verplichte geluidssignalen.\r
pillar-input = Invoer\r
pillar-input-desc = Hoe snel of ingewikkeld de bediening is, plus ondersteunde apparaten.\r
pillar-language = Taal\r
pillar-language-desc = Hoe moeilijk de taal is en welke talen er zijn inbegrepen.\r
\r
home-scale = Schaal\r
tier-0-label = Niet nodig\r
tier-0-symbol-sr = Symbool 0:\r
tier-0-desc = Niet nodig voor de volledige ervaring; er gaat niets verloren zonder (bijv. \`A0\` stil of volledig ondertiteld, \`L0\` zonder woorden).\r
tier-1-label = Optioneel\r
tier-1-symbol-sr = Symbool 1:\r
tier-1-desc = Voegt betekenis, sfeer of gevoel toe, maar werkt volledig zonder (bijv. muziek bij \`A1\`, beeld bij \`V1\`).\r
tier-low-label = Laag\r
tier-low-symbol-sr = Symbool - (koppelteken):\r
tier-low-desc = Heel lichte vereiste: grote interface, rustig tempo of korte, simpele woorden.\r
tier-std-label = Standaard\r
tier-std-symbol-sr = Leeg (geen symbool):\r
tier-std-desc = Normale alledaagse verwachtingen voor software of games.\r
tier-heavy-label = Hoog\r
tier-heavy-symbol-sr = Symbool ! (uitroepteken):\r
tier-heavy-desc = Hoge eis: strakke timers, verplichte geluidssignalen, piepkleine interface of moeilijke taal.\r
tier-assisted-label = Ondersteund\r
tier-assisted-symbol-sr = Symbool * (sterretje):\r
tier-assisted-desc = Voeg toe aan elk niveau als er ingebouwde toegankelijkheidsopties zijn.\r
\r
home-devices-title = Codes voor invoerapparaten\r
home-devices-note = Samen = EN (\`mk\`), schuine streep = OF (\`m/t\`).\r
home-lang-codes-title = Taalcodes\r
home-lang-codes-note = Tweeletterige taalcodes volgen na het \`L\`-niveau.\r
home-lang-code-0 = Geen woorden (geen code)\r
home-lang-code-1-3 = Codes verbonden met \`/\` (bijv. \`Len/de\`)\r
home-lang-code-4-plus = Totaal aantal tussen haakjes (bijv. \`L(12)\`)\r
\r
# Input devices\r
device-m = Muis\r
device-k = Toetsenbord\r
device-t = Aanraking\r
device-p = Pen\r
device-g = Gamepad\r
device-w = Stuur\r
device-w-full = Racestuur\r
device-n = Beweging\r
device-b = Lichaam\r
device-c = Camera\r
device-v = Spraak\r
device-s = Schakelaar\r
device-s-full = Aangepaste schakelaar\r
device-o = Overig\r
device-o-full = Overige invoer\r
\r
# Tag explainer & parser\r
explainer-no-tag = Geen VAIL-tag opgegeven\r
explainer-hint-default = Zet de VAIL-tag achter \`#\` in de URL.\r
explainer-invalid-title = Ongeldige VAIL-tag\r
explainer-expected-format = Verwacht formaat: V[niveau][*]:A[niveau][*]:I[niveau][*][apparaten]:L[niveau][*][talen]\r
explainer-read-overview = Lees het VAIL-overzicht\r
tag-aria = VAIL-tag { $tag }\r
\r
error-empty-tag = Lege VAIL-tag.\r
error-slot-count = 4 delen gescheiden door dubbele punten (V:A:I:L) verwacht, { $count } gevonden.\r
error-invalid-input-tier = Invoer (I) kan geen 0 of 1 gebruiken; invoer is altijd nodig.\r
error-invalid-syntax = Een of meer delen kloppen niet met het VAIL-formaat.\r
\r
subject = { $categoryType ->\r
    [g] Dit spel\r
    [s] Deze software\r
    [w] Deze website\r
    [v] Deze dienst\r
    [e] Deze ervaring\r
   *[t] Dit ding\r
}\r
subject-mid = { $categoryType ->\r
    [g] dit spel\r
    [s] deze software\r
    [w] deze website\r
    [v] deze dienst\r
    [e] deze ervaring\r
   *[t] dit ding\r
}\r
\r
desc-v-0 = { $subject } heeft helemaal geen zicht nodig. Blinde gebruikers kunnen alles gebruiken en erover meepraten.\r
desc-v-1 = { $subject } heeft beeld dat betekenis of gevoel toevoegt, maar werkt volledig zonder te zien.\r
desc-v-low = { $subject } heeft alleen basiszicht nodig, met grote vormen, hoog contrast en een simpele interface.\r
desc-v-std = { $subject } gebruikt normaal zicht voor gewone menu's, tekst en visuele aanwijzingen.\r
desc-v-heavy = { $subject } vraagt veel van het zicht, zoals een piepkleine interface, alleen kleurcodes of drukke schermen.\r
\r
desc-a-0 = { $subject } heeft helemaal geen geluid nodig. Dove gebruikers kunnen alles gebruiken en erover meepraten.\r
desc-a-1 = { $subject } heeft geluid dat betekenis of gevoel toevoegt, maar werkt volledig zonder te horen.\r
desc-a-low = { $subject } heeft alleen basiswaarneming van geluid nodig.\r
desc-a-std = { $subject } gebruikt normaal gehoor voor gewone spraak en geluidssignalen.\r
desc-a-heavy = { $subject } vereist goed gehoor, zoals ritmegevoel of horen uit welke richting geluid komt.\r
\r
desc-i-low = { $subject } gebruikt rustige, simpele acties.\r
desc-i-std = { $subject } gebruikt een normaal tempo en alledaagse bediening.\r
desc-i-heavy = { $subject } vereist snelle reacties, strakke timers of intensieve bediening.\r
\r
desc-l-0 = { $subject } bevat nergens woorden.\r
desc-l-1 = { $subject } bevat woorden, maar werkt alleen met pictogrammen en beelden.\r
desc-l-low = { $subject } gebruikt alleen makkelijke woorden, korte labels en duidelijke aanwijzingen.\r
desc-l-std = { $subject } gebruikt gewone taal voor alledaagse menu's en dialogen.\r
desc-l-heavy = { $subject } gebruikt zware taal, zoals lange teksten, woordspelingen of snel praten.\r
\r
assisted-v = Bevat zichtopties zoals kleurenblindmodi of een schaalbare interface.\r
assisted-a = Bevat geluidsopties zoals ondertiteling of aparte volumeregelaars.\r
assisted-i = Bevat bedieningsopties zoals aanpasbare toetsen of hulpstanden.\r
assisted-l = Bevat taalopties zoals dyslexievriendelijke lettertypen of eenvoudige taal.\r
\r
extra-accepted-input = Ondersteunde invoer: { $methods }.\r
extra-or = of\r
extra-no-lang = Geen geschreven of gesproken woorden.\r
extra-lang-count = Ondersteunt { $count } talen.\r
extra-lang-list = { $count ->\r
    [one] Ondersteunde taal\r
   *[other] Ondersteunde talen\r
}: { $list }.\r
\r
# Browse page\r
search-title = Register doorbladeren - VAIL\r
search-empty-title = Geen overeenkomende items gevonden\r
search-empty-body = Kun je niet vinden wat je zoekt?\r
search-empty-cta = Voeg het zelf toe\r
search-inspect-tag = VAIL-tag bekijken\r
search-pagination = Paginering\r
search-prev = Vorige\r
search-next = Volgende\r
search-page-of = Pagina { $current } van { $total }\r
search-status = { $shown } van { $total } { $total ->\r
    [one] item\r
   *[other] items\r
} weergegeven, pagina { $current } van { $totalPages }.\r
search-status-empty = Geen overeenkomende items gevonden.\r
\r
# Quiz page\r
quiz-title = Een VAIL-tag maken - VAIL\r
quiz-step-status = Stap { $current } van { $total }\r
quiz-cat-heading = Waarvoor is dit?\r
quiz-cat-game = Spel\r
quiz-cat-game-desc = Videospel of interactief spel\r
quiz-cat-software = Software\r
quiz-cat-software-desc = App, hulpmiddel of programma\r
quiz-cat-website = Website\r
quiz-cat-website-desc = Webpagina of webwinkel\r
quiz-cat-service = Dienst\r
quiz-cat-service-desc = Bankzaken, reserveringen, vervoer of ondersteuning\r
quiz-cat-experience = Ervaring\r
quiz-cat-experience-desc = VR/AR, escape room of museum\r
quiz-cat-thing = Ding\r
quiz-cat-thing-desc = Apparaat, kaartautomaat of iets anders\r
\r
quiz-v-tier-heading = Hoeveel zicht heeft { $subject-mid } nodig?\r
quiz-v-assisted-heading = Bevat { $subject-mid } zichtopties?\r
quiz-v-assisted-yes-desc = Kleurenblindmodi, schaalbare interface, hoog contrast of schermvoorlezing\r
quiz-v-assisted-no-desc = Geen ingebouwde zichtopties\r
\r
quiz-a-tier-heading = Hoeveel gehoor heeft { $subject-mid } nodig?\r
quiz-a-assisted-heading = Bevat { $subject-mid } geluidsopties?\r
quiz-a-assisted-yes-desc = Ondertiteling, visuele geluidssignalen of aparte volumeregelaars\r
quiz-a-assisted-no-desc = Geen ingebouwde geluidsopties\r
\r
quiz-i-tier-heading = Hoe veeleisend zijn de bediening en het tempo voor { $subject-mid }?\r
quiz-i-tier-note = Invoer is altijd nodig, dus \`0\` en \`1\` zijn niet van toepassing.\r
quiz-i-assisted-heading = Bevat { $subject-mid } bedieningsopties?\r
quiz-i-assisted-yes-desc = Aanpasbare toetsen, schakelen in plaats van vasthouden, snelheidsregelaars of hulpstanden\r
quiz-i-assisted-no-desc = Geen ingebouwde bedieningsopties\r
quiz-i-methods-heading = Welke invoerapparaten werken hiermee?\r
quiz-i-methods-placeholder = bijv. Muis + Toetsenbord, Aanraking\r
quiz-i-methods-group = Invoeroptie { $index }\r
quiz-i-methods-remove = Invoeroptie verwijderen\r
quiz-i-methods-add = + Nog een invoeroptie toevoegen\r
\r
quiz-l-tier-heading = Hoe moeilijk is de taal in { $subject-mid }?\r
quiz-l-assisted-heading = Bevat { $subject-mid } taalopties?\r
quiz-l-assisted-yes-desc = Dyslexievriendelijke lettertypen, eenvoudige taal of woordgidsen\r
quiz-l-assisted-no-desc = Geen ingebouwde taalopties\r
quiz-l-count-heading = Hoeveel talen heeft { $subject-mid }?\r
quiz-l-count-aria = Aantal ondersteunde talen\r
quiz-l-count-error = Vul een heel getal van 1 of hoger in.\r
quiz-l-count-note = Wordt geschreven als \`({ $count })\`.\r
quiz-l-codes-heading = Welke { $count ->\r
    [one] taal\r
   *[other] talen\r
} heeft { $subject-mid }?\r
quiz-l-search-placeholder = Talen zoeken (bijv. Nederlands, ja, Spaans)\r
quiz-l-search-aria = Talen zoeken\r
quiz-l-selected-count = { $selected } / { $total } geselecteerd\r
quiz-l-empty = Geen talen komen overeen met "{ $query }".\r
\r
quiz-yes = Ja\r
quiz-no = Nee\r
quiz-result-heading = Je VAIL-tag is klaar\r
quiz-open-explainer = Openen in Uitleg\r
quiz-snippet-url = Uitleg-link\r
quiz-snippet-tag = Platte tag\r
quiz-copy = Kopiëren\r
quiz-copied = Gekopieerd!\r
quiz-back = Terug\r
quiz-start-over = Opnieuw beginnen\r
quiz-continue = Doorgaan\r
quiz-finish = Voltooien\r
quiz-add-to-registry = Toevoegen aan register\r
\r
# Registry item & trait pages\r
item-meta-desc = VAIL-toegankelijkheidstag voor { $title } ({ $category }): { $vail }.\r
item-edit-entry = Bewerken op GitHub\r
item-like-this-g = Vergelijkbare spellen\r
item-like-this-s = Vergelijkbare software\r
item-like-this-w = Vergelijkbare websites\r
item-like-this-v = Vergelijkbare diensten\r
item-like-this-e = Vergelijkbare ervaringen\r
item-like-this-t = Vergelijkbare dingen\r
\r
trait-across-categories = In alle categorieën ({ $count })\r
trait-no-vision = Geen zicht nodig\r
trait-optional-vision = Optioneel zicht\r
trait-low-vision = Weinig zicht nodig\r
trait-assisted-vision = Zichtopties\r
trait-heavy-vision = Veel zicht nodig\r
trait-no-audio = Geen geluid nodig\r
trait-optional-audio = Optioneel gehoor\r
trait-low-audio = Weinig gehoor nodig\r
trait-assisted-audio = Geluidsopties\r
trait-heavy-audio = Veel gehoor nodig\r
trait-low-input = Eenvoudige bediening\r
trait-assisted-input = Bedieningsopties\r
trait-heavy-input = Veel bediening nodig\r
trait-no-language = Taalvrij\r
trait-optional-language = Optionele taal\r
trait-low-language = Eenvoudige taal\r
trait-assisted-language = Taalopties\r
trait-heavy-language = Zware taal\r
\r
# Submit page\r
submit-title = Toevoegen aan register\r
submit-lead = Voeg een regel toe aan registry.csv op GitHub en open een pull request.\r
submit-open-github = registry.csv bewerken op GitHub\r
`;export{e as default};