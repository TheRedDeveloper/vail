var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Slaan oor na hoofinhoud\r
nav-primary = Hoofnavigasie\r
nav-create = Skep\r
nav-create-aria = Skep VAIL-etiket\r
nav-search = Blaai\r
nav-search-aria = Blaai deur register\r
nav-search-placeholder = Soek volgens titel of VAIL-etiket (bv. Celeste, L0, I!*)\r
nav-a11y-aria = Vertoon- en leesopsies\r
nav-lang-aria = Taal: { $name }\r
opens-new-tab = (maak in 'n nuwe oortjie oop)\r
\r
# Accessibility menu\r
a11y-menu-title = Vertoon en Lees\r
a11y-theme-label = Tema\r
a11y-theme-dark = Donker\r
a11y-theme-light = Lig\r
a11y-theme-high-contrast = Hoë Kontras\r
a11y-scale-label = Teksgrootte\r
a11y-font-label = Leeslettertipe\r
a11y-font-default = Verstek\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Stel terug na verstek\r
\r
# Language menu\r
lang-menu-title = Taal\r
lang-search-placeholder = Soek tale...\r
lang-search-aria = Soek koppelvlaktale\r
lang-empty = Geen passende tale nie\r
\r
# Home page\r
site-description = VAIL is 'n kort, maklik-leesbare toeganklikheidsetiket vir speletjies, sagteware en interaktiewe dinge.\r
home-lead = 'n Kort toeganklikheidsetiket vir speletjies, sagteware en interaktiewe dinge. 'n VAIL-etiket wys wat iets van jou sig, gehoor, fisiese toevoer en taal vereis.\r
home-example = Voorbeeld:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klik om te sien wat dit beteken, of\r
home-example-aria = Bekyk voorbeeld VAIL-etiket { $tag }\r
home-browse-tags = blaai deur etikette\r
home-create-own = skep jou eie\r
\r
home-demands = Vereistes\r
pillar-vision = Sig\r
pillar-vision-desc = Hoeveel sig nodig is, van speelbaar sonder sig tot besige skerms.\r
pillar-audio = Gehoor\r
pillar-audio-desc = Hoeveel gehoor nodig is, van klankloos gebruik tot verpligte klankseine.\r
pillar-input = Toevoer\r
pillar-input-desc = Hoe vinnig of ingewikkeld die kontroles is, plus ondersteunde toestelle.\r
pillar-language = Taal\r
pillar-language-desc = Hoe ingewikkeld die taal is en watter tale ingesluit is.\r
\r
home-scale = Skaal\r
tier-0-label = Onnodig\r
tier-0-symbol-sr = Simbool 0:\r
tier-0-desc = Nie nodig vir die volle ervaring nie; niks gaan daarsonder verlore nie (bv. \`A0\` stil of met volle onderskrifte, \`L0\` geen woorde).\r
tier-1-label = Opsioneel\r
tier-1-symbol-sr = Simbool 1:\r
tier-1-desc = Voeg betekenis, atmosfeer of gevoel by, maar werk ten volle daarsonder (bv. musiek in \`A1\`, beeldmateriaal in \`V1\`).\r
tier-low-label = Laag\r
tier-low-symbol-sr = Simbool - (koppelteken):\r
tier-low-desc = Baie ligte behoefte: groot koppelvlak, rustige pas of kort, eenvoudige etikette.\r
tier-std-label = Standaard\r
tier-std-symbol-sr = Leeg (geen simbool):\r
tier-std-desc = Gewone alledaagse verwagtinge vir sagteware of speletjies.\r
tier-heavy-label = Hoog\r
tier-heavy-symbol-sr = Simbool ! (uitroepteken):\r
tier-heavy-desc = Hoë vereiste: streng tydtellers, verpligte klankseine, piepklein koppelvlak of moeilike taal.\r
tier-assisted-label = Ondersteund\r
tier-assisted-symbol-sr = Simbool * (asterisk):\r
tier-assisted-desc = Voeg by enige vlak wanneer ingeboude toeganklikheidsopsies ingesluit is.\r
\r
home-devices-title = Toevoertoestelkodes\r
home-devices-note = Saam = EN (\`mk\`), skuinsstreep = OF (\`m/t\`).\r
home-lang-codes-title = Taalkodes\r
home-lang-codes-note = Tweeletter-taalkodes volg na die \`L\`-vlak.\r
home-lang-code-0 = Geen woorde (geen kode)\r
home-lang-code-1-3 = Kodes verbind met \`/\` (bv. \`Len/de\`)\r
home-lang-code-4-plus = Totale aantal tussen hakies (bv. \`L(12)\`)\r
\r
# Input devices\r
device-m = Muis\r
device-k = Sleutelbord\r
device-t = Raak\r
device-p = Pen\r
device-g = Speelbeheerder\r
device-w = Stuurwiel\r
device-w-full = Renstuurwiel\r
device-n = Beweging\r
device-b = Liggaam\r
device-c = Kamera\r
device-v = Stem\r
device-s = Skakelaar\r
device-s-full = Aanpasbare skakelaar\r
device-o = Ander\r
device-o-full = Ander toevoer\r
\r
# Tag explainer & parser\r
explainer-no-tag = Geen VAIL-etiket gegee nie\r
explainer-hint-default = Plaas die VAIL-etiket ná \`#\` in die URL.\r
explainer-invalid-title = Ongeldige VAIL-etiket\r
explainer-expected-format = Verwagte formaat: V[vlak][*]:A[vlak][*]:I[vlak][*][toestelle]:L[vlak][*][tale]\r
explainer-read-overview = Lees die VAIL-oorsig\r
tag-aria = VAIL-etiket { $tag }\r
\r
error-empty-tag = Leë VAIL-etiket.\r
error-slot-count = 4 dele geskei deur dubbelpunte (V:A:I:L) verwag, { $count } gevind.\r
error-invalid-input-tier = Toevoer (I) kan nie 0 of 1 gebruik nie; toevoer is altyd nodig.\r
error-invalid-syntax = Een of meer dele pas nie by die VAIL-formaat nie.\r
\r
subject = { $categoryType ->\r
    [g] Hierdie speletjie\r
    [s] Hierdie sagteware\r
    [w] Hierdie webwerf\r
    [v] Hierdie diens\r
    [e] Hierdie ervaring\r
   *[t] Hierdie ding\r
}\r
subject-mid = { $categoryType ->\r
    [g] hierdie speletjie\r
    [s] hierdie sagteware\r
    [w] hierdie webwerf\r
    [v] hierdie diens\r
    [e] hierdie ervaring\r
   *[t] hierdie ding\r
}\r
\r
desc-v-0 = { $subject } het glad nie sig nodig nie. Blinde gebruikers kan alles daarin gebruik en daaroor praat.\r
desc-v-1 = { $subject } het beeldmateriaal wat betekenis of gevoel byvoeg, maar werk ten volle sonder sig.\r
desc-v-low = { $subject } het net basiese sig nodig, met groot vorms, hoë kontras en 'n eenvoudige koppelvlak.\r
desc-v-std = { $subject } gebruik gewone sig vir tipiese kieslyste, teks en visuele seine.\r
desc-v-heavy = { $subject } het hoë sigvereistes, soos 'n piepklein koppelvlak, seine slegs met kleur of besige skerms.\r
\r
desc-a-0 = { $subject } het glad nie klank nodig nie. Dowe gebruikers kan alles daarin gebruik en daaroor praat.\r
desc-a-1 = { $subject } het klank wat betekenis of gevoel byvoeg, maar werk ten volle sonder gehoor.\r
desc-a-low = { $subject } het net basiese klankbewustheid nodig.\r
desc-a-std = { $subject } gebruik gewone gehoor vir tipiese spraak en klankseine.\r
desc-a-heavy = { $subject } vereis goeie gehoor, soos ritmetydberekening of om die rigting van klank te hoor.\r
\r
desc-i-low = { $subject } gebruik rustige, eenvoudige aksies.\r
desc-i-std = { $subject } gebruik gewone spoed en alledaagse kontroles.\r
desc-i-heavy = { $subject } vereis vinnige reaksies, streng tydtellers of intense kontroles.\r
\r
desc-l-0 = { $subject } het nêrens enige woorde nie.\r
desc-l-1 = { $subject } het woorde, maar werk slegs met ikone en prentjies.\r
desc-l-low = { $subject } gebruik slegs eenvoudige woorde, kort etikette en duidelike aanwysings.\r
desc-l-std = { $subject } gebruik gewone taal vir alledaagse kieslyste en dialoog.\r
desc-l-heavy = { $subject } gebruik moeilike taal, soos lang teks, woordspel of vinnige spraak.\r
\r
assisted-v = Sluit sigopsies in soos kleurblindmodusse of 'n skaalbare koppelvlak.\r
assisted-a = Sluit klankopsies in soos onderskrifte of aparte volumeskuifbalke.\r
assisted-i = Sluit toevoeropsies in soos pasgemaakte sleutels of hulpmodusse.\r
assisted-l = Sluit taalopsies in soos disleksie-vriendelike lettertipes of eenvoudige taal.\r
\r
extra-accepted-input = Aanvaarde toevoer: { $methods }.\r
extra-or = of\r
extra-no-lang = Geen geskrewe of gesproke woorde nie.\r
extra-lang-count = Ondersteun { $count } { $count ->\r
    [one] taal\r
   *[other] tale\r
}.\r
extra-lang-list = { $count ->\r
    [one] Ondersteunde taal\r
   *[other] Ondersteunde tale\r
}: { $list }.\r
\r
# Browse page\r
search-title = Blaai deur Register - VAIL\r
search-empty-title = Geen passende inskrywings gevind nie\r
search-empty-body = Kry jy nie wat jy soek nie?\r
search-empty-cta = Voeg dit self by\r
search-inspect-tag = Bekyk VAIL-etiket\r
search-pagination = Bladsynavigasie\r
search-prev = Vorige\r
search-next = Volgende\r
search-page-of = Bladsy { $current } van { $total }\r
search-status = Wys { $shown } van { $total } { $total ->\r
    [one] inskrywing\r
   *[other] inskrywings\r
}, bladsy { $current } van { $totalPages }.\r
search-status-empty = Geen passende inskrywings gevind nie.\r
\r
# Quiz page\r
quiz-title = Skep 'n VAIL-etiket - VAIL\r
quiz-step-status = Stap { $current } van { $total }\r
quiz-cat-heading = Waarvoor is dit?\r
quiz-cat-game = Speletjie\r
quiz-cat-game-desc = Videospeletjie of interaktiewe speletjie\r
quiz-cat-software = Sagteware\r
quiz-cat-software-desc = Toep, nutsding of program\r
quiz-cat-website = Webwerf\r
quiz-cat-website-desc = Webblad of aanlynwinkel\r
quiz-cat-service = Diens\r
quiz-cat-service-desc = Bankdienste, besprekings, reise of ondersteuning\r
quiz-cat-experience = Ervaring\r
quiz-cat-experience-desc = VR/AR, ontsnapkamer of museum\r
quiz-cat-thing = Ding\r
quiz-cat-thing-desc = Toestel, kaartjiemasjien of ander ding\r
\r
quiz-v-tier-heading = Hoeveel sig het { $subject-mid } nodig?\r
quiz-v-assisted-heading = Sluit { $subject-mid } sigopsies in?\r
quiz-v-assisted-yes-desc = Kleurblindmodusse, skaalbare koppelvlak, hoë kontras of skermvoorlesing\r
quiz-v-assisted-no-desc = Geen ingeboude sigopsies nie\r
\r
quiz-a-tier-heading = Hoeveel gehoor het { $subject-mid } nodig?\r
quiz-a-assisted-heading = Sluit { $subject-mid } klankopsies in?\r
quiz-a-assisted-yes-desc = Onderskrifte, visuele klankseine of aparte volumeskuifbalke\r
quiz-a-assisted-no-desc = Geen ingeboude klankopsies nie\r
\r
quiz-i-tier-heading = Hoe veeleisend is die kontroles en tydsberekening vir { $subject-mid }?\r
quiz-i-tier-note = Toevoer is altyd nodig, so \`0\` en \`1\` geld nie.\r
quiz-i-assisted-heading = Sluit { $subject-mid } toevoeropsies in?\r
quiz-i-assisted-yes-desc = Pasgemaakte sleutels, wissel in plaas van inhou, spoedskuifbalke of hulpmodusse\r
quiz-i-assisted-no-desc = Geen ingeboude toevoeropsies nie\r
quiz-i-methods-heading = Watter toevoertoestelle werk daarmee?\r
quiz-i-methods-placeholder = bv. Muis + Sleutelbord, Raak\r
quiz-i-methods-group = Toevoeropsie { $index }\r
quiz-i-methods-remove = Verwyder toevoeropsie\r
quiz-i-methods-add = + Voeg nog 'n toevoeropsie by\r
\r
quiz-l-tier-heading = Hoe ingewikkeld is die taal in { $subject-mid }?\r
quiz-l-assisted-heading = Sluit { $subject-mid } taalopsies in?\r
quiz-l-assisted-yes-desc = Disleksie-vriendelike lettertipes, eenvoudige taal of woordgidse\r
quiz-l-assisted-no-desc = Geen ingeboude taalopsies nie\r
quiz-l-count-heading = Hoeveel tale het { $subject-mid }?\r
quiz-l-count-aria = Aantal ondersteunde tale\r
quiz-l-count-error = Voer 'n heelgetal van 1 of meer in.\r
quiz-l-count-note = Geskryf as \`({ $count })\`.\r
quiz-l-codes-heading = Watter { $count ->\r
    [one] taal\r
   *[other] tale\r
} het { $subject-mid }?\r
quiz-l-search-placeholder = Soek tale (bv. Afrikaans, ja, Spaans)\r
quiz-l-search-aria = Soek tale\r
quiz-l-selected-count = { $selected } / { $total } gekies\r
quiz-l-empty = Geen tale pas by "{ $query }" nie.\r
\r
quiz-yes = Ja\r
quiz-no = Nee\r
quiz-result-heading = Jou VAIL-etiket is gereed\r
quiz-open-explainer = Maak oop in verduideliker\r
quiz-snippet-url = Verduideliker-skakel\r
quiz-snippet-tag = Gewone etiket\r
quiz-copy = Kopieer\r
quiz-copied = Gekopieer!\r
quiz-back = Terug\r
quiz-start-over = Begin oor\r
quiz-continue = Gaan voort\r
quiz-finish = Voltooi\r
quiz-add-to-registry = Voeg by register\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL-toeganklikheidsetiket: { $vail }.\r
item-edit-entry = Wysig op GitHub\r
item-like-this-g = Soortgelyke speletjies\r
item-like-this-s = Soortgelyke sagteware\r
item-like-this-w = Soortgelyke webwerwe\r
item-like-this-v = Soortgelyke dienste\r
item-like-this-e = Soortgelyke ervarings\r
item-like-this-t = Soortgelyke dinge\r
\r
trait-across-categories = Oor kategorieë heen ({ $count })\r
trait-no-vision = Geen sig nodig nie\r
trait-optional-vision = Opsionele sig\r
trait-low-vision = Min sig nodig\r
trait-assisted-vision = Sigopsies\r
trait-heavy-vision = Hoë sigvereistes\r
trait-no-audio = Geen gehoor nodig nie\r
trait-optional-audio = Opsionele gehoor\r
trait-low-audio = Min gehoor nodig\r
trait-assisted-audio = Klankopsies\r
trait-heavy-audio = Goeie gehoor nodig\r
trait-low-input = Eenvoudige kontroles\r
trait-assisted-input = Toevoeropsies\r
trait-heavy-input = Veeleisende kontroles\r
trait-no-language = Taalvry\r
trait-optional-language = Opsionele taal\r
trait-low-language = Eenvoudige taal\r
trait-assisted-language = Taalopsies\r
trait-heavy-language = Moeilike taal\r
\r
# Submit page\r
submit-title = Voeg by Register\r
submit-lead = Voeg 'n reël by registry.csv op GitHub en open 'n trekversoek.\r
submit-open-github = Wysig registry.csv op GitHub\r
`;export{e as default};