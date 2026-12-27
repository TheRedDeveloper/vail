# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Pāriet uz galveno saturu
nav-primary = Galvenā navigācija
nav-create = Izveidot
nav-create-aria = Izveidot VAIL birku
nav-search = Pārlūkot
nav-search-aria = Pārlūkot reģistru
nav-search-placeholder = Meklēt pēc nosaukuma vai VAIL birkas (piem., Celeste, L0, I!*)
nav-a11y-aria = Attēlošanas un lasīšanas opcijas
nav-lang-aria = Valoda: { $name }
opens-new-tab = (atveras jaunā cilnē)

# Accessibility menu
a11y-menu-title = Attēlošana un lasīšana
a11y-theme-label = Tēma
a11y-theme-dark = Tumša
a11y-theme-light = Gaiša
a11y-theme-high-contrast = Augsts kontrasts
a11y-scale-label = Teksta izmērs
a11y-font-label = Lasīšanas fonts
a11y-font-default = Noklusējums
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Atiestatīt uz noklusējumu

# Language menu
lang-menu-title = Valoda
lang-search-placeholder = Meklēt valodas...
lang-search-aria = Meklēt saskarnes valodas
lang-empty = Nav atbilstošu valodu

# Home page
site-description = VAIL ir īsa, viegli lasāma piekļūstamības birka spēlēm, programmatūrai un interaktīvām lietām.
home-lead = Īsa piekļūstamības birka spēlēm, programmatūrai un interaktīvām lietām. VAIL birka parāda, ko kaut kas prasa no tavas redzes, dzirdes, fiziskās ievades un valodas.
home-example = Piemērs:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = noklikšķini, lai redzētu, ko tā nozīmē, vai
home-example-aria = Apskatīt piemēra VAIL birku { $tag }
home-browse-tags = pārlūko birkas
home-create-own = izveido savu

home-demands = Prasības
pillar-vision = Redze
pillar-vision-desc = Cik daudz redzes ir nepieciešams — no spēlēšanas bez redzes līdz pārpildītiem ekrāniem.
pillar-audio = Dzirde
pillar-audio-desc = Cik daudz dzirdes ir nepieciešams — no lietošanas bez skaņas līdz obligātiem skaņas signāliem.
pillar-input = Ievade
pillar-input-desc = Cik ātra vai sarežģīta ir vadība un kādas ierīces tiek atbalstītas.
pillar-language = Valoda
pillar-language-desc = Cik sarežģīta ir valoda un kādas valodas ir iekļautas.

home-scale = Skala
tier-0-label = Nav nepieciešams
tier-0-symbol-sr = Simbols 0:
tier-0-desc = Nav nepieciešams pilnvērtīgai pieredzei; bez tā nekas netiek zaudēts (piem., `A0` bez skaņas vai ar pilniem subtitriem, `L0` bez vārdiem).
tier-1-label = Pēc izvēles
tier-1-symbol-sr = Simbols 1:
tier-1-desc = Pievieno nozīmi, noskaņu vai sajūtu, bet pilnībā darbojas arī bez tā (piem., mūzika `A1`, vizuālie elementi `V1`).
tier-low-label = Zems
tier-low-symbol-sr = Simbols - (defise):
tier-low-desc = Ļoti nelielas prasības: liels interfeiss, mierīgs temps vai īsi, vienkārši uzraksti.
tier-std-label = Standarta
tier-std-symbol-sr = Tukšs (bez simbola):
tier-std-desc = Parastas ikdienas prasības programmatūrai vai spēlēm.
tier-heavy-label = Augsts
tier-heavy-symbol-sr = Simbols ! (izsaukuma zīme):
tier-heavy-desc = Augstas prasības: stingri taimeri, obligāti skaņas signāli, ļoti sīks interfeiss vai sarežģīta valoda.
tier-assisted-label = Ar atbalstu
tier-assisted-symbol-sr = Simbols * (zvaigznīte):
tier-assisted-desc = Pievieno jebkuram līmenim, ja ir iekļautas iebūvētas piekļūstamības opcijas.

home-devices-title = Ievades ierīču kodi
home-devices-note = Kopā = UN (`mk`), slīpsvītra = VAI (`m/t`).
home-lang-codes-title = Valodu kodi
home-lang-codes-note = Divu burtu valodu kodi seko aiz `L` līmeņa.
home-lang-code-0 = Nav vārdu (nav koda)
home-lang-code-1-3 = Kodi, kas savienoti ar `/` (piem., `Len/de`)
home-lang-code-4-plus = Kopējais skaits iekavās (piem., `L(12)`)

# Input devices
device-m = Pele
device-k = Klaviatūra
device-t = Skārienekrāns
device-p = Irbulis
device-g = Kontrolieris
device-w = Stūre
device-w-full = Sacīkšu stūre
device-n = Kustība
device-b = Ķermenis
device-c = Kamera
device-v = Balss
device-s = Slēdzis
device-s-full = Adaptīvais slēdzis
device-o = Cits
device-o-full = Cita ievade

# Tag explainer & parser
explainer-no-tag = Nav norādīta VAIL birka
explainer-hint-default = Ievieto VAIL birku aiz `#` URL adresē.
explainer-invalid-title = Nederīga VAIL birka
explainer-expected-format = Sagaidāmais formāts: V[līmenis][*]:A[līmenis][*]:I[līmenis][*][ierīces]:L[līmenis][*][valodas]
explainer-read-overview = Lasīt VAIL pārskatu
tag-aria = VAIL birka { $tag }

error-empty-tag = Tukša VAIL birka.
error-slot-count = Tika gaidītas 4 ar kolu atdalītas daļas (V:A:I:L), atrastas { $count }.
error-invalid-input-tier = Ievade (I) nevar izmantot 0 vai 1; ievade vienmēr ir nepieciešama.
error-invalid-syntax = Viena vai vairākas daļas neatbilst VAIL formātam.

subject = { $categoryType ->
    [g] Šī spēle
    [s] Šī programmatūra
    [w] Šī vietne
    [v] Šis pakalpojums
    [e] Šī pieredze
   *[t] Šī lieta
}
subject-mid = { $categoryType ->
    [g] šī spēle
    [s] šī programmatūra
    [w] šī vietne
    [v] šis pakalpojums
    [e] šī pieredze
   *[t] šī lieta
}

desc-v-0 = { $categoryType ->
    [g] Šai spēlei
    [s] Šai programmatūrai
    [w] Šai vietnei
    [v] Šim pakalpojumam
    [e] Šai pieredzei
   *[t] Šai lietai
} redze nemaz nav nepieciešama. Neredzīgi lietotāji var izmantot un apspriest visu, kas tajā ir.
desc-v-1 = { $categoryType ->
    [g] Šajā spēlē
    [s] Šajā programmatūrā
    [w] Šajā vietnē
    [v] Šajā pakalpojumā
    [e] Šajā pieredzē
   *[t] Šajā lietā
} ir vizuāli elementi, kas piešķir nozīmi vai noskaņu, taču { $subject-mid } pilnībā darbojas arī bez redzes.
desc-v-low = { $categoryType ->
    [g] Šai spēlei
    [s] Šai programmatūrai
    [w] Šai vietnei
    [v] Šim pakalpojumam
    [e] Šai pieredzei
   *[t] Šai lietai
} nepieciešama tikai pamata redze — ar lielām formām, augstu kontrastu un vienkāršu saskarni.
desc-v-std = { $subject } izmanto parastu redzi tipiskām izvēlnēm, tekstam un vizuāliem signāliem.
desc-v-heavy = { $categoryType ->
    [g] Šai spēlei
    [s] Šai programmatūrai
    [w] Šai vietnei
    [v] Šim pakalpojumam
    [e] Šai pieredzei
   *[t] Šai lietai
} ir augstas redzes prasības, piemēram, sīka saskarne, tikai ar krāsu norādīti signāli vai pārpildīti ekrāni.

desc-a-0 = { $categoryType ->
    [g] Šai spēlei
    [s] Šai programmatūrai
    [w] Šai vietnei
    [v] Šim pakalpojumam
    [e] Šai pieredzei
   *[t] Šai lietai
} skaņa nemaz nav nepieciešama. Nedzirdīgi lietotāji var izmantot un apspriest visu, kas tajā ir.
desc-a-1 = { $categoryType ->
    [g] Šajā spēlē
    [s] Šajā programmatūrā
    [w] Šajā vietnē
    [v] Šajā pakalpojumā
    [e] Šajā pieredzē
   *[t] Šajā lietā
} ir skaņa, kas piešķir nozīmi vai noskaņu, taču { $subject-mid } pilnībā darbojas arī bez dzirdes.
desc-a-low = { $categoryType ->
    [g] Šai spēlei
    [s] Šai programmatūrai
    [w] Šai vietnei
    [v] Šim pakalpojumam
    [e] Šai pieredzei
   *[t] Šai lietai
} nepieciešama tikai pamata skaņas uztvere.
desc-a-std = { $subject } izmanto parastu dzirdi tipiskai runai un skaņas signāliem.
desc-a-heavy = { $categoryType ->
    [g] Šai spēlei
    [s] Šai programmatūrai
    [w] Šai vietnei
    [v] Šim pakalpojumam
    [e] Šai pieredzei
   *[t] Šai lietai
} nepieciešama laba dzirde, piemēram, ritma izjūtai vai skaņas virziena sadzirdēšanai.

desc-i-low = { $subject } izmanto mierīgas, vienkāršas darbības.
desc-i-std = { $subject } izmanto parastu tempu un ikdienas vadību.
desc-i-heavy = { $categoryType ->
    [g] Šai spēlei
    [s] Šai programmatūrai
    [w] Šai vietnei
    [v] Šim pakalpojumam
    [e] Šai pieredzei
   *[t] Šai lietai
} nepieciešama ātra reakcija, stingri taimeri vai intensīva vadība.

desc-l-0 = { $categoryType ->
    [g] Šajā spēlē
    [s] Šajā programmatūrā
    [w] Šajā vietnē
    [v] Šajā pakalpojumā
    [e] Šajā pieredzē
   *[t] Šajā lietā
} nekur nav vārdu.
desc-l-1 = { $categoryType ->
    [g] Šajā spēlē
    [s] Šajā programmatūrā
    [w] Šajā vietnē
    [v] Šajā pakalpojumā
    [e] Šajā pieredzē
   *[t] Šajā lietā
} ir vārdi, bet { $subject-mid } darbojas tikai ar ikonām un attēliem.
desc-l-low = { $subject } izmanto tikai vienkāršus vārdus, īsus uzrakstus un skaidrus norādījumus.
desc-l-std = { $subject } izmanto parastu valodu ikdienas izvēlnēm un dialogiem.
desc-l-heavy = { $subject } izmanto sarežģītu valodu, piemēram, garus tekstus, vārdu spēles vai ātru runu.

assisted-v = Ietver redzes opcijas, piemēram, krāsu akluma režīmus vai pielāgojama izmēra saskarni.
assisted-a = Ietver skaņas opcijas, piemēram, subtitrus vai atsevišķus skaļuma slīdņus.
assisted-i = Ietver ievades opcijas, piemēram, pielāgotus taustiņus vai palīdzības režīmus.
assisted-l = Ietver valodas opcijas, piemēram, disleksijai draudzīgus fontus vai vienkāršu valodu.

extra-accepted-input = Atbalstītā ievade: { $methods }.
extra-or = vai
extra-no-lang = Nav rakstītu vai runātu vārdu.
extra-lang-count = Atbalsta { $count } { $count ->
    [zero] valodu
    [one] valodu
   *[other] valodas
}.
extra-lang-list = { $count ->
    [one] Atbalstītā valoda
   *[other] Atbalstītās valodas
}: { $list }.

# Browse page
search-title = Pārlūkot reģistru - VAIL
search-empty-title = Atbilstoši ieraksti nav atrasti
search-empty-body = Nevari atrast meklēto?
search-empty-cta = Pievieno pats
search-inspect-tag = Apskatīt VAIL birku
search-pagination = Lapošana
search-prev = Iepriekšējā
search-next = Nākamā
search-page-of = { $current }. lapa no { $total }
search-status = Rāda { $shown } no { $total } { $total ->
    [one] ieraksta
   *[other] ierakstiem
}, { $current }. lapa no { $totalPages }.
search-status-empty = Atbilstoši ieraksti nav atrasti.

# Quiz page
quiz-title = Izveidot VAIL birku - VAIL
quiz-step-status = { $current }. solis no { $total }
quiz-cat-heading = Kam tas ir paredzēts?
quiz-cat-game = Spēle
quiz-cat-game-desc = Videospēle vai interaktīva spēle
quiz-cat-software = Programmatūra
quiz-cat-software-desc = Lietotne, rīks vai programma
quiz-cat-website = Vietne
quiz-cat-website-desc = Tīmekļa lapa vai interneta veikals
quiz-cat-service = Pakalpojums
quiz-cat-service-desc = Banka, rezervācijas, ceļojumi vai atbalsts
quiz-cat-experience = Pieredze
quiz-cat-experience-desc = VR/AR, izlaušanās istaba vai muzejs
quiz-cat-thing = Lieta
quiz-cat-thing-desc = Ierīce, biļešu automāts vai cita lieta

quiz-v-tier-heading = Cik daudz redzes prasa { $subject-mid }?
quiz-v-assisted-heading = Vai { $categoryType ->
    [g] šajā spēlē
    [s] šajā programmatūrā
    [w] šajā vietnē
    [v] šajā pakalpojumā
    [e] šajā pieredzē
   *[t] šajā lietā
} ir redzes opcijas?
quiz-v-assisted-yes-desc = Krāsu akluma režīmi, pielāgojama izmēra saskarne, augsts kontrasts vai ekrāna lasīšana
quiz-v-assisted-no-desc = Nav iebūvētu redzes opciju

quiz-a-tier-heading = Cik daudz dzirdes prasa { $subject-mid }?
quiz-a-assisted-heading = Vai { $categoryType ->
    [g] šajā spēlē
    [s] šajā programmatūrā
    [w] šajā vietnē
    [v] šajā pakalpojumā
    [e] šajā pieredzē
   *[t] šajā lietā
} ir skaņas opcijas?
quiz-a-assisted-yes-desc = Subtitri, vizuāli skaņas signāli vai atsevišķi skaļuma slīdņi
quiz-a-assisted-no-desc = Nav iebūvētu skaņas opciju

quiz-i-tier-heading = Cik prasīga ir vadība un cik stingri ir laika ierobežojumi { $categoryType ->
    [g] šajā spēlē
    [s] šajā programmatūrā
    [w] šajā vietnē
    [v] šajā pakalpojumā
    [e] šajā pieredzē
   *[t] šajā lietā
}?
quiz-i-tier-note = Ievade vienmēr ir nepieciešama, tāpēc `0` un `1` neattiecas.
quiz-i-assisted-heading = Vai { $categoryType ->
    [g] šajā spēlē
    [s] šajā programmatūrā
    [w] šajā vietnē
    [v] šajā pakalpojumā
    [e] šajā pieredzē
   *[t] šajā lietā
} ir ievades opcijas?
quiz-i-assisted-yes-desc = Pielāgoti taustiņi, pārslēgšana turēšanas vietā, ātruma slīdņi vai palīdzības režīmi
quiz-i-assisted-no-desc = Nav iebūvētu ievades opciju
quiz-i-methods-heading = Kādas ievades ierīces ar to darbojas?
quiz-i-methods-placeholder = piem., Pele + Klaviatūra, Skārienekrāns
quiz-i-methods-group = Ievades opcija { $index }
quiz-i-methods-remove = Noņemt ievades opciju
quiz-i-methods-add = + Pievienot vēl vienu ievades opciju

quiz-l-tier-heading = Cik sarežģīta ir valoda { $categoryType ->
    [g] šajā spēlē
    [s] šajā programmatūrā
    [w] šajā vietnē
    [v] šajā pakalpojumā
    [e] šajā pieredzē
   *[t] šajā lietā
}?
quiz-l-assisted-heading = Vai { $categoryType ->
    [g] šajā spēlē
    [s] šajā programmatūrā
    [w] šajā vietnē
    [v] šajā pakalpojumā
    [e] šajā pieredzē
   *[t] šajā lietā
} ir valodas opcijas?
quiz-l-assisted-yes-desc = Disleksijai draudzīgi fonti, vienkārša valoda vai vārdu ceļveži
quiz-l-assisted-no-desc = Nav iebūvētu valodas opciju
quiz-l-count-heading = Cik valodu ir { $categoryType ->
    [g] šajā spēlē
    [s] šajā programmatūrā
    [w] šajā vietnē
    [v] šajā pakalpojumā
    [e] šajā pieredzē
   *[t] šajā lietā
}?
quiz-l-count-aria = Atbalstīto valodu skaits
quiz-l-count-error = Ievadi veselu skaitli, kas ir 1 vai lielāks.
quiz-l-count-note = Pieraksta kā `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Kāda valoda
   *[other] Kādas valodas
} ir { $categoryType ->
    [g] šajā spēlē
    [s] šajā programmatūrā
    [w] šajā vietnē
    [v] šajā pakalpojumā
    [e] šajā pieredzē
   *[t] šajā lietā
}?
quiz-l-search-placeholder = Meklēt valodas (piem., latviešu, ja, spāņu)
quiz-l-search-aria = Meklēt valodas
quiz-l-selected-count = Izvēlētas { $selected } / { $total }
quiz-l-empty = Neviena valoda neatbilst „{ $query }“.

quiz-yes = Jā
quiz-no = Nē
quiz-result-heading = Tava VAIL birka ir gatava
quiz-open-explainer = Atvērt skaidrotājā
quiz-snippet-url = Skaidrotāja saite
quiz-snippet-tag = Vienkārša birka
quiz-copy = Kopēt
quiz-copied = Nokopēts!
quiz-back = Atpakaļ
quiz-start-over = Sākt no jauna
quiz-continue = Turpināt
quiz-finish = Pabeigt
quiz-add-to-registry = Pievienot reģistram

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL piekļūstamības birka: { $vail }.
item-edit-entry = Rediģēt GitHub
item-like-this-g = Līdzīgas spēles
item-like-this-s = Līdzīga programmatūra
item-like-this-w = Līdzīgas vietnes
item-like-this-v = Līdzīgi pakalpojumi
item-like-this-e = Līdzīgas pieredzes
item-like-this-t = Līdzīgas lietas

trait-across-categories = Visās kategorijās ({ $count })
trait-no-vision = Redze nav vajadzīga
trait-optional-vision = Izvēles redze
trait-low-vision = Zemas redzes prasības
trait-assisted-vision = Redzes opcijas
trait-heavy-vision = Augstas redzes prasības
trait-no-audio = Dzirde nav vajadzīga
trait-optional-audio = Izvēles dzirde
trait-low-audio = Zemas dzirdes prasības
trait-assisted-audio = Skaņas opcijas
trait-heavy-audio = Augstas dzirdes prasības
trait-low-input = Zemas ievades prasības
trait-assisted-input = Ievades opcijas
trait-heavy-input = Augstas ievades prasības
trait-no-language = Bez valodas
trait-optional-language = Izvēles valoda
trait-low-language = Pamata valoda
trait-assisted-language = Valodas opcijas
trait-heavy-language = Augstas valodas prasības

# Submit page
submit-title = Pievienot reģistram
submit-lead = Pievieno rindu failam registry.csv vietnē GitHub un atver pull request.
submit-open-github = Rediģēt registry.csv GitHub
