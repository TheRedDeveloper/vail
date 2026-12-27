# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Pereiti prie pagrindinio turinio
nav-primary = Pagrindinė navigacija
nav-create = Sukurti
nav-create-aria = Sukurti VAIL žymą
nav-search = Naršyti
nav-search-aria = Naršyti registre
nav-search-placeholder = Ieškoti pagal pavadinimą arba VAIL žymą (pvz., Celeste, L0, I!*)
nav-a11y-aria = Rodymo ir skaitymo parinktys
nav-lang-aria = Kalba: { $name }
opens-new-tab = (atsidaro naujame skirtuke)

# Accessibility menu
a11y-menu-title = Rodymas ir skaitymas
a11y-theme-label = Tema
a11y-theme-dark = Tamsi
a11y-theme-light = Šviesi
a11y-theme-high-contrast = Didelis kontrastas
a11y-scale-label = Teksto dydis
a11y-font-label = Skaitymo šriftas
a11y-font-default = Numatytasis
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Atkurti numatytuosius

# Language menu
lang-menu-title = Kalba
lang-search-placeholder = Ieškoti kalbų...
lang-search-aria = Ieškoti sąsajos kalbų
lang-empty = Atitinkančių kalbų nėra

# Home page
site-description = VAIL yra trumpa, lengvai suprantama prieinamumo žyma žaidimams, programinei įrangai ir interaktyviems dalykams.
home-lead = Trumpa prieinamumo žyma žaidimams, programinei įrangai ir interaktyviems dalykams. VAIL žyma parodo, ko kažkas reikalauja iš tavo regos, klausos, fizinės įvesties ir kalbos.
home-example = Pavyzdys:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = spustelėk, kad pamatytum, ką reiškia, arba
home-example-aria = Apžiūrėti pavyzdinę VAIL žymą { $tag }
home-browse-tags = naršyk žymas
home-create-own = susikurk savo

home-demands = Reikalavimai
pillar-vision = Rega
pillar-vision-desc = Kiek regos reikia – nuo žaidimo be regos iki apkrautų ekranų.
pillar-audio = Klausa
pillar-audio-desc = Kiek klausos reikia – nuo naudojimo be garso iki būtinų garsinių signalų.
pillar-input = Įvestis
pillar-input-desc = Koks greitas ar sudėtingas valdymas ir kokie įrenginiai palaikomi.
pillar-language = Kalba
pillar-language-desc = Kokia sudėtinga kalba ir kokios kalbos įtrauktos.

home-scale = Skalė
tier-0-label = Nereikalinga
tier-0-symbol-sr = Simbolis 0:
tier-0-desc = Nereikalinga visavertei patirčiai; be to niekas neprarandama (pvz., `A0` be garso arba su pilnais subtitrais, `L0` be žodžių).
tier-1-label = Pasirinktinai
tier-1-symbol-sr = Simbolis 1:
tier-1-desc = Prideda prasmės, atmosferos ar jausmo, bet visiškai veikia ir be to (pvz., muzika `A1`, vaizdai `V1`).
tier-low-label = Žema
tier-low-symbol-sr = Simbolis - (brūkšnelis):
tier-low-desc = Labai mažas poreikis: didelė sąsaja, ramus tempas arba trumpi, paprasti užrašai.
tier-std-label = Standartinė
tier-std-symbol-sr = Tuščia (be simbolio):
tier-std-desc = Įprasti kasdieniai lūkesčiai programinei įrangai ar žaidimams.
tier-heavy-label = Aukšta
tier-heavy-symbol-sr = Simbolis ! (šauktukas):
tier-heavy-desc = Didelis poreikis: griežti laikmačiai, būtini garsiniai signalai, smulki sąsaja arba sudėtinga kalba.
tier-assisted-label = Su pagalba
tier-assisted-symbol-sr = Simbolis * (žvaigždutė):
tier-assisted-desc = Pridėk prie bet kurio lygio, kai yra integruotos prieinamumo parinktys.

home-devices-title = Įvesties įrenginių kodai
home-devices-note = Kartu = IR (`mk`), pasvirasis brūkšnys = ARBA (`m/t`).
home-lang-codes-title = Kalbų kodai
home-lang-codes-note = Dviejų raidžių kalbų kodai rašomi po `L` lygio.
home-lang-code-0 = Jokių žodžių (be kodo)
home-lang-code-1-3 = Kodai sujungti `/` (pvz., `Len/de`)
home-lang-code-4-plus = Bendras skaičius skliaustuose (pvz., `L(12)`)

# Input devices
device-m = Pelė
device-k = Klaviatūra
device-t = Lietimas
device-p = Rašiklis
device-g = Žaidimų pultas
device-w = Vairas
device-w-full = Lenktyninis vairas
device-n = Judesys
device-b = Kūnas
device-c = Kamera
device-v = Balsas
device-s = Jungiklis
device-s-full = Pritaikomasis jungiklis
device-o = Kita
device-o-full = Kita įvestis

# Tag explainer & parser
explainer-no-tag = Nepateikta jokia VAIL žyma
explainer-hint-default = Įrašyk VAIL žymą po `#` URL adrese.
explainer-invalid-title = Netinkama VAIL žyma
explainer-expected-format = Tikėtinas formatas: V[lygis][*]:A[lygis][*]:I[lygis][*][įrenginiai]:L[lygis][*][kalbos]
explainer-read-overview = Skaityti VAIL apžvalgą
tag-aria = VAIL žyma { $tag }

error-empty-tag = Tuščia VAIL žyma.
error-slot-count = Tikėtasi 4 dvitaškiais atskirtų dalių (V:A:I:L), rasta { $count }.
error-invalid-input-tier = Įvestis (I) negali naudoti 0 arba 1; įvestis visada būtina.
error-invalid-syntax = Viena ar daugiau dalių neatitinka VAIL formato.

subject = { $categoryType ->
    [g] Šis žaidimas
    [s] Ši programinė įranga
    [w] Ši svetainė
    [v] Ši paslauga
    [e] Ši patirtis
   *[t] Šis dalykas
}
subject-mid = { $categoryType ->
    [g] šis žaidimas
    [s] ši programinė įranga
    [w] ši svetainė
    [v] ši paslauga
    [e] ši patirtis
   *[t] šis dalykas
}

desc-v-0 = { $categoryType ->
    [g] Šiam žaidimui
    [s] Šiai programinei įrangai
    [w] Šiai svetainei
    [v] Šiai paslaugai
    [e] Šiai patirčiai
   *[t] Šiam dalykui
} regos visai nereikia. Neregiai naudotojai gali naudoti ir aptarti viską, kas { $categoryType ->
    [g] jame
    [t] jame
   *[other] joje
} yra.
desc-v-1 = { $subject } turi vaizdų, kurie prideda prasmės ar jausmo, bet visiškai veikia ir be regos.
desc-v-low = { $categoryType ->
    [g] Šiam žaidimui
    [s] Šiai programinei įrangai
    [w] Šiai svetainei
    [v] Šiai paslaugai
    [e] Šiai patirčiai
   *[t] Šiam dalykui
} reikia tik pagrindinės regos – su didelėmis formomis, dideliu kontrastu ir paprasta sąsaja.
desc-v-std = { $subject } naudoja įprastą regą tipiniams meniu, tekstui ir vaizdiniams signalams.
desc-v-heavy = { $subject } kelia aukštus regos reikalavimus, pavyzdžiui, smulkią sąsają, tik spalva paremtus signalus ar apkrautus ekranus.

desc-a-0 = { $categoryType ->
    [g] Šiam žaidimui
    [s] Šiai programinei įrangai
    [w] Šiai svetainei
    [v] Šiai paslaugai
    [e] Šiai patirčiai
   *[t] Šiam dalykui
} garso visai nereikia. Kurtieji naudotojai gali naudoti ir aptarti viską, kas { $categoryType ->
    [g] jame
    [t] jame
   *[other] joje
} yra.
desc-a-1 = { $subject } turi garsų, kurie prideda prasmės ar jausmo, bet visiškai veikia ir be klausos.
desc-a-low = { $categoryType ->
    [g] Šiam žaidimui
    [s] Šiai programinei įrangai
    [w] Šiai svetainei
    [v] Šiai paslaugai
    [e] Šiai patirčiai
   *[t] Šiam dalykui
} reikia tik pagrindinio garso suvokimo.
desc-a-std = { $subject } naudoja įprastą klausą tipinei kalbai ir garsiniams signalams.
desc-a-heavy = { $categoryType ->
    [g] Šiam žaidimui
    [s] Šiai programinei įrangai
    [w] Šiai svetainei
    [v] Šiai paslaugai
    [e] Šiai patirčiai
   *[t] Šiam dalykui
} reikia geros klausos, pavyzdžiui, ritmo pajautimui ar garso krypties klausymui.

desc-i-low = { $subject } naudoja ramius, paprastus veiksmus.
desc-i-std = { $subject } naudoja įprastą greitį ir kasdienį valdymą.
desc-i-heavy = { $categoryType ->
    [g] Šiam žaidimui
    [s] Šiai programinei įrangai
    [w] Šiai svetainei
    [v] Šiai paslaugai
    [e] Šiai patirčiai
   *[t] Šiam dalykui
} reikia greitų reakcijų, griežtų laikmačių ar intensyvaus valdymo.

desc-l-0 = { $categoryType ->
    [g] Šiame žaidime
    [s] Šioje programinėje įrangoje
    [w] Šioje svetainėje
    [v] Šioje paslaugoje
    [e] Šioje patirtyje
   *[t] Šiame dalyke
} niekur nėra žodžių.
desc-l-1 = { $subject } turi žodžių, bet veikia vien su piktogramomis ir paveikslėliais.
desc-l-low = { $subject } naudoja tik paprastus žodžius, trumpus užrašus ir aiškius nurodymus.
desc-l-std = { $subject } naudoja įprastą kalbą kasdieniams meniu ir dialogams.
desc-l-heavy = { $subject } naudoja sudėtingą kalbą, pavyzdžiui, ilgus tekstus, žodžių žaismą ar greitą šneką.

assisted-v = Apima regos parinktis, tokias kaip daltonizmo režimai ar keičiamo dydžio sąsaja.
assisted-a = Apima garso parinktis, tokias kaip subtitrai ar atskiri garsumo slankikliai.
assisted-i = Apima įvesties parinktis, tokias kaip pasirinktiniai klavišai ar pagalbiniai režimai.
assisted-l = Apima kalbos parinktis, tokias kaip disleksijai pritaikyti šriftai ar paprasta kalba.

extra-accepted-input = Priimama įvestis: { $methods }.
extra-or = arba
extra-no-lang = Nėra rašytinių ar sakytinių žodžių.
extra-lang-count = Palaiko { $count } { $count ->
    [one] kalbą
    [few] kalbas
    [many] kalbos
   *[other] kalbų
}.
extra-lang-list = { $count ->
    [one] Palaikoma kalba
   *[other] Palaikomos kalbos
}: { $list }.

# Browse page
search-title = Naršyti registre - VAIL
search-empty-title = Atitinkančių įrašų nerasta
search-empty-body = Nerandi to, ko ieškai?
search-empty-cta = Pridėk pats
search-inspect-tag = Apžiūrėti VAIL žymą
search-pagination = Puslapiavimas
search-prev = Ankstesnis
search-next = Kitas
search-page-of = { $current } psl. iš { $total }
search-status = Rodoma { $shown } iš { $total } { $total ->
    [one] įrašo
    [few] įrašų
    [many] įrašo
   *[other] įrašų
}, { $current } psl. iš { $totalPages }.
search-status-empty = Atitinkančių įrašų nerasta.

# Quiz page
quiz-title = Sukurti VAIL žymą - VAIL
quiz-step-status = { $current } žingsnis iš { $total }
quiz-cat-heading = Kam tai skirta?
quiz-cat-game = Žaidimas
quiz-cat-game-desc = Vaizdo žaidimas arba interaktyvus žaidimas
quiz-cat-software = Programinė įranga
quiz-cat-software-desc = Programėlė, įrankis arba programa
quiz-cat-website = Svetainė
quiz-cat-website-desc = Tinklalapis arba internetinė parduotuvė
quiz-cat-service = Paslauga
quiz-cat-service-desc = Bankininkystė, užsakymai, kelionės arba pagalba
quiz-cat-experience = Patirtis
quiz-cat-experience-desc = VR/AR, pabėgimo kambarys arba muziejus
quiz-cat-thing = Dalykas
quiz-cat-thing-desc = Įrenginys, bilietų automatas arba kitas dalykas

quiz-v-tier-heading = Kiek regos reikia { $categoryType ->
    [g] šiam žaidimui
    [s] šiai programinei įrangai
    [w] šiai svetainei
    [v] šiai paslaugai
    [e] šiai patirčiai
   *[t] šiam dalykui
}?
quiz-v-assisted-heading = Ar { $subject-mid } turi regos parinkčių?
quiz-v-assisted-yes-desc = Daltonizmo režimai, keičiamo dydžio sąsaja, didelis kontrastas arba ekrano skaitymas
quiz-v-assisted-no-desc = Nėra integruotų regos parinkčių

quiz-a-tier-heading = Kiek klausos reikia { $categoryType ->
    [g] šiam žaidimui
    [s] šiai programinei įrangai
    [w] šiai svetainei
    [v] šiai paslaugai
    [e] šiai patirčiai
   *[t] šiam dalykui
}?
quiz-a-assisted-heading = Ar { $subject-mid } turi garso parinkčių?
quiz-a-assisted-yes-desc = Subtitrai, vaizdiniai garso signalai arba atskiri garsumo slankikliai
quiz-a-assisted-no-desc = Nėra integruotų garso parinkčių

quiz-i-tier-heading = Kiek reiklūs valdymas ir laiko ribos { $categoryType ->
    [g] šiam žaidimui
    [s] šiai programinei įrangai
    [w] šiai svetainei
    [v] šiai paslaugai
    [e] šiai patirčiai
   *[t] šiam dalykui
}?
quiz-i-tier-note = Įvestis visada reikalinga, todėl `0` ir `1` netaikomi.
quiz-i-assisted-heading = Ar { $subject-mid } turi įvesties parinkčių?
quiz-i-assisted-yes-desc = Pasirinktiniai klavišai, perjungimas vietoj laikymo, greičio slankikliai arba pagalbiniai režimai
quiz-i-assisted-no-desc = Nėra integruotų įvesties parinkčių
quiz-i-methods-heading = Kokie įvesties įrenginiai su { $categoryType ->
    [g] juo
    [t] juo
   *[other] ja
} veikia?
quiz-i-methods-placeholder = pvz., Pelė + Klaviatūra, Lietimas
quiz-i-methods-group = Įvesties parinktis { $index }
quiz-i-methods-remove = Pašalinti įvesties parinktį
quiz-i-methods-add = + Pridėti kitą įvesties parinktį

quiz-l-tier-heading = Kokia sudėtinga kalba { $categoryType ->
    [g] šiame žaidime
    [s] šioje programinėje įrangoje
    [w] šioje svetainėje
    [v] šioje paslaugoje
    [e] šioje patirtyje
   *[t] šiame dalyke
}?
quiz-l-assisted-heading = Ar { $subject-mid } turi kalbos parinkčių?
quiz-l-assisted-yes-desc = Disleksijai pritaikyti šriftai, paprasta kalba arba žodžių paaiškinimai
quiz-l-assisted-no-desc = Nėra integruotų kalbos parinkčių
quiz-l-count-heading = Kiek kalbų turi { $subject-mid }?
quiz-l-count-aria = Palaikomų kalbų skaičius
quiz-l-count-error = Įvesk sveikąjį skaičių, lygų 1 arba didesnį.
quiz-l-count-note = Rašoma kaip `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Kokią kalbą
   *[other] Kokias kalbas
} turi { $subject-mid }?
quiz-l-search-placeholder = Ieškoti kalbų (pvz., lietuvių, ja, ispanų)
quiz-l-search-aria = Ieškoti kalbų
quiz-l-selected-count = Pasirinkta { $selected } / { $total }
quiz-l-empty = Jokia kalba neatitinka „{ $query }“.

quiz-yes = Taip
quiz-no = Ne
quiz-result-heading = Tavo VAIL žyma paruošta
quiz-open-explainer = Atidaryti paaiškinime
quiz-snippet-url = Paaiškinimo nuoroda
quiz-snippet-tag = Paprasta žyma
quiz-copy = Kopijuoti
quiz-copied = Nukopijuota!
quiz-back = Atgal
quiz-start-over = Pradėti iš naujo
quiz-continue = Tęsti
quiz-finish = Baigti
quiz-add-to-registry = Pridėti į registrą

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL prieinamumo žyma: { $vail }.
item-edit-entry = Redaguoti GitHub
item-like-this-g = Panašūs žaidimai
item-like-this-s = Panaši programinė įranga
item-like-this-w = Panašios svetainės
item-like-this-v = Panašios paslaugos
item-like-this-e = Panašios patirtys
item-like-this-t = Panašūs dalykai

trait-across-categories = Visose kategorijose ({ $count })
trait-no-vision = Rega nereikalinga
trait-optional-vision = Pasirinktinė rega
trait-low-vision = Maži regos reikalavimai
trait-assisted-vision = Regos parinktys
trait-heavy-vision = Dideli regos reikalavimai
trait-no-audio = Klausa nereikalinga
trait-optional-audio = Pasirinktinė klausa
trait-low-audio = Maži klausos reikalavimai
trait-assisted-audio = Garso parinktys
trait-heavy-audio = Dideli klausos reikalavimai
trait-low-input = Maži įvesties reikalavimai
trait-assisted-input = Įvesties parinktys
trait-heavy-input = Dideli įvesties reikalavimai
trait-no-language = Be kalbos
trait-optional-language = Pasirinktinė kalba
trait-low-language = Pagrindinė kalba
trait-assisted-language = Kalbos parinktys
trait-heavy-language = Dideli kalbos reikalavimai

# Submit page
submit-title = Pridėti į registrą
submit-lead = Pridėk eilutę į registry.csv GitHub svetainėje ir atidaryk pull request.
submit-open-github = Redaguoti registry.csv GitHub
