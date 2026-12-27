var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Fara í aðalefni\r
nav-primary = Aðalleiðsögn\r
nav-create = Búa til\r
nav-create-aria = Búa til VAIL-merki\r
nav-search = Skoða\r
nav-search-aria = Skoða skrá\r
nav-search-placeholder = Leita eftir titli eða VAIL-merki (t.d. Celeste, L0, I!*)\r
nav-a11y-aria = Skjá- og lestrarvalkostir\r
nav-lang-aria = Tungumál: { $name }\r
opens-new-tab = (opnast í nýjum flipa)\r
\r
# Accessibility menu\r
a11y-menu-title = Skjár og lestur\r
a11y-theme-label = Þema\r
a11y-theme-dark = Dökkt\r
a11y-theme-light = Ljóst\r
a11y-theme-high-contrast = Há birtuskil\r
a11y-scale-label = Textastærð\r
a11y-font-label = Lestrarletur\r
a11y-font-default = Sjálfgefið\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Endurstilla í sjálfgefið\r
\r
# Language menu\r
lang-menu-title = Tungumál\r
lang-search-placeholder = Leita að tungumálum...\r
lang-search-aria = Leita að viðmótstungumálum\r
lang-empty = Engin samsvarandi tungumál\r
\r
# Home page\r
site-description = VAIL er stutt og auðlesið aðgengismerki fyrir leiki, hugbúnað og gagnvirka hluti.\r
home-lead = Stutt aðgengismerki fyrir leiki, hugbúnað og gagnvirka hluti. VAIL-merki sýnir hvað eitthvað krefst af sjón þinni, heyrn, líkamlegu inntaki og tungumáli.\r
home-example = Dæmi:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = smelltu til að sjá hvað það þýðir eða\r
home-example-aria = Skoða dæmi um VAIL-merki { $tag }\r
home-browse-tags = skoðaðu merki\r
home-create-own = búðu til þitt eigið\r
\r
home-demands = Kröfur\r
pillar-vision = Sjón\r
pillar-vision-desc = Hversu mikla sjón þarf, frá því að vera spilanlegt án sjónar til annasamra skjáa.\r
pillar-audio = Heyrn\r
pillar-audio-desc = Hversu mikla heyrn þarf, frá hljóðlausri notkun til nauðsynlegra hljóðmerkja.\r
pillar-input = Inntak\r
pillar-input-desc = Hversu hraðar eða flóknar stýringarnar eru, ásamt studdum tækjum.\r
pillar-language = Tungumál\r
pillar-language-desc = Hversu flókið tungumálið er og hvaða tungumál eru innifalin.\r
\r
home-scale = Kvarði\r
tier-0-label = Óþarft\r
tier-0-symbol-sr = Tákn 0:\r
tier-0-desc = Ekki þörf fyrir fulla upplifun; ekkert tapast án þess (t.d. \`A0\` hljóðlaust eða með fullum skjátexta, \`L0\` engin orð).\r
tier-1-label = Valfrjálst\r
tier-1-symbol-sr = Tákn 1:\r
tier-1-desc = Bætir við merkingu, stemningu eða tilfinningu, en virkar að fullu án þess (t.d. tónlist í \`A1\`, myndefni í \`V1\`).\r
tier-low-label = Lágt\r
tier-low-symbol-sr = Tákn - (bandstrik):\r
tier-low-desc = Mjög væg krafa: stórt viðmót, rólegur hraði eða stutt og einföld merki.\r
tier-std-label = Hefðbundið\r
tier-std-symbol-sr = Tómt (ekkert tákn):\r
tier-std-desc = Venjulegar hversdagslegar væntingar til hugbúnaðar eða leikja.\r
tier-heavy-label = Hátt\r
tier-heavy-symbol-sr = Tákn ! (upphrópunarmerki):\r
tier-heavy-desc = Mikil krafa: ströng tímamörk, nauðsynleg hljóðmerki, örsmátt viðmót eða krefjandi tungumál.\r
tier-assisted-label = Með aðstoð\r
tier-assisted-symbol-sr = Tákn * (stjarna):\r
tier-assisted-desc = Bættu við hvaða stig sem er þegar innbyggðir aðgengisvalkostir eru til staðar.\r
\r
home-devices-title = Kóðar fyrir inntakstæki\r
home-devices-note = Saman = OG (\`mk\`), skástrik = EÐA (\`m/t\`).\r
home-lang-codes-title = Tungumálakóðar\r
home-lang-codes-note = Tveggja stafa tungumálakóðar fylgja \`L\`-stiginu.\r
home-lang-code-0 = Engin orð (enginn kóði)\r
home-lang-code-1-3 = Kóðar tengdir með \`/\` (t.d. \`Len/de\`)\r
home-lang-code-4-plus = Heildarfjöldi í sviga (t.d. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mús\r
device-k = Lyklaborð\r
device-t = Snerting\r
device-p = Penni\r
device-g = Leikjastýring\r
device-w = Stýri\r
device-w-full = Kappakstursstýri\r
device-n = Hreyfing\r
device-b = Líkami\r
device-c = Myndavél\r
device-v = Rödd\r
device-s = Rofi\r
device-s-full = Aðlagaður rofi\r
device-o = Annað\r
device-o-full = Annað inntak\r
\r
# Tag explainer & parser\r
explainer-no-tag = Ekkert VAIL-merki gefið upp\r
explainer-hint-default = Settu VAIL-merkið á eftir \`#\` í vefslóðinni.\r
explainer-invalid-title = Ógilt VAIL-merki\r
explainer-expected-format = Vænt snið: V[stig][*]:A[stig][*]:I[stig][*][tæki]:L[stig][*][tungumál]\r
explainer-read-overview = Lesa yfirlit yfir VAIL\r
tag-aria = VAIL-merki { $tag }\r
\r
error-empty-tag = Tómt VAIL-merki.\r
error-slot-count = Bjóst við 4 hlutum aðskildum með tvípunkti (V:A:I:L), fann { $count }.\r
error-invalid-input-tier = Inntak (I) getur ekki notað 0 eða 1; inntak er alltaf nauðsynlegt.\r
error-invalid-syntax = Einn eða fleiri hlutar passa ekki við VAIL-sniðið.\r
\r
subject = { $categoryType ->\r
    [g] Þessi leikur\r
    [s] Þessi hugbúnaður\r
    [w] Þessi vefsíða\r
    [v] Þessi þjónusta\r
    [e] Þessi upplifun\r
   *[t] Þessi hlutur\r
}\r
subject-mid = { $categoryType ->\r
    [g] þessi leikur\r
    [s] þessi hugbúnaður\r
    [w] þessi vefsíða\r
    [v] þessi þjónusta\r
    [e] þessi upplifun\r
   *[t] þessi hlutur\r
}\r
\r
desc-v-0 = { $subject } þarf alls enga sjón. Blindir notendur geta notað og talað um allt í { $categoryType ->\r
    [g] honum\r
    [s] honum\r
    [t] honum\r
   *[other] henni\r
}.\r
desc-v-1 = { $subject } er með myndefni sem bætir við merkingu eða tilfinningu, en virkar að fullu án sjónar.\r
desc-v-low = { $subject } þarf aðeins grunnsjón, með stórum formum, miklum birtuskilum og einföldu viðmóti.\r
desc-v-std = { $subject } notar venjulega sjón fyrir hefðbundnar valmyndir, texta og sjónræn merki.\r
desc-v-heavy = { $subject } gerir miklar sjónkröfur, eins og örsmátt viðmót, merki eingöngu með litum eða annasama skjái.\r
\r
desc-a-0 = { $subject } þarf alls ekkert hljóð. Heyrnarlausir notendur geta notað og talað um allt í { $categoryType ->\r
    [g] honum\r
    [s] honum\r
    [t] honum\r
   *[other] henni\r
}.\r
desc-a-1 = { $subject } er með hljóð sem bætir við merkingu eða tilfinningu, en virkar að fullu án heyrnar.\r
desc-a-low = { $subject } þarf aðeins grunnskynjun á hljóði.\r
desc-a-std = { $subject } notar venjulega heyrn fyrir hefðbundið tal og hljóðmerki.\r
desc-a-heavy = { $subject } krefst góðrar heyrnar, eins og takttímasetningar eða að heyra stefnu hljóðs.\r
\r
desc-i-low = { $subject } notar rólegar, einfaldar aðgerðir.\r
desc-i-std = { $subject } notar venjulegan hraða og hversdagslegar stýringar.\r
desc-i-heavy = { $subject } krefst skjótra viðbragða, strangra tímamarka eða krefjandi stýringa.\r
\r
desc-l-0 = { $subject } inniheldur engin orð neins staðar.\r
desc-l-1 = { $subject } inniheldur orð, en virkar eingöngu með táknum og myndum.\r
desc-l-low = { $subject } notar aðeins einföld orð, stutt merki og skýrar leiðbeiningar.\r
desc-l-std = { $subject } notar venjulegt tungumál fyrir hversdagslegar valmyndir og samtöl.\r
desc-l-heavy = { $subject } notar krefjandi tungumál, eins og langan texta, orðaleiki eða hratt tal.\r
\r
assisted-v = Inniheldur sjónvalkosti eins og litblinduhami eða stækkanlegt viðmót.\r
assisted-a = Inniheldur hljóðvalkosti eins og skjátexta eða aðskilda hljóðstyrkssleða.\r
assisted-i = Inniheldur inntaksvalkosti eins og sérsniðna takka eða aðstoðarhami.\r
assisted-l = Inniheldur tungumálavalkosti eins og lesblinduvænt letur eða einfalt mál.\r
\r
extra-accepted-input = Samþykkt inntak: { $methods }.\r
extra-or = eða\r
extra-no-lang = Engin skrifuð eða töluð orð.\r
extra-lang-count = Styður { $count } tungumál.\r
extra-lang-list = { $count ->\r
    [one] Stutt tungumál\r
   *[other] Studd tungumál\r
}: { $list }.\r
\r
# Browse page\r
search-title = Skoða skrá - VAIL\r
search-empty-title = Engar samsvarandi færslur fundust\r
search-empty-body = Finnurðu ekki það sem þig vantar?\r
search-empty-cta = Bættu því við\r
search-inspect-tag = Skoða VAIL-merki\r
search-pagination = Síðuskipting\r
search-prev = Fyrri\r
search-next = Næsta\r
search-page-of = Síða { $current } af { $total }\r
search-status = Sýni { $shown } af { $total } { $total ->\r
    [one] færslu\r
   *[other] færslum\r
}, síða { $current } af { $totalPages }.\r
search-status-empty = Engar samsvarandi færslur fundust.\r
\r
# Quiz page\r
quiz-title = Búa til VAIL-merki - VAIL\r
quiz-step-status = Skref { $current } af { $total }\r
quiz-cat-heading = Fyrir hvað er þetta?\r
quiz-cat-game = Leikur\r
quiz-cat-game-desc = Tölvuleikur eða gagnvirkur leikur\r
quiz-cat-software = Hugbúnaður\r
quiz-cat-software-desc = Smáforrit, tól eða forrit\r
quiz-cat-website = Vefsíða\r
quiz-cat-website-desc = Vefsíða eða netverslun\r
quiz-cat-service = Þjónusta\r
quiz-cat-service-desc = Bankaþjónusta, bókanir, ferðalög eða stuðningur\r
quiz-cat-experience = Upplifun\r
quiz-cat-experience-desc = VR/AR, flóttaherbergi eða safn\r
quiz-cat-thing = Hlutur\r
quiz-cat-thing-desc = Tæki, miðasjálfsali eða annar hlutur\r
\r
quiz-v-tier-heading = Hversu mikla sjón þarf { $subject-mid }?\r
quiz-v-assisted-heading = Inniheldur { $subject-mid } sjónvalkosti?\r
quiz-v-assisted-yes-desc = Litblinduhamir, stækkanlegt viðmót, há birtuskil eða skjálestur\r
quiz-v-assisted-no-desc = Engir innbyggðir sjónvalkostir\r
\r
quiz-a-tier-heading = Hversu mikla heyrn þarf { $subject-mid }?\r
quiz-a-assisted-heading = Inniheldur { $subject-mid } hljóðvalkosti?\r
quiz-a-assisted-yes-desc = Skjátexti, sjónræn hljóðmerki eða aðskildir hljóðstyrkssleðar\r
quiz-a-assisted-no-desc = Engir innbyggðir hljóðvalkostir\r
\r
quiz-i-tier-heading = Hversu krefjandi eru stýringar og tímasetning fyrir { $categoryType ->\r
    [g] þennan leik\r
    [s] þennan hugbúnað\r
    [w] þessa vefsíðu\r
    [v] þessa þjónustu\r
    [e] þessa upplifun\r
   *[t] þennan hlut\r
}?\r
quiz-i-tier-note = Inntak er alltaf nauðsynlegt, svo \`0\` og \`1\` eiga ekki við.\r
quiz-i-assisted-heading = Inniheldur { $subject-mid } inntaksvalkosti?\r
quiz-i-assisted-yes-desc = Sérsniðnir takkar, víxlun í stað þess að halda inni, hraðasleðar eða aðstoðarhamir\r
quiz-i-assisted-no-desc = Engir innbyggðir inntaksvalkostir\r
quiz-i-methods-heading = Hvaða inntakstæki virka með { $categoryType ->\r
    [g] honum\r
    [s] honum\r
    [t] honum\r
   *[other] henni\r
}?\r
quiz-i-methods-placeholder = t.d. Mús + Lyklaborð, Snerting\r
quiz-i-methods-group = Inntaksvalkostur { $index }\r
quiz-i-methods-remove = Fjarlægja inntaksvalkost\r
quiz-i-methods-add = + Bæta við öðrum inntaksvalkosti\r
\r
quiz-l-tier-heading = Hversu flókið er tungumálið í { $categoryType ->\r
    [g] þessum leik\r
    [s] þessum hugbúnaði\r
    [w] þessari vefsíðu\r
    [v] þessari þjónustu\r
    [e] þessari upplifun\r
   *[t] þessum hlut\r
}?\r
quiz-l-assisted-heading = Inniheldur { $subject-mid } tungumálavalkosti?\r
quiz-l-assisted-yes-desc = Lesblinduvænt letur, einfalt mál eða orðaleiðbeiningar\r
quiz-l-assisted-no-desc = Engir innbyggðir tungumálavalkostir\r
quiz-l-count-heading = Hversu mörg tungumál hefur { $subject-mid }?\r
quiz-l-count-aria = Fjöldi studdra tungumála\r
quiz-l-count-error = Sláðu inn heila tölu sem er 1 eða hærri.\r
quiz-l-count-note = Skrifað sem \`({ $count })\`.\r
quiz-l-codes-heading = Hvaða { $count ->\r
    [one] tungumál\r
   *[other] tungumál\r
} hefur { $subject-mid }?\r
quiz-l-search-placeholder = Leita að tungumálum (t.d. íslenska, ja, spænska)\r
quiz-l-search-aria = Leita að tungumálum\r
quiz-l-selected-count = { $selected } / { $total } valin\r
quiz-l-empty = Ekkert tungumál passar við „{ $query }“.\r
\r
quiz-yes = Já\r
quiz-no = Nei\r
quiz-result-heading = VAIL-merkið þitt er tilbúið\r
quiz-open-explainer = Opna í skýringu\r
quiz-snippet-url = Tengill á skýringu\r
quiz-snippet-tag = Einfalt merki\r
quiz-copy = Afrita\r
quiz-copied = Afritað!\r
quiz-back = Til baka\r
quiz-start-over = Byrja upp á nýtt\r
quiz-continue = Halda áfram\r
quiz-finish = Ljúka\r
quiz-add-to-registry = Bæta í skrá\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL aðgengismerki: { $vail }.\r
item-edit-entry = Breyta á GitHub\r
item-like-this-g = Leikir eins og þessi\r
item-like-this-s = Hugbúnaður eins og þessi\r
item-like-this-w = Vefsíður eins og þessi\r
item-like-this-v = Þjónusta eins og þessi\r
item-like-this-e = Upplifun eins og þessi\r
item-like-this-t = Hlutir eins og þessi\r
\r
trait-across-categories = Í öllum flokkum ({ $count })\r
trait-no-vision = Engin sjón þörf\r
trait-optional-vision = Valfrjáls sjón\r
trait-low-vision = Grunnsjón\r
trait-assisted-vision = Sjónvalkostir\r
trait-heavy-vision = Miklar sjónkröfur\r
trait-no-audio = Ekkert hljóð þörf\r
trait-optional-audio = Valfrjáls heyrn\r
trait-low-audio = Lítil heyrnarþörf\r
trait-assisted-audio = Hljóðvalkostir\r
trait-heavy-audio = Mikil heyrnarþörf\r
trait-low-input = Lítil inntaksþörf\r
trait-assisted-input = Inntaksvalkostir\r
trait-heavy-input = Mikil inntaksþörf\r
trait-no-language = Án tungumáls\r
trait-optional-language = Valfrjálst tungumál\r
trait-low-language = Einfalt tungumál\r
trait-assisted-language = Tungumálavalkostir\r
trait-heavy-language = Krefjandi tungumál\r
\r
# Submit page\r
submit-title = Bæta í skrá\r
submit-lead = Bættu við línu í registry.csv á GitHub og opnaðu pull request.\r
submit-open-github = Breyta registry.csv á GitHub\r
`;export{e as default};