var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Hopp til hovedinnholdet\r
nav-primary = Hovednavigasjon\r
nav-create = Opprett\r
nav-create-aria = Opprett VAIL-tagg\r
nav-search = Bla gjennom\r
nav-search-aria = Bla gjennom registeret\r
nav-search-placeholder = Søk på tittel eller VAIL-tagg (f.eks. Celeste, L0, I!*)\r
nav-a11y-aria = Visnings- og lesealternativer\r
nav-lang-aria = Språk: { $name }\r
opens-new-tab = (åpnes i en ny fane)\r
\r
# Accessibility menu\r
a11y-menu-title = Visning og lesing\r
a11y-theme-label = Tema\r
a11y-theme-dark = Mørkt\r
a11y-theme-light = Lyst\r
a11y-theme-high-contrast = Høy kontrast\r
a11y-scale-label = Tekststørrelse\r
a11y-font-label = Leseskrift\r
a11y-font-default = Standard\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Tilbakestill til standard\r
\r
# Language menu\r
lang-menu-title = Språk\r
lang-search-placeholder = Søk etter språk...\r
lang-search-aria = Søk etter grensesnittspråk\r
lang-empty = Ingen matchende språk\r
\r
# Home page\r
site-description = VAIL er en kort, lettlest tilgjengelighetsmerking for spill, programvare og interaktive ting.\r
home-lead = En kort tilgjengelighetsmerking for spill, programvare og interaktive ting. En VAIL-tagg viser hva noe krever av synet ditt, hørselen, fysisk inndata og språk.\r
home-example = Eksempel:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klikk for å se hva den betyr, eller\r
home-example-aria = Undersøk eksempel på VAIL-tagg { $tag }\r
home-browse-tags = bla gjennom tagger\r
home-create-own = lag din egen\r
\r
home-demands = Krav\r
pillar-vision = Syn\r
pillar-vision-desc = Hvor mye syn som trengs, fra spillbart uten syn til travle skjermer.\r
pillar-audio = Hørsel\r
pillar-audio-desc = Hvor mye hørsel som trengs, fra lydløst til nødvendige lydsignaler.\r
pillar-input = Inndata\r
pillar-input-desc = Hvor raske eller komplekse kontrollene er, pluss støttede enheter.\r
pillar-language = Språk\r
pillar-language-desc = Hvor komplekst språket er og hvilke språk som følger med.\r
\r
home-scale = Skala\r
tier-0-label = Ikke nødvendig\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Ikke nødvendig for hele opplevelsen; ingenting går tapt uten det (f.eks. \`A0\` lydløst eller fullt tekstet, \`L0\` uten ord).\r
tier-1-label = Valgfritt\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Tilfører mening, stemning eller følelse, men fungerer helt fint uten (f.eks. musikk i \`A1\`, grafikk i \`V1\`).\r
tier-low-label = Lav\r
tier-low-symbol-sr = Symbol - (bindestrek):\r
tier-low-desc = Svært lite behov: stort grensesnitt, rolig tempo eller korte, enkle etiketter.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Tomt (uten symbol):\r
tier-std-desc = Vanlige hverdagsforventninger til programvare eller spill.\r
tier-heavy-label = Høy\r
tier-heavy-symbol-sr = Symbol ! (utropstegn):\r
tier-heavy-desc = Høyt krav: stramme tidsfrister, påkrevde lydsignaler, knøttlite grensesnitt eller tungt språk.\r
tier-assisted-label = Assistert\r
tier-assisted-symbol-sr = Symbol * (stjerne):\r
tier-assisted-desc = Legg til på hvilket som helst nivå når innebygde tilgjengelighetsvalg er inkludert.\r
\r
home-devices-title = Koder for inndataenheter\r
home-devices-note = Sammen = OG (\`mk\`), skråstrek = ELLER (\`m/t\`).\r
home-lang-codes-title = Språkkoder\r
home-lang-codes-note = Tobokstavers språkkoder følger etter \`L\`-nivået.\r
home-lang-code-0 = Ingen ord (ingen kode)\r
home-lang-code-1-3 = Koder slått sammen med \`/\` (f.eks. \`Len/de\`)\r
home-lang-code-4-plus = Totalt antall i parentes (f.eks. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mus\r
device-k = Tastatur\r
device-t = Berøring\r
device-p = Penn\r
device-g = Kontroller\r
device-w = Ratt\r
device-w-full = Racingratt\r
device-n = Bevegelse\r
device-b = Kropp\r
device-c = Kamera\r
device-v = Stemme\r
device-s = Bryter\r
device-s-full = Tilpasset bryter\r
device-o = Annet\r
device-o-full = Annen inndata\r
\r
# Tag explainer & parser\r
explainer-no-tag = Ingen VAIL-tagg oppgitt\r
explainer-hint-default = Sett VAIL-taggen etter \`#\` i nettadressen.\r
explainer-invalid-title = Ugyldig VAIL-tagg\r
explainer-expected-format = Forventet format: V[nivå][*]:A[nivå][*]:I[nivå][*][enheter]:L[nivå][*][språk]\r
explainer-read-overview = Les VAIL-oversikten\r
tag-aria = VAIL-tagg { $tag }\r
\r
error-empty-tag = Tom VAIL-tagg.\r
error-slot-count = Forventet 4 deler skilt med kolon (V:A:I:L), fant { $count }.\r
error-invalid-input-tier = Inndata (I) kan ikke bruke 0 eller 1; inndata trengs alltid.\r
error-invalid-syntax = En eller flere deler stemmer ikke med VAIL-formatet.\r
\r
subject = { $categoryType ->\r
    [g] Dette spillet\r
    [s] Denne programvaren\r
    [w] Dette nettstedet\r
    [v] Denne tjenesten\r
    [e] Denne opplevelsen\r
   *[t] Denne tingen\r
}\r
subject-mid = { $categoryType ->\r
    [g] dette spillet\r
    [s] denne programvaren\r
    [w] dette nettstedet\r
    [v] denne tjenesten\r
    [e] denne opplevelsen\r
   *[t] denne tingen\r
}\r
\r
desc-v-0 = { $subject } trenger ikke syn i det hele tatt. Blinde brukere kan bruke og snakke om alt i { $categoryType ->\r
    [g] det\r
    [w] det\r
   *[other] den\r
}.\r
desc-v-1 = { $subject } har grafikk som tilfører mening eller følelse, men fungerer helt uten syn.\r
desc-v-low = { $subject } trenger bare grunnleggende syn, med store former, høy kontrast og enkelt grensesnitt.\r
desc-v-std = { $subject } bruker normalt syn til vanlige menyer, tekst og visuelle signaler.\r
desc-v-heavy = { $subject } har høye synskrav, som knøttlite grensesnitt, signaler kun med farge eller travle skjermer.\r
\r
desc-a-0 = { $subject } trenger ikke lyd i det hele tatt. Døve brukere kan bruke og snakke om alt i { $categoryType ->\r
    [g] det\r
    [w] det\r
   *[other] den\r
}.\r
desc-a-1 = { $subject } har lyd som tilfører mening eller følelse, men fungerer helt uten hørsel.\r
desc-a-low = { $subject } trenger bare grunnleggende lydoppfattelse.\r
desc-a-std = { $subject } bruker normal hørsel til vanlig tale og lydsignaler.\r
desc-a-heavy = { $subject } krever god hørsel, som rytmesans eller å høre retningen på lyd.\r
\r
desc-i-low = { $subject } bruker rolige, enkle handlinger.\r
desc-i-std = { $subject } bruker normalt tempo og hverdagslig styring.\r
desc-i-heavy = { $subject } trenger raske reaksjoner, stramme tidsfrister eller intens styring.\r
\r
desc-l-0 = { $subject } har ingen ord noen steder.\r
desc-l-1 = { $subject } har ord, men fungerer med ikoner og bilder alene.\r
desc-l-low = { $subject } bruker bare enkle ord, korte etiketter og tydelige beskjeder.\r
desc-l-std = { $subject } bruker normalt språk til hverdagslige menyer og dialoger.\r
desc-l-heavy = { $subject } bruker tungt språk, som lange tekster, ordspill eller rask tale.\r
\r
assisted-v = Inkluderer synsvalg som fargeblindmoduser eller skalerbart grensesnitt.\r
assisted-a = Inkluderer lydvalg som undertekster eller separate volumglidere.\r
assisted-i = Inkluderer styringsvalg som egne tastebindinger eller hjelpemoduser.\r
assisted-l = Inkluderer språkvalg som dysleksivennlige skrifttyper eller enkelt språk.\r
\r
extra-accepted-input = Godkjent inndata: { $methods }.\r
extra-or = eller\r
extra-no-lang = Ingen skrevne eller talte ord.\r
extra-lang-count = Støtter { $count } språk.\r
extra-lang-list = { $count ->\r
    [one] Støttet språk\r
   *[other] Støttede språk\r
}: { $list }.\r
\r
# Browse page\r
search-title = Bla gjennom registeret - VAIL\r
search-empty-title = Fant ingen matchende oppføringer\r
search-empty-body = Finner du ikke det du trenger?\r
search-empty-cta = Legg det til selv\r
search-inspect-tag = Undersøk VAIL-tagg\r
search-pagination = Sidenavigering\r
search-prev = Forrige\r
search-next = Neste\r
search-page-of = Side { $current } av { $total }\r
search-status = Viser { $shown } av { $total } { $total ->\r
    [one] oppføring\r
   *[other] oppføringer\r
}, side { $current } av { $totalPages }.\r
search-status-empty = Fant ingen matchende oppføringer.\r
\r
# Quiz page\r
quiz-title = Opprett en VAIL-tagg - VAIL\r
quiz-step-status = Steg { $current } av { $total }\r
quiz-cat-heading = Hva er dette for?\r
quiz-cat-game = Spill\r
quiz-cat-game-desc = Dataspill eller interaktivt spill\r
quiz-cat-software = Programvare\r
quiz-cat-software-desc = App, verktøy eller program\r
quiz-cat-website = Nettsted\r
quiz-cat-website-desc = Nettside eller nettbutikk\r
quiz-cat-service = Tjeneste\r
quiz-cat-service-desc = Bank, bestilling, reise eller kundestøtte\r
quiz-cat-experience = Opplevelse\r
quiz-cat-experience-desc = VR/AR, escape room eller museum\r
quiz-cat-thing = Ting\r
quiz-cat-thing-desc = Enhet, billettautomat eller annen ting\r
\r
quiz-v-tier-heading = Hvor mye syn trenger { $subject-mid }?\r
quiz-v-assisted-heading = Inkluderer { $subject-mid } synsvalg?\r
quiz-v-assisted-yes-desc = Fargeblindmoduser, skalerbart grensesnitt, høy kontrast eller skjermopplesing\r
quiz-v-assisted-no-desc = Ingen innebygde synsvalg\r
\r
quiz-a-tier-heading = Hvor mye hørsel trenger { $subject-mid }?\r
quiz-a-assisted-heading = Inkluderer { $subject-mid } lydvalg?\r
quiz-a-assisted-yes-desc = Undertekster, visuelle lydsignaler eller separate volumglidere\r
quiz-a-assisted-no-desc = Ingen innebygde lydvalg\r
\r
quiz-i-tier-heading = Hvor krevende er kontrollene og timingen for { $subject-mid }?\r
quiz-i-tier-note = Inndata trengs alltid, så \`0\` og \`1\` gjelder ikke.\r
quiz-i-assisted-heading = Inkluderer { $subject-mid } styringsvalg?\r
quiz-i-assisted-yes-desc = Egne tastebindinger, veksle i stedet for å holde inne, hastighetsglidere eller hjelpemoduser\r
quiz-i-assisted-no-desc = Ingen innebygde styringsvalg\r
quiz-i-methods-heading = Hvilke inndataenheter virker med { $categoryType ->\r
    [g] det\r
    [w] det\r
   *[other] den\r
}?\r
quiz-i-methods-placeholder = f.eks. Mus + Tastatur, Berøring\r
quiz-i-methods-group = Inndataalternativ { $index }\r
quiz-i-methods-remove = Fjern inndataalternativ\r
quiz-i-methods-add = + Legg til et annet inndataalternativ\r
\r
quiz-l-tier-heading = Hvor komplekst er språket i { $subject-mid }?\r
quiz-l-assisted-heading = Inkluderer { $subject-mid } språkvalg?\r
quiz-l-assisted-yes-desc = Dysleksivennlige skrifttyper, enkelt språk eller ordguider\r
quiz-l-assisted-no-desc = Ingen innebygde språkvalg\r
quiz-l-count-heading = Hvor mange språk har { $subject-mid }?\r
quiz-l-count-aria = Antall støttede språk\r
quiz-l-count-error = Skriv inn et heltall på 1 eller mer.\r
quiz-l-count-note = Skrives som \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Hvilket språk\r
   *[other] Hvilke språk\r
} har { $subject-mid }?\r
quiz-l-search-placeholder = Søk språk (f.eks. Norsk, ja, Spansk)\r
quiz-l-search-aria = Søk språk\r
quiz-l-selected-count = { $selected } / { $total } valgt\r
quiz-l-empty = Ingen språk passer til "{ $query }".\r
\r
quiz-yes = Ja\r
quiz-no = Nei\r
quiz-result-heading = VAIL-taggen din er klar\r
quiz-open-explainer = Åpne i forklaringen\r
quiz-snippet-url = Lenke til forklaring\r
quiz-snippet-tag = Ren tagg\r
quiz-copy = Kopier\r
quiz-copied = Kopiert!\r
quiz-back = Tilbake\r
quiz-start-over = Start på nytt\r
quiz-continue = Fortsett\r
quiz-finish = Fullfør\r
quiz-add-to-registry = Legg til i registeret\r
\r
# Registry item & trait pages\r
item-meta-desc = VAIL-tilgjengelighetsmerking for { $title } ({ $category }): { $vail }.\r
item-edit-entry = Rediger på GitHub\r
item-like-this-g = Lignende spill\r
item-like-this-s = Lignende programvare\r
item-like-this-w = Lignende nettsteder\r
item-like-this-v = Lignende tjenester\r
item-like-this-e = Lignende opplevelser\r
item-like-this-t = Lignende ting\r
\r
trait-across-categories = På tvers av kategorier ({ $count })\r
trait-no-vision = Krever ikke syn\r
trait-optional-vision = Valgfritt syn\r
trait-low-vision = Lave synskrav\r
trait-assisted-vision = Synsvalg\r
trait-heavy-vision = Høye synskrav\r
trait-no-audio = Krever ikke lyd\r
trait-optional-audio = Valgfri hørsel\r
trait-low-audio = Lave hørselskrav\r
trait-assisted-audio = Lydvalg\r
trait-heavy-audio = Høye hørselskrav\r
trait-low-input = Enkel styring\r
trait-assisted-input = Styringsvalg\r
trait-heavy-input = Krevende styring\r
trait-no-language = Språkfri\r
trait-optional-language = Valgfritt språk\r
trait-low-language = Enkelt språk\r
trait-assisted-language = Språkvalg\r
trait-heavy-language = Høye språkkrav\r
\r
# Submit page\r
submit-title = Legg til i registeret\r
submit-lead = Legg til en linje i registry.csv på GitHub og åpne en pull request.\r
submit-open-github = Rediger registry.csv på GitHub\r
`;export{e as default};