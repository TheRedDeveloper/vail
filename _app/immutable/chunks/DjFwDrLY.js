var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Siirry pääsisältöön\r
nav-primary = Päävalikko\r
nav-create = Luo\r
nav-create-aria = Luo VAIL-tunniste\r
nav-search = Selaa\r
nav-search-aria = Selaa rekisteriä\r
nav-search-placeholder = Hae nimellä tai VAIL-tunnisteella (esim. Celeste, L0, I!*)\r
nav-a11y-aria = Näyttö- ja lukuasetukset\r
nav-lang-aria = Kieli: { $name }\r
opens-new-tab = (avautuu uuteen välilehteen)\r
\r
# Accessibility menu\r
a11y-menu-title = Näyttö ja lukeminen\r
a11y-theme-label = Teema\r
a11y-theme-dark = Tumma\r
a11y-theme-light = Vaalea\r
a11y-theme-high-contrast = Korkea kontrasti\r
a11y-scale-label = Tekstin koko\r
a11y-font-label = Lukufontti\r
a11y-font-default = Oletus\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Palauta oletukset\r
\r
# Language menu\r
lang-menu-title = Kieli\r
lang-search-placeholder = Hae kieliä...\r
lang-search-aria = Hae käyttöliittymän kieliä\r
lang-empty = Ei vastaavia kieliä\r
\r
# Home page\r
site-description = VAIL on lyhyt, helppolukuinen saavutettavuustunniste peleille, ohjelmistoille ja vuorovaikutteisille asioille.\r
home-lead = Lyhyt saavutettavuustunniste peleille, ohjelmistoille ja vuorovaikutteisille asioille. VAIL-tunniste kertoo, mitä jokin vaatii näöltäsi, kuuloltasi, fyysiseltä ohjaukselta ja kieleltä.\r
home-example = Esimerkki:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klikkaa nähdäksesi mitä se tarkoittaa tai\r
home-example-aria = Tutki esimerkkikohteen VAIL-tunnistetta { $tag }\r
home-browse-tags = selaa tunnisteita\r
home-create-own = luo omasi\r
\r
home-demands = Vaatimukset\r
pillar-vision = Näkö\r
pillar-vision-desc = Paljonko näköä tarvitaan, sokeana pelattavasta aina ruuduntäyteiseen visuaalisuuteen.\r
pillar-audio = Kuulo\r
pillar-audio-desc = Paljonko kuuloa tarvitaan, äänettömästä käytöstä pakollisiin äänivihjeisiin.\r
pillar-input = Ohjaus\r
pillar-input-desc = Miten nopeaa tai monimutkaista ohjaus on sekä tuetut laitteet.\r
pillar-language = Kieli\r
pillar-language-desc = Miten vaikeaa kieli on ja mitkä kielet ovat mukana.\r
\r
home-scale = Asteikko\r
tier-0-label = Ei tarvita\r
tier-0-symbol-sr = Symboli 0:\r
tier-0-desc = Ei tarvita täyteen kokemukseen; mitään ei menetetä ilman sitä (esim. \`A0\` äänetön tai täysin tekstitetty, \`L0\` ilman sanoja).\r
tier-1-label = Valinnainen\r
tier-1-symbol-sr = Symboli 1:\r
tier-1-desc = Tuo merkitystä, tunnelmaa tai tuntumaa, mutta toimii täysin ilman sitä (esim. musiikki \`A1\`:ssä, grafiikka \`V1\`:ssä).\r
tier-low-label = Matala\r
tier-low-symbol-sr = Symboli - (yhdysmerkki):\r
tier-low-desc = Hyvin kevyt tarve: iso käyttöliittymä, rauhallinen tahti tai lyhyet, yksinkertaiset tekstit.\r
tier-std-label = Normaali\r
tier-std-symbol-sr = Tyhjä (ei symbolia):\r
tier-std-desc = Tavanomaiset arkiset vaatimukset ohjelmistoille tai peleille.\r
tier-heavy-label = Korkea\r
tier-heavy-symbol-sr = Symboli ! (huutomerkki):\r
tier-heavy-desc = Suuri vaatimus: tiukat aikarajat, pakolliset äänivihjeet, pikkuruinen käyttöliittymä tai vaativa kieli.\r
tier-assisted-label = Tuettu\r
tier-assisted-symbol-sr = Symboli * (tähtimerkki):\r
tier-assisted-desc = Lisää mille tahansa tasolle, kun mukana on sisäänrakennettuja saavutettavuusasetuksia.\r
\r
home-devices-title = Syöttölaitteiden koodit\r
home-devices-note = Yhdessä = JA (\`mk\`), vinoviiva = TAI (\`m/t\`).\r
home-lang-codes-title = Kielikoodit\r
home-lang-codes-note = Kaksikirjaimiset kielikoodit tulevat \`L\`-tason perään.\r
home-lang-code-0 = Ei sanoja (ei koodia)\r
home-lang-code-1-3 = Koodit yhdistetty \`/\`-merkillä (esim. \`Len/de\`)\r
home-lang-code-4-plus = Kokonaismäärä suluissa (esim. \`L(12)\`)\r
\r
# Input devices\r
device-m = Hiiri\r
device-k = Näppäimistö\r
device-t = Kosketus\r
device-p = Kynä\r
device-g = Peliohjain\r
device-w = Ratti\r
device-w-full = Rattiohjain\r
device-n = Liike\r
device-b = Keho\r
device-c = Kamera\r
device-v = Puhe\r
device-s = Kytkin\r
device-s-full = Mukautettu kytkin\r
device-o = Muu\r
device-o-full = Muu syöte\r
\r
# Tag explainer & parser\r
explainer-no-tag = VAIL-tunnistetta ei annettu\r
explainer-hint-default = Lisää VAIL-tunniste osoitteen \`#\`-merkin jälkeen.\r
explainer-invalid-title = Virheellinen VAIL-tunniste\r
explainer-expected-format = Odotettu muoto: V[taso][*]:A[taso][*]:I[taso][*][laitteet]:L[taso][*][kielet]\r
explainer-read-overview = Lue VAIL-yleiskatsaus\r
tag-aria = VAIL-tunniste { $tag }\r
\r
error-empty-tag = Tyhjä VAIL-tunniste.\r
error-slot-count = Odotettiin 4 kaksoispisteellä erotettua osaa (V:A:I:L), löytyi { $count }.\r
error-invalid-input-tier = Ohjaus (I) ei voi käyttää tasoa 0 tai 1; syötettä tarvitaan aina.\r
error-invalid-syntax = Yksi tai useampi osa ei vastaa VAIL-muotoa.\r
\r
subject = { $categoryType ->\r
    [g] Tämä peli\r
    [s] Tämä ohjelmisto\r
    [w] Tämä sivusto\r
    [v] Tämä palvelu\r
    [e] Tämä kokemus\r
   *[t] Tämä asia\r
}\r
subject-mid = { $categoryType ->\r
    [g] tämä peli\r
    [s] tämä ohjelmisto\r
    [w] tämä sivusto\r
    [v] tämä palvelu\r
    [e] tämä kokemus\r
   *[t] tämä asia\r
}\r
\r
desc-v-0 = { $subject } ei vaadi näköä lainkaan. Sokeat käyttäjät voivat käyttää kaikkea ja keskustella siitä.\r
desc-v-1 = { $subject } sisältää grafiikkaa, joka tuo merkitystä tai tunnelmaa, mutta toimii täysin ilman näköä.\r
desc-v-low = { $subject } vaatii vain perusnäköä: suuret muodot, korkea kontrasti ja yksinkertainen käyttöliittymä.\r
desc-v-std = { $subject } käyttää normaalia näköä tavallisiin valikoihin, teksteihin ja visuaalisiin vihjeisiin.\r
desc-v-heavy = { $subject } vaatii paljon näöltä, kuten pikkuruisen käyttöliittymän, pelkästään väreihin perustuvat vihjeet tai täyteen ahdetut ruudut.\r
\r
desc-a-0 = { $subject } ei vaadi ääntä lainkaan. Kuurot käyttäjät voivat käyttää kaikkea ja keskustella siitä.\r
desc-a-1 = { $subject } sisältää ääntä, joka tuo merkitystä tai tunnelmaa, mutta toimii täysin ilman kuuloa.\r
desc-a-low = { $subject } vaatii vain äänien perustason hahmottamista.\r
desc-a-std = { $subject } käyttää normaalia kuuloa tavalliseen puheeseen ja äänivihjeisiin.\r
desc-a-heavy = { $subject } vaatii hyvää kuuloa, kuten rytmitajua tai äänen suunnan kuulemista.\r
\r
desc-i-low = { $subject } käyttää rauhallisia, yksinkertaisia toimintoja.\r
desc-i-std = { $subject } käyttää normaalia nopeutta ja arkista ohjausta.\r
desc-i-heavy = { $subject } vaatii nopeita reaktioita, tiukkoja aikarajoja tai vaativaa ohjausta.\r
\r
desc-l-0 = { $subject } ei sisällä sanoja missään.\r
desc-l-1 = { $subject } sisältää sanoja, mutta toimii pelkillä kuvakkeilla ja kuvilla.\r
desc-l-low = { $subject } käyttää vain helppoja sanoja, lyhyitä nimikkeitä ja selkeitä kehotteita.\r
desc-l-std = { $subject } käyttää tavallista kieltä arkisissa valikoissa ja keskusteluissa.\r
desc-l-heavy = { $subject } käyttää vaativaa kieltä, kuten pitkiä tekstejä, sanaleikkejä tai nopeaa puhetta.\r
\r
assisted-v = Sisältää näköasetuksia, kuten värisokeustilat tai skaalattavan käyttöliittymän.\r
assisted-a = Sisältää ääniasetuksia, kuten tekstitykset tai erilliset äänenvoimakkuuden säätimet.\r
assisted-i = Sisältää ohjausasetuksia, kuten mukautettavat näppäimet tai aputilat.\r
assisted-l = Sisältää kieliasetuksia, kuten lukihäiriöystävälliset fontit tai selkokielen.\r
\r
extra-accepted-input = Tuettu syöte: { $methods }.\r
extra-or = tai\r
extra-no-lang = Ei kirjoitettuja tai puhuttuja sanoja.\r
extra-lang-count = Tukee { $count } kieltä.\r
extra-lang-list = { $count ->\r
    [one] Tuettu kieli\r
   *[other] Tuetut kielet\r
}: { $list }.\r
\r
# Browse page\r
search-title = Selaa rekisteriä - VAIL\r
search-empty-title = Vastaavia kohteita ei löytynyt\r
search-empty-body = Etkö löydä etsimääsi?\r
search-empty-cta = Lisää se itse\r
search-inspect-tag = Tutki VAIL-tunnistetta\r
search-pagination = Sivutus\r
search-prev = Edellinen\r
search-next = Seuraava\r
search-page-of = Sivu { $current } / { $total }\r
search-status = Näytetään { $shown } / { $total } { $total ->\r
    [one] kohde\r
   *[other] kohdetta\r
}, sivu { $current } / { $totalPages }.\r
search-status-empty = Vastaavia kohteita ei löytynyt.\r
\r
# Quiz page\r
quiz-title = Luo VAIL-tunniste - VAIL\r
quiz-step-status = Vaihe { $current } / { $total }\r
quiz-cat-heading = Mikä tämä on?\r
quiz-cat-game = Peli\r
quiz-cat-game-desc = Videopeli tai vuorovaikutteinen peli\r
quiz-cat-software = Ohjelmisto\r
quiz-cat-software-desc = Sovellus, työkalu tai ohjelma\r
quiz-cat-website = Sivusto\r
quiz-cat-website-desc = Verkkosivu tai verkkokauppa\r
quiz-cat-service = Palvelu\r
quiz-cat-service-desc = Pankki, varaus, matkustus tai tuki\r
quiz-cat-experience = Kokemus\r
quiz-cat-experience-desc = VR/AR, pakohuone tai museo\r
quiz-cat-thing = Asia\r
quiz-cat-thing-desc = Laite, lippuautomaatti tai muu asia\r
\r
quiz-v-tier-heading = Paljonko näköä { $subject-mid } vaatii?\r
quiz-v-assisted-heading = Sisältääkö { $subject-mid } näköasetuksia?\r
quiz-v-assisted-yes-desc = Värisokeustilat, skaalattava käyttöliittymä, korkea kontrasti tai ruudunluku\r
quiz-v-assisted-no-desc = Ei sisäänrakennettuja näköasetuksia\r
\r
quiz-a-tier-heading = Paljonko kuuloa { $subject-mid } vaatii?\r
quiz-a-assisted-heading = Sisältääkö { $subject-mid } ääniasetuksia?\r
quiz-a-assisted-yes-desc = Tekstitykset, visuaaliset äänivihjeet tai erilliset äänenvoimakkuuden säätimet\r
quiz-a-assisted-no-desc = Ei sisäänrakennettuja ääniasetuksia\r
\r
quiz-i-tier-heading = Miten vaativaa ohjaus ja ajoitus ovat { $categoryType ->\r
    [g] tässä pelissä\r
    [s] tässä ohjelmistossa\r
    [w] tällä sivustolla\r
    [v] tässä palvelussa\r
    [e] tässä kokemuksessa\r
   *[t] tässä asiassa\r
}?\r
quiz-i-tier-note = Syötettä tarvitaan aina, joten \`0\` ja \`1\` eivät ole käytössä.\r
quiz-i-assisted-heading = Sisältääkö { $subject-mid } ohjausasetuksia?\r
quiz-i-assisted-yes-desc = Mukautettavat näppäimet, vaihto pitämisen sijaan, nopeussäätimet tai aputilat\r
quiz-i-assisted-no-desc = Ei sisäänrakennettuja ohjausasetuksia\r
quiz-i-methods-heading = Mitkä syöttölaitteet toimivat sen kanssa?\r
quiz-i-methods-placeholder = esim. Hiiri + Näppäimistö, Kosketus\r
quiz-i-methods-group = Syötevaihtoehto { $index }\r
quiz-i-methods-remove = Poista syötevaihtoehto\r
quiz-i-methods-add = + Lisää toinen syötevaihtoehto\r
\r
quiz-l-tier-heading = Miten monimutkaista kieli on { $categoryType ->\r
    [g] tässä pelissä\r
    [s] tässä ohjelmistossa\r
    [w] tällä sivustolla\r
    [v] tässä palvelussa\r
    [e] tässä kokemuksessa\r
   *[t] tässä asiassa\r
}?\r
quiz-l-assisted-heading = Sisältääkö { $subject-mid } kieliasetuksia?\r
quiz-l-assisted-yes-desc = Lukihäiriöystävälliset fontit, selkokieli tai sanaoppaat\r
quiz-l-assisted-no-desc = Ei sisäänrakennettuja kieliasetuksia\r
quiz-l-count-heading = Montako kieltä { $categoryType ->\r
    [g] tässä pelissä\r
    [s] tässä ohjelmistossa\r
    [w] tällä sivustolla\r
    [v] tässä palvelussa\r
    [e] tässä kokemuksessa\r
   *[t] tässä asiassa\r
} on?\r
quiz-l-count-aria = Tuettujen kielten määrä\r
quiz-l-count-error = Anna kokonaisluku, joka on vähintään 1.\r
quiz-l-count-note = Kirjoitetaan muodossa \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Mikä kieli\r
   *[other] Mitkä kielet\r
} { $categoryType ->\r
    [g] tässä pelissä\r
    [s] tässä ohjelmistossa\r
    [w] tällä sivustolla\r
    [v] tässä palvelussa\r
    [e] tässä kokemuksessa\r
   *[t] tässä asiassa\r
} on?\r
quiz-l-search-placeholder = Hae kieliä (esim. Suomi, ja, Espanja)\r
quiz-l-search-aria = Hae kieliä\r
quiz-l-selected-count = { $selected } / { $total } valittu\r
quiz-l-empty = Yksikään kieli ei vastaa hakua "{ $query }".\r
\r
quiz-yes = Kyllä\r
quiz-no = Ei\r
quiz-result-heading = VAIL-tunnisteesi on valmis\r
quiz-open-explainer = Avaa selityssivulla\r
quiz-snippet-url = Linkki selitykseen\r
quiz-snippet-tag = Pelkkä tunniste\r
quiz-copy = Kopioi\r
quiz-copied = Kopioitu!\r
quiz-back = Takaisin\r
quiz-start-over = Aloita alusta\r
quiz-continue = Jatka\r
quiz-finish = Valmis\r
quiz-add-to-registry = Lisää rekisteriin\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL-saavutettavuustunniste: { $vail }.\r
item-edit-entry = Muokkaa GitHubissa\r
item-like-this-g = Samankaltaiset pelit\r
item-like-this-s = Samankaltaiset ohjelmistot\r
item-like-this-w = Samankaltaiset sivustot\r
item-like-this-v = Samankaltaiset palvelut\r
item-like-this-e = Samankaltaiset kokemukset\r
item-like-this-t = Samankaltaiset asiat\r
\r
trait-across-categories = Kaikissa luokissa ({ $count })\r
trait-no-vision = Näköä ei tarvita\r
trait-optional-vision = Valinnainen näkö\r
trait-low-vision = Perusnäkö riittää\r
trait-assisted-vision = Näköasetukset\r
trait-heavy-vision = Vaatii paljon näköltä\r
trait-no-audio = Ääntä ei tarvita\r
trait-optional-audio = Valinnainen kuulo\r
trait-low-audio = Vähän äänivaatimuksia\r
trait-assisted-audio = Ääniasetukset\r
trait-heavy-audio = Vaatii hyvää kuuloa\r
trait-low-input = Helppo ohjaus\r
trait-assisted-input = Ohjausasetukset\r
trait-heavy-input = Vaativa ohjaus\r
trait-no-language = Ei kieltä\r
trait-optional-language = Valinnainen kieli\r
trait-low-language = Helppo kieli\r
trait-assisted-language = Kieliasetukset\r
trait-heavy-language = Vaativa kieli\r
\r
# Submit page\r
submit-title = Lisää rekisteriin\r
submit-lead = Lisää rivi tiedostoon registry.csv GitHubissa ja avaa pull request.\r
submit-open-github = Muokkaa tiedostoa registry.csv GitHubissa\r
`;export{e as default};