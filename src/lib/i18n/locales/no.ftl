# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Hopp til hovedinnholdet
nav-primary = Hovednavigasjon
nav-create = Opprett
nav-create-aria = Opprett VAIL-tagg
nav-search = Bla gjennom
nav-search-aria = Bla gjennom registeret
nav-search-placeholder = Søk på tittel eller VAIL-tagg (f.eks. Celeste, L0, I!*)
nav-a11y-aria = Visnings- og lesealternativer
nav-lang-aria = Språk: { $name }
opens-new-tab = (åpnes i en ny fane)

# Accessibility menu
a11y-menu-title = Visning og lesing
a11y-theme-label = Tema
a11y-theme-dark = Mørkt
a11y-theme-light = Lyst
a11y-theme-high-contrast = Høy kontrast
a11y-scale-label = Tekststørrelse
a11y-font-label = Leseskrift
a11y-font-default = Standard
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Tilbakestill til standard

# Language menu
lang-menu-title = Språk
lang-search-placeholder = Søk etter språk...
lang-search-aria = Søk etter grensesnittspråk
lang-empty = Ingen matchende språk

# Home page
site-description = VAIL er en kort, lettlest tilgjengelighetsmerking for spill, programvare og interaktive ting.
home-lead = En kort tilgjengelighetsmerking for spill, programvare og interaktive ting. En VAIL-tagg viser hva noe krever av synet ditt, hørselen, fysisk inndata og språk.
home-example = Eksempel:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klikk for å se hva den betyr, eller
home-example-aria = Undersøk eksempel på VAIL-tagg { $tag }
home-browse-tags = bla gjennom tagger
home-create-own = lag din egen

home-demands = Krav
pillar-vision = Syn
pillar-vision-desc = Hvor mye syn som trengs, fra spillbart uten syn til travle skjermer.
pillar-audio = Hørsel
pillar-audio-desc = Hvor mye hørsel som trengs, fra lydløst til nødvendige lydsignaler.
pillar-input = Inndata
pillar-input-desc = Hvor raske eller komplekse kontrollene er, pluss støttede enheter.
pillar-language = Språk
pillar-language-desc = Hvor komplekst språket er og hvilke språk som følger med.

home-scale = Skala
tier-0-label = Ikke nødvendig
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Ikke nødvendig for hele opplevelsen; ingenting går tapt uten det (f.eks. `A0` lydløst eller fullt tekstet, `L0` uten ord).
tier-1-label = Valgfritt
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Tilfører mening, stemning eller følelse, men fungerer helt fint uten (f.eks. musikk i `A1`, grafikk i `V1`).
tier-low-label = Lav
tier-low-symbol-sr = Symbol - (bindestrek):
tier-low-desc = Svært lite behov: stort grensesnitt, rolig tempo eller korte, enkle etiketter.
tier-std-label = Standard
tier-std-symbol-sr = Tomt (uten symbol):
tier-std-desc = Vanlige hverdagsforventninger til programvare eller spill.
tier-heavy-label = Høy
tier-heavy-symbol-sr = Symbol ! (utropstegn):
tier-heavy-desc = Høyt krav: stramme tidsfrister, påkrevde lydsignaler, knøttlite grensesnitt eller tungt språk.
tier-assisted-label = Assistert
tier-assisted-symbol-sr = Symbol * (stjerne):
tier-assisted-desc = Legg til på hvilket som helst nivå når innebygde tilgjengelighetsvalg er inkludert.

home-devices-title = Koder for inndataenheter
home-devices-note = Sammen = OG (`mk`), skråstrek = ELLER (`m/t`).
home-lang-codes-title = Språkkoder
home-lang-codes-note = Tobokstavers språkkoder følger etter `L`-nivået.
home-lang-code-0 = Ingen ord (ingen kode)
home-lang-code-1-3 = Koder slått sammen med `/` (f.eks. `Len/de`)
home-lang-code-4-plus = Totalt antall i parentes (f.eks. `L(12)`)

# Input devices
device-m = Mus
device-k = Tastatur
device-t = Berøring
device-p = Penn
device-g = Kontroller
device-w = Ratt
device-w-full = Racingratt
device-n = Bevegelse
device-b = Kropp
device-c = Kamera
device-v = Stemme
device-s = Bryter
device-s-full = Tilpasset bryter
device-o = Annet
device-o-full = Annen inndata

# Tag explainer & parser
explainer-no-tag = Ingen VAIL-tagg oppgitt
explainer-hint-default = Sett VAIL-taggen etter `#` i nettadressen.
explainer-invalid-title = Ugyldig VAIL-tagg
explainer-expected-format = Forventet format: V[nivå][*]:A[nivå][*]:I[nivå][*][enheter]:L[nivå][*][språk]
explainer-read-overview = Les VAIL-oversikten
tag-aria = VAIL-tagg { $tag }

error-empty-tag = Tom VAIL-tagg.
error-slot-count = Forventet 4 deler skilt med kolon (V:A:I:L), fant { $count }.
error-invalid-input-tier = Inndata (I) kan ikke bruke 0 eller 1; inndata trengs alltid.
error-invalid-syntax = En eller flere deler stemmer ikke med VAIL-formatet.

subject = { $categoryType ->
    [g] Dette spillet
    [s] Denne programvaren
    [w] Dette nettstedet
    [v] Denne tjenesten
    [e] Denne opplevelsen
   *[t] Denne tingen
}
subject-mid = { $categoryType ->
    [g] dette spillet
    [s] denne programvaren
    [w] dette nettstedet
    [v] denne tjenesten
    [e] denne opplevelsen
   *[t] denne tingen
}

desc-v-0 = { $subject } trenger ikke syn i det hele tatt. Blinde brukere kan bruke og snakke om alt i { $categoryType ->
    [g] det
    [w] det
   *[other] den
}.
desc-v-1 = { $subject } har grafikk som tilfører mening eller følelse, men fungerer helt uten syn.
desc-v-low = { $subject } trenger bare grunnleggende syn, med store former, høy kontrast og enkelt grensesnitt.
desc-v-std = { $subject } bruker normalt syn til vanlige menyer, tekst og visuelle signaler.
desc-v-heavy = { $subject } har høye synskrav, som knøttlite grensesnitt, signaler kun med farge eller travle skjermer.

desc-a-0 = { $subject } trenger ikke lyd i det hele tatt. Døve brukere kan bruke og snakke om alt i { $categoryType ->
    [g] det
    [w] det
   *[other] den
}.
desc-a-1 = { $subject } har lyd som tilfører mening eller følelse, men fungerer helt uten hørsel.
desc-a-low = { $subject } trenger bare grunnleggende lydoppfattelse.
desc-a-std = { $subject } bruker normal hørsel til vanlig tale og lydsignaler.
desc-a-heavy = { $subject } krever god hørsel, som rytmesans eller å høre retningen på lyd.

desc-i-low = { $subject } bruker rolige, enkle handlinger.
desc-i-std = { $subject } bruker normalt tempo og hverdagslig styring.
desc-i-heavy = { $subject } trenger raske reaksjoner, stramme tidsfrister eller intens styring.

desc-l-0 = { $subject } har ingen ord noen steder.
desc-l-1 = { $subject } har ord, men fungerer med ikoner og bilder alene.
desc-l-low = { $subject } bruker bare enkle ord, korte etiketter og tydelige beskjeder.
desc-l-std = { $subject } bruker normalt språk til hverdagslige menyer og dialoger.
desc-l-heavy = { $subject } bruker tungt språk, som lange tekster, ordspill eller rask tale.

assisted-v = Inkluderer synsvalg som fargeblindmoduser eller skalerbart grensesnitt.
assisted-a = Inkluderer lydvalg som undertekster eller separate volumglidere.
assisted-i = Inkluderer styringsvalg som egne tastebindinger eller hjelpemoduser.
assisted-l = Inkluderer språkvalg som dysleksivennlige skrifttyper eller enkelt språk.

extra-accepted-input = Godkjent inndata: { $methods }.
extra-or = eller
extra-no-lang = Ingen skrevne eller talte ord.
extra-lang-count = Støtter { $count } språk.
extra-lang-list = { $count ->
    [one] Støttet språk
   *[other] Støttede språk
}: { $list }.

# Browse page
search-title = Bla gjennom registeret - VAIL
search-empty-title = Fant ingen matchende oppføringer
search-empty-body = Finner du ikke det du trenger?
search-empty-cta = Legg det til selv
search-inspect-tag = Undersøk VAIL-tagg
search-pagination = Sidenavigering
search-prev = Forrige
search-next = Neste
search-page-of = Side { $current } av { $total }
search-status = Viser { $shown } av { $total } { $total ->
    [one] oppføring
   *[other] oppføringer
}, side { $current } av { $totalPages }.
search-status-empty = Fant ingen matchende oppføringer.

# Quiz page
quiz-title = Opprett en VAIL-tagg - VAIL
quiz-step-status = Steg { $current } av { $total }
quiz-cat-heading = Hva er dette for?
quiz-cat-game = Spill
quiz-cat-game-desc = Dataspill eller interaktivt spill
quiz-cat-software = Programvare
quiz-cat-software-desc = App, verktøy eller program
quiz-cat-website = Nettsted
quiz-cat-website-desc = Nettside eller nettbutikk
quiz-cat-service = Tjeneste
quiz-cat-service-desc = Bank, bestilling, reise eller kundestøtte
quiz-cat-experience = Opplevelse
quiz-cat-experience-desc = VR/AR, escape room eller museum
quiz-cat-thing = Ting
quiz-cat-thing-desc = Enhet, billettautomat eller annen ting

quiz-v-tier-heading = Hvor mye syn trenger { $subject-mid }?
quiz-v-assisted-heading = Inkluderer { $subject-mid } synsvalg?
quiz-v-assisted-yes-desc = Fargeblindmoduser, skalerbart grensesnitt, høy kontrast eller skjermopplesing
quiz-v-assisted-no-desc = Ingen innebygde synsvalg

quiz-a-tier-heading = Hvor mye hørsel trenger { $subject-mid }?
quiz-a-assisted-heading = Inkluderer { $subject-mid } lydvalg?
quiz-a-assisted-yes-desc = Undertekster, visuelle lydsignaler eller separate volumglidere
quiz-a-assisted-no-desc = Ingen innebygde lydvalg

quiz-i-tier-heading = Hvor krevende er kontrollene og timingen for { $subject-mid }?
quiz-i-tier-note = Inndata trengs alltid, så `0` og `1` gjelder ikke.
quiz-i-assisted-heading = Inkluderer { $subject-mid } styringsvalg?
quiz-i-assisted-yes-desc = Egne tastebindinger, veksle i stedet for å holde inne, hastighetsglidere eller hjelpemoduser
quiz-i-assisted-no-desc = Ingen innebygde styringsvalg
quiz-i-methods-heading = Hvilke inndataenheter virker med { $categoryType ->
    [g] det
    [w] det
   *[other] den
}?
quiz-i-methods-placeholder = f.eks. Mus + Tastatur, Berøring
quiz-i-methods-group = Inndataalternativ { $index }
quiz-i-methods-remove = Fjern inndataalternativ
quiz-i-methods-add = + Legg til et annet inndataalternativ

quiz-l-tier-heading = Hvor komplekst er språket i { $subject-mid }?
quiz-l-assisted-heading = Inkluderer { $subject-mid } språkvalg?
quiz-l-assisted-yes-desc = Dysleksivennlige skrifttyper, enkelt språk eller ordguider
quiz-l-assisted-no-desc = Ingen innebygde språkvalg
quiz-l-count-heading = Hvor mange språk har { $subject-mid }?
quiz-l-count-aria = Antall støttede språk
quiz-l-count-error = Skriv inn et heltall på 1 eller mer.
quiz-l-count-note = Skrives som `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Hvilket språk
   *[other] Hvilke språk
} har { $subject-mid }?
quiz-l-search-placeholder = Søk språk (f.eks. Norsk, ja, Spansk)
quiz-l-search-aria = Søk språk
quiz-l-selected-count = { $selected } / { $total } valgt
quiz-l-empty = Ingen språk passer til "{ $query }".

quiz-yes = Ja
quiz-no = Nei
quiz-result-heading = VAIL-taggen din er klar
quiz-open-explainer = Åpne i forklaringen
quiz-snippet-url = Lenke til forklaring
quiz-snippet-tag = Ren tagg
quiz-copy = Kopier
quiz-copied = Kopiert!
quiz-back = Tilbake
quiz-start-over = Start på nytt
quiz-continue = Fortsett
quiz-finish = Fullfør
quiz-add-to-registry = Legg til i registeret

# Registry item & trait pages
item-meta-desc = VAIL-tilgjengelighetsmerking for { $title } ({ $category }): { $vail }.
item-edit-entry = Rediger på GitHub
item-like-this-g = Lignende spill
item-like-this-s = Lignende programvare
item-like-this-w = Lignende nettsteder
item-like-this-v = Lignende tjenester
item-like-this-e = Lignende opplevelser
item-like-this-t = Lignende ting

trait-across-categories = På tvers av kategorier ({ $count })
trait-no-vision = Krever ikke syn
trait-optional-vision = Valgfritt syn
trait-low-vision = Lave synskrav
trait-assisted-vision = Synsvalg
trait-heavy-vision = Høye synskrav
trait-no-audio = Krever ikke lyd
trait-optional-audio = Valgfri hørsel
trait-low-audio = Lave hørselskrav
trait-assisted-audio = Lydvalg
trait-heavy-audio = Høye hørselskrav
trait-low-input = Enkel styring
trait-assisted-input = Styringsvalg
trait-heavy-input = Krevende styring
trait-no-language = Språkfri
trait-optional-language = Valgfritt språk
trait-low-language = Enkelt språk
trait-assisted-language = Språkvalg
trait-heavy-language = Høye språkkrav

# Submit page
submit-title = Legg til i registeret
submit-lead = Legg til en linje i registry.csv på GitHub og åpne en pull request.
submit-open-github = Rediger registry.csv på GitHub
