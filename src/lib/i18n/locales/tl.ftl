# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Lumaktaw sa pangunahing nilalaman
nav-primary = Pangunahing nabigasyon
nav-create = Gumawa
nav-create-aria = Gumawa ng VAIL tag
nav-search = Mag-browse
nav-search-aria = Mag-browse sa listahan
nav-search-placeholder = Maghanap ayon sa pamagat o VAIL tag (hal. Celeste, L0, I!*)
nav-a11y-aria = Mga opsyon sa pagpapakita at pagbabasa
nav-lang-aria = Wika: { $name }
opens-new-tab = (magbubukas sa bagong tab)

# Accessibility menu
a11y-menu-title = Pagpapakita at Pagbabasa
a11y-theme-label = Tema
a11y-theme-dark = Madilim
a11y-theme-light = Maliwanag
a11y-theme-high-contrast = Mataas na Kontras
a11y-scale-label = Laki ng Teksto
a11y-font-label = Font sa Pagbabasa
a11y-font-default = Default
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Ibalik sa default

# Language menu
lang-menu-title = Wika
lang-search-placeholder = Maghanap ng wika...
lang-search-aria = Maghanap ng wika ng interface
lang-empty = Walang tumugmang wika

# Home page
site-description = Ang VAIL ay isang maikli at madaling basahing tag ng accessibility para sa mga laro, software, at mga bagay na interactive.
home-lead = Isang maikling tag ng accessibility para sa mga laro, software, at mga bagay na interactive. Ipinapakita ng VAIL tag kung ano ang kailangan ng isang bagay mula sa iyong paningin, pandinig, pisikal na input, at wika.
home-example = Halimbawa:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = i-click para makita ang ibig sabihin o
home-example-aria = Suriin ang halimbawang VAIL tag na { $tag }
home-browse-tags = mag-browse ng mga tag
home-create-own = gumawa ng sarili mo

home-demands = Mga Kailangan
pillar-vision = Paningin
pillar-vision-desc = Gaano karaming paningin ang kailangan, mula sa malalaro nang walang paningin hanggang sa punong-puno ng detalye sa screen.
pillar-audio = Pandinig
pillar-audio-desc = Gaano karaming pandinig ang kailangan, mula sa magagamit nang walang tunog hanggang sa kinakailangang mga pahiwatig na tunog.
pillar-input = Input
pillar-input-desc = Gaano kabilis o kakumplikado ang mga kontrol, pati na rin ang mga sinusuportahang device.
pillar-language = Wika
pillar-language-desc = Gaano kakumplikado ang wika at aling mga wika ang kasama.

home-scale = Sukatan
tier-0-label = Hindi kailangan
tier-0-symbol-sr = Simbolo 0:
tier-0-desc = Hindi kailangan para sa buong karanasan; walang nawawala kung wala ito (hal. `A0` walang tunog o may buong caption, `L0` walang mga salita).
tier-1-label = Opsyonal
tier-1-symbol-sr = Simbolo 1:
tier-1-desc = Nagdadagdag ng kahulugan, damdamin, o pakiramdam, pero gumagana nang buo kahit wala ito (hal. musika sa `A1`, biswal sa `V1`).
tier-low-label = Mababa
tier-low-symbol-sr = Simbolo - (gitling):
tier-low-desc = Napakagaan na kailangan: malaking UI, kalmadong takbo, o maiikli at simpleng label.
tier-std-label = Karaniwan
tier-std-symbol-sr = Walang laman (walang simbolo):
tier-std-desc = Normal na pang-araw-araw na inaasahan para sa software o mga laro.
tier-heavy-label = Mataas
tier-heavy-symbol-sr = Simbolo ! (tandang padamdam):
tier-heavy-desc = Mataas na kailangan: mahigpit na timer, kailangang pahiwatig na tunog, napakaliit na UI, o mabigat na wika.
tier-assisted-label = May tulong
tier-assisted-symbol-sr = Simbolo * (asterisk):
tier-assisted-desc = Idagdag sa alinmang antas kapag may kasamang built-in na mga opsyon sa accessibility.

home-devices-title = Mga Code ng Input Device
home-devices-note = Magkasama = AT (`mk`), slash = O (`m/t`).
home-lang-codes-title = Mga Code ng Wika
home-lang-codes-note = Ang dalawang-letrang code ng wika ay kasunod ng antas ng `L`.
home-lang-code-0 = Walang mga salita (walang code)
home-lang-code-1-3 = Mga code na pinagdugtong ng `/` (hal. `Len/de`)
home-lang-code-4-plus = Kabuuang bilang sa loob ng panaklong (hal. `L(12)`)

# Input devices
device-m = Mouse
device-k = Keyboard
device-t = Touch
device-p = Pen
device-g = Gamepad
device-w = Manibela
device-w-full = Pangkarerang manibela
device-n = Galaw
device-b = Katawan
device-c = Kamera
device-v = Boses
device-s = Switch
device-s-full = Adaptive switch
device-o = Iba pa
device-o-full = Ibang input

# Tag explainer & parser
explainer-no-tag = Walang ibinigay na VAIL tag
explainer-hint-default = Ilagay ang VAIL tag pagkatapos ng `#` sa URL.
explainer-invalid-title = Hindi Wastong VAIL Tag
explainer-expected-format = Inaasahang format: V[antas][*]:A[antas][*]:I[antas][*][mga device]:L[antas][*][mga wika]
explainer-read-overview = Basahin ang buod ng VAIL
tag-aria = VAIL tag { $tag }

error-empty-tag = Walang laman ang VAIL tag.
error-slot-count = Inaasahan ang 4 na bahaging pinaghihiwalay ng tutuldok (V:A:I:L), nakita ay { $count }.
error-invalid-input-tier = Ang Input (I) ay hindi maaaring gumamit ng 0 o 1; palaging kailangan ang input.
error-invalid-syntax = Isa o higit pang bahagi ang hindi tumutugma sa format ng VAIL.

subject = { $categoryType ->
    [g] Ang larong ito
    [s] Ang software na ito
    [w] Ang website na ito
    [v] Ang serbisyong ito
    [e] Ang karanasang ito
   *[t] Ang bagay na ito
}
subject-mid = { $categoryType ->
    [g] ang larong ito
    [s] ang software na ito
    [w] ang website na ito
    [v] ang serbisyong ito
    [e] ang karanasang ito
   *[t] ang bagay na ito
}

desc-v-0 = { $subject } ay hindi nangangailangan ng paningin. Magagamit at mapag-uusapan ng mga bulag na user ang lahat dito.
desc-v-1 = { $subject } ay may mga biswal na nagdadagdag ng kahulugan o pakiramdam, pero gumagana nang buo nang walang paningin.
desc-v-low = { $subject } ay nangangailangan lamang ng pangunahing paningin, na may malalaking hugis, mataas na kontras, at simpleng UI.
desc-v-std = { $subject } ay gumagamit ng normal na paningin para sa karaniwang menu, teksto, at biswal na pahiwatig.
desc-v-heavy = { $subject } ay may mataas na pangangailangan sa paningin, tulad ng napakaliit na UI, pahiwatig na kulay lang, o abalang screen.

desc-a-0 = { $subject } ay hindi nangangailangan ng tunog. Magagamit at mapag-uusapan ng mga bingi na user ang lahat dito.
desc-a-1 = { $subject } ay may tunog na nagdadagdag ng kahulugan o pakiramdam, pero gumagana nang buo nang walang pandinig.
desc-a-low = { $subject } ay nangangailangan lamang ng pangunahing kamalayan sa tunog.
desc-a-std = { $subject } ay gumagamit ng normal na pandinig para sa karaniwang pananalita at mga pahiwatig na tunog.
desc-a-heavy = { $subject } ay nangangailangan ng mahusay na pandinig, tulad ng pagsunod sa ritmo o pakikinig sa direksyon ng tunog.

desc-i-low = { $subject } ay gumagamit ng kalmado at simpleng mga kilos.
desc-i-std = { $subject } ay gumagamit ng normal na bilis at pang-araw-araw na kontrol.
desc-i-heavy = { $subject } ay nangangailangan ng mabilis na reaksyon, mahigpit na timer, o matinding kontrol.

desc-l-0 = { $subject } ay walang mga salita kahit saan.
desc-l-1 = { $subject } ay may mga salita, pero gumagana gamit ang mga icon at larawan lamang.
desc-l-low = { $subject } ay gumagamit lamang ng simpleng mga salita, maiikling label, at malinaw na gabay.
desc-l-std = { $subject } ay gumagamit ng normal na wika para sa pang-araw-araw na menu at usapan.
desc-l-heavy = { $subject } ay gumagamit ng mabigat na wika, tulad ng mahahabang teksto, laro sa salita, o mabilis na pananalita.

assisted-v = May kasamang mga opsyon sa paningin tulad ng colorblind mode o nababagong laki ng UI.
assisted-a = May kasamang mga opsyon sa tunog tulad ng mga caption o hiwalay na volume slider.
assisted-i = May kasamang mga opsyon sa input tulad ng custom na keybind o mga assist mode.
assisted-l = May kasamang mga opsyon sa wika tulad ng dyslexia-friendly na font o simpleng wika.

extra-accepted-input = Tinatanggap na input: { $methods }.
extra-or = o
extra-no-lang = Walang nakasulat o binibigkas na salita.
extra-lang-count = Sumusuporta sa { $count } { $count ->
    [one] wika
   *[other] wika
}.
extra-lang-list = { $count ->
    [one] Sinusuportahang wika
   *[other] Mga sinusuportahang wika
}: { $list }.

# Browse page
search-title = Mag-browse sa Listahan - VAIL
search-empty-title = Walang nakitang tumutugmang entry
search-empty-body = Hindi mahanap ang kailangan mo?
search-empty-cta = Idagdag mo na lang
search-inspect-tag = Suriin ang VAIL tag
search-pagination = Paglalagay ng pahina
search-prev = Nakaraan
search-next = Susunod
search-page-of = Pahina { $current } ng { $total }
search-status = Ipinapakita ang { $shown } sa { $total } na { $total ->
    [one] entry
   *[other] entry
}, pahina { $current } ng { $totalPages }.
search-status-empty = Walang nakitang tumutugmang entry.

# Quiz page
quiz-title = Gumawa ng VAIL Tag - VAIL
quiz-step-status = Hakbang { $current } ng { $total }
quiz-cat-heading = Para saan ito?
quiz-cat-game = Laro
quiz-cat-game-desc = Video game o interactive na laro
quiz-cat-software = Software
quiz-cat-software-desc = App, tool, o programa
quiz-cat-website = Website
quiz-cat-website-desc = Web page o online store
quiz-cat-service = Serbisyo
quiz-cat-service-desc = Pagbabangko, booking, biyahe, o suporta
quiz-cat-experience = Karanasan
quiz-cat-experience-desc = VR/AR, escape room, o museo
quiz-cat-thing = Bagay
quiz-cat-thing-desc = Device, ticket machine, o iba pang bagay

quiz-v-tier-heading = Gaano karaming paningin ang kailangan ng { $categoryType ->
    [g] larong ito
    [s] software na ito
    [w] website na ito
    [v] serbisyong ito
    [e] karanasang ito
   *[t] bagay na ito
}?
quiz-v-assisted-heading = May kasama bang mga opsyon sa paningin { $subject-mid }?
quiz-v-assisted-yes-desc = Colorblind mode, nababagong laki ng UI, mataas na kontras, o pagbasa ng screen
quiz-v-assisted-no-desc = Walang built-in na opsyon sa paningin

quiz-a-tier-heading = Gaano karaming pandinig ang kailangan ng { $categoryType ->
    [g] larong ito
    [s] software na ito
    [w] website na ito
    [v] serbisyong ito
    [e] karanasang ito
   *[t] bagay na ito
}?
quiz-a-assisted-heading = May kasama bang mga opsyon sa tunog { $subject-mid }?
quiz-a-assisted-yes-desc = Mga caption, biswal na pahiwatig na tunog, o hiwalay na volume slider
quiz-a-assisted-no-desc = Walang built-in na opsyon sa tunog

quiz-i-tier-heading = Gaano kahirap ang mga kontrol at tiyempo para sa { $categoryType ->
    [g] larong ito
    [s] software na ito
    [w] website na ito
    [v] serbisyong ito
    [e] karanasang ito
   *[t] bagay na ito
}?
quiz-i-tier-note = Palaging kailangan ang input, kaya hindi angkop ang `0` at `1`.
quiz-i-assisted-heading = May kasama bang mga opsyon sa input { $subject-mid }?
quiz-i-assisted-yes-desc = Custom na keybind, pag-toggle sa halip na pagdiin, speed slider, o mga assist mode
quiz-i-assisted-no-desc = Walang built-in na opsyon sa input
quiz-i-methods-heading = Aling mga input device ang gumagana rito?
quiz-i-methods-placeholder = hal. Mouse + Keyboard, Touch
quiz-i-methods-group = Opsyon sa input { $index }
quiz-i-methods-remove = Alisin ang opsyon sa input
quiz-i-methods-add = + Magdagdag ng isa pang opsyon sa input

quiz-l-tier-heading = Gaano kakumplikado ang wika sa { $categoryType ->
    [g] larong ito
    [s] software na ito
    [w] website na ito
    [v] serbisyong ito
    [e] karanasang ito
   *[t] bagay na ito
}?
quiz-l-assisted-heading = May kasama bang mga opsyon sa wika { $subject-mid }?
quiz-l-assisted-yes-desc = Dyslexia-friendly na font, simpleng wika, o gabay sa mga salita
quiz-l-assisted-no-desc = Walang built-in na opsyon sa wika
quiz-l-count-heading = Ilang wika ang mayroon sa { $categoryType ->
    [g] larong ito
    [s] software na ito
    [w] website na ito
    [v] serbisyong ito
    [e] karanasang ito
   *[t] bagay na ito
}?
quiz-l-count-aria = Bilang ng mga sinusuportahang wika
quiz-l-count-error = Maglagay ng buong bilang na 1 o higit pa.
quiz-l-count-note = Isinusulat bilang `({ $count })`.
quiz-l-codes-heading = Aling { $count ->
    [one] wika
   *[other] mga wika
} ang mayroon sa { $categoryType ->
    [g] larong ito
    [s] software na ito
    [w] website na ito
    [v] serbisyong ito
    [e] karanasang ito
   *[t] bagay na ito
}?
quiz-l-search-placeholder = Maghanap ng wika (hal. Tagalog, ja, Espanyol)
quiz-l-search-aria = Maghanap ng wika
quiz-l-selected-count = { $selected } / { $total } ang napili
quiz-l-empty = Walang wikang tumutugma sa "{ $query }".

quiz-yes = Oo
quiz-no = Hindi
quiz-result-heading = Handa na ang iyong VAIL tag
quiz-open-explainer = Buksan sa Tagapaliwanag
quiz-snippet-url = Link ng Tagapaliwanag
quiz-snippet-tag = Simpleng Tag
quiz-copy = Kopyahin
quiz-copied = Nakopya!
quiz-back = Bumalik
quiz-start-over = Magsimula Ulit
quiz-continue = Magpatuloy
quiz-finish = Tapusin
quiz-add-to-registry = Idagdag sa listahan

# Registry item & trait pages
item-meta-desc = VAIL accessibility tag para sa { $title } ({ $category }): { $vail }.
item-edit-entry = I-edit sa GitHub
item-like-this-g = Mga laro na tulad nito
item-like-this-s = Software na tulad nito
item-like-this-w = Mga website na tulad nito
item-like-this-v = Mga serbisyo na tulad nito
item-like-this-e = Mga karanasan na tulad nito
item-like-this-t = Mga bagay na tulad nito

trait-across-categories = Sa lahat ng kategorya ({ $count })
trait-no-vision = Hindi kailangan ng paningin
trait-optional-vision = Opsyonal ang paningin
trait-low-vision = Mababang pangangailangan sa paningin
trait-assisted-vision = Mga opsyon sa paningin
trait-heavy-vision = Mataas na pangangailangan sa paningin
trait-no-audio = Hindi kailangan ng tunog
trait-optional-audio = Opsyonal ang pandinig
trait-low-audio = Mababang pangangailangan sa pandinig
trait-assisted-audio = Mga opsyon sa tunog
trait-heavy-audio = Mataas na pangangailangan sa pandinig
trait-low-input = Mababang pangangailangan sa input
trait-assisted-input = Mga opsyon sa input
trait-heavy-input = Mataas na pangangailangan sa input
trait-no-language = Walang wika
trait-optional-language = Opsyonal ang wika
trait-low-language = Simpleng wika
trait-assisted-language = Mga opsyon sa wika
trait-heavy-language = Mataas na pangangailangan sa wika

# Submit page
submit-title = Idagdag sa Listahan
submit-lead = Magdagdag ng linya sa registry.csv sa GitHub at magbukas ng pull request.
submit-open-github = I-edit ang registry.csv sa GitHub
