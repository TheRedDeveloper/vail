# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Fara í aðalefni
nav-primary = Aðalleiðsögn
nav-create = Búa til
nav-create-aria = Búa til VAIL-merki
nav-search = Skoða
nav-search-aria = Skoða skrá
nav-search-placeholder = Leita eftir titli eða VAIL-merki (t.d. Celeste, L0, I!*)
nav-a11y-aria = Skjá- og lestrarvalkostir
nav-lang-aria = Tungumál: { $name }
opens-new-tab = (opnast í nýjum flipa)

# Accessibility menu
a11y-menu-title = Skjár og lestur
a11y-theme-label = Þema
a11y-theme-dark = Dökkt
a11y-theme-light = Ljóst
a11y-theme-high-contrast = Há birtuskil
a11y-scale-label = Textastærð
a11y-font-label = Lestrarletur
a11y-font-default = Sjálfgefið
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Endurstilla í sjálfgefið

# Language menu
lang-menu-title = Tungumál
lang-search-placeholder = Leita að tungumálum...
lang-search-aria = Leita að viðmótstungumálum
lang-empty = Engin samsvarandi tungumál

# Home page
site-description = VAIL er stutt og auðlesið aðgengismerki fyrir leiki, hugbúnað og gagnvirka hluti.
home-lead = Stutt aðgengismerki fyrir leiki, hugbúnað og gagnvirka hluti. VAIL-merki sýnir hvað eitthvað krefst af sjón þinni, heyrn, líkamlegu inntaki og tungumáli.
home-example = Dæmi:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = smelltu til að sjá hvað það þýðir eða
home-example-aria = Skoða dæmi um VAIL-merki { $tag }
home-browse-tags = skoðaðu merki
home-create-own = búðu til þitt eigið

home-demands = Kröfur
pillar-vision = Sjón
pillar-vision-desc = Hversu mikla sjón þarf, frá því að vera spilanlegt án sjónar til annasamra skjáa.
pillar-audio = Heyrn
pillar-audio-desc = Hversu mikla heyrn þarf, frá hljóðlausri notkun til nauðsynlegra hljóðmerkja.
pillar-input = Inntak
pillar-input-desc = Hversu hraðar eða flóknar stýringarnar eru, ásamt studdum tækjum.
pillar-language = Tungumál
pillar-language-desc = Hversu flókið tungumálið er og hvaða tungumál eru innifalin.

home-scale = Kvarði
tier-0-label = Óþarft
tier-0-symbol-sr = Tákn 0:
tier-0-desc = Ekki þörf fyrir fulla upplifun; ekkert tapast án þess (t.d. `A0` hljóðlaust eða með fullum skjátexta, `L0` engin orð).
tier-1-label = Valfrjálst
tier-1-symbol-sr = Tákn 1:
tier-1-desc = Bætir við merkingu, stemningu eða tilfinningu, en virkar að fullu án þess (t.d. tónlist í `A1`, myndefni í `V1`).
tier-low-label = Lágt
tier-low-symbol-sr = Tákn - (bandstrik):
tier-low-desc = Mjög væg krafa: stórt viðmót, rólegur hraði eða stutt og einföld merki.
tier-std-label = Hefðbundið
tier-std-symbol-sr = Tómt (ekkert tákn):
tier-std-desc = Venjulegar hversdagslegar væntingar til hugbúnaðar eða leikja.
tier-heavy-label = Hátt
tier-heavy-symbol-sr = Tákn ! (upphrópunarmerki):
tier-heavy-desc = Mikil krafa: ströng tímamörk, nauðsynleg hljóðmerki, örsmátt viðmót eða krefjandi tungumál.
tier-assisted-label = Með aðstoð
tier-assisted-symbol-sr = Tákn * (stjarna):
tier-assisted-desc = Bættu við hvaða stig sem er þegar innbyggðir aðgengisvalkostir eru til staðar.

home-devices-title = Kóðar fyrir inntakstæki
home-devices-note = Saman = OG (`mk`), skástrik = EÐA (`m/t`).
home-lang-codes-title = Tungumálakóðar
home-lang-codes-note = Tveggja stafa tungumálakóðar fylgja `L`-stiginu.
home-lang-code-0 = Engin orð (enginn kóði)
home-lang-code-1-3 = Kóðar tengdir með `/` (t.d. `Len/de`)
home-lang-code-4-plus = Heildarfjöldi í sviga (t.d. `L(12)`)

# Input devices
device-m = Mús
device-k = Lyklaborð
device-t = Snerting
device-p = Penni
device-g = Leikjastýring
device-w = Stýri
device-w-full = Kappakstursstýri
device-n = Hreyfing
device-b = Líkami
device-c = Myndavél
device-v = Rödd
device-s = Rofi
device-s-full = Aðlagaður rofi
device-o = Annað
device-o-full = Annað inntak

# Tag explainer & parser
explainer-no-tag = Ekkert VAIL-merki gefið upp
explainer-hint-default = Settu VAIL-merkið á eftir `#` í vefslóðinni.
explainer-invalid-title = Ógilt VAIL-merki
explainer-expected-format = Vænt snið: V[stig][*]:A[stig][*]:I[stig][*][tæki]:L[stig][*][tungumál]
explainer-read-overview = Lesa yfirlit yfir VAIL
tag-aria = VAIL-merki { $tag }

error-empty-tag = Tómt VAIL-merki.
error-slot-count = Bjóst við 4 hlutum aðskildum með tvípunkti (V:A:I:L), fann { $count }.
error-invalid-input-tier = Inntak (I) getur ekki notað 0 eða 1; inntak er alltaf nauðsynlegt.
error-invalid-syntax = Einn eða fleiri hlutar passa ekki við VAIL-sniðið.

subject = { $categoryType ->
    [g] Þessi leikur
    [s] Þessi hugbúnaður
    [w] Þessi vefsíða
    [v] Þessi þjónusta
    [e] Þessi upplifun
   *[t] Þessi hlutur
}
subject-mid = { $categoryType ->
    [g] þessi leikur
    [s] þessi hugbúnaður
    [w] þessi vefsíða
    [v] þessi þjónusta
    [e] þessi upplifun
   *[t] þessi hlutur
}

desc-v-0 = { $subject } þarf alls enga sjón. Blindir notendur geta notað og talað um allt í { $categoryType ->
    [g] honum
    [s] honum
    [t] honum
   *[other] henni
}.
desc-v-1 = { $subject } er með myndefni sem bætir við merkingu eða tilfinningu, en virkar að fullu án sjónar.
desc-v-low = { $subject } þarf aðeins grunnsjón, með stórum formum, miklum birtuskilum og einföldu viðmóti.
desc-v-std = { $subject } notar venjulega sjón fyrir hefðbundnar valmyndir, texta og sjónræn merki.
desc-v-heavy = { $subject } gerir miklar sjónkröfur, eins og örsmátt viðmót, merki eingöngu með litum eða annasama skjái.

desc-a-0 = { $subject } þarf alls ekkert hljóð. Heyrnarlausir notendur geta notað og talað um allt í { $categoryType ->
    [g] honum
    [s] honum
    [t] honum
   *[other] henni
}.
desc-a-1 = { $subject } er með hljóð sem bætir við merkingu eða tilfinningu, en virkar að fullu án heyrnar.
desc-a-low = { $subject } þarf aðeins grunnskynjun á hljóði.
desc-a-std = { $subject } notar venjulega heyrn fyrir hefðbundið tal og hljóðmerki.
desc-a-heavy = { $subject } krefst góðrar heyrnar, eins og takttímasetningar eða að heyra stefnu hljóðs.

desc-i-low = { $subject } notar rólegar, einfaldar aðgerðir.
desc-i-std = { $subject } notar venjulegan hraða og hversdagslegar stýringar.
desc-i-heavy = { $subject } krefst skjótra viðbragða, strangra tímamarka eða krefjandi stýringa.

desc-l-0 = { $subject } inniheldur engin orð neins staðar.
desc-l-1 = { $subject } inniheldur orð, en virkar eingöngu með táknum og myndum.
desc-l-low = { $subject } notar aðeins einföld orð, stutt merki og skýrar leiðbeiningar.
desc-l-std = { $subject } notar venjulegt tungumál fyrir hversdagslegar valmyndir og samtöl.
desc-l-heavy = { $subject } notar krefjandi tungumál, eins og langan texta, orðaleiki eða hratt tal.

assisted-v = Inniheldur sjónvalkosti eins og litblinduhami eða stækkanlegt viðmót.
assisted-a = Inniheldur hljóðvalkosti eins og skjátexta eða aðskilda hljóðstyrkssleða.
assisted-i = Inniheldur inntaksvalkosti eins og sérsniðna takka eða aðstoðarhami.
assisted-l = Inniheldur tungumálavalkosti eins og lesblinduvænt letur eða einfalt mál.

extra-accepted-input = Samþykkt inntak: { $methods }.
extra-or = eða
extra-no-lang = Engin skrifuð eða töluð orð.
extra-lang-count = Styður { $count } tungumál.
extra-lang-list = { $count ->
    [one] Stutt tungumál
   *[other] Studd tungumál
}: { $list }.

# Browse page
search-title = Skoða skrá - VAIL
search-empty-title = Engar samsvarandi færslur fundust
search-empty-body = Finnurðu ekki það sem þig vantar?
search-empty-cta = Bættu því við
search-inspect-tag = Skoða VAIL-merki
search-pagination = Síðuskipting
search-prev = Fyrri
search-next = Næsta
search-page-of = Síða { $current } af { $total }
search-status = Sýni { $shown } af { $total } { $total ->
    [one] færslu
   *[other] færslum
}, síða { $current } af { $totalPages }.
search-status-empty = Engar samsvarandi færslur fundust.

# Quiz page
quiz-title = Búa til VAIL-merki - VAIL
quiz-step-status = Skref { $current } af { $total }
quiz-cat-heading = Fyrir hvað er þetta?
quiz-cat-game = Leikur
quiz-cat-game-desc = Tölvuleikur eða gagnvirkur leikur
quiz-cat-software = Hugbúnaður
quiz-cat-software-desc = Smáforrit, tól eða forrit
quiz-cat-website = Vefsíða
quiz-cat-website-desc = Vefsíða eða netverslun
quiz-cat-service = Þjónusta
quiz-cat-service-desc = Bankaþjónusta, bókanir, ferðalög eða stuðningur
quiz-cat-experience = Upplifun
quiz-cat-experience-desc = VR/AR, flóttaherbergi eða safn
quiz-cat-thing = Hlutur
quiz-cat-thing-desc = Tæki, miðasjálfsali eða annar hlutur

quiz-v-tier-heading = Hversu mikla sjón þarf { $subject-mid }?
quiz-v-assisted-heading = Inniheldur { $subject-mid } sjónvalkosti?
quiz-v-assisted-yes-desc = Litblinduhamir, stækkanlegt viðmót, há birtuskil eða skjálestur
quiz-v-assisted-no-desc = Engir innbyggðir sjónvalkostir

quiz-a-tier-heading = Hversu mikla heyrn þarf { $subject-mid }?
quiz-a-assisted-heading = Inniheldur { $subject-mid } hljóðvalkosti?
quiz-a-assisted-yes-desc = Skjátexti, sjónræn hljóðmerki eða aðskildir hljóðstyrkssleðar
quiz-a-assisted-no-desc = Engir innbyggðir hljóðvalkostir

quiz-i-tier-heading = Hversu krefjandi eru stýringar og tímasetning fyrir { $categoryType ->
    [g] þennan leik
    [s] þennan hugbúnað
    [w] þessa vefsíðu
    [v] þessa þjónustu
    [e] þessa upplifun
   *[t] þennan hlut
}?
quiz-i-tier-note = Inntak er alltaf nauðsynlegt, svo `0` og `1` eiga ekki við.
quiz-i-assisted-heading = Inniheldur { $subject-mid } inntaksvalkosti?
quiz-i-assisted-yes-desc = Sérsniðnir takkar, víxlun í stað þess að halda inni, hraðasleðar eða aðstoðarhamir
quiz-i-assisted-no-desc = Engir innbyggðir inntaksvalkostir
quiz-i-methods-heading = Hvaða inntakstæki virka með { $categoryType ->
    [g] honum
    [s] honum
    [t] honum
   *[other] henni
}?
quiz-i-methods-placeholder = t.d. Mús + Lyklaborð, Snerting
quiz-i-methods-group = Inntaksvalkostur { $index }
quiz-i-methods-remove = Fjarlægja inntaksvalkost
quiz-i-methods-add = + Bæta við öðrum inntaksvalkosti

quiz-l-tier-heading = Hversu flókið er tungumálið í { $categoryType ->
    [g] þessum leik
    [s] þessum hugbúnaði
    [w] þessari vefsíðu
    [v] þessari þjónustu
    [e] þessari upplifun
   *[t] þessum hlut
}?
quiz-l-assisted-heading = Inniheldur { $subject-mid } tungumálavalkosti?
quiz-l-assisted-yes-desc = Lesblinduvænt letur, einfalt mál eða orðaleiðbeiningar
quiz-l-assisted-no-desc = Engir innbyggðir tungumálavalkostir
quiz-l-count-heading = Hversu mörg tungumál hefur { $subject-mid }?
quiz-l-count-aria = Fjöldi studdra tungumála
quiz-l-count-error = Sláðu inn heila tölu sem er 1 eða hærri.
quiz-l-count-note = Skrifað sem `({ $count })`.
quiz-l-codes-heading = Hvaða { $count ->
    [one] tungumál
   *[other] tungumál
} hefur { $subject-mid }?
quiz-l-search-placeholder = Leita að tungumálum (t.d. íslenska, ja, spænska)
quiz-l-search-aria = Leita að tungumálum
quiz-l-selected-count = { $selected } / { $total } valin
quiz-l-empty = Ekkert tungumál passar við „{ $query }“.

quiz-yes = Já
quiz-no = Nei
quiz-result-heading = VAIL-merkið þitt er tilbúið
quiz-open-explainer = Opna í skýringu
quiz-snippet-url = Tengill á skýringu
quiz-snippet-tag = Einfalt merki
quiz-copy = Afrita
quiz-copied = Afritað!
quiz-back = Til baka
quiz-start-over = Byrja upp á nýtt
quiz-continue = Halda áfram
quiz-finish = Ljúka
quiz-add-to-registry = Bæta í skrá

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL aðgengismerki: { $vail }.
item-edit-entry = Breyta á GitHub
item-like-this-g = Leikir eins og þessi
item-like-this-s = Hugbúnaður eins og þessi
item-like-this-w = Vefsíður eins og þessi
item-like-this-v = Þjónusta eins og þessi
item-like-this-e = Upplifun eins og þessi
item-like-this-t = Hlutir eins og þessi

trait-across-categories = Í öllum flokkum ({ $count })
trait-no-vision = Engin sjón þörf
trait-optional-vision = Valfrjáls sjón
trait-low-vision = Grunnsjón
trait-assisted-vision = Sjónvalkostir
trait-heavy-vision = Miklar sjónkröfur
trait-no-audio = Ekkert hljóð þörf
trait-optional-audio = Valfrjáls heyrn
trait-low-audio = Lítil heyrnarþörf
trait-assisted-audio = Hljóðvalkostir
trait-heavy-audio = Mikil heyrnarþörf
trait-low-input = Lítil inntaksþörf
trait-assisted-input = Inntaksvalkostir
trait-heavy-input = Mikil inntaksþörf
trait-no-language = Án tungumáls
trait-optional-language = Valfrjálst tungumál
trait-low-language = Einfalt tungumál
trait-assisted-language = Tungumálavalkostir
trait-heavy-language = Krefjandi tungumál

# Submit page
submit-title = Bæta í skrá
submit-lead = Bættu við línu í registry.csv á GitHub og opnaðu pull request.
submit-open-github = Breyta registry.csv á GitHub
