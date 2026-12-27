var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Lumaktaw sa pangunahing nilalaman\r
nav-primary = Pangunahing nabigasyon\r
nav-create = Gumawa\r
nav-create-aria = Gumawa ng VAIL tag\r
nav-search = Mag-browse\r
nav-search-aria = Mag-browse sa listahan\r
nav-search-placeholder = Maghanap ayon sa pamagat o VAIL tag (hal. Celeste, L0, I!*)\r
nav-a11y-aria = Mga opsyon sa pagpapakita at pagbabasa\r
nav-lang-aria = Wika: { $name }\r
opens-new-tab = (magbubukas sa bagong tab)\r
\r
# Accessibility menu\r
a11y-menu-title = Pagpapakita at Pagbabasa\r
a11y-theme-label = Tema\r
a11y-theme-dark = Madilim\r
a11y-theme-light = Maliwanag\r
a11y-theme-high-contrast = Mataas na Kontras\r
a11y-scale-label = Laki ng Teksto\r
a11y-font-label = Font sa Pagbabasa\r
a11y-font-default = Default\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Ibalik sa default\r
\r
# Language menu\r
lang-menu-title = Wika\r
lang-search-placeholder = Maghanap ng wika...\r
lang-search-aria = Maghanap ng wika ng interface\r
lang-empty = Walang tumugmang wika\r
\r
# Home page\r
site-description = Ang VAIL ay isang maikli at madaling basahing tag ng accessibility para sa mga laro, software, at mga bagay na interactive.\r
home-lead = Isang maikling tag ng accessibility para sa mga laro, software, at mga bagay na interactive. Ipinapakita ng VAIL tag kung ano ang kailangan ng isang bagay mula sa iyong paningin, pandinig, pisikal na input, at wika.\r
home-example = Halimbawa:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = i-click para makita ang ibig sabihin o\r
home-example-aria = Suriin ang halimbawang VAIL tag na { $tag }\r
home-browse-tags = mag-browse ng mga tag\r
home-create-own = gumawa ng sarili mo\r
\r
home-demands = Mga Kailangan\r
pillar-vision = Paningin\r
pillar-vision-desc = Gaano karaming paningin ang kailangan, mula sa malalaro nang walang paningin hanggang sa punong-puno ng detalye sa screen.\r
pillar-audio = Pandinig\r
pillar-audio-desc = Gaano karaming pandinig ang kailangan, mula sa magagamit nang walang tunog hanggang sa kinakailangang mga pahiwatig na tunog.\r
pillar-input = Input\r
pillar-input-desc = Gaano kabilis o kakumplikado ang mga kontrol, pati na rin ang mga sinusuportahang device.\r
pillar-language = Wika\r
pillar-language-desc = Gaano kakumplikado ang wika at aling mga wika ang kasama.\r
\r
home-scale = Sukatan\r
tier-0-label = Hindi kailangan\r
tier-0-symbol-sr = Simbolo 0:\r
tier-0-desc = Hindi kailangan para sa buong karanasan; walang nawawala kung wala ito (hal. \`A0\` walang tunog o may buong caption, \`L0\` walang mga salita).\r
tier-1-label = Opsyonal\r
tier-1-symbol-sr = Simbolo 1:\r
tier-1-desc = Nagdadagdag ng kahulugan, damdamin, o pakiramdam, pero gumagana nang buo kahit wala ito (hal. musika sa \`A1\`, biswal sa \`V1\`).\r
tier-low-label = Mababa\r
tier-low-symbol-sr = Simbolo - (gitling):\r
tier-low-desc = Napakagaan na kailangan: malaking UI, kalmadong takbo, o maiikli at simpleng label.\r
tier-std-label = Karaniwan\r
tier-std-symbol-sr = Walang laman (walang simbolo):\r
tier-std-desc = Normal na pang-araw-araw na inaasahan para sa software o mga laro.\r
tier-heavy-label = Mataas\r
tier-heavy-symbol-sr = Simbolo ! (tandang padamdam):\r
tier-heavy-desc = Mataas na kailangan: mahigpit na timer, kailangang pahiwatig na tunog, napakaliit na UI, o mabigat na wika.\r
tier-assisted-label = May tulong\r
tier-assisted-symbol-sr = Simbolo * (asterisk):\r
tier-assisted-desc = Idagdag sa alinmang antas kapag may kasamang built-in na mga opsyon sa accessibility.\r
\r
home-devices-title = Mga Code ng Input Device\r
home-devices-note = Magkasama = AT (\`mk\`), slash = O (\`m/t\`).\r
home-lang-codes-title = Mga Code ng Wika\r
home-lang-codes-note = Ang dalawang-letrang code ng wika ay kasunod ng antas ng \`L\`.\r
home-lang-code-0 = Walang mga salita (walang code)\r
home-lang-code-1-3 = Mga code na pinagdugtong ng \`/\` (hal. \`Len/de\`)\r
home-lang-code-4-plus = Kabuuang bilang sa loob ng panaklong (hal. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mouse\r
device-k = Keyboard\r
device-t = Touch\r
device-p = Pen\r
device-g = Gamepad\r
device-w = Manibela\r
device-w-full = Pangkarerang manibela\r
device-n = Galaw\r
device-b = Katawan\r
device-c = Kamera\r
device-v = Boses\r
device-s = Switch\r
device-s-full = Adaptive switch\r
device-o = Iba pa\r
device-o-full = Ibang input\r
\r
# Tag explainer & parser\r
explainer-no-tag = Walang ibinigay na VAIL tag\r
explainer-hint-default = Ilagay ang VAIL tag pagkatapos ng \`#\` sa URL.\r
explainer-invalid-title = Hindi Wastong VAIL Tag\r
explainer-expected-format = Inaasahang format: V[antas][*]:A[antas][*]:I[antas][*][mga device]:L[antas][*][mga wika]\r
explainer-read-overview = Basahin ang buod ng VAIL\r
tag-aria = VAIL tag { $tag }\r
\r
error-empty-tag = Walang laman ang VAIL tag.\r
error-slot-count = Inaasahan ang 4 na bahaging pinaghihiwalay ng tutuldok (V:A:I:L), nakita ay { $count }.\r
error-invalid-input-tier = Ang Input (I) ay hindi maaaring gumamit ng 0 o 1; palaging kailangan ang input.\r
error-invalid-syntax = Isa o higit pang bahagi ang hindi tumutugma sa format ng VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Ang larong ito\r
    [s] Ang software na ito\r
    [w] Ang website na ito\r
    [v] Ang serbisyong ito\r
    [e] Ang karanasang ito\r
   *[t] Ang bagay na ito\r
}\r
subject-mid = { $categoryType ->\r
    [g] ang larong ito\r
    [s] ang software na ito\r
    [w] ang website na ito\r
    [v] ang serbisyong ito\r
    [e] ang karanasang ito\r
   *[t] ang bagay na ito\r
}\r
\r
desc-v-0 = { $subject } ay hindi nangangailangan ng paningin. Magagamit at mapag-uusapan ng mga bulag na user ang lahat dito.\r
desc-v-1 = { $subject } ay may mga biswal na nagdadagdag ng kahulugan o pakiramdam, pero gumagana nang buo nang walang paningin.\r
desc-v-low = { $subject } ay nangangailangan lamang ng pangunahing paningin, na may malalaking hugis, mataas na kontras, at simpleng UI.\r
desc-v-std = { $subject } ay gumagamit ng normal na paningin para sa karaniwang menu, teksto, at biswal na pahiwatig.\r
desc-v-heavy = { $subject } ay may mataas na pangangailangan sa paningin, tulad ng napakaliit na UI, pahiwatig na kulay lang, o abalang screen.\r
\r
desc-a-0 = { $subject } ay hindi nangangailangan ng tunog. Magagamit at mapag-uusapan ng mga bingi na user ang lahat dito.\r
desc-a-1 = { $subject } ay may tunog na nagdadagdag ng kahulugan o pakiramdam, pero gumagana nang buo nang walang pandinig.\r
desc-a-low = { $subject } ay nangangailangan lamang ng pangunahing kamalayan sa tunog.\r
desc-a-std = { $subject } ay gumagamit ng normal na pandinig para sa karaniwang pananalita at mga pahiwatig na tunog.\r
desc-a-heavy = { $subject } ay nangangailangan ng mahusay na pandinig, tulad ng pagsunod sa ritmo o pakikinig sa direksyon ng tunog.\r
\r
desc-i-low = { $subject } ay gumagamit ng kalmado at simpleng mga kilos.\r
desc-i-std = { $subject } ay gumagamit ng normal na bilis at pang-araw-araw na kontrol.\r
desc-i-heavy = { $subject } ay nangangailangan ng mabilis na reaksyon, mahigpit na timer, o matinding kontrol.\r
\r
desc-l-0 = { $subject } ay walang mga salita kahit saan.\r
desc-l-1 = { $subject } ay may mga salita, pero gumagana gamit ang mga icon at larawan lamang.\r
desc-l-low = { $subject } ay gumagamit lamang ng simpleng mga salita, maiikling label, at malinaw na gabay.\r
desc-l-std = { $subject } ay gumagamit ng normal na wika para sa pang-araw-araw na menu at usapan.\r
desc-l-heavy = { $subject } ay gumagamit ng mabigat na wika, tulad ng mahahabang teksto, laro sa salita, o mabilis na pananalita.\r
\r
assisted-v = May kasamang mga opsyon sa paningin tulad ng colorblind mode o nababagong laki ng UI.\r
assisted-a = May kasamang mga opsyon sa tunog tulad ng mga caption o hiwalay na volume slider.\r
assisted-i = May kasamang mga opsyon sa input tulad ng custom na keybind o mga assist mode.\r
assisted-l = May kasamang mga opsyon sa wika tulad ng dyslexia-friendly na font o simpleng wika.\r
\r
extra-accepted-input = Tinatanggap na input: { $methods }.\r
extra-or = o\r
extra-no-lang = Walang nakasulat o binibigkas na salita.\r
extra-lang-count = Sumusuporta sa { $count } { $count ->\r
    [one] wika\r
   *[other] wika\r
}.\r
extra-lang-list = { $count ->\r
    [one] Sinusuportahang wika\r
   *[other] Mga sinusuportahang wika\r
}: { $list }.\r
\r
# Browse page\r
search-title = Mag-browse sa Listahan - VAIL\r
search-empty-title = Walang nakitang tumutugmang entry\r
search-empty-body = Hindi mahanap ang kailangan mo?\r
search-empty-cta = Idagdag mo na lang\r
search-inspect-tag = Suriin ang VAIL tag\r
search-pagination = Paglalagay ng pahina\r
search-prev = Nakaraan\r
search-next = Susunod\r
search-page-of = Pahina { $current } ng { $total }\r
search-status = Ipinapakita ang { $shown } sa { $total } na { $total ->\r
    [one] entry\r
   *[other] entry\r
}, pahina { $current } ng { $totalPages }.\r
search-status-empty = Walang nakitang tumutugmang entry.\r
\r
# Quiz page\r
quiz-title = Gumawa ng VAIL Tag - VAIL\r
quiz-step-status = Hakbang { $current } ng { $total }\r
quiz-cat-heading = Para saan ito?\r
quiz-cat-game = Laro\r
quiz-cat-game-desc = Video game o interactive na laro\r
quiz-cat-software = Software\r
quiz-cat-software-desc = App, tool, o programa\r
quiz-cat-website = Website\r
quiz-cat-website-desc = Web page o online store\r
quiz-cat-service = Serbisyo\r
quiz-cat-service-desc = Pagbabangko, booking, biyahe, o suporta\r
quiz-cat-experience = Karanasan\r
quiz-cat-experience-desc = VR/AR, escape room, o museo\r
quiz-cat-thing = Bagay\r
quiz-cat-thing-desc = Device, ticket machine, o iba pang bagay\r
\r
quiz-v-tier-heading = Gaano karaming paningin ang kailangan ng { $categoryType ->\r
    [g] larong ito\r
    [s] software na ito\r
    [w] website na ito\r
    [v] serbisyong ito\r
    [e] karanasang ito\r
   *[t] bagay na ito\r
}?\r
quiz-v-assisted-heading = May kasama bang mga opsyon sa paningin { $subject-mid }?\r
quiz-v-assisted-yes-desc = Colorblind mode, nababagong laki ng UI, mataas na kontras, o pagbasa ng screen\r
quiz-v-assisted-no-desc = Walang built-in na opsyon sa paningin\r
\r
quiz-a-tier-heading = Gaano karaming pandinig ang kailangan ng { $categoryType ->\r
    [g] larong ito\r
    [s] software na ito\r
    [w] website na ito\r
    [v] serbisyong ito\r
    [e] karanasang ito\r
   *[t] bagay na ito\r
}?\r
quiz-a-assisted-heading = May kasama bang mga opsyon sa tunog { $subject-mid }?\r
quiz-a-assisted-yes-desc = Mga caption, biswal na pahiwatig na tunog, o hiwalay na volume slider\r
quiz-a-assisted-no-desc = Walang built-in na opsyon sa tunog\r
\r
quiz-i-tier-heading = Gaano kahirap ang mga kontrol at tiyempo para sa { $categoryType ->\r
    [g] larong ito\r
    [s] software na ito\r
    [w] website na ito\r
    [v] serbisyong ito\r
    [e] karanasang ito\r
   *[t] bagay na ito\r
}?\r
quiz-i-tier-note = Palaging kailangan ang input, kaya hindi angkop ang \`0\` at \`1\`.\r
quiz-i-assisted-heading = May kasama bang mga opsyon sa input { $subject-mid }?\r
quiz-i-assisted-yes-desc = Custom na keybind, pag-toggle sa halip na pagdiin, speed slider, o mga assist mode\r
quiz-i-assisted-no-desc = Walang built-in na opsyon sa input\r
quiz-i-methods-heading = Aling mga input device ang gumagana rito?\r
quiz-i-methods-placeholder = hal. Mouse + Keyboard, Touch\r
quiz-i-methods-group = Opsyon sa input { $index }\r
quiz-i-methods-remove = Alisin ang opsyon sa input\r
quiz-i-methods-add = + Magdagdag ng isa pang opsyon sa input\r
\r
quiz-l-tier-heading = Gaano kakumplikado ang wika sa { $categoryType ->\r
    [g] larong ito\r
    [s] software na ito\r
    [w] website na ito\r
    [v] serbisyong ito\r
    [e] karanasang ito\r
   *[t] bagay na ito\r
}?\r
quiz-l-assisted-heading = May kasama bang mga opsyon sa wika { $subject-mid }?\r
quiz-l-assisted-yes-desc = Dyslexia-friendly na font, simpleng wika, o gabay sa mga salita\r
quiz-l-assisted-no-desc = Walang built-in na opsyon sa wika\r
quiz-l-count-heading = Ilang wika ang mayroon sa { $categoryType ->\r
    [g] larong ito\r
    [s] software na ito\r
    [w] website na ito\r
    [v] serbisyong ito\r
    [e] karanasang ito\r
   *[t] bagay na ito\r
}?\r
quiz-l-count-aria = Bilang ng mga sinusuportahang wika\r
quiz-l-count-error = Maglagay ng buong bilang na 1 o higit pa.\r
quiz-l-count-note = Isinusulat bilang \`({ $count })\`.\r
quiz-l-codes-heading = Aling { $count ->\r
    [one] wika\r
   *[other] mga wika\r
} ang mayroon sa { $categoryType ->\r
    [g] larong ito\r
    [s] software na ito\r
    [w] website na ito\r
    [v] serbisyong ito\r
    [e] karanasang ito\r
   *[t] bagay na ito\r
}?\r
quiz-l-search-placeholder = Maghanap ng wika (hal. Tagalog, ja, Espanyol)\r
quiz-l-search-aria = Maghanap ng wika\r
quiz-l-selected-count = { $selected } / { $total } ang napili\r
quiz-l-empty = Walang wikang tumutugma sa "{ $query }".\r
\r
quiz-yes = Oo\r
quiz-no = Hindi\r
quiz-result-heading = Handa na ang iyong VAIL tag\r
quiz-open-explainer = Buksan sa Tagapaliwanag\r
quiz-snippet-url = Link ng Tagapaliwanag\r
quiz-snippet-tag = Simpleng Tag\r
quiz-copy = Kopyahin\r
quiz-copied = Nakopya!\r
quiz-back = Bumalik\r
quiz-start-over = Magsimula Ulit\r
quiz-continue = Magpatuloy\r
quiz-finish = Tapusin\r
quiz-add-to-registry = Idagdag sa listahan\r
\r
# Registry item & trait pages\r
item-meta-desc = VAIL accessibility tag para sa { $title } ({ $category }): { $vail }.\r
item-edit-entry = I-edit sa GitHub\r
item-like-this-g = Mga laro na tulad nito\r
item-like-this-s = Software na tulad nito\r
item-like-this-w = Mga website na tulad nito\r
item-like-this-v = Mga serbisyo na tulad nito\r
item-like-this-e = Mga karanasan na tulad nito\r
item-like-this-t = Mga bagay na tulad nito\r
\r
trait-across-categories = Sa lahat ng kategorya ({ $count })\r
trait-no-vision = Hindi kailangan ng paningin\r
trait-optional-vision = Opsyonal ang paningin\r
trait-low-vision = Mababang pangangailangan sa paningin\r
trait-assisted-vision = Mga opsyon sa paningin\r
trait-heavy-vision = Mataas na pangangailangan sa paningin\r
trait-no-audio = Hindi kailangan ng tunog\r
trait-optional-audio = Opsyonal ang pandinig\r
trait-low-audio = Mababang pangangailangan sa pandinig\r
trait-assisted-audio = Mga opsyon sa tunog\r
trait-heavy-audio = Mataas na pangangailangan sa pandinig\r
trait-low-input = Mababang pangangailangan sa input\r
trait-assisted-input = Mga opsyon sa input\r
trait-heavy-input = Mataas na pangangailangan sa input\r
trait-no-language = Walang wika\r
trait-optional-language = Opsyonal ang wika\r
trait-low-language = Simpleng wika\r
trait-assisted-language = Mga opsyon sa wika\r
trait-heavy-language = Mataas na pangangailangan sa wika\r
\r
# Submit page\r
submit-title = Idagdag sa Listahan\r
submit-lead = Magdagdag ng linya sa registry.csv sa GitHub at magbukas ng pull request.\r
submit-open-github = I-edit ang registry.csv sa GitHub\r
`;export{e as default};