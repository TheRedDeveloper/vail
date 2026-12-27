var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Pereiti prie pagrindinio turinio\r
nav-primary = Pagrindinė navigacija\r
nav-create = Sukurti\r
nav-create-aria = Sukurti VAIL žymą\r
nav-search = Naršyti\r
nav-search-aria = Naršyti registre\r
nav-search-placeholder = Ieškoti pagal pavadinimą arba VAIL žymą (pvz., Celeste, L0, I!*)\r
nav-a11y-aria = Rodymo ir skaitymo parinktys\r
nav-lang-aria = Kalba: { $name }\r
opens-new-tab = (atsidaro naujame skirtuke)\r
\r
# Accessibility menu\r
a11y-menu-title = Rodymas ir skaitymas\r
a11y-theme-label = Tema\r
a11y-theme-dark = Tamsi\r
a11y-theme-light = Šviesi\r
a11y-theme-high-contrast = Didelis kontrastas\r
a11y-scale-label = Teksto dydis\r
a11y-font-label = Skaitymo šriftas\r
a11y-font-default = Numatytasis\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Atkurti numatytuosius\r
\r
# Language menu\r
lang-menu-title = Kalba\r
lang-search-placeholder = Ieškoti kalbų...\r
lang-search-aria = Ieškoti sąsajos kalbų\r
lang-empty = Atitinkančių kalbų nėra\r
\r
# Home page\r
site-description = VAIL yra trumpa, lengvai suprantama prieinamumo žyma žaidimams, programinei įrangai ir interaktyviems dalykams.\r
home-lead = Trumpa prieinamumo žyma žaidimams, programinei įrangai ir interaktyviems dalykams. VAIL žyma parodo, ko kažkas reikalauja iš tavo regos, klausos, fizinės įvesties ir kalbos.\r
home-example = Pavyzdys:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = spustelėk, kad pamatytum, ką reiškia, arba\r
home-example-aria = Apžiūrėti pavyzdinę VAIL žymą { $tag }\r
home-browse-tags = naršyk žymas\r
home-create-own = susikurk savo\r
\r
home-demands = Reikalavimai\r
pillar-vision = Rega\r
pillar-vision-desc = Kiek regos reikia – nuo žaidimo be regos iki apkrautų ekranų.\r
pillar-audio = Klausa\r
pillar-audio-desc = Kiek klausos reikia – nuo naudojimo be garso iki būtinų garsinių signalų.\r
pillar-input = Įvestis\r
pillar-input-desc = Koks greitas ar sudėtingas valdymas ir kokie įrenginiai palaikomi.\r
pillar-language = Kalba\r
pillar-language-desc = Kokia sudėtinga kalba ir kokios kalbos įtrauktos.\r
\r
home-scale = Skalė\r
tier-0-label = Nereikalinga\r
tier-0-symbol-sr = Simbolis 0:\r
tier-0-desc = Nereikalinga visavertei patirčiai; be to niekas neprarandama (pvz., \`A0\` be garso arba su pilnais subtitrais, \`L0\` be žodžių).\r
tier-1-label = Pasirinktinai\r
tier-1-symbol-sr = Simbolis 1:\r
tier-1-desc = Prideda prasmės, atmosferos ar jausmo, bet visiškai veikia ir be to (pvz., muzika \`A1\`, vaizdai \`V1\`).\r
tier-low-label = Žema\r
tier-low-symbol-sr = Simbolis - (brūkšnelis):\r
tier-low-desc = Labai mažas poreikis: didelė sąsaja, ramus tempas arba trumpi, paprasti užrašai.\r
tier-std-label = Standartinė\r
tier-std-symbol-sr = Tuščia (be simbolio):\r
tier-std-desc = Įprasti kasdieniai lūkesčiai programinei įrangai ar žaidimams.\r
tier-heavy-label = Aukšta\r
tier-heavy-symbol-sr = Simbolis ! (šauktukas):\r
tier-heavy-desc = Didelis poreikis: griežti laikmačiai, būtini garsiniai signalai, smulki sąsaja arba sudėtinga kalba.\r
tier-assisted-label = Su pagalba\r
tier-assisted-symbol-sr = Simbolis * (žvaigždutė):\r
tier-assisted-desc = Pridėk prie bet kurio lygio, kai yra integruotos prieinamumo parinktys.\r
\r
home-devices-title = Įvesties įrenginių kodai\r
home-devices-note = Kartu = IR (\`mk\`), pasvirasis brūkšnys = ARBA (\`m/t\`).\r
home-lang-codes-title = Kalbų kodai\r
home-lang-codes-note = Dviejų raidžių kalbų kodai rašomi po \`L\` lygio.\r
home-lang-code-0 = Jokių žodžių (be kodo)\r
home-lang-code-1-3 = Kodai sujungti \`/\` (pvz., \`Len/de\`)\r
home-lang-code-4-plus = Bendras skaičius skliaustuose (pvz., \`L(12)\`)\r
\r
# Input devices\r
device-m = Pelė\r
device-k = Klaviatūra\r
device-t = Lietimas\r
device-p = Rašiklis\r
device-g = Žaidimų pultas\r
device-w = Vairas\r
device-w-full = Lenktyninis vairas\r
device-n = Judesys\r
device-b = Kūnas\r
device-c = Kamera\r
device-v = Balsas\r
device-s = Jungiklis\r
device-s-full = Pritaikomasis jungiklis\r
device-o = Kita\r
device-o-full = Kita įvestis\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nepateikta jokia VAIL žyma\r
explainer-hint-default = Įrašyk VAIL žymą po \`#\` URL adrese.\r
explainer-invalid-title = Netinkama VAIL žyma\r
explainer-expected-format = Tikėtinas formatas: V[lygis][*]:A[lygis][*]:I[lygis][*][įrenginiai]:L[lygis][*][kalbos]\r
explainer-read-overview = Skaityti VAIL apžvalgą\r
tag-aria = VAIL žyma { $tag }\r
\r
error-empty-tag = Tuščia VAIL žyma.\r
error-slot-count = Tikėtasi 4 dvitaškiais atskirtų dalių (V:A:I:L), rasta { $count }.\r
error-invalid-input-tier = Įvestis (I) negali naudoti 0 arba 1; įvestis visada būtina.\r
error-invalid-syntax = Viena ar daugiau dalių neatitinka VAIL formato.\r
\r
subject = { $categoryType ->\r
    [g] Šis žaidimas\r
    [s] Ši programinė įranga\r
    [w] Ši svetainė\r
    [v] Ši paslauga\r
    [e] Ši patirtis\r
   *[t] Šis dalykas\r
}\r
subject-mid = { $categoryType ->\r
    [g] šis žaidimas\r
    [s] ši programinė įranga\r
    [w] ši svetainė\r
    [v] ši paslauga\r
    [e] ši patirtis\r
   *[t] šis dalykas\r
}\r
\r
desc-v-0 = { $categoryType ->\r
    [g] Šiam žaidimui\r
    [s] Šiai programinei įrangai\r
    [w] Šiai svetainei\r
    [v] Šiai paslaugai\r
    [e] Šiai patirčiai\r
   *[t] Šiam dalykui\r
} regos visai nereikia. Neregiai naudotojai gali naudoti ir aptarti viską, kas { $categoryType ->\r
    [g] jame\r
    [t] jame\r
   *[other] joje\r
} yra.\r
desc-v-1 = { $subject } turi vaizdų, kurie prideda prasmės ar jausmo, bet visiškai veikia ir be regos.\r
desc-v-low = { $categoryType ->\r
    [g] Šiam žaidimui\r
    [s] Šiai programinei įrangai\r
    [w] Šiai svetainei\r
    [v] Šiai paslaugai\r
    [e] Šiai patirčiai\r
   *[t] Šiam dalykui\r
} reikia tik pagrindinės regos – su didelėmis formomis, dideliu kontrastu ir paprasta sąsaja.\r
desc-v-std = { $subject } naudoja įprastą regą tipiniams meniu, tekstui ir vaizdiniams signalams.\r
desc-v-heavy = { $subject } kelia aukštus regos reikalavimus, pavyzdžiui, smulkią sąsają, tik spalva paremtus signalus ar apkrautus ekranus.\r
\r
desc-a-0 = { $categoryType ->\r
    [g] Šiam žaidimui\r
    [s] Šiai programinei įrangai\r
    [w] Šiai svetainei\r
    [v] Šiai paslaugai\r
    [e] Šiai patirčiai\r
   *[t] Šiam dalykui\r
} garso visai nereikia. Kurtieji naudotojai gali naudoti ir aptarti viską, kas { $categoryType ->\r
    [g] jame\r
    [t] jame\r
   *[other] joje\r
} yra.\r
desc-a-1 = { $subject } turi garsų, kurie prideda prasmės ar jausmo, bet visiškai veikia ir be klausos.\r
desc-a-low = { $categoryType ->\r
    [g] Šiam žaidimui\r
    [s] Šiai programinei įrangai\r
    [w] Šiai svetainei\r
    [v] Šiai paslaugai\r
    [e] Šiai patirčiai\r
   *[t] Šiam dalykui\r
} reikia tik pagrindinio garso suvokimo.\r
desc-a-std = { $subject } naudoja įprastą klausą tipinei kalbai ir garsiniams signalams.\r
desc-a-heavy = { $categoryType ->\r
    [g] Šiam žaidimui\r
    [s] Šiai programinei įrangai\r
    [w] Šiai svetainei\r
    [v] Šiai paslaugai\r
    [e] Šiai patirčiai\r
   *[t] Šiam dalykui\r
} reikia geros klausos, pavyzdžiui, ritmo pajautimui ar garso krypties klausymui.\r
\r
desc-i-low = { $subject } naudoja ramius, paprastus veiksmus.\r
desc-i-std = { $subject } naudoja įprastą greitį ir kasdienį valdymą.\r
desc-i-heavy = { $categoryType ->\r
    [g] Šiam žaidimui\r
    [s] Šiai programinei įrangai\r
    [w] Šiai svetainei\r
    [v] Šiai paslaugai\r
    [e] Šiai patirčiai\r
   *[t] Šiam dalykui\r
} reikia greitų reakcijų, griežtų laikmačių ar intensyvaus valdymo.\r
\r
desc-l-0 = { $categoryType ->\r
    [g] Šiame žaidime\r
    [s] Šioje programinėje įrangoje\r
    [w] Šioje svetainėje\r
    [v] Šioje paslaugoje\r
    [e] Šioje patirtyje\r
   *[t] Šiame dalyke\r
} niekur nėra žodžių.\r
desc-l-1 = { $subject } turi žodžių, bet veikia vien su piktogramomis ir paveikslėliais.\r
desc-l-low = { $subject } naudoja tik paprastus žodžius, trumpus užrašus ir aiškius nurodymus.\r
desc-l-std = { $subject } naudoja įprastą kalbą kasdieniams meniu ir dialogams.\r
desc-l-heavy = { $subject } naudoja sudėtingą kalbą, pavyzdžiui, ilgus tekstus, žodžių žaismą ar greitą šneką.\r
\r
assisted-v = Apima regos parinktis, tokias kaip daltonizmo režimai ar keičiamo dydžio sąsaja.\r
assisted-a = Apima garso parinktis, tokias kaip subtitrai ar atskiri garsumo slankikliai.\r
assisted-i = Apima įvesties parinktis, tokias kaip pasirinktiniai klavišai ar pagalbiniai režimai.\r
assisted-l = Apima kalbos parinktis, tokias kaip disleksijai pritaikyti šriftai ar paprasta kalba.\r
\r
extra-accepted-input = Priimama įvestis: { $methods }.\r
extra-or = arba\r
extra-no-lang = Nėra rašytinių ar sakytinių žodžių.\r
extra-lang-count = Palaiko { $count } { $count ->\r
    [one] kalbą\r
    [few] kalbas\r
    [many] kalbos\r
   *[other] kalbų\r
}.\r
extra-lang-list = { $count ->\r
    [one] Palaikoma kalba\r
   *[other] Palaikomos kalbos\r
}: { $list }.\r
\r
# Browse page\r
search-title = Naršyti registre - VAIL\r
search-empty-title = Atitinkančių įrašų nerasta\r
search-empty-body = Nerandi to, ko ieškai?\r
search-empty-cta = Pridėk pats\r
search-inspect-tag = Apžiūrėti VAIL žymą\r
search-pagination = Puslapiavimas\r
search-prev = Ankstesnis\r
search-next = Kitas\r
search-page-of = { $current } psl. iš { $total }\r
search-status = Rodoma { $shown } iš { $total } { $total ->\r
    [one] įrašo\r
    [few] įrašų\r
    [many] įrašo\r
   *[other] įrašų\r
}, { $current } psl. iš { $totalPages }.\r
search-status-empty = Atitinkančių įrašų nerasta.\r
\r
# Quiz page\r
quiz-title = Sukurti VAIL žymą - VAIL\r
quiz-step-status = { $current } žingsnis iš { $total }\r
quiz-cat-heading = Kam tai skirta?\r
quiz-cat-game = Žaidimas\r
quiz-cat-game-desc = Vaizdo žaidimas arba interaktyvus žaidimas\r
quiz-cat-software = Programinė įranga\r
quiz-cat-software-desc = Programėlė, įrankis arba programa\r
quiz-cat-website = Svetainė\r
quiz-cat-website-desc = Tinklalapis arba internetinė parduotuvė\r
quiz-cat-service = Paslauga\r
quiz-cat-service-desc = Bankininkystė, užsakymai, kelionės arba pagalba\r
quiz-cat-experience = Patirtis\r
quiz-cat-experience-desc = VR/AR, pabėgimo kambarys arba muziejus\r
quiz-cat-thing = Dalykas\r
quiz-cat-thing-desc = Įrenginys, bilietų automatas arba kitas dalykas\r
\r
quiz-v-tier-heading = Kiek regos reikia { $categoryType ->\r
    [g] šiam žaidimui\r
    [s] šiai programinei įrangai\r
    [w] šiai svetainei\r
    [v] šiai paslaugai\r
    [e] šiai patirčiai\r
   *[t] šiam dalykui\r
}?\r
quiz-v-assisted-heading = Ar { $subject-mid } turi regos parinkčių?\r
quiz-v-assisted-yes-desc = Daltonizmo režimai, keičiamo dydžio sąsaja, didelis kontrastas arba ekrano skaitymas\r
quiz-v-assisted-no-desc = Nėra integruotų regos parinkčių\r
\r
quiz-a-tier-heading = Kiek klausos reikia { $categoryType ->\r
    [g] šiam žaidimui\r
    [s] šiai programinei įrangai\r
    [w] šiai svetainei\r
    [v] šiai paslaugai\r
    [e] šiai patirčiai\r
   *[t] šiam dalykui\r
}?\r
quiz-a-assisted-heading = Ar { $subject-mid } turi garso parinkčių?\r
quiz-a-assisted-yes-desc = Subtitrai, vaizdiniai garso signalai arba atskiri garsumo slankikliai\r
quiz-a-assisted-no-desc = Nėra integruotų garso parinkčių\r
\r
quiz-i-tier-heading = Kiek reiklūs valdymas ir laiko ribos { $categoryType ->\r
    [g] šiam žaidimui\r
    [s] šiai programinei įrangai\r
    [w] šiai svetainei\r
    [v] šiai paslaugai\r
    [e] šiai patirčiai\r
   *[t] šiam dalykui\r
}?\r
quiz-i-tier-note = Įvestis visada reikalinga, todėl \`0\` ir \`1\` netaikomi.\r
quiz-i-assisted-heading = Ar { $subject-mid } turi įvesties parinkčių?\r
quiz-i-assisted-yes-desc = Pasirinktiniai klavišai, perjungimas vietoj laikymo, greičio slankikliai arba pagalbiniai režimai\r
quiz-i-assisted-no-desc = Nėra integruotų įvesties parinkčių\r
quiz-i-methods-heading = Kokie įvesties įrenginiai su { $categoryType ->\r
    [g] juo\r
    [t] juo\r
   *[other] ja\r
} veikia?\r
quiz-i-methods-placeholder = pvz., Pelė + Klaviatūra, Lietimas\r
quiz-i-methods-group = Įvesties parinktis { $index }\r
quiz-i-methods-remove = Pašalinti įvesties parinktį\r
quiz-i-methods-add = + Pridėti kitą įvesties parinktį\r
\r
quiz-l-tier-heading = Kokia sudėtinga kalba { $categoryType ->\r
    [g] šiame žaidime\r
    [s] šioje programinėje įrangoje\r
    [w] šioje svetainėje\r
    [v] šioje paslaugoje\r
    [e] šioje patirtyje\r
   *[t] šiame dalyke\r
}?\r
quiz-l-assisted-heading = Ar { $subject-mid } turi kalbos parinkčių?\r
quiz-l-assisted-yes-desc = Disleksijai pritaikyti šriftai, paprasta kalba arba žodžių paaiškinimai\r
quiz-l-assisted-no-desc = Nėra integruotų kalbos parinkčių\r
quiz-l-count-heading = Kiek kalbų turi { $subject-mid }?\r
quiz-l-count-aria = Palaikomų kalbų skaičius\r
quiz-l-count-error = Įvesk sveikąjį skaičių, lygų 1 arba didesnį.\r
quiz-l-count-note = Rašoma kaip \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Kokią kalbą\r
   *[other] Kokias kalbas\r
} turi { $subject-mid }?\r
quiz-l-search-placeholder = Ieškoti kalbų (pvz., lietuvių, ja, ispanų)\r
quiz-l-search-aria = Ieškoti kalbų\r
quiz-l-selected-count = Pasirinkta { $selected } / { $total }\r
quiz-l-empty = Jokia kalba neatitinka „{ $query }“.\r
\r
quiz-yes = Taip\r
quiz-no = Ne\r
quiz-result-heading = Tavo VAIL žyma paruošta\r
quiz-open-explainer = Atidaryti paaiškinime\r
quiz-snippet-url = Paaiškinimo nuoroda\r
quiz-snippet-tag = Paprasta žyma\r
quiz-copy = Kopijuoti\r
quiz-copied = Nukopijuota!\r
quiz-back = Atgal\r
quiz-start-over = Pradėti iš naujo\r
quiz-continue = Tęsti\r
quiz-finish = Baigti\r
quiz-add-to-registry = Pridėti į registrą\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL prieinamumo žyma: { $vail }.\r
item-edit-entry = Redaguoti GitHub\r
item-like-this-g = Panašūs žaidimai\r
item-like-this-s = Panaši programinė įranga\r
item-like-this-w = Panašios svetainės\r
item-like-this-v = Panašios paslaugos\r
item-like-this-e = Panašios patirtys\r
item-like-this-t = Panašūs dalykai\r
\r
trait-across-categories = Visose kategorijose ({ $count })\r
trait-no-vision = Rega nereikalinga\r
trait-optional-vision = Pasirinktinė rega\r
trait-low-vision = Maži regos reikalavimai\r
trait-assisted-vision = Regos parinktys\r
trait-heavy-vision = Dideli regos reikalavimai\r
trait-no-audio = Klausa nereikalinga\r
trait-optional-audio = Pasirinktinė klausa\r
trait-low-audio = Maži klausos reikalavimai\r
trait-assisted-audio = Garso parinktys\r
trait-heavy-audio = Dideli klausos reikalavimai\r
trait-low-input = Maži įvesties reikalavimai\r
trait-assisted-input = Įvesties parinktys\r
trait-heavy-input = Dideli įvesties reikalavimai\r
trait-no-language = Be kalbos\r
trait-optional-language = Pasirinktinė kalba\r
trait-low-language = Pagrindinė kalba\r
trait-assisted-language = Kalbos parinktys\r
trait-heavy-language = Dideli kalbos reikalavimai\r
\r
# Submit page\r
submit-title = Pridėti į registrą\r
submit-lead = Pridėk eilutę į registry.csv GitHub svetainėje ir atidaryk pull request.\r
submit-open-github = Redaguoti registry.csv GitHub\r
`;export{e as default};