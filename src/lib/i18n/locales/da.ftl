# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Spring til hovedindholdet
nav-primary = Hovednavigation
nav-create = Opret
nav-create-aria = Opret VAIL-tag
nav-search = Gennemse
nav-search-aria = Gennemse registret
nav-search-placeholder = Søg efter titel eller VAIL-tag (f.eks. Celeste, L0, I!*)
nav-a11y-aria = Visnings- og læseindstillinger
nav-lang-aria = Sprog: { $name }
opens-new-tab = (åbner i en ny fane)

# Accessibility menu
a11y-menu-title = Visning og læsning
a11y-theme-label = Tema
a11y-theme-dark = Mørkt
a11y-theme-light = Lyst
a11y-theme-high-contrast = Høj kontrast
a11y-scale-label = Tekststørrelse
a11y-font-label = Læseskrifttype
a11y-font-default = Standard
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Nulstil til standard

# Language menu
lang-menu-title = Sprog
lang-search-placeholder = Søg sprog...
lang-search-aria = Søg grænsefladesprog
lang-empty = Ingen matchende sprog

# Home page
site-description = VAIL er et kort, letlæseligt tilgængelighedstag til spil, software og interaktive ting.
home-lead = Et kort tilgængelighedstag til spil, software og interaktive ting. Et VAIL-tag viser, hvad noget kræver af dit syn, din hørelse, fysisk input og sprog.
home-example = Eksempel:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klik for at se, hvad det betyder, eller
home-example-aria = Undersøg eksempel på VAIL-tag { $tag }
home-browse-tags = gennemse tags
home-create-own = opret dit eget

home-demands = Krav
pillar-vision = Syn
pillar-vision-desc = Hvor meget syn der kræves, fra spilbart uden syn til travle skærme.
pillar-audio = Hørelse
pillar-audio-desc = Hvor meget hørelse der kræves, fra lydløst til nødvendige lydsignaler.
pillar-input = Input
pillar-input-desc = Hvor hurtig eller kompleks styringen er, samt understøttede enheder.
pillar-language = Sprog
pillar-language-desc = Hvor komplekst sproget er, og hvilke sprog der er inkluderet.

home-scale = Skala
tier-0-label = Ikke nødvendigt
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Ikke nødvendigt for den fulde oplevelse; intet går tabt uden det (f.eks. `A0` lydløst eller fuldt tekstet, `L0` uden ord).
tier-1-label = Valgfrit
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Tilføjer betydning, stemning eller følelse, men fungerer fuldt ud uden det (f.eks. musik i `A1`, grafik i `V1`).
tier-low-label = Lavt
tier-low-symbol-sr = Symbol - (bindestreg):
tier-low-desc = Meget let behov: stor brugerflade, roligt tempo eller korte, enkle etiketter.
tier-std-label = Standard
tier-std-symbol-sr = Tomt (intet symbol):
tier-std-desc = Almindelige hverdagsforventninger til software eller spil.
tier-heavy-label = Højt
tier-heavy-symbol-sr = Symbol ! (udråbstegn):
tier-heavy-desc = Højt krav: stramme tidsfrister, påkrævede lydsignaler, meget lille brugerflade eller tungt sprog.
tier-assisted-label = Assisteret
tier-assisted-symbol-sr = Symbol * (stjerne):
tier-assisted-desc = Tilføj til ethvert niveau, når der medfølger indbyggede tilgængelighedsindstillinger.

home-devices-title = Koder for inputenheder
home-devices-note = Sammen = OG (`mk`), skråstreg = ELLER (`m/t`).
home-lang-codes-title = Sprogkoder
home-lang-codes-note = Sprogkoder på to bogstaver følger efter `L`-niveauet.
home-lang-code-0 = Ingen ord (ingen kode)
home-lang-code-1-3 = Koder forbundet med `/` (f.eks. `Len/de`)
home-lang-code-4-plus = Samlet antal i parentes (f.eks. `L(12)`)

# Input devices
device-m = Mus
device-k = Tastatur
device-t = Touch
device-p = Pen
device-g = Controller
device-w = Rat
device-w-full = Racerrat
device-n = Bevægelse
device-b = Krop
device-c = Kamera
device-v = Stemme
device-s = Kontakt
device-s-full = Tilpasset kontakt
device-o = Andet
device-o-full = Andet input

# Tag explainer & parser
explainer-no-tag = Intet VAIL-tag angivet
explainer-hint-default = Sæt VAIL-tagget efter `#` i URL'en.
explainer-invalid-title = Ugyldigt VAIL-tag
explainer-expected-format = Forventet format: V[niveau][*]:A[niveau][*]:I[niveau][*][enheder]:L[niveau][*][sprog]
explainer-read-overview = Læs VAIL-oversigten
tag-aria = VAIL-tag { $tag }

error-empty-tag = Tomt VAIL-tag.
error-slot-count = Forventede 4 dele adskilt af kolon (V:A:I:L), fandt { $count }.
error-invalid-input-tier = Input (I) kan ikke bruge 0 eller 1; input er altid nødvendigt.
error-invalid-syntax = En eller flere dele passer ikke til VAIL-formatet.

subject = { $categoryType ->
    [g] Dette spil
    [s] Denne software
    [w] Dette websted
    [v] Denne tjeneste
    [e] Denne oplevelse
   *[t] Denne ting
}
subject-mid = { $categoryType ->
    [g] dette spil
    [s] denne software
    [w] dette websted
    [v] denne tjeneste
    [e] denne oplevelse
   *[t] denne ting
}

desc-v-0 = { $subject } kræver slet intet syn. Blinde brugere kan bruge og tale om alt i { $categoryType ->
    [g] det
    [w] det
   *[other] den
}.
desc-v-1 = { $subject } har grafik, der tilføjer betydning eller følelse, men fungerer fuldt ud uden syn.
desc-v-low = { $subject } kræver kun grundlæggende syn med store former, høj kontrast og en enkel brugerflade.
desc-v-std = { $subject } bruger normalt syn til almindelige menuer, tekst og visuelle signaler.
desc-v-heavy = { $subject } har høje synskrav, som meget lille brugerflade, signaler kun med farve eller travle skærme.

desc-a-0 = { $subject } kræver slet ingen lyd. Døve brugere kan bruge og tale om alt i { $categoryType ->
    [g] det
    [w] det
   *[other] den
}.
desc-a-1 = { $subject } har lyd, der tilføjer betydning eller følelse, men fungerer fuldt ud uden hørelse.
desc-a-low = { $subject } kræver kun grundlæggende lydopfattelse.
desc-a-std = { $subject } bruger normal hørelse til almindelig tale og lydsignaler.
desc-a-heavy = { $subject } kræver god hørelse, som rytmesans eller at høre lydens retning.

desc-i-low = { $subject } bruger rolige, enkle handlinger.
desc-i-std = { $subject } bruger normalt tempo og dagligdags styring.
desc-i-heavy = { $subject } kræver hurtige reaktioner, stramme tidsfrister eller intensiv styring.

desc-l-0 = { $subject } har ingen ord nogen steder.
desc-l-1 = { $subject } har ord, men fungerer med ikoner og billeder alene.
desc-l-low = { $subject } bruger kun enkle ord, korte etiketter og tydelige anvisninger.
desc-l-std = { $subject } bruger normalt sprog til hverdagens menuer og dialoger.
desc-l-heavy = { $subject } bruger tungt sprog, som lange tekster, ordspil eller hurtig tale.

assisted-v = Indeholder synsindstillinger som farveblindetilstande eller skalérbar brugerflade.
assisted-a = Indeholder lydindstillinger som undertekster eller separate lydstyrkeregulatorer.
assisted-i = Indeholder styringsindstillinger som egne tastebindinger eller hjælpetilstande.
assisted-l = Indeholder sprogindstillinger som ordblindevenlige skrifttyper eller let sprog.

extra-accepted-input = Accepteret input: { $methods }.
extra-or = eller
extra-no-lang = Ingen skrevne eller talte ord.
extra-lang-count = Understøtter { $count } sprog.
extra-lang-list = { $count ->
    [one] Understøttet sprog
   *[other] Understøttede sprog
}: { $list }.

# Browse page
search-title = Gennemse registret - VAIL
search-empty-title = Ingen matchende opslag fundet
search-empty-body = Kan du ikke finde det, du leder efter?
search-empty-cta = Tilføj det selv
search-inspect-tag = Undersøg VAIL-tag
search-pagination = Sideinddeling
search-prev = Forrige
search-next = Næste
search-page-of = Side { $current } af { $total }
search-status = Viser { $shown } af { $total } { $total ->
    [one] opslag
   *[other] opslag
}, side { $current } af { $totalPages }.
search-status-empty = Ingen matchende opslag fundet.

# Quiz page
quiz-title = Opret et VAIL-tag - VAIL
quiz-step-status = Trin { $current } af { $total }
quiz-cat-heading = Hvad er dette til?
quiz-cat-game = Spil
quiz-cat-game-desc = Computerspil eller interaktivt spil
quiz-cat-software = Software
quiz-cat-software-desc = App, værktøj eller program
quiz-cat-website = Websted
quiz-cat-website-desc = Webside eller netbutik
quiz-cat-service = Tjeneste
quiz-cat-service-desc = Bank, booking, rejser eller support
quiz-cat-experience = Oplevelse
quiz-cat-experience-desc = VR/AR, escape room eller museum
quiz-cat-thing = Ting
quiz-cat-thing-desc = Enhed, billetautomat eller anden ting

quiz-v-tier-heading = Hvor meget syn kræver { $subject-mid }?
quiz-v-assisted-heading = Indeholder { $subject-mid } synsindstillinger?
quiz-v-assisted-yes-desc = Farveblindetilstande, skalérbar brugerflade, høj kontrast eller skærmoplæsning
quiz-v-assisted-no-desc = Ingen indbyggede synsindstillinger

quiz-a-tier-heading = Hvor meget hørelse kræver { $subject-mid }?
quiz-a-assisted-heading = Indeholder { $subject-mid } lydindstillinger?
quiz-a-assisted-yes-desc = Undertekster, visuelle lydsignaler eller separate lydstyrkeregulatorer
quiz-a-assisted-no-desc = Ingen indbyggede lydindstillinger

quiz-i-tier-heading = Hvor krævende er styring og timing for { $subject-mid }?
quiz-i-tier-note = Input er altid nødvendigt, så `0` og `1` gælder ikke.
quiz-i-assisted-heading = Indeholder { $subject-mid } styringsindstillinger?
quiz-i-assisted-yes-desc = Egne tastebindinger, skift i stedet for at holde inde, hastighedsregulatorer eller hjælpetilstande
quiz-i-assisted-no-desc = Ingen indbyggede styringsindstillinger
quiz-i-methods-heading = Hvilke inputenheder virker med { $categoryType ->
    [g] det
    [w] det
   *[other] den
}?
quiz-i-methods-placeholder = f.eks. Mus + Tastatur, Touch
quiz-i-methods-group = Inputmulighed { $index }
quiz-i-methods-remove = Fjern inputmulighed
quiz-i-methods-add = + Tilføj endnu en inputmulighed

quiz-l-tier-heading = Hvor komplekst er sproget i { $subject-mid }?
quiz-l-assisted-heading = Indeholder { $subject-mid } sprogindstillinger?
quiz-l-assisted-yes-desc = Ordblindevenlige skrifttyper, let sprog eller ordguider
quiz-l-assisted-no-desc = Ingen indbyggede sprogindstillinger
quiz-l-count-heading = Hvor mange sprog har { $subject-mid }?
quiz-l-count-aria = Antal understøttede sprog
quiz-l-count-error = Indtast et helt tal på 1 eller derover.
quiz-l-count-note = Skrives som `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Hvilket sprog
   *[other] Hvilke sprog
} har { $subject-mid }?
quiz-l-search-placeholder = Søg sprog (f.eks. Dansk, ja, Spansk)
quiz-l-search-aria = Søg sprog
quiz-l-selected-count = { $selected } / { $total } valgt
quiz-l-empty = Ingen sprog matcher "{ $query }".

quiz-yes = Ja
quiz-no = Nej
quiz-result-heading = Dit VAIL-tag er klar
quiz-open-explainer = Åbn i forklaringen
quiz-snippet-url = Link til forklaring
quiz-snippet-tag = Rent tag
quiz-copy = Kopiér
quiz-copied = Kopieret!
quiz-back = Tilbage
quiz-start-over = Start forfra
quiz-continue = Fortsæt
quiz-finish = Afslut
quiz-add-to-registry = Tilføj til registret

# Registry item & trait pages
item-meta-desc = VAIL-tilgængelighedstag for { $title } ({ $category }): { $vail }.
item-edit-entry = Rediger på GitHub
item-like-this-g = Lignende spil
item-like-this-s = Lignende software
item-like-this-w = Lignende websteder
item-like-this-v = Lignende tjenester
item-like-this-e = Lignende oplevelser
item-like-this-t = Lignende ting

trait-across-categories = På tværs af kategorier ({ $count })
trait-no-vision = Intet syn påkrævet
trait-optional-vision = Valgfrit syn
trait-low-vision = Lave synskrav
trait-assisted-vision = Synsindstillinger
trait-heavy-vision = Høje synskrav
trait-no-audio = Ingen hørelse påkrævet
trait-optional-audio = Valgfri hørelse
trait-low-audio = Lavt krav til hørelse
trait-assisted-audio = Lydindstillinger
trait-heavy-audio = Højt krav til hørelse
trait-low-input = Enkel styring
trait-assisted-input = Styringsindstillinger
trait-heavy-input = Intensiv styring
trait-no-language = Uden sprog
trait-optional-language = Valgfrit sprog
trait-low-language = Enkelt sprog
trait-assisted-language = Sprogindstillinger
trait-heavy-language = Tungt sprog

# Submit page
submit-title = Tilføj til registret
submit-lead = Tilføj en linje til registry.csv på GitHub, og åbn en pull request.
submit-open-github = Rediger registry.csv på GitHub
