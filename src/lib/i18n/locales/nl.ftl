# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Ga naar hoofdinhoud
nav-primary = Hoofdnavigatie
nav-create = Maken
nav-create-aria = VAIL-tag maken
nav-search = Bladeren
nav-search-aria = Register doorbladeren
nav-search-placeholder = Zoek op titel of VAIL-tag (bijv. Celeste, L0, I!*)
nav-a11y-aria = Weergave- en leesopties
nav-lang-aria = Taal: { $name }
opens-new-tab = (opent in een nieuw tabblad)

# Accessibility menu
a11y-menu-title = Weergave & lezen
a11y-theme-label = Thema
a11y-theme-dark = Donker
a11y-theme-light = Licht
a11y-theme-high-contrast = Hoog contrast
a11y-scale-label = Tekstgrootte
a11y-font-label = Leeslettertype
a11y-font-default = Standaard
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Standaardwaarden herstellen

# Language menu
lang-menu-title = Taal
lang-search-placeholder = Talen zoeken...
lang-search-aria = Interfacetalen zoeken
lang-empty = Geen overeenkomende talen

# Home page
site-description = VAIL is een korte, makkelijk leesbare toegankelijkheidstag voor games, software en interactieve dingen.
home-lead = Een korte toegankelijkheidstag voor games, software en interactieve dingen. Een VAIL-tag laat zien wat iets vraagt van je zicht, gehoor, bediening en taal.
home-example = Voorbeeld:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klik om te zien wat het betekent of
home-example-aria = Bekijk voorbeeld-VAIL-tag { $tag }
home-browse-tags = blader door tags
home-create-own = maak er zelf een

home-demands = Vereisten
pillar-vision = Zicht
pillar-vision-desc = Hoeveel zicht nodig is, van blind speelbaar tot drukke schermen.
pillar-audio = Gehoor
pillar-audio-desc = Hoeveel gehoor nodig is, van zonder geluid te gebruiken tot verplichte geluidssignalen.
pillar-input = Invoer
pillar-input-desc = Hoe snel of ingewikkeld de bediening is, plus ondersteunde apparaten.
pillar-language = Taal
pillar-language-desc = Hoe moeilijk de taal is en welke talen er zijn inbegrepen.

home-scale = Schaal
tier-0-label = Niet nodig
tier-0-symbol-sr = Symbool 0:
tier-0-desc = Niet nodig voor de volledige ervaring; er gaat niets verloren zonder (bijv. `A0` stil of volledig ondertiteld, `L0` zonder woorden).
tier-1-label = Optioneel
tier-1-symbol-sr = Symbool 1:
tier-1-desc = Voegt betekenis, sfeer of gevoel toe, maar werkt volledig zonder (bijv. muziek bij `A1`, beeld bij `V1`).
tier-low-label = Laag
tier-low-symbol-sr = Symbool - (koppelteken):
tier-low-desc = Heel lichte vereiste: grote interface, rustig tempo of korte, simpele woorden.
tier-std-label = Standaard
tier-std-symbol-sr = Leeg (geen symbool):
tier-std-desc = Normale alledaagse verwachtingen voor software of games.
tier-heavy-label = Hoog
tier-heavy-symbol-sr = Symbool ! (uitroepteken):
tier-heavy-desc = Hoge eis: strakke timers, verplichte geluidssignalen, piepkleine interface of moeilijke taal.
tier-assisted-label = Ondersteund
tier-assisted-symbol-sr = Symbool * (sterretje):
tier-assisted-desc = Voeg toe aan elk niveau als er ingebouwde toegankelijkheidsopties zijn.

home-devices-title = Codes voor invoerapparaten
home-devices-note = Samen = EN (`mk`), schuine streep = OF (`m/t`).
home-lang-codes-title = Taalcodes
home-lang-codes-note = Tweeletterige taalcodes volgen na het `L`-niveau.
home-lang-code-0 = Geen woorden (geen code)
home-lang-code-1-3 = Codes verbonden met `/` (bijv. `Len/de`)
home-lang-code-4-plus = Totaal aantal tussen haakjes (bijv. `L(12)`)

# Input devices
device-m = Muis
device-k = Toetsenbord
device-t = Aanraking
device-p = Pen
device-g = Gamepad
device-w = Stuur
device-w-full = Racestuur
device-n = Beweging
device-b = Lichaam
device-c = Camera
device-v = Spraak
device-s = Schakelaar
device-s-full = Aangepaste schakelaar
device-o = Overig
device-o-full = Overige invoer

# Tag explainer & parser
explainer-no-tag = Geen VAIL-tag opgegeven
explainer-hint-default = Zet de VAIL-tag achter `#` in de URL.
explainer-invalid-title = Ongeldige VAIL-tag
explainer-expected-format = Verwacht formaat: V[niveau][*]:A[niveau][*]:I[niveau][*][apparaten]:L[niveau][*][talen]
explainer-read-overview = Lees het VAIL-overzicht
tag-aria = VAIL-tag { $tag }

error-empty-tag = Lege VAIL-tag.
error-slot-count = 4 delen gescheiden door dubbele punten (V:A:I:L) verwacht, { $count } gevonden.
error-invalid-input-tier = Invoer (I) kan geen 0 of 1 gebruiken; invoer is altijd nodig.
error-invalid-syntax = Een of meer delen kloppen niet met het VAIL-formaat.

subject = { $categoryType ->
    [g] Dit spel
    [s] Deze software
    [w] Deze website
    [v] Deze dienst
    [e] Deze ervaring
   *[t] Dit ding
}
subject-mid = { $categoryType ->
    [g] dit spel
    [s] deze software
    [w] deze website
    [v] deze dienst
    [e] deze ervaring
   *[t] dit ding
}

desc-v-0 = { $subject } heeft helemaal geen zicht nodig. Blinde gebruikers kunnen alles gebruiken en erover meepraten.
desc-v-1 = { $subject } heeft beeld dat betekenis of gevoel toevoegt, maar werkt volledig zonder te zien.
desc-v-low = { $subject } heeft alleen basiszicht nodig, met grote vormen, hoog contrast en een simpele interface.
desc-v-std = { $subject } gebruikt normaal zicht voor gewone menu's, tekst en visuele aanwijzingen.
desc-v-heavy = { $subject } vraagt veel van het zicht, zoals een piepkleine interface, alleen kleurcodes of drukke schermen.

desc-a-0 = { $subject } heeft helemaal geen geluid nodig. Dove gebruikers kunnen alles gebruiken en erover meepraten.
desc-a-1 = { $subject } heeft geluid dat betekenis of gevoel toevoegt, maar werkt volledig zonder te horen.
desc-a-low = { $subject } heeft alleen basiswaarneming van geluid nodig.
desc-a-std = { $subject } gebruikt normaal gehoor voor gewone spraak en geluidssignalen.
desc-a-heavy = { $subject } vereist goed gehoor, zoals ritmegevoel of horen uit welke richting geluid komt.

desc-i-low = { $subject } gebruikt rustige, simpele acties.
desc-i-std = { $subject } gebruikt een normaal tempo en alledaagse bediening.
desc-i-heavy = { $subject } vereist snelle reacties, strakke timers of intensieve bediening.

desc-l-0 = { $subject } bevat nergens woorden.
desc-l-1 = { $subject } bevat woorden, maar werkt alleen met pictogrammen en beelden.
desc-l-low = { $subject } gebruikt alleen makkelijke woorden, korte labels en duidelijke aanwijzingen.
desc-l-std = { $subject } gebruikt gewone taal voor alledaagse menu's en dialogen.
desc-l-heavy = { $subject } gebruikt zware taal, zoals lange teksten, woordspelingen of snel praten.

assisted-v = Bevat zichtopties zoals kleurenblindmodi of een schaalbare interface.
assisted-a = Bevat geluidsopties zoals ondertiteling of aparte volumeregelaars.
assisted-i = Bevat bedieningsopties zoals aanpasbare toetsen of hulpstanden.
assisted-l = Bevat taalopties zoals dyslexievriendelijke lettertypen of eenvoudige taal.

extra-accepted-input = Ondersteunde invoer: { $methods }.
extra-or = of
extra-no-lang = Geen geschreven of gesproken woorden.
extra-lang-count = Ondersteunt { $count } talen.
extra-lang-list = { $count ->
    [one] Ondersteunde taal
   *[other] Ondersteunde talen
}: { $list }.

# Browse page
search-title = Register doorbladeren - VAIL
search-empty-title = Geen overeenkomende items gevonden
search-empty-body = Kun je niet vinden wat je zoekt?
search-empty-cta = Voeg het zelf toe
search-inspect-tag = VAIL-tag bekijken
search-pagination = Paginering
search-prev = Vorige
search-next = Volgende
search-page-of = Pagina { $current } van { $total }
search-status = { $shown } van { $total } { $total ->
    [one] item
   *[other] items
} weergegeven, pagina { $current } van { $totalPages }.
search-status-empty = Geen overeenkomende items gevonden.

# Quiz page
quiz-title = Een VAIL-tag maken - VAIL
quiz-step-status = Stap { $current } van { $total }
quiz-cat-heading = Waarvoor is dit?
quiz-cat-game = Spel
quiz-cat-game-desc = Videospel of interactief spel
quiz-cat-software = Software
quiz-cat-software-desc = App, hulpmiddel of programma
quiz-cat-website = Website
quiz-cat-website-desc = Webpagina of webwinkel
quiz-cat-service = Dienst
quiz-cat-service-desc = Bankzaken, reserveringen, vervoer of ondersteuning
quiz-cat-experience = Ervaring
quiz-cat-experience-desc = VR/AR, escape room of museum
quiz-cat-thing = Ding
quiz-cat-thing-desc = Apparaat, kaartautomaat of iets anders

quiz-v-tier-heading = Hoeveel zicht heeft { $subject-mid } nodig?
quiz-v-assisted-heading = Bevat { $subject-mid } zichtopties?
quiz-v-assisted-yes-desc = Kleurenblindmodi, schaalbare interface, hoog contrast of schermvoorlezing
quiz-v-assisted-no-desc = Geen ingebouwde zichtopties

quiz-a-tier-heading = Hoeveel gehoor heeft { $subject-mid } nodig?
quiz-a-assisted-heading = Bevat { $subject-mid } geluidsopties?
quiz-a-assisted-yes-desc = Ondertiteling, visuele geluidssignalen of aparte volumeregelaars
quiz-a-assisted-no-desc = Geen ingebouwde geluidsopties

quiz-i-tier-heading = Hoe veeleisend zijn de bediening en het tempo voor { $subject-mid }?
quiz-i-tier-note = Invoer is altijd nodig, dus `0` en `1` zijn niet van toepassing.
quiz-i-assisted-heading = Bevat { $subject-mid } bedieningsopties?
quiz-i-assisted-yes-desc = Aanpasbare toetsen, schakelen in plaats van vasthouden, snelheidsregelaars of hulpstanden
quiz-i-assisted-no-desc = Geen ingebouwde bedieningsopties
quiz-i-methods-heading = Welke invoerapparaten werken hiermee?
quiz-i-methods-placeholder = bijv. Muis + Toetsenbord, Aanraking
quiz-i-methods-group = Invoeroptie { $index }
quiz-i-methods-remove = Invoeroptie verwijderen
quiz-i-methods-add = + Nog een invoeroptie toevoegen

quiz-l-tier-heading = Hoe moeilijk is de taal in { $subject-mid }?
quiz-l-assisted-heading = Bevat { $subject-mid } taalopties?
quiz-l-assisted-yes-desc = Dyslexievriendelijke lettertypen, eenvoudige taal of woordgidsen
quiz-l-assisted-no-desc = Geen ingebouwde taalopties
quiz-l-count-heading = Hoeveel talen heeft { $subject-mid }?
quiz-l-count-aria = Aantal ondersteunde talen
quiz-l-count-error = Vul een heel getal van 1 of hoger in.
quiz-l-count-note = Wordt geschreven als `({ $count })`.
quiz-l-codes-heading = Welke { $count ->
    [one] taal
   *[other] talen
} heeft { $subject-mid }?
quiz-l-search-placeholder = Talen zoeken (bijv. Nederlands, ja, Spaans)
quiz-l-search-aria = Talen zoeken
quiz-l-selected-count = { $selected } / { $total } geselecteerd
quiz-l-empty = Geen talen komen overeen met "{ $query }".

quiz-yes = Ja
quiz-no = Nee
quiz-result-heading = Je VAIL-tag is klaar
quiz-open-explainer = Openen in Uitleg
quiz-snippet-url = Uitleg-link
quiz-snippet-tag = Platte tag
quiz-copy = Kopiëren
quiz-copied = Gekopieerd!
quiz-back = Terug
quiz-start-over = Opnieuw beginnen
quiz-continue = Doorgaan
quiz-finish = Voltooien
quiz-add-to-registry = Toevoegen aan register

# Registry item & trait pages
item-meta-desc = VAIL-toegankelijkheidstag voor { $title } ({ $category }): { $vail }.
item-edit-entry = Bewerken op GitHub
item-like-this-g = Vergelijkbare spellen
item-like-this-s = Vergelijkbare software
item-like-this-w = Vergelijkbare websites
item-like-this-v = Vergelijkbare diensten
item-like-this-e = Vergelijkbare ervaringen
item-like-this-t = Vergelijkbare dingen

trait-across-categories = In alle categorieën ({ $count })
trait-no-vision = Geen zicht nodig
trait-optional-vision = Optioneel zicht
trait-low-vision = Weinig zicht nodig
trait-assisted-vision = Zichtopties
trait-heavy-vision = Veel zicht nodig
trait-no-audio = Geen geluid nodig
trait-optional-audio = Optioneel gehoor
trait-low-audio = Weinig gehoor nodig
trait-assisted-audio = Geluidsopties
trait-heavy-audio = Veel gehoor nodig
trait-low-input = Eenvoudige bediening
trait-assisted-input = Bedieningsopties
trait-heavy-input = Veel bediening nodig
trait-no-language = Taalvrij
trait-optional-language = Optionele taal
trait-low-language = Eenvoudige taal
trait-assisted-language = Taalopties
trait-heavy-language = Zware taal

# Submit page
submit-title = Toevoegen aan register
submit-lead = Voeg een regel toe aan registry.csv op GitHub en open een pull request.
submit-open-github = registry.csv bewerken op GitHub
