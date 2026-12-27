# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Slaan oor na hoofinhoud
nav-primary = Hoofnavigasie
nav-create = Skep
nav-create-aria = Skep VAIL-etiket
nav-search = Blaai
nav-search-aria = Blaai deur register
nav-search-placeholder = Soek volgens titel of VAIL-etiket (bv. Celeste, L0, I!*)
nav-a11y-aria = Vertoon- en leesopsies
nav-lang-aria = Taal: { $name }
opens-new-tab = (maak in 'n nuwe oortjie oop)

# Accessibility menu
a11y-menu-title = Vertoon en Lees
a11y-theme-label = Tema
a11y-theme-dark = Donker
a11y-theme-light = Lig
a11y-theme-high-contrast = Hoë Kontras
a11y-scale-label = Teksgrootte
a11y-font-label = Leeslettertipe
a11y-font-default = Verstek
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Stel terug na verstek

# Language menu
lang-menu-title = Taal
lang-search-placeholder = Soek tale...
lang-search-aria = Soek koppelvlaktale
lang-empty = Geen passende tale nie

# Home page
site-description = VAIL is 'n kort, maklik-leesbare toeganklikheidsetiket vir speletjies, sagteware en interaktiewe dinge.
home-lead = 'n Kort toeganklikheidsetiket vir speletjies, sagteware en interaktiewe dinge. 'n VAIL-etiket wys wat iets van jou sig, gehoor, fisiese toevoer en taal vereis.
home-example = Voorbeeld:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klik om te sien wat dit beteken, of
home-example-aria = Bekyk voorbeeld VAIL-etiket { $tag }
home-browse-tags = blaai deur etikette
home-create-own = skep jou eie

home-demands = Vereistes
pillar-vision = Sig
pillar-vision-desc = Hoeveel sig nodig is, van speelbaar sonder sig tot besige skerms.
pillar-audio = Gehoor
pillar-audio-desc = Hoeveel gehoor nodig is, van klankloos gebruik tot verpligte klankseine.
pillar-input = Toevoer
pillar-input-desc = Hoe vinnig of ingewikkeld die kontroles is, plus ondersteunde toestelle.
pillar-language = Taal
pillar-language-desc = Hoe ingewikkeld die taal is en watter tale ingesluit is.

home-scale = Skaal
tier-0-label = Onnodig
tier-0-symbol-sr = Simbool 0:
tier-0-desc = Nie nodig vir die volle ervaring nie; niks gaan daarsonder verlore nie (bv. `A0` stil of met volle onderskrifte, `L0` geen woorde).
tier-1-label = Opsioneel
tier-1-symbol-sr = Simbool 1:
tier-1-desc = Voeg betekenis, atmosfeer of gevoel by, maar werk ten volle daarsonder (bv. musiek in `A1`, beeldmateriaal in `V1`).
tier-low-label = Laag
tier-low-symbol-sr = Simbool - (koppelteken):
tier-low-desc = Baie ligte behoefte: groot koppelvlak, rustige pas of kort, eenvoudige etikette.
tier-std-label = Standaard
tier-std-symbol-sr = Leeg (geen simbool):
tier-std-desc = Gewone alledaagse verwagtinge vir sagteware of speletjies.
tier-heavy-label = Hoog
tier-heavy-symbol-sr = Simbool ! (uitroepteken):
tier-heavy-desc = Hoë vereiste: streng tydtellers, verpligte klankseine, piepklein koppelvlak of moeilike taal.
tier-assisted-label = Ondersteund
tier-assisted-symbol-sr = Simbool * (asterisk):
tier-assisted-desc = Voeg by enige vlak wanneer ingeboude toeganklikheidsopsies ingesluit is.

home-devices-title = Toevoertoestelkodes
home-devices-note = Saam = EN (`mk`), skuinsstreep = OF (`m/t`).
home-lang-codes-title = Taalkodes
home-lang-codes-note = Tweeletter-taalkodes volg na die `L`-vlak.
home-lang-code-0 = Geen woorde (geen kode)
home-lang-code-1-3 = Kodes verbind met `/` (bv. `Len/de`)
home-lang-code-4-plus = Totale aantal tussen hakies (bv. `L(12)`)

# Input devices
device-m = Muis
device-k = Sleutelbord
device-t = Raak
device-p = Pen
device-g = Speelbeheerder
device-w = Stuurwiel
device-w-full = Renstuurwiel
device-n = Beweging
device-b = Liggaam
device-c = Kamera
device-v = Stem
device-s = Skakelaar
device-s-full = Aanpasbare skakelaar
device-o = Ander
device-o-full = Ander toevoer

# Tag explainer & parser
explainer-no-tag = Geen VAIL-etiket gegee nie
explainer-hint-default = Plaas die VAIL-etiket ná `#` in die URL.
explainer-invalid-title = Ongeldige VAIL-etiket
explainer-expected-format = Verwagte formaat: V[vlak][*]:A[vlak][*]:I[vlak][*][toestelle]:L[vlak][*][tale]
explainer-read-overview = Lees die VAIL-oorsig
tag-aria = VAIL-etiket { $tag }

error-empty-tag = Leë VAIL-etiket.
error-slot-count = 4 dele geskei deur dubbelpunte (V:A:I:L) verwag, { $count } gevind.
error-invalid-input-tier = Toevoer (I) kan nie 0 of 1 gebruik nie; toevoer is altyd nodig.
error-invalid-syntax = Een of meer dele pas nie by die VAIL-formaat nie.

subject = { $categoryType ->
    [g] Hierdie speletjie
    [s] Hierdie sagteware
    [w] Hierdie webwerf
    [v] Hierdie diens
    [e] Hierdie ervaring
   *[t] Hierdie ding
}
subject-mid = { $categoryType ->
    [g] hierdie speletjie
    [s] hierdie sagteware
    [w] hierdie webwerf
    [v] hierdie diens
    [e] hierdie ervaring
   *[t] hierdie ding
}

desc-v-0 = { $subject } het glad nie sig nodig nie. Blinde gebruikers kan alles daarin gebruik en daaroor praat.
desc-v-1 = { $subject } het beeldmateriaal wat betekenis of gevoel byvoeg, maar werk ten volle sonder sig.
desc-v-low = { $subject } het net basiese sig nodig, met groot vorms, hoë kontras en 'n eenvoudige koppelvlak.
desc-v-std = { $subject } gebruik gewone sig vir tipiese kieslyste, teks en visuele seine.
desc-v-heavy = { $subject } het hoë sigvereistes, soos 'n piepklein koppelvlak, seine slegs met kleur of besige skerms.

desc-a-0 = { $subject } het glad nie klank nodig nie. Dowe gebruikers kan alles daarin gebruik en daaroor praat.
desc-a-1 = { $subject } het klank wat betekenis of gevoel byvoeg, maar werk ten volle sonder gehoor.
desc-a-low = { $subject } het net basiese klankbewustheid nodig.
desc-a-std = { $subject } gebruik gewone gehoor vir tipiese spraak en klankseine.
desc-a-heavy = { $subject } vereis goeie gehoor, soos ritmetydberekening of om die rigting van klank te hoor.

desc-i-low = { $subject } gebruik rustige, eenvoudige aksies.
desc-i-std = { $subject } gebruik gewone spoed en alledaagse kontroles.
desc-i-heavy = { $subject } vereis vinnige reaksies, streng tydtellers of intense kontroles.

desc-l-0 = { $subject } het nêrens enige woorde nie.
desc-l-1 = { $subject } het woorde, maar werk slegs met ikone en prentjies.
desc-l-low = { $subject } gebruik slegs eenvoudige woorde, kort etikette en duidelike aanwysings.
desc-l-std = { $subject } gebruik gewone taal vir alledaagse kieslyste en dialoog.
desc-l-heavy = { $subject } gebruik moeilike taal, soos lang teks, woordspel of vinnige spraak.

assisted-v = Sluit sigopsies in soos kleurblindmodusse of 'n skaalbare koppelvlak.
assisted-a = Sluit klankopsies in soos onderskrifte of aparte volumeskuifbalke.
assisted-i = Sluit toevoeropsies in soos pasgemaakte sleutels of hulpmodusse.
assisted-l = Sluit taalopsies in soos disleksie-vriendelike lettertipes of eenvoudige taal.

extra-accepted-input = Aanvaarde toevoer: { $methods }.
extra-or = of
extra-no-lang = Geen geskrewe of gesproke woorde nie.
extra-lang-count = Ondersteun { $count } { $count ->
    [one] taal
   *[other] tale
}.
extra-lang-list = { $count ->
    [one] Ondersteunde taal
   *[other] Ondersteunde tale
}: { $list }.

# Browse page
search-title = Blaai deur Register - VAIL
search-empty-title = Geen passende inskrywings gevind nie
search-empty-body = Kry jy nie wat jy soek nie?
search-empty-cta = Voeg dit self by
search-inspect-tag = Bekyk VAIL-etiket
search-pagination = Bladsynavigasie
search-prev = Vorige
search-next = Volgende
search-page-of = Bladsy { $current } van { $total }
search-status = Wys { $shown } van { $total } { $total ->
    [one] inskrywing
   *[other] inskrywings
}, bladsy { $current } van { $totalPages }.
search-status-empty = Geen passende inskrywings gevind nie.

# Quiz page
quiz-title = Skep 'n VAIL-etiket - VAIL
quiz-step-status = Stap { $current } van { $total }
quiz-cat-heading = Waarvoor is dit?
quiz-cat-game = Speletjie
quiz-cat-game-desc = Videospeletjie of interaktiewe speletjie
quiz-cat-software = Sagteware
quiz-cat-software-desc = Toep, nutsding of program
quiz-cat-website = Webwerf
quiz-cat-website-desc = Webblad of aanlynwinkel
quiz-cat-service = Diens
quiz-cat-service-desc = Bankdienste, besprekings, reise of ondersteuning
quiz-cat-experience = Ervaring
quiz-cat-experience-desc = VR/AR, ontsnapkamer of museum
quiz-cat-thing = Ding
quiz-cat-thing-desc = Toestel, kaartjiemasjien of ander ding

quiz-v-tier-heading = Hoeveel sig het { $subject-mid } nodig?
quiz-v-assisted-heading = Sluit { $subject-mid } sigopsies in?
quiz-v-assisted-yes-desc = Kleurblindmodusse, skaalbare koppelvlak, hoë kontras of skermvoorlesing
quiz-v-assisted-no-desc = Geen ingeboude sigopsies nie

quiz-a-tier-heading = Hoeveel gehoor het { $subject-mid } nodig?
quiz-a-assisted-heading = Sluit { $subject-mid } klankopsies in?
quiz-a-assisted-yes-desc = Onderskrifte, visuele klankseine of aparte volumeskuifbalke
quiz-a-assisted-no-desc = Geen ingeboude klankopsies nie

quiz-i-tier-heading = Hoe veeleisend is die kontroles en tydsberekening vir { $subject-mid }?
quiz-i-tier-note = Toevoer is altyd nodig, so `0` en `1` geld nie.
quiz-i-assisted-heading = Sluit { $subject-mid } toevoeropsies in?
quiz-i-assisted-yes-desc = Pasgemaakte sleutels, wissel in plaas van inhou, spoedskuifbalke of hulpmodusse
quiz-i-assisted-no-desc = Geen ingeboude toevoeropsies nie
quiz-i-methods-heading = Watter toevoertoestelle werk daarmee?
quiz-i-methods-placeholder = bv. Muis + Sleutelbord, Raak
quiz-i-methods-group = Toevoeropsie { $index }
quiz-i-methods-remove = Verwyder toevoeropsie
quiz-i-methods-add = + Voeg nog 'n toevoeropsie by

quiz-l-tier-heading = Hoe ingewikkeld is die taal in { $subject-mid }?
quiz-l-assisted-heading = Sluit { $subject-mid } taalopsies in?
quiz-l-assisted-yes-desc = Disleksie-vriendelike lettertipes, eenvoudige taal of woordgidse
quiz-l-assisted-no-desc = Geen ingeboude taalopsies nie
quiz-l-count-heading = Hoeveel tale het { $subject-mid }?
quiz-l-count-aria = Aantal ondersteunde tale
quiz-l-count-error = Voer 'n heelgetal van 1 of meer in.
quiz-l-count-note = Geskryf as `({ $count })`.
quiz-l-codes-heading = Watter { $count ->
    [one] taal
   *[other] tale
} het { $subject-mid }?
quiz-l-search-placeholder = Soek tale (bv. Afrikaans, ja, Spaans)
quiz-l-search-aria = Soek tale
quiz-l-selected-count = { $selected } / { $total } gekies
quiz-l-empty = Geen tale pas by "{ $query }" nie.

quiz-yes = Ja
quiz-no = Nee
quiz-result-heading = Jou VAIL-etiket is gereed
quiz-open-explainer = Maak oop in verduideliker
quiz-snippet-url = Verduideliker-skakel
quiz-snippet-tag = Gewone etiket
quiz-copy = Kopieer
quiz-copied = Gekopieer!
quiz-back = Terug
quiz-start-over = Begin oor
quiz-continue = Gaan voort
quiz-finish = Voltooi
quiz-add-to-registry = Voeg by register

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL-toeganklikheidsetiket: { $vail }.
item-edit-entry = Wysig op GitHub
item-like-this-g = Soortgelyke speletjies
item-like-this-s = Soortgelyke sagteware
item-like-this-w = Soortgelyke webwerwe
item-like-this-v = Soortgelyke dienste
item-like-this-e = Soortgelyke ervarings
item-like-this-t = Soortgelyke dinge

trait-across-categories = Oor kategorieë heen ({ $count })
trait-no-vision = Geen sig nodig nie
trait-optional-vision = Opsionele sig
trait-low-vision = Min sig nodig
trait-assisted-vision = Sigopsies
trait-heavy-vision = Hoë sigvereistes
trait-no-audio = Geen gehoor nodig nie
trait-optional-audio = Opsionele gehoor
trait-low-audio = Min gehoor nodig
trait-assisted-audio = Klankopsies
trait-heavy-audio = Goeie gehoor nodig
trait-low-input = Eenvoudige kontroles
trait-assisted-input = Toevoeropsies
trait-heavy-input = Veeleisende kontroles
trait-no-language = Taalvry
trait-optional-language = Opsionele taal
trait-low-language = Eenvoudige taal
trait-assisted-language = Taalopsies
trait-heavy-language = Moeilike taal

# Submit page
submit-title = Voeg by Register
submit-lead = Voeg 'n reël by registry.csv op GitHub en open 'n trekversoek.
submit-open-github = Wysig registry.csv op GitHub
