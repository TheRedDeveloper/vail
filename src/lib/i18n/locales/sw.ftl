# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Ruka hadi maudhui makuu
nav-primary = Uelekezaji mkuu
nav-create = Unda
nav-create-aria = Unda lebo ya VAIL
nav-search = Vinjari
nav-search-aria = Vinjari rejista
nav-search-placeholder = Tafuta kwa jina au lebo ya VAIL (km. Celeste, L0, I!*)
nav-a11y-aria = Chaguo za mwonekano na usomaji
nav-lang-aria = Lugha: { $name }
opens-new-tab = (inafunguka kwenye kichupo kipya)

# Accessibility menu
a11y-menu-title = Mwonekano na Usomaji
a11y-theme-label = Mandhari
a11y-theme-dark = Nyeusi
a11y-theme-light = Nyeupe
a11y-theme-high-contrast = Utofautishaji wa Juu
a11y-scale-label = Ukubwa wa Maandishi
a11y-font-label = Fonti ya Kusoma
a11y-font-default = Chaguomsingi
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Rejesha chaguomsingi

# Language menu
lang-menu-title = Lugha
lang-search-placeholder = Tafuta lugha...
lang-search-aria = Tafuta lugha za kiolesura
lang-empty = Hakuna lugha zinazolingana

# Home page
site-description = VAIL ni lebo fupi, rahisi kusoma ya ufikivu kwa michezo, programu, na vitu shirikishi.
home-lead = Lebo fupi ya ufikivu kwa michezo, programu, na vitu shirikishi. Lebo ya VAIL inaonyesha kile ambacho kitu kinahitaji kutoka kwa kuona kwako, kusikia, uingizaji wa kimwili, na lugha.
home-example = Mfano:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = bofya uone maana yake au
home-example-aria = Kagua mfano wa lebo ya VAIL { $tag }
home-browse-tags = vinjari lebo
home-create-own = unda yako

home-demands = Mahitaji
pillar-vision = Kuona
pillar-vision-desc = Ni kiasi gani cha kuona kinahitajika, kuanzia kuweza kucheza bila kuona hadi skrini zenye mambo mengi.
pillar-audio = Kusikia
pillar-audio-desc = Ni kiasi gani cha kusikia kinahitajika, kuanzia matumizi bila sauti hadi ishara za sauti za lazima.
pillar-input = Uingizaji
pillar-input-desc = Jinsi vidhibiti vilivyo vya haraka au vigumu, pamoja na vifaa vinavyotumika.
pillar-language = Lugha
pillar-language-desc = Jinsi lugha ilivyo ngumu na lugha zipi zimejumuishwa.

home-scale = Kipimo
tier-0-label = Si lazima
tier-0-symbol-sr = Alama 0:
tier-0-desc = Haihitajiki kwa matumizi kamili; hakuna kinachopotea bila hiyo (km. `A0` kimya au yenye manukuu kamili, `L0` bila maneno).
tier-1-label = Hiari
tier-1-symbol-sr = Alama 1:
tier-1-desc = Inaongeza maana, mazingira, au hisia, lakini inafanya kazi kikamilifu bila hiyo (km. muziki katika `A1`, picha katika `V1`).
tier-low-label = Chini
tier-low-symbol-sr = Alama - (kistari):
tier-low-desc = Mahitaji mepesi sana: kiolesura kikubwa, mwendo wa utulivu, au lebo fupi na rahisi.
tier-std-label = Kawaida
tier-std-symbol-sr = Tupu (hakuna alama):
tier-std-desc = Matarajio ya kawaida ya kila siku kwa programu au michezo.
tier-heavy-label = Juu
tier-heavy-symbol-sr = Alama ! (alama ya mshangao):
tier-heavy-desc = Mahitaji makubwa: vipima muda vikali, ishara za sauti za lazima, kiolesura kidogo sana, au lugha ngumu.
tier-assisted-label = Kwa Msaada
tier-assisted-symbol-sr = Alama * (nyota):
tier-assisted-desc = Ongeza kwa kiwango chochote wakati chaguo za ufikivu zilizojengewa ndani zimejumuishwa.

home-devices-title = Misimbo ya Vifaa vya Uingizaji
home-devices-note = Pamoja = NA (`mk`), mkwaju = AU (`m/t`).
home-lang-codes-title = Misimbo ya Lugha
home-lang-codes-note = Misimbo ya lugha ya herufi mbili hufuata kiwango cha `L`.
home-lang-code-0 = Hakuna maneno (hakuna msimbo)
home-lang-code-1-3 = Misimbo iliyounganishwa kwa `/` (km. `Len/de`)
home-lang-code-4-plus = Jumla ya idadi kwenye mabano (km. `L(12)`)

# Input devices
device-m = Kipanya
device-k = Kibodi
device-t = Mguso
device-p = Kalamu
device-g = Kidhibiti cha mchezo
device-w = Usukani
device-w-full = Usukani wa mbio
device-n = Mwendo
device-b = Mwili
device-c = Kamera
device-v = Sauti
device-s = Swichi
device-s-full = Swichi rekebishi
device-o = Nyingine
device-o-full = Uingizaji mwingine

# Tag explainer & parser
explainer-no-tag = Hakuna lebo ya VAIL iliyotolewa
explainer-hint-default = Weka lebo ya VAIL baada ya `#` kwenye URL.
explainer-invalid-title = Lebo ya VAIL si sahihi
explainer-expected-format = Muundo unaotarajiwa: V[kiwango][*]:A[kiwango][*]:I[kiwango][*][vifaa]:L[kiwango][*][lugha]
explainer-read-overview = Soma muhtasari wa VAIL
tag-aria = Lebo ya VAIL { $tag }

error-empty-tag = Lebo tupu ya VAIL.
error-slot-count = Sehemu 4 zilizotenganishwa na koloni (V:A:I:L) zilitarajiwa, zimepatikana { $count }.
error-invalid-input-tier = Uingizaji (I) hauwezi kutumia 0 au 1; uingizaji unahitajika kila wakati.
error-invalid-syntax = Sehemu moja au zaidi hazilingani na muundo wa VAIL.

subject = { $categoryType ->
    [g] Mchezo huu
    [s] Programu hii
    [w] Tovuti hii
    [v] Huduma hii
    [e] Hali hii
   *[t] Kitu hiki
}
subject-mid = { $categoryType ->
    [g] mchezo huu
    [s] programu hii
    [w] tovuti hii
    [v] huduma hii
    [e] hali hii
   *[t] kitu hiki
}

desc-v-0 = { $subject } { $categoryType ->
    [g] hauhitaji
    [t] hakihitaji
   *[other] haihitaji
} kuona kabisa. Watumiaji wasioona wanaweza kutumia na kuzungumzia kila kitu ndani yake.
desc-v-1 = { $subject } { $categoryType ->
    [g] una
    [t] kina
   *[other] ina
} picha zinazoongeza maana au hisia, lakini { $categoryType ->
    [g] unafanya
    [t] kinafanya
   *[other] inafanya
} kazi kikamilifu bila kuona.
desc-v-low = { $subject } { $categoryType ->
    [g] unahitaji
    [t] kinahitaji
   *[other] inahitaji
} kuona kwa msingi tu, kukiwa na maumbo makubwa, utofautishaji wa juu, na kiolesura rahisi.
desc-v-std = { $subject } { $categoryType ->
    [g] unatumia
    [t] kinatumia
   *[other] inatumia
} kuona kwa kawaida kwa menyu za kawaida, maandishi, na ishara za kuona.
desc-v-heavy = { $subject } { $categoryType ->
    [g] una
    [t] kina
   *[other] ina
} mahitaji makubwa ya kuona, kama kiolesura kidogo sana, ishara za rangi pekee, au skrini zilizojaa.

desc-a-0 = { $subject } { $categoryType ->
    [g] hauhitaji
    [t] hakihitaji
   *[other] haihitaji
} sauti kabisa. Watumiaji viziwi wanaweza kutumia na kuzungumzia kila kitu ndani yake.
desc-a-1 = { $subject } { $categoryType ->
    [g] una
    [t] kina
   *[other] ina
} sauti inayoongeza maana au hisia, lakini { $categoryType ->
    [g] unafanya
    [t] kinafanya
   *[other] inafanya
} kazi kikamilifu bila kusikia.
desc-a-low = { $subject } { $categoryType ->
    [g] unahitaji
    [t] kinahitaji
   *[other] inahitaji
} utambuzi wa msingi wa sauti tu.
desc-a-std = { $subject } { $categoryType ->
    [g] unatumia
    [t] kinatumia
   *[other] inatumia
} kusikia kwa kawaida kwa mazungumzo ya kawaida na ishara za sauti.
desc-a-heavy = { $subject } { $categoryType ->
    [g] unahitaji
    [t] kinahitaji
   *[other] inahitaji
} kusikia vizuri, kama kufuata mdundo au kusikiliza mwelekeo wa sauti.

desc-i-low = { $subject } { $categoryType ->
    [g] unatumia
    [t] kinatumia
   *[other] inatumia
} vitendo tulivu na rahisi.
desc-i-std = { $subject } { $categoryType ->
    [g] unatumia
    [t] kinatumia
   *[other] inatumia
} kasi ya kawaida na vidhibiti vya kila siku.
desc-i-heavy = { $subject } { $categoryType ->
    [g] unahitaji
    [t] kinahitaji
   *[other] inahitaji
} mwitikio wa haraka, vipima muda vikali, au vidhibiti vizito.

desc-l-0 = { $subject } { $categoryType ->
    [g] hauna
    [t] hakina
   *[other] haina
} maneno popote.
desc-l-1 = { $subject } { $categoryType ->
    [g] una
    [t] kina
   *[other] ina
} maneno, lakini { $categoryType ->
    [g] unafanya
    [t] kinafanya
   *[other] inafanya
} kazi kwa aikoni na picha pekee.
desc-l-low = { $subject } { $categoryType ->
    [g] unatumia
    [t] kinatumia
   *[other] inatumia
} maneno rahisi, lebo fupi, na maelekezo ya wazi tu.
desc-l-std = { $subject } { $categoryType ->
    [g] unatumia
    [t] kinatumia
   *[other] inatumia
} lugha ya kawaida kwa menyu na mazungumzo ya kila siku.
desc-l-heavy = { $subject } { $categoryType ->
    [g] unatumia
    [t] kinatumia
   *[other] inatumia
} lugha ngumu, kama maandishi marefu, michezo ya maneno, au mazungumzo ya haraka.

assisted-v = Inajumuisha chaguo za kuona kama hali za kutoona rangi au kiolesura kinachoweza kubadilishwa ukubwa.
assisted-a = Inajumuisha chaguo za sauti kama manukuu au vitelezi vya sauti vilivyotenganishwa.
assisted-i = Inajumuisha chaguo za uingizaji kama vitufe maalum au hali za msaada.
assisted-l = Inajumuisha chaguo za lugha kama fonti rafiki kwa disleksia au lugha rahisi.

extra-accepted-input = Uingizaji unaokubalika: { $methods }.
extra-or = au
extra-no-lang = Hakuna maneno yaliyoandikwa au kusemwa.
extra-lang-count = Inasaidia { $count ->
    [one] lugha { $count }
   *[other] lugha { $count }
}.
extra-lang-list = { $count ->
    [one] Lugha inayotumika
   *[other] Lugha zinazotumika
}: { $list }.

# Browse page
search-title = Vinjari Rejista - VAIL
search-empty-title = Hakuna maingizo yanayolingana yaliyopatikana
search-empty-body = Hupati unachotafuta?
search-empty-cta = Kiongeze mwenyewe
search-inspect-tag = Kagua lebo ya VAIL
search-pagination = Mpangilio wa kurasa
search-prev = Iliyotangulia
search-next = Inayofuata
search-page-of = Ukurasa { $current } kati ya { $total }
search-status = Inaonyesha { $shown } kati ya { $total } { $total ->
    [one] ingizo
   *[other] maingizo
}, ukurasa { $current } kati ya { $totalPages }.
search-status-empty = Hakuna maingizo yanayolingana yaliyopatikana.

# Quiz page
quiz-title = Unda Lebo ya VAIL - VAIL
quiz-step-status = Hatua { $current } kati ya { $total }
quiz-cat-heading = Hii ni ya nini?
quiz-cat-game = Mchezo
quiz-cat-game-desc = Mchezo wa video au mchezo shirikishi
quiz-cat-software = Programu
quiz-cat-software-desc = Programu tumizi, zana, au programu
quiz-cat-website = Tovuti
quiz-cat-website-desc = Ukurasa wa wavuti au duka la mtandaoni
quiz-cat-service = Huduma
quiz-cat-service-desc = Benki, uhifadhi, usafiri, au usaidizi
quiz-cat-experience = Hali ya matumizi
quiz-cat-experience-desc = VR/AR, chumba cha kutoroka, au makumbusho
quiz-cat-thing = Kitu
quiz-cat-thing-desc = Kifaa, mashine ya tiketi, au kitu kingine

quiz-v-tier-heading = Je, { $subject-mid } { $categoryType ->
    [g] unahitaji
    [t] kinahitaji
   *[other] inahitaji
} kuona kiasi gani?
quiz-v-assisted-heading = Je, { $subject-mid } { $categoryType ->
    [g] unajumuisha
    [t] kinajumuisha
   *[other] inajumuisha
} chaguo za kuona?
quiz-v-assisted-yes-desc = Hali za kutoona rangi, kiolesura kinachoweza kubadilishwa ukubwa, utofautishaji wa juu, au usomaji wa skrini
quiz-v-assisted-no-desc = Hakuna chaguo za kuona zilizojengewa ndani

quiz-a-tier-heading = Je, { $subject-mid } { $categoryType ->
    [g] unahitaji
    [t] kinahitaji
   *[other] inahitaji
} kusikia kiasi gani?
quiz-a-assisted-heading = Je, { $subject-mid } { $categoryType ->
    [g] unajumuisha
    [t] kinajumuisha
   *[other] inajumuisha
} chaguo za sauti?
quiz-a-assisted-yes-desc = Manukuu, ishara za sauti za kuona, au vitelezi vya sauti vilivyotenganishwa
quiz-a-assisted-no-desc = Hakuna chaguo za sauti zilizojengewa ndani

quiz-i-tier-heading = Je, vidhibiti na muda wa { $subject-mid } ni vigumu kiasi gani?
quiz-i-tier-note = Uingizaji unahitajika kila wakati, kwa hivyo `0` na `1` hazitumiki.
quiz-i-assisted-heading = Je, { $subject-mid } { $categoryType ->
    [g] unajumuisha
    [t] kinajumuisha
   *[other] inajumuisha
} chaguo za uingizaji?
quiz-i-assisted-yes-desc = Vitufe maalum, kugeuza badala ya kushikilia, vitelezi vya kasi, au hali za msaada
quiz-i-assisted-no-desc = Hakuna chaguo za uingizaji zilizojengewa ndani
quiz-i-methods-heading = Ni vifaa gani vya uingizaji vinavyofanya kazi { $categoryType ->
    [g] nao
    [t] nacho
   *[other] nayo
}?
quiz-i-methods-placeholder = km. Kipanya + Kibodi, Mguso
quiz-i-methods-group = Chaguo la uingizaji { $index }
quiz-i-methods-remove = Ondoa chaguo la uingizaji
quiz-i-methods-add = + Ongeza chaguo jingine la uingizaji

quiz-l-tier-heading = Je, lugha katika { $subject-mid } ni ngumu kiasi gani?
quiz-l-assisted-heading = Je, { $subject-mid } { $categoryType ->
    [g] unajumuisha
    [t] kinajumuisha
   *[other] inajumuisha
} chaguo za lugha?
quiz-l-assisted-yes-desc = Fonti rafiki kwa disleksia, lugha rahisi, au miongozo ya maneno
quiz-l-assisted-no-desc = Hakuna chaguo za lugha zilizojengewa ndani
quiz-l-count-heading = Je, { $subject-mid } { $categoryType ->
    [g] una
    [t] kina
   *[other] ina
} lugha ngapi?
quiz-l-count-aria = Idadi ya lugha zinazotumika
quiz-l-count-error = Weka namba kamili ya 1 au zaidi.
quiz-l-count-note = Huandikwa kama `({ $count })`.
quiz-l-codes-heading = Je, { $subject-mid } { $categoryType ->
    [g] una
    [t] kina
   *[other] ina
} { $count ->
    [one] lugha gani
   *[other] lugha zipi
}?
quiz-l-search-placeholder = Tafuta lugha (km. Kiswahili, ja, Kihispania)
quiz-l-search-aria = Tafuta lugha
quiz-l-selected-count = { $selected } / { $total } zimechaguliwa
quiz-l-empty = Hakuna lugha zinazolingana na "{ $query }".

quiz-yes = Ndiyo
quiz-no = Hapana
quiz-result-heading = Lebo yako ya VAIL iko tayari
quiz-open-explainer = Fungua kwenye kifafanuzi
quiz-snippet-url = Kiungo cha kifafanuzi
quiz-snippet-tag = Lebo ya kawaida
quiz-copy = Nakili
quiz-copied = Imenakiliwa!
quiz-back = Rudi
quiz-start-over = Anza upya
quiz-continue = Endelea
quiz-finish = Maliza
quiz-add-to-registry = Ongeza kwenye rejista

# Registry item & trait pages
item-meta-desc = Lebo ya ufikivu ya VAIL ya { $title } ({ $category }): { $vail }.
item-edit-entry = Hariri kwenye GitHub
item-like-this-g = Michezo kama huu
item-like-this-s = Programu kama hii
item-like-this-w = Tovuti kama hii
item-like-this-v = Huduma kama hii
item-like-this-e = Hali za matumizi kama hii
item-like-this-t = Vitu kama hiki

trait-across-categories = Katika kategoria zote ({ $count })
trait-no-vision = Haihitaji kuona
trait-optional-vision = Kuona ni hiari
trait-low-vision = Hitaji dogo la kuona
trait-assisted-vision = Chaguo za kuona
trait-heavy-vision = Hitaji kubwa la kuona
trait-no-audio = Haihitaji sauti
trait-optional-audio = Kusikia ni hiari
trait-low-audio = Hitaji dogo la kusikia
trait-assisted-audio = Chaguo za sauti
trait-heavy-audio = Hitaji kubwa la kusikia
trait-low-input = Hitaji dogo la uingizaji
trait-assisted-input = Chaguo za uingizaji
trait-heavy-input = Hitaji kubwa la uingizaji
trait-no-language = Haina lugha
trait-optional-language = Lugha ni hiari
trait-low-language = Lugha rahisi
trait-assisted-language = Chaguo za lugha
trait-heavy-language = Hitaji kubwa la lugha

# Submit page
submit-title = Ongeza kwenye Rejista
submit-lead = Ongeza mstari kwenye registry.csv kwenye GitHub na ufungue pull request.
submit-open-github = Hariri registry.csv kwenye GitHub
