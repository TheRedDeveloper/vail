# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Siirry pääsisältöön
nav-primary = Päävalikko
nav-create = Luo
nav-create-aria = Luo VAIL-tunniste
nav-search = Selaa
nav-search-aria = Selaa rekisteriä
nav-search-placeholder = Hae nimellä tai VAIL-tunnisteella (esim. Celeste, L0, I!*)
nav-a11y-aria = Näyttö- ja lukuasetukset
nav-lang-aria = Kieli: { $name }
opens-new-tab = (avautuu uuteen välilehteen)

# Accessibility menu
a11y-menu-title = Näyttö ja lukeminen
a11y-theme-label = Teema
a11y-theme-dark = Tumma
a11y-theme-light = Vaalea
a11y-theme-high-contrast = Korkea kontrasti
a11y-scale-label = Tekstin koko
a11y-font-label = Lukufontti
a11y-font-default = Oletus
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Palauta oletukset

# Language menu
lang-menu-title = Kieli
lang-search-placeholder = Hae kieliä...
lang-search-aria = Hae käyttöliittymän kieliä
lang-empty = Ei vastaavia kieliä

# Home page
site-description = VAIL on lyhyt, helppolukuinen saavutettavuustunniste peleille, ohjelmistoille ja vuorovaikutteisille asioille.
home-lead = Lyhyt saavutettavuustunniste peleille, ohjelmistoille ja vuorovaikutteisille asioille. VAIL-tunniste kertoo, mitä jokin vaatii näöltäsi, kuuloltasi, fyysiseltä ohjaukselta ja kieleltä.
home-example = Esimerkki:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klikkaa nähdäksesi mitä se tarkoittaa tai
home-example-aria = Tutki esimerkkikohteen VAIL-tunnistetta { $tag }
home-browse-tags = selaa tunnisteita
home-create-own = luo omasi

home-demands = Vaatimukset
pillar-vision = Näkö
pillar-vision-desc = Paljonko näköä tarvitaan, sokeana pelattavasta aina ruuduntäyteiseen visuaalisuuteen.
pillar-audio = Kuulo
pillar-audio-desc = Paljonko kuuloa tarvitaan, äänettömästä käytöstä pakollisiin äänivihjeisiin.
pillar-input = Ohjaus
pillar-input-desc = Miten nopeaa tai monimutkaista ohjaus on sekä tuetut laitteet.
pillar-language = Kieli
pillar-language-desc = Miten vaikeaa kieli on ja mitkä kielet ovat mukana.

home-scale = Asteikko
tier-0-label = Ei tarvita
tier-0-symbol-sr = Symboli 0:
tier-0-desc = Ei tarvita täyteen kokemukseen; mitään ei menetetä ilman sitä (esim. `A0` äänetön tai täysin tekstitetty, `L0` ilman sanoja).
tier-1-label = Valinnainen
tier-1-symbol-sr = Symboli 1:
tier-1-desc = Tuo merkitystä, tunnelmaa tai tuntumaa, mutta toimii täysin ilman sitä (esim. musiikki `A1`:ssä, grafiikka `V1`:ssä).
tier-low-label = Matala
tier-low-symbol-sr = Symboli - (yhdysmerkki):
tier-low-desc = Hyvin kevyt tarve: iso käyttöliittymä, rauhallinen tahti tai lyhyet, yksinkertaiset tekstit.
tier-std-label = Normaali
tier-std-symbol-sr = Tyhjä (ei symbolia):
tier-std-desc = Tavanomaiset arkiset vaatimukset ohjelmistoille tai peleille.
tier-heavy-label = Korkea
tier-heavy-symbol-sr = Symboli ! (huutomerkki):
tier-heavy-desc = Suuri vaatimus: tiukat aikarajat, pakolliset äänivihjeet, pikkuruinen käyttöliittymä tai vaativa kieli.
tier-assisted-label = Tuettu
tier-assisted-symbol-sr = Symboli * (tähtimerkki):
tier-assisted-desc = Lisää mille tahansa tasolle, kun mukana on sisäänrakennettuja saavutettavuusasetuksia.

home-devices-title = Syöttölaitteiden koodit
home-devices-note = Yhdessä = JA (`mk`), vinoviiva = TAI (`m/t`).
home-lang-codes-title = Kielikoodit
home-lang-codes-note = Kaksikirjaimiset kielikoodit tulevat `L`-tason perään.
home-lang-code-0 = Ei sanoja (ei koodia)
home-lang-code-1-3 = Koodit yhdistetty `/`-merkillä (esim. `Len/de`)
home-lang-code-4-plus = Kokonaismäärä suluissa (esim. `L(12)`)

# Input devices
device-m = Hiiri
device-k = Näppäimistö
device-t = Kosketus
device-p = Kynä
device-g = Peliohjain
device-w = Ratti
device-w-full = Rattiohjain
device-n = Liike
device-b = Keho
device-c = Kamera
device-v = Puhe
device-s = Kytkin
device-s-full = Mukautettu kytkin
device-o = Muu
device-o-full = Muu syöte

# Tag explainer & parser
explainer-no-tag = VAIL-tunnistetta ei annettu
explainer-hint-default = Lisää VAIL-tunniste osoitteen `#`-merkin jälkeen.
explainer-invalid-title = Virheellinen VAIL-tunniste
explainer-expected-format = Odotettu muoto: V[taso][*]:A[taso][*]:I[taso][*][laitteet]:L[taso][*][kielet]
explainer-read-overview = Lue VAIL-yleiskatsaus
tag-aria = VAIL-tunniste { $tag }

error-empty-tag = Tyhjä VAIL-tunniste.
error-slot-count = Odotettiin 4 kaksoispisteellä erotettua osaa (V:A:I:L), löytyi { $count }.
error-invalid-input-tier = Ohjaus (I) ei voi käyttää tasoa 0 tai 1; syötettä tarvitaan aina.
error-invalid-syntax = Yksi tai useampi osa ei vastaa VAIL-muotoa.

subject = { $categoryType ->
    [g] Tämä peli
    [s] Tämä ohjelmisto
    [w] Tämä sivusto
    [v] Tämä palvelu
    [e] Tämä kokemus
   *[t] Tämä asia
}
subject-mid = { $categoryType ->
    [g] tämä peli
    [s] tämä ohjelmisto
    [w] tämä sivusto
    [v] tämä palvelu
    [e] tämä kokemus
   *[t] tämä asia
}

desc-v-0 = { $subject } ei vaadi näköä lainkaan. Sokeat käyttäjät voivat käyttää kaikkea ja keskustella siitä.
desc-v-1 = { $subject } sisältää grafiikkaa, joka tuo merkitystä tai tunnelmaa, mutta toimii täysin ilman näköä.
desc-v-low = { $subject } vaatii vain perusnäköä: suuret muodot, korkea kontrasti ja yksinkertainen käyttöliittymä.
desc-v-std = { $subject } käyttää normaalia näköä tavallisiin valikoihin, teksteihin ja visuaalisiin vihjeisiin.
desc-v-heavy = { $subject } vaatii paljon näöltä, kuten pikkuruisen käyttöliittymän, pelkästään väreihin perustuvat vihjeet tai täyteen ahdetut ruudut.

desc-a-0 = { $subject } ei vaadi ääntä lainkaan. Kuurot käyttäjät voivat käyttää kaikkea ja keskustella siitä.
desc-a-1 = { $subject } sisältää ääntä, joka tuo merkitystä tai tunnelmaa, mutta toimii täysin ilman kuuloa.
desc-a-low = { $subject } vaatii vain äänien perustason hahmottamista.
desc-a-std = { $subject } käyttää normaalia kuuloa tavalliseen puheeseen ja äänivihjeisiin.
desc-a-heavy = { $subject } vaatii hyvää kuuloa, kuten rytmitajua tai äänen suunnan kuulemista.

desc-i-low = { $subject } käyttää rauhallisia, yksinkertaisia toimintoja.
desc-i-std = { $subject } käyttää normaalia nopeutta ja arkista ohjausta.
desc-i-heavy = { $subject } vaatii nopeita reaktioita, tiukkoja aikarajoja tai vaativaa ohjausta.

desc-l-0 = { $subject } ei sisällä sanoja missään.
desc-l-1 = { $subject } sisältää sanoja, mutta toimii pelkillä kuvakkeilla ja kuvilla.
desc-l-low = { $subject } käyttää vain helppoja sanoja, lyhyitä nimikkeitä ja selkeitä kehotteita.
desc-l-std = { $subject } käyttää tavallista kieltä arkisissa valikoissa ja keskusteluissa.
desc-l-heavy = { $subject } käyttää vaativaa kieltä, kuten pitkiä tekstejä, sanaleikkejä tai nopeaa puhetta.

assisted-v = Sisältää näköasetuksia, kuten värisokeustilat tai skaalattavan käyttöliittymän.
assisted-a = Sisältää ääniasetuksia, kuten tekstitykset tai erilliset äänenvoimakkuuden säätimet.
assisted-i = Sisältää ohjausasetuksia, kuten mukautettavat näppäimet tai aputilat.
assisted-l = Sisältää kieliasetuksia, kuten lukihäiriöystävälliset fontit tai selkokielen.

extra-accepted-input = Tuettu syöte: { $methods }.
extra-or = tai
extra-no-lang = Ei kirjoitettuja tai puhuttuja sanoja.
extra-lang-count = Tukee { $count } kieltä.
extra-lang-list = { $count ->
    [one] Tuettu kieli
   *[other] Tuetut kielet
}: { $list }.

# Browse page
search-title = Selaa rekisteriä - VAIL
search-empty-title = Vastaavia kohteita ei löytynyt
search-empty-body = Etkö löydä etsimääsi?
search-empty-cta = Lisää se itse
search-inspect-tag = Tutki VAIL-tunnistetta
search-pagination = Sivutus
search-prev = Edellinen
search-next = Seuraava
search-page-of = Sivu { $current } / { $total }
search-status = Näytetään { $shown } / { $total } { $total ->
    [one] kohde
   *[other] kohdetta
}, sivu { $current } / { $totalPages }.
search-status-empty = Vastaavia kohteita ei löytynyt.

# Quiz page
quiz-title = Luo VAIL-tunniste - VAIL
quiz-step-status = Vaihe { $current } / { $total }
quiz-cat-heading = Mikä tämä on?
quiz-cat-game = Peli
quiz-cat-game-desc = Videopeli tai vuorovaikutteinen peli
quiz-cat-software = Ohjelmisto
quiz-cat-software-desc = Sovellus, työkalu tai ohjelma
quiz-cat-website = Sivusto
quiz-cat-website-desc = Verkkosivu tai verkkokauppa
quiz-cat-service = Palvelu
quiz-cat-service-desc = Pankki, varaus, matkustus tai tuki
quiz-cat-experience = Kokemus
quiz-cat-experience-desc = VR/AR, pakohuone tai museo
quiz-cat-thing = Asia
quiz-cat-thing-desc = Laite, lippuautomaatti tai muu asia

quiz-v-tier-heading = Paljonko näköä { $subject-mid } vaatii?
quiz-v-assisted-heading = Sisältääkö { $subject-mid } näköasetuksia?
quiz-v-assisted-yes-desc = Värisokeustilat, skaalattava käyttöliittymä, korkea kontrasti tai ruudunluku
quiz-v-assisted-no-desc = Ei sisäänrakennettuja näköasetuksia

quiz-a-tier-heading = Paljonko kuuloa { $subject-mid } vaatii?
quiz-a-assisted-heading = Sisältääkö { $subject-mid } ääniasetuksia?
quiz-a-assisted-yes-desc = Tekstitykset, visuaaliset äänivihjeet tai erilliset äänenvoimakkuuden säätimet
quiz-a-assisted-no-desc = Ei sisäänrakennettuja ääniasetuksia

quiz-i-tier-heading = Miten vaativaa ohjaus ja ajoitus ovat { $categoryType ->
    [g] tässä pelissä
    [s] tässä ohjelmistossa
    [w] tällä sivustolla
    [v] tässä palvelussa
    [e] tässä kokemuksessa
   *[t] tässä asiassa
}?
quiz-i-tier-note = Syötettä tarvitaan aina, joten `0` ja `1` eivät ole käytössä.
quiz-i-assisted-heading = Sisältääkö { $subject-mid } ohjausasetuksia?
quiz-i-assisted-yes-desc = Mukautettavat näppäimet, vaihto pitämisen sijaan, nopeussäätimet tai aputilat
quiz-i-assisted-no-desc = Ei sisäänrakennettuja ohjausasetuksia
quiz-i-methods-heading = Mitkä syöttölaitteet toimivat sen kanssa?
quiz-i-methods-placeholder = esim. Hiiri + Näppäimistö, Kosketus
quiz-i-methods-group = Syötevaihtoehto { $index }
quiz-i-methods-remove = Poista syötevaihtoehto
quiz-i-methods-add = + Lisää toinen syötevaihtoehto

quiz-l-tier-heading = Miten monimutkaista kieli on { $categoryType ->
    [g] tässä pelissä
    [s] tässä ohjelmistossa
    [w] tällä sivustolla
    [v] tässä palvelussa
    [e] tässä kokemuksessa
   *[t] tässä asiassa
}?
quiz-l-assisted-heading = Sisältääkö { $subject-mid } kieliasetuksia?
quiz-l-assisted-yes-desc = Lukihäiriöystävälliset fontit, selkokieli tai sanaoppaat
quiz-l-assisted-no-desc = Ei sisäänrakennettuja kieliasetuksia
quiz-l-count-heading = Montako kieltä { $categoryType ->
    [g] tässä pelissä
    [s] tässä ohjelmistossa
    [w] tällä sivustolla
    [v] tässä palvelussa
    [e] tässä kokemuksessa
   *[t] tässä asiassa
} on?
quiz-l-count-aria = Tuettujen kielten määrä
quiz-l-count-error = Anna kokonaisluku, joka on vähintään 1.
quiz-l-count-note = Kirjoitetaan muodossa `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Mikä kieli
   *[other] Mitkä kielet
} { $categoryType ->
    [g] tässä pelissä
    [s] tässä ohjelmistossa
    [w] tällä sivustolla
    [v] tässä palvelussa
    [e] tässä kokemuksessa
   *[t] tässä asiassa
} on?
quiz-l-search-placeholder = Hae kieliä (esim. Suomi, ja, Espanja)
quiz-l-search-aria = Hae kieliä
quiz-l-selected-count = { $selected } / { $total } valittu
quiz-l-empty = Yksikään kieli ei vastaa hakua "{ $query }".

quiz-yes = Kyllä
quiz-no = Ei
quiz-result-heading = VAIL-tunnisteesi on valmis
quiz-open-explainer = Avaa selityssivulla
quiz-snippet-url = Linkki selitykseen
quiz-snippet-tag = Pelkkä tunniste
quiz-copy = Kopioi
quiz-copied = Kopioitu!
quiz-back = Takaisin
quiz-start-over = Aloita alusta
quiz-continue = Jatka
quiz-finish = Valmis
quiz-add-to-registry = Lisää rekisteriin

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL-saavutettavuustunniste: { $vail }.
item-edit-entry = Muokkaa GitHubissa
item-like-this-g = Samankaltaiset pelit
item-like-this-s = Samankaltaiset ohjelmistot
item-like-this-w = Samankaltaiset sivustot
item-like-this-v = Samankaltaiset palvelut
item-like-this-e = Samankaltaiset kokemukset
item-like-this-t = Samankaltaiset asiat

trait-across-categories = Kaikissa luokissa ({ $count })
trait-no-vision = Näköä ei tarvita
trait-optional-vision = Valinnainen näkö
trait-low-vision = Perusnäkö riittää
trait-assisted-vision = Näköasetukset
trait-heavy-vision = Vaatii paljon näköltä
trait-no-audio = Ääntä ei tarvita
trait-optional-audio = Valinnainen kuulo
trait-low-audio = Vähän äänivaatimuksia
trait-assisted-audio = Ääniasetukset
trait-heavy-audio = Vaatii hyvää kuuloa
trait-low-input = Helppo ohjaus
trait-assisted-input = Ohjausasetukset
trait-heavy-input = Vaativa ohjaus
trait-no-language = Ei kieltä
trait-optional-language = Valinnainen kieli
trait-low-language = Helppo kieli
trait-assisted-language = Kieliasetukset
trait-heavy-language = Vaativa kieli

# Submit page
submit-title = Lisää rekisteriin
submit-lead = Lisää rivi tiedostoon registry.csv GitHubissa ja avaa pull request.
submit-open-github = Muokkaa tiedostoa registry.csv GitHubissa
