# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Kalo te përmbajtja kryesore
nav-primary = Navigimi kryesor
nav-create = Krijo
nav-create-aria = Krijo etiketë VAIL
nav-search = Shfleto
nav-search-aria = Shfleto regjistrin
nav-search-placeholder = Kërko sipas titullit ose etiketës VAIL (p.sh. Celeste, L0, I!*)
nav-a11y-aria = Opsionet e shfaqjes dhe leximit
nav-lang-aria = Gjuha: { $name }
opens-new-tab = (hapet në një skedë të re)

# Accessibility menu
a11y-menu-title = Shfaqja dhe Leximi
a11y-theme-label = Tema
a11y-theme-dark = E errët
a11y-theme-light = E çelët
a11y-theme-high-contrast = Kontrast i lartë
a11y-scale-label = Madhësia e tekstit
a11y-font-label = Fonti i leximit
a11y-font-default = Parazgjedhur
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Rikthe te parazgjedhjet

# Language menu
lang-menu-title = Gjuha
lang-search-placeholder = Kërko gjuhë...
lang-search-aria = Kërko gjuhët e ndërfaqes
lang-empty = Nuk ka gjuhë që përputhen

# Home page
site-description = VAIL është një etiketë e shkurtër dhe e lehtë për t'u kuptuar e aksesueshmërisë për lojëra, softuer dhe gjëra interaktive.
home-lead = Një etiketë e shkurtër aksesueshmërie për lojëra, softuer dhe gjëra interaktive. Një etiketë VAIL tregon çfarë kërkon diçka nga shikimi, dëgjimi, hyrja fizike dhe gjuha jote.
home-example = Shembull:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = kliko për të parë çfarë do të thotë ose
home-example-aria = Shiko etiketën shembull VAIL { $tag }
home-browse-tags = shfleto etiketat
home-create-own = krijo tënden

home-demands = Kërkesat
pillar-vision = Shikimi
pillar-vision-desc = Sa shikim nevojitet, nga lojërat pa shikim te ekranet e ngarkuara.
pillar-audio = Dëgjimi
pillar-audio-desc = Sa dëgjim nevojitet, nga përdorimi pa zë te sinjalet e detyrueshme zanore.
pillar-input = Hyrja
pillar-input-desc = Sa të shpejta ose komplekse janë kontrollet, plus pajisjet e mbështetura.
pillar-language = Gjuha
pillar-language-desc = Sa komplekse është gjuha dhe cilat gjuhë përfshihen.

home-scale = Shkalla
tier-0-label = E panevojshme
tier-0-symbol-sr = Simboli 0:
tier-0-desc = Nuk nevojitet për përvojën e plotë; asgjë nuk humbet pa të (p.sh. `A0` pa zë ose me titra të plotë, `L0` pa fjalë).
tier-1-label = Opsionale
tier-1-symbol-sr = Simboli 1:
tier-1-desc = Shton kuptim, atmosferë ose ndjesi, por funksionon plotësisht edhe pa të (p.sh. muzikë në `A1`, pamje në `V1`).
tier-low-label = E ulët
tier-low-symbol-sr = Simboli - (vizë):
tier-low-desc = Nevojë shumë e lehtë: ndërfaqe e madhe, ritëm i qetë ose etiketa të shkurtra e të thjeshta.
tier-std-label = Standarde
tier-std-symbol-sr = Bosh (pa simbol):
tier-std-desc = Pritshmëri të zakonshme të përditshme për softuer ose lojëra.
tier-heavy-label = E lartë
tier-heavy-symbol-sr = Simboli ! (pikëçuditëse):
tier-heavy-desc = Kërkesë e lartë: kohëmatës të rreptë, sinjale të detyrueshme zanore, ndërfaqe e vogël ose gjuhë e vështirë.
tier-assisted-label = Me ndihmë
tier-assisted-symbol-sr = Simboli * (yll):
tier-assisted-desc = Shtoje në çdo nivel kur përfshihen opsione të integruara aksesueshmërie.

home-devices-title = Kodet e pajisjeve hyrëse
home-devices-note = Së bashku = DHE (`mk`), vija e pjerrët = OSE (`m/t`).
home-lang-codes-title = Kodet e gjuhëve
home-lang-codes-note = Kodet dyshkronjore të gjuhëve pasojnë nivelin `L`.
home-lang-code-0 = Pa fjalë (pa kod)
home-lang-code-1-3 = Kode të lidhura me `/` (p.sh. `Len/de`)
home-lang-code-4-plus = Numri total në kllapa (p.sh. `L(12)`)

# Input devices
device-m = Maus
device-k = Tastierë
device-t = Prekje
device-p = Stilolaps
device-g = Kontrollues
device-w = Timon
device-w-full = Timon garash
device-n = Lëvizje
device-b = Trup
device-c = Kamerë
device-v = Zë
device-s = Çelës
device-s-full = Çelës përshtatës
device-o = Tjetër
device-o-full = Hyrje tjetër

# Tag explainer & parser
explainer-no-tag = Nuk është dhënë asnjë etiketë VAIL
explainer-hint-default = Vendose etiketën VAIL pas `#` në URL.
explainer-invalid-title = Etiketë VAIL e pavlefshme
explainer-expected-format = Formati i pritur: V[niveli][*]:A[niveli][*]:I[niveli][*][pajisjet]:L[niveli][*][gjuhët]
explainer-read-overview = Lexo përmbledhjen e VAIL
tag-aria = Etiketa VAIL { $tag }

error-empty-tag = Etiketë VAIL bosh.
error-slot-count = Priteshin 4 pjesë të ndara me dy pika (V:A:I:L), u gjetën { $count }.
error-invalid-input-tier = Hyrja (I) nuk mund të përdorë 0 ose 1; hyrja nevojitet gjithmonë.
error-invalid-syntax = Një ose më shumë pjesë nuk përputhen me formatin VAIL.

subject = { $categoryType ->
    [g] Kjo lojë
    [s] Ky softuer
    [w] Kjo faqe interneti
    [v] Ky shërbim
    [e] Kjo përvojë
   *[t] Kjo gjë
}
subject-mid = { $categoryType ->
    [g] kjo lojë
    [s] ky softuer
    [w] kjo faqe interneti
    [v] ky shërbim
    [e] kjo përvojë
   *[t] kjo gjë
}

desc-v-0 = { $subject } nuk ka nevojë fare për shikim. Përdoruesit e verbër mund ta përdorin dhe të flasin për gjithçka në të.
desc-v-1 = { $subject } ka pamje që shtojnë kuptim ose ndjesi, por funksionon plotësisht pa shikim.
desc-v-low = { $subject } ka nevojë vetëm për shikim bazë, me forma të mëdha, kontrast të lartë dhe ndërfaqe të thjeshtë.
desc-v-std = { $subject } përdor shikim normal për menytë, tekstin dhe sinjalet vizuale të zakonshme.
desc-v-heavy = { $subject } ka kërkesë të lartë për shikim, si ndërfaqe shumë e vogël, sinjale vetëm me ngjyra ose ekrane të ngarkuara.

desc-a-0 = { $subject } nuk ka nevojë fare për zë. Përdoruesit e shurdhër mund ta përdorin dhe të flasin për gjithçka në të.
desc-a-1 = { $subject } ka zë që shton kuptim ose ndjesi, por funksionon plotësisht pa dëgjim.
desc-a-low = { $subject } ka nevojë vetëm për vetëdije bazë të zërit.
desc-a-std = { $subject } përdor dëgjim normal për të folurën dhe sinjalet zanore të zakonshme.
desc-a-heavy = { $subject } kërkon dëgjim të mirë, si ndjekja e ritmit ose dëgjimi i drejtimit të zërit.

desc-i-low = { $subject } përdor veprime të qeta dhe të thjeshta.
desc-i-std = { $subject } përdor shpejtësi normale dhe kontrolle të përditshme.
desc-i-heavy = { $subject } kërkon reagime të shpejta, kohëmatës të rreptë ose kontrolle intensive.

desc-l-0 = { $subject } nuk ka fjalë askund.
desc-l-1 = { $subject } ka fjalë, por funksionon vetëm me ikona dhe imazhe.
desc-l-low = { $subject } përdor vetëm fjalë të thjeshta, etiketa të shkurtra dhe udhëzime të qarta.
desc-l-std = { $subject } përdor gjuhë normale për menytë dhe dialogët e përditshëm.
desc-l-heavy = { $subject } përdor gjuhë të vështirë, si tekste të gjata, lojëra fjalësh ose të folur të shpejtë.

assisted-v = Përfshin opsione shikimi si modalitete për daltonizëm ose ndërfaqe me madhësi të ndryshueshme.
assisted-a = Përfshin opsione zëri si titra ose rrëshqitës të veçantë të volumit.
assisted-i = Përfshin opsione hyrjeje si taste të personalizuara ose modalitete ndihmëse.
assisted-l = Përfshin opsione gjuhe si fonte miqësore për disleksinë ose gjuhë të thjeshtë.

extra-accepted-input = Hyrja e pranuar: { $methods }.
extra-or = ose
extra-no-lang = Pa fjalë të shkruara ose të folura.
extra-lang-count = Mbështet { $count } { $count ->
    [one] gjuhë
   *[other] gjuhë
}.
extra-lang-list = { $count ->
    [one] Gjuha e mbështetur
   *[other] Gjuhët e mbështetura
}: { $list }.

# Browse page
search-title = Shfleto Regjistrin - VAIL
search-empty-title = Nuk u gjetën regjistrime që përputhen
search-empty-body = Nuk po gjen atë që të duhet?
search-empty-cta = Shtoje vetë
search-inspect-tag = Shiko etiketën VAIL
search-pagination = Faqosja
search-prev = E mëparshme
search-next = Tjetra
search-page-of = Faqja { $current } nga { $total }
search-status = Duke shfaqur { $shown } nga { $total } { $total ->
    [one] regjistrim
   *[other] regjistrime
}, faqja { $current } nga { $totalPages }.
search-status-empty = Nuk u gjetën regjistrime që përputhen.

# Quiz page
quiz-title = Krijo një Etiketë VAIL - VAIL
quiz-step-status = Hapi { $current } nga { $total }
quiz-cat-heading = Për çfarë është kjo?
quiz-cat-game = Lojë
quiz-cat-game-desc = Videolojë ose lojë interaktive
quiz-cat-software = Softuer
quiz-cat-software-desc = Aplikacion, mjet ose program
quiz-cat-website = Faqe interneti
quiz-cat-website-desc = Faqe uebi ose dyqan online
quiz-cat-service = Shërbim
quiz-cat-service-desc = Bankë, rezervime, udhëtime ose mbështetje
quiz-cat-experience = Përvojë
quiz-cat-experience-desc = VR/AR, dhomë arratisjeje ose muze
quiz-cat-thing = Gjë
quiz-cat-thing-desc = Pajisje, automat biletash ose gjë tjetër

quiz-v-tier-heading = Sa shikim kërkon { $subject-mid }?
quiz-v-assisted-heading = A përfshin { $subject-mid } opsione shikimi?
quiz-v-assisted-yes-desc = Modalitete për daltonizëm, ndërfaqe me madhësi të ndryshueshme, kontrast i lartë ose lexim ekrani
quiz-v-assisted-no-desc = Pa opsione të integruara shikimi

quiz-a-tier-heading = Sa dëgjim kërkon { $subject-mid }?
quiz-a-assisted-heading = A përfshin { $subject-mid } opsione zëri?
quiz-a-assisted-yes-desc = Titra, sinjale vizuale zanore ose rrëshqitës të veçantë të volumit
quiz-a-assisted-no-desc = Pa opsione të integruara zëri

quiz-i-tier-heading = Sa kërkuese janë kontrollet dhe koha për { $categoryType ->
    [g] këtë lojë
    [s] këtë softuer
    [w] këtë faqe interneti
    [v] këtë shërbim
    [e] këtë përvojë
   *[t] këtë gjë
}?
quiz-i-tier-note = Hyrja nevojitet gjithmonë, kështu që `0` dhe `1` nuk zbatohen.
quiz-i-assisted-heading = A përfshin { $subject-mid } opsione hyrjeje?
quiz-i-assisted-yes-desc = Taste të personalizuara, ndërrim në vend të mbajtjes, rrëshqitës shpejtësie ose modalitete ndihmëse
quiz-i-assisted-no-desc = Pa opsione të integruara hyrjeje
quiz-i-methods-heading = Cilat pajisje hyrëse punojnë me të?
quiz-i-methods-placeholder = p.sh. Maus + Tastierë, Prekje
quiz-i-methods-group = Opsioni i hyrjes { $index }
quiz-i-methods-remove = Hiq opsionin e hyrjes
quiz-i-methods-add = + Shto një opsion tjetër hyrjeje

quiz-l-tier-heading = Sa komplekse është gjuha në { $categoryType ->
    [g] këtë lojë
    [s] këtë softuer
    [w] këtë faqe interneti
    [v] këtë shërbim
    [e] këtë përvojë
   *[t] këtë gjë
}?
quiz-l-assisted-heading = A përfshin { $subject-mid } opsione gjuhe?
quiz-l-assisted-yes-desc = Fonte miqësore për disleksinë, gjuhë e thjeshtë ose udhëzues fjalësh
quiz-l-assisted-no-desc = Pa opsione të integruara gjuhe
quiz-l-count-heading = Sa gjuhë ka { $subject-mid }?
quiz-l-count-aria = Numri i gjuhëve të mbështetura
quiz-l-count-error = Shkruaj një numër të plotë 1 ose më të madh.
quiz-l-count-note = Shkruhet si `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Cilën gjuhë
   *[other] Cilat gjuhë
} ka { $subject-mid }?
quiz-l-search-placeholder = Kërko gjuhë (p.sh. shqip, ja, spanjisht)
quiz-l-search-aria = Kërko gjuhë
quiz-l-selected-count = { $selected } / { $total } të zgjedhura
quiz-l-empty = Asnjë gjuhë nuk përputhet me "{ $query }".

quiz-yes = Po
quiz-no = Jo
quiz-result-heading = Etiketa jote VAIL është gati
quiz-open-explainer = Hape në shpjegues
quiz-snippet-url = Lidhja e shpjeguesit
quiz-snippet-tag = Etiketa e thjeshtë
quiz-copy = Kopjo
quiz-copied = U kopjua!
quiz-back = Prapa
quiz-start-over = Fillo nga e para
quiz-continue = Vazhdo
quiz-finish = Përfundo
quiz-add-to-registry = Shto në regjistër

# Registry item & trait pages
item-meta-desc = Etiketa e aksesueshmërisë VAIL për { $title } ({ $category }): { $vail }.
item-edit-entry = Ndrysho në GitHub
item-like-this-g = Lojëra si kjo
item-like-this-s = Softuer si ky
item-like-this-w = Faqe interneti si kjo
item-like-this-v = Shërbime si ky
item-like-this-e = Përvoja si kjo
item-like-this-t = Gjëra si kjo

trait-across-categories = Në të gjitha kategoritë ({ $count })
trait-no-vision = Pa nevojë për shikim
trait-optional-vision = Shikim opsional
trait-low-vision = Kërkesë e ulët për shikim
trait-assisted-vision = Opsione shikimi
trait-heavy-vision = Kërkesë e lartë për shikim
trait-no-audio = Pa nevojë për zë
trait-optional-audio = Dëgjim opsional
trait-low-audio = Kërkesë e ulët për dëgjim
trait-assisted-audio = Opsione zëri
trait-heavy-audio = Kërkesë e lartë për dëgjim
trait-low-input = Kërkesë e ulët për hyrje
trait-assisted-input = Opsione hyrjeje
trait-heavy-input = Kërkesë e lartë për hyrje
trait-no-language = Pa gjuhë
trait-optional-language = Gjuhë opsionale
trait-low-language = Gjuhë bazë
trait-assisted-language = Opsione gjuhe
trait-heavy-language = Kërkesë e lartë për gjuhë

# Submit page
submit-title = Shto në Regjistër
submit-lead = Shto një rresht te registry.csv në GitHub dhe hap një pull request.
submit-open-github = Ndrysho registry.csv në GitHub
