# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Hoppa till huvudinnehållet
nav-primary = Huvudnavigering
nav-create = Skapa
nav-create-aria = Skapa VAIL-tagg
nav-search = Bläddra
nav-search-aria = Bläddra i registret
nav-search-placeholder = Sök på titel eller VAIL-tagg (t.ex. Celeste, L0, I!*)
nav-a11y-aria = Visnings- och läsalternativ
nav-lang-aria = Språk: { $name }
opens-new-tab = (öppnas i en ny flik)

# Accessibility menu
a11y-menu-title = Visning och läsning
a11y-theme-label = Tema
a11y-theme-dark = Mörkt
a11y-theme-light = Ljust
a11y-theme-high-contrast = Hög kontrast
a11y-scale-label = Textstorlek
a11y-font-label = Lästypsnitt
a11y-font-default = Standard
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Återställ till standard

# Language menu
lang-menu-title = Språk
lang-search-placeholder = Sök språk...
lang-search-aria = Sök gränssnittsspråk
lang-empty = Inga matchande språk

# Home page
site-description = VAIL är en kort, lättläst tillgänglighetstagg för spel, programvara och interaktiva saker.
home-lead = En kort tillgänglighetstagg för spel, programvara och interaktiva saker. En VAIL-tagg visar vad något kräver av din syn, hörsel, fysiska inmatning och språk.
home-example = Exempel:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klicka för att se vad den betyder eller
home-example-aria = Granska exempel på VAIL-taggen { $tag }
home-browse-tags = bläddra bland taggar
home-create-own = skapa din egen

home-demands = Krav
pillar-vision = Syn
pillar-vision-desc = Hur mycket syn som behövs, från spelbart utan syn till plottriga skärmar.
pillar-audio = Hörsel
pillar-audio-desc = Hur mycket hörsel som behövs, från ljudlöst till nödvändiga ljudsignaler.
pillar-input = Inmatning
pillar-input-desc = Hur snabba eller komplicerade kontrollerna är, plus enheter som stöds.
pillar-language = Språk
pillar-language-desc = Hur svårt språket är och vilka språk som ingår.

home-scale = Skala
tier-0-label = Behövs inte
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Behövs inte för hela upplevelsen; inget går förlorat utan det (t.ex. `A0` ljudlöst eller helt textat, `L0` utan ord).
tier-1-label = Valfritt
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Tillför mening, stämning eller känsla, men fungerar helt utan det (t.ex. musik i `A1`, grafik i `V1`).
tier-low-label = Låg
tier-low-symbol-sr = Symbol - (bindestreck):
tier-low-desc = Mycket litet behov: stort gränssnitt, lugnt tempo eller korta, enkla etiketter.
tier-std-label = Standard
tier-std-symbol-sr = Tom (ingen symbol):
tier-std-desc = Normala vardagsförväntningar för programvara eller spel.
tier-heavy-label = Hög
tier-heavy-symbol-sr = Symbol ! (utropstecken):
tier-heavy-desc = Högt krav: snäva tidsgränser, nödvändiga ljudsignaler, pyttelitet gränssnitt eller tungt språk.
tier-assisted-label = Assisterad
tier-assisted-symbol-sr = Symbol * (asterisk):
tier-assisted-desc = Lägg till på valfri nivå när inbyggda tillgänglighetsalternativ ingår.

home-devices-title = Koder för inmatningsenheter
home-devices-note = Tillsammans = OCH (`mk`), snedstreck = ELLER (`m/t`).
home-lang-codes-title = Språkkoder
home-lang-codes-note = Språkkoder med två bokstäver följer efter `L`-nivån.
home-lang-code-0 = Inga ord (ingen kod)
home-lang-code-1-3 = Koder förenade med `/` (t.ex. `Len/de`)
home-lang-code-4-plus = Totalt antal inom parentes (t.ex. `L(12)`)

# Input devices
device-m = Mus
device-k = Tangentbord
device-t = Tryck
device-p = Penna
device-g = Handkontroll
device-w = Ratt
device-w-full = Racingratt
device-n = Rörelse
device-b = Kropp
device-c = Kamera
device-v = Röst
device-s = Strömbrytare
device-s-full = Anpassad strömbrytare
device-o = Annat
device-o-full = Annan inmatning

# Tag explainer & parser
explainer-no-tag = Ingen VAIL-tagg angiven
explainer-hint-default = Lägg till VAIL-taggen efter `#` i webbadressen.
explainer-invalid-title = Ogiltig VAIL-tagg
explainer-expected-format = Förväntat format: V[nivå][*]:A[nivå][*]:I[nivå][*][enheter]:L[nivå][*][språk]
explainer-read-overview = Läs översikten för VAIL
tag-aria = VAIL-tagg { $tag }

error-empty-tag = Tom VAIL-tagg.
error-slot-count = Förväntade 4 delar åtskilda av kolon (V:A:I:L), hittade { $count }.
error-invalid-input-tier = Inmatning (I) kan inte använda 0 eller 1; inmatning behövs alltid.
error-invalid-syntax = En eller flera delar stämmer inte med VAIL-formatet.

subject = { $categoryType ->
    [g] Det här spelet
    [s] Den här programvaran
    [w] Den här webbplatsen
    [v] Den här tjänsten
    [e] Den här upplevelsen
   *[t] Den här saken
}
subject-mid = { $categoryType ->
    [g] det här spelet
    [s] den här programvaran
    [w] den här webbplatsen
    [v] den här tjänsten
    [e] den här upplevelsen
   *[t] den här saken
}

desc-v-0 = { $subject } behöver ingen syn alls. Blinda användare kan använda och prata om allt i { $categoryType ->
    [g] det
   *[other] den
}.
desc-v-1 = { $subject } har grafik som tillför mening eller känsla, men { $categoryType ->
    [g] det
   *[other] den
} fungerar helt utan syn.
desc-v-low = { $subject } behöver bara grundläggande syn, med stora former, hög kontrast och enkelt gränssnitt.
desc-v-std = { $subject } använder normal syn för vanliga menyer, texter och visuella ledtrådar.
desc-v-heavy = { $subject } har höga synkrav, som pyttelitet gränssnitt, ledtrådar enbart i färg eller plottriga skärmar.

desc-a-0 = { $subject } behöver inget ljud alls. Döva användare kan använda och prata om allt i { $categoryType ->
    [g] det
   *[other] den
}.
desc-a-1 = { $subject } har ljud som tillför mening eller känsla, men { $categoryType ->
    [g] det
   *[other] den
} fungerar helt utan hörsel.
desc-a-low = { $subject } behöver bara grundläggande ljuduppfattning.
desc-a-std = { $subject } använder normal hörsel för vanligt tal och ljudsignaler.
desc-a-heavy = { $subject } kräver god hörsel, som rytmkänsla eller att höra riktning på ljud.

desc-i-low = { $subject } använder lugna, enkla handlingar.
desc-i-std = { $subject } använder normalt tempo och vardagliga kontroller.
desc-i-heavy = { $subject } kräver snabba reaktioner, snäva tidsgränser eller intensiva kontroller.

desc-l-0 = { $subject } har inga ord någonstans.
desc-l-1 = { $subject } har ord, men fungerar med enbart ikoner och bilder.
desc-l-low = { $subject } använder bara enkla ord, korta etiketter och tydliga anvisningar.
desc-l-std = { $subject } använder normalt språk för vardagliga menyer och dialoger.
desc-l-heavy = { $subject } använder tungt språk, som långa texter, ordlekar eller snabbt tal.

assisted-v = Innehåller synalternativ som färgblindlägen eller skalbart gränssnitt.
assisted-a = Innehåller ljudalternativ som undertexter eller separata volymreglage.
assisted-i = Innehåller kontrollalternativ som egna knappbindningar eller hjälplägen.
assisted-l = Innehåller språkalternativ som dyslexivänliga typsnitt eller enkelt språk.

extra-accepted-input = Godkänd inmatning: { $methods }.
extra-or = eller
extra-no-lang = Inga skrivna eller talade ord.
extra-lang-count = Stöder { $count } språk.
extra-lang-list = { $count ->
    [one] Språk som stöds
   *[other] Språk som stöds
}: { $list }.

# Browse page
search-title = Bläddra i registret - VAIL
search-empty-title = Inga matchande poster hittades
search-empty-body = Hittar du inte det du behöver?
search-empty-cta = Lägg till det själv
search-inspect-tag = Granska VAIL-tagg
search-pagination = Sidnavigering
search-prev = Föregående
search-next = Nästa
search-page-of = Sida { $current } av { $total }
search-status = Visar { $shown } av { $total } { $total ->
    [one] post
   *[other] poster
}, sida { $current } av { $totalPages }.
search-status-empty = Inga matchande poster hittades.

# Quiz page
quiz-title = Skapa en VAIL-tagg - VAIL
quiz-step-status = Steg { $current } av { $total }
quiz-cat-heading = Vad gäller detta?
quiz-cat-game = Spel
quiz-cat-game-desc = Dataspel, tv-spel eller interaktivt spel
quiz-cat-software = Programvara
quiz-cat-software-desc = App, verktyg eller program
quiz-cat-website = Webbplats
quiz-cat-website-desc = Webbsida eller webbutik
quiz-cat-service = Tjänst
quiz-cat-service-desc = Bank, bokning, resor eller support
quiz-cat-experience = Upplevelse
quiz-cat-experience-desc = VR/AR, escape room eller museum
quiz-cat-thing = Sak
quiz-cat-thing-desc = Enhet, biljettautomat eller annan sak

quiz-v-tier-heading = Hur mycket syn behöver { $subject-mid }?
quiz-v-assisted-heading = Innehåller { $subject-mid } synalternativ?
quiz-v-assisted-yes-desc = Färgblindlägen, skalbart gränssnitt, hög kontrast eller skärmuppläsning
quiz-v-assisted-no-desc = Inga inbyggda synalternativ

quiz-a-tier-heading = Hur mycket hörsel behöver { $subject-mid }?
quiz-a-assisted-heading = Innehåller { $subject-mid } ljudalternativ?
quiz-a-assisted-yes-desc = Undertexter, visuella ljudsignaler eller separata volymreglage
quiz-a-assisted-no-desc = Inga inbyggda ljudalternativ

quiz-i-tier-heading = Hur krävande är kontroller och tempo för { $subject-mid }?
quiz-i-tier-note = Inmatning behövs alltid, så `0` och `1` gäller inte.
quiz-i-assisted-heading = Innehåller { $subject-mid } kontrollalternativ?
quiz-i-assisted-yes-desc = Egna knappbindningar, växla i stället för att hålla ned, hastighetsreglage eller hjälplägen
quiz-i-assisted-no-desc = Inga inbyggda kontrollalternativ
quiz-i-methods-heading = Vilka inmatningsenheter fungerar med { $categoryType ->
    [g] det
   *[other] den
}?
quiz-i-methods-placeholder = t.ex. Mus + Tangentbord, Tryck
quiz-i-methods-group = Inmatningsalternativ { $index }
quiz-i-methods-remove = Ta bort inmatningsalternativ
quiz-i-methods-add = + Lägg till ett annat inmatningsalternativ

quiz-l-tier-heading = Hur svårt är språket i { $subject-mid }?
quiz-l-assisted-heading = Innehåller { $subject-mid } språkalternativ?
quiz-l-assisted-yes-desc = Dyslexivänliga typsnitt, enkelt språk eller ordguider
quiz-l-assisted-no-desc = Inga inbyggda språkalternativ
quiz-l-count-heading = Hur många språk har { $subject-mid }?
quiz-l-count-aria = Antal språk som stöds
quiz-l-count-error = Ange ett heltal på 1 eller mer.
quiz-l-count-note = Skrivs som `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Vilket språk
   *[other] Vilka språk
} har { $subject-mid }?
quiz-l-search-placeholder = Sök språk (t.ex. Svenska, ja, Spanska)
quiz-l-search-aria = Sök språk
quiz-l-selected-count = { $selected } / { $total } valda
quiz-l-empty = Inga språk matchar "{ $query }".

quiz-yes = Ja
quiz-no = Nej
quiz-result-heading = Din VAIL-tagg är klar
quiz-open-explainer = Öppna i förklararen
quiz-snippet-url = Länk till förklarare
quiz-snippet-tag = Ren tagg
quiz-copy = Kopiera
quiz-copied = Kopierad!
quiz-back = Tillbaka
quiz-start-over = Börja om
quiz-continue = Fortsätt
quiz-finish = Slutför
quiz-add-to-registry = Lägg till i registret

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL-tillgänglighetstagg: { $vail }.
item-edit-entry = Redigera på GitHub
item-like-this-g = Spel som detta
item-like-this-s = Programvara som denna
item-like-this-w = Webbplatser som denna
item-like-this-v = Tjänster som denna
item-like-this-e = Upplevelser som denna
item-like-this-t = Saker som denna

trait-across-categories = Över alla kategorier ({ $count })
trait-no-vision = Ingen syn behövs
trait-optional-vision = Valfri syn
trait-low-vision = Lågt synkrav
trait-assisted-vision = Synalternativ
trait-heavy-vision = Högt synkrav
trait-no-audio = Inget ljud behövs
trait-optional-audio = Valfri hörsel
trait-low-audio = Lågt ljudkrav
trait-assisted-audio = Ljudalternativ
trait-heavy-audio = Högt ljudkrav
trait-low-input = Lågt kontrollkrav
trait-assisted-input = Kontrollalternativ
trait-heavy-input = Högt kontrollkrav
trait-no-language = Utan språk
trait-optional-language = Valfritt språk
trait-low-language = Enkelt språk
trait-assisted-language = Språkalternativ
trait-heavy-language = Högt språkkrav

# Submit page
submit-title = Lägg till i registret
submit-lead = Lägg till en rad i registry.csv på GitHub och öppna en pull request.
submit-open-github = Redigera registry.csv på GitHub
