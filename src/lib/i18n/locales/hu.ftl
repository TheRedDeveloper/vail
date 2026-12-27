# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Ugrás a fő tartalomra
nav-primary = Fő navigáció
nav-create = Létrehozás
nav-create-aria = VAIL-címke létrehozása
nav-search = Böngészés
nav-search-aria = Böngészés a jegyzékben
nav-search-placeholder = Keresés cím vagy VAIL-címke alapján (pl. Celeste, L0, I!*)
nav-a11y-aria = Megjelenítési és olvasási beállítások
nav-lang-aria = Nyelv: { $name }
opens-new-tab = (új lapon nyílik meg)

# Accessibility menu
a11y-menu-title = Megjelenítés és olvasás
a11y-theme-label = Téma
a11y-theme-dark = Sötét
a11y-theme-light = Világos
a11y-theme-high-contrast = Magas kontraszt
a11y-scale-label = Szövegméret
a11y-font-label = Olvasási betűtípus
a11y-font-default = Alapértelmezett
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Alaphelyzetbe állítás

# Language menu
lang-menu-title = Nyelv
lang-search-placeholder = Nyelvek keresése...
lang-search-aria = Felületi nyelvek keresése
lang-empty = Nincs találat

# Home page
site-description = A VAIL egy rövid, könnyen érthető akadálymentességi címke játékokhoz, szoftverekhez és interaktív dolgokhoz.
home-lead = Rövid akadálymentességi címke játékokhoz, szoftverekhez és interaktív dolgokhoz. A VAIL-címke megmutatja, mire van szüksége valaminek a látásodból, hallásodból, fizikai bevitelből és nyelvtudásból.
home-example = Példa:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = kattints rá, hogy lásd, mit jelent, vagy
home-example-aria = Példa VAIL-címke megtekintése: { $tag }
home-browse-tags = böngéssz a címkék között
home-create-own = hozz létre sajátot

home-demands = Igények
pillar-vision = Látás
pillar-vision-desc = Mennyi látásra van szükség, a vakon játszhatótól a zsúfolt képernyőkig.
pillar-audio = Hallás
pillar-audio-desc = Mennyi hallásra van szükség, a hang nélkül használhatótól a kötelező hangjelzésekig.
pillar-input = Bevitel
pillar-input-desc = Mennyire gyors vagy összetett az irányítás, valamint a támogatott eszközök.
pillar-language = Nyelv
pillar-language-desc = Mennyire összetett a nyelv, és milyen nyelvek érhetők el.

home-scale = Skála
tier-0-label = Nem szükséges
tier-0-symbol-sr = 0 szimbólum:
tier-0-desc = A teljes élményhez nem kell; semmi sem vész el nélküle (pl. `A0` hang nélkül vagy teljes feliratozással, `L0` szavak nélkül).
tier-1-label = Opcionális
tier-1-symbol-sr = 1 szimbólum:
tier-1-desc = Jelentést, hangulatot vagy érzést ad hozzá, de nélküle is teljes értékűen működik (pl. zene az `A1`-ben, látvány a `V1`-ben).
tier-low-label = Alacsony
tier-low-symbol-sr = - szimbólum (kötőjel):
tier-low-desc = Nagyon csekély igény: nagy felület, nyugodt tempó vagy rövid, egyszerű címkék.
tier-std-label = Normál
tier-std-symbol-sr = Üres (nincs szimbólum):
tier-std-desc = Szokásos, mindennapi elvárások szoftvereknél vagy játékoknál.
tier-heavy-label = Magas
tier-heavy-symbol-sr = ! szimbólum (felkiáltójel):
tier-heavy-desc = Nagy igénybevétel: szigorú időkorlátok, kötelező hangjelzések, apró felület vagy nehéz nyelvezet.
tier-assisted-label = Támogatott
tier-assisted-symbol-sr = * szimbólum (csillag):
tier-assisted-desc = Add hozzá bármelyik szinthez, ha beépített akadálymentességi lehetőségek is vannak.

home-devices-title = Beviteli eszközök kódjai
home-devices-note = Együtt = ÉS (`mk`), perjel = VAGY (`m/t`).
home-lang-codes-title = Nyelvkódok
home-lang-codes-note = A kétbetűs nyelvkódok az `L` szint után következnek.
home-lang-code-0 = Nincsenek szavak (nincs kód)
home-lang-code-1-3 = Kódok `/` jellel összekötve (pl. `Len/de`)
home-lang-code-4-plus = Összesen zárójelben (pl. `L(12)`)

# Input devices
device-m = Egér
device-k = Billentyűzet
device-t = Érintés
device-p = Toll
device-g = Kontroller
device-w = Kormány
device-w-full = Versenykormány
device-n = Mozgás
device-b = Test
device-c = Kamera
device-v = Hang
device-s = Kapcsoló
device-s-full = Adaptív kapcsoló
device-o = Egyéb
device-o-full = Egyéb bevitel

# Tag explainer & parser
explainer-no-tag = Nincs megadva VAIL-címke
explainer-hint-default = Írd be a VAIL-címkét az URL-ben a `#` jel után.
explainer-invalid-title = Érvénytelen VAIL-címke
explainer-expected-format = Elvárt formátum: V[szint][*]:A[szint][*]:I[szint][*][eszközök]:L[szint][*][nyelvek]
explainer-read-overview = A VAIL áttekintés elolvasása
tag-aria = VAIL-címke: { $tag }

error-empty-tag = Üres VAIL-címke.
error-slot-count = 4 kettősponttal elválasztott rész (V:A:I:L) szükséges, de { $count } található.
error-invalid-input-tier = A bevitel (I) nem használhat 0-t vagy 1-et; bevitelre mindig szükség van.
error-invalid-syntax = Egy vagy több rész nem felel meg a VAIL formátumnak.

subject = { $categoryType ->
    [g] Ez a játék
    [s] Ez a szoftver
    [w] Ez a webhely
    [v] Ez a szolgáltatás
    [e] Ez az élmény
   *[t] Ez a dolog
}
subject-mid = { $categoryType ->
    [g] ez a játék
    [s] ez a szoftver
    [w] ez a webhely
    [v] ez a szolgáltatás
    [e] ez az élmény
   *[t] ez a dolog
}

desc-v-0 = { $subject } egyáltalán nem igényel látást. A vak felhasználók mindent használhatnak és megbeszélhetnek benne.
desc-v-1 = { $subject } látványelemeket is tartalmaz, amelyek jelentést vagy hangulatot adnak, de látás nélkül is teljesen működik.
desc-v-low = { $subject } csak alapvető látást igényel, nagy formákkal, magas kontraszttal és egyszerű felülettel.
desc-v-std = { $subject } normál látást igényel a szokásos menükhöz, szövegekhez és vizuális jelzésekhez.
desc-v-heavy = { $subject } nagy látásigényű, például apró felülettel, csak színnel jelzett elemekkel vagy zsúfolt képernyőkkel.

desc-a-0 = { $subject } egyáltalán nem igényel hangot. A siket felhasználók mindent használhatnak és megbeszélhetnek benne.
desc-a-1 = { $subject } hangokat is tartalmaz, amelyek jelentést vagy hangulatot adnak, de hallás nélkül is teljesen működik.
desc-a-low = { $subject } csak alapvető hangérzékelést igényel.
desc-a-std = { $subject } normál hallást igényel a szokásos beszédhez és hangjelzésekhez.
desc-a-heavy = { $subject } jó hallást igényel, például ritmusérzéket vagy a hang irányának felismerését.

desc-i-low = { $subject } nyugodt, egyszerű műveleteket használ.
desc-i-std = { $subject } normál tempót és mindennapi irányítást használ.
desc-i-heavy = { $subject } gyors reakciót, szigorú időkorlátokat vagy intenzív irányítást igényel.

desc-l-0 = { $subject } sehol sem tartalmaz szavakat.
desc-l-1 = { $subject } tartalmaz szavakat, de pusztán ikonokkal és képekkel is használható.
desc-l-low = { $subject } csak egyszerű szavakat, rövid címkéket és egyértelmű utasításokat használ.
desc-l-std = { $subject } normál nyelvezetet használ a mindennapi menükhöz és párbeszédekhez.
desc-l-heavy = { $subject } nehéz nyelvezetet használ, például hosszú szövegeket, szójátékokat vagy gyors beszédet.

assisted-v = Látást segítő lehetőségeket tartalmaz, például színvak módokat vagy méretezhető felületet.
assisted-a = Hangot segítő lehetőségeket tartalmaz, például feliratokat vagy külön hangerő-csúszkákat.
assisted-i = Bevitelt segítő lehetőségeket tartalmaz, például egyéni billentyűkiosztást vagy segédmódokat.
assisted-l = Nyelvi lehetőségeket tartalmaz, például diszlexiabarát betűtípusokat vagy közérthető nyelvet.

extra-accepted-input = Támogatott bevitel: { $methods }.
extra-or = vagy
extra-no-lang = Nincsenek írott vagy kimondott szavak.
extra-lang-count = { $count } nyelvet támogat.
extra-lang-list = Támogatott { $count ->
    [one] nyelv
   *[other] nyelvek
}: { $list }.

# Browse page
search-title = Böngészés a jegyzékben - VAIL
search-empty-title = Nincs találat
search-empty-body = Nem találod, amit keresel?
search-empty-cta = Add hozzá magad
search-inspect-tag = VAIL-címke megtekintése
search-pagination = Lapozás
search-prev = Előző
search-next = Következő
search-page-of = { $current } / { $total }. oldal
search-status = { $shown } / { $total } bejegyzés megjelenítve, { $current } / { $totalPages }. oldal.
search-status-empty = Nincs találat.

# Quiz page
quiz-title = VAIL-címke létrehozása - VAIL
quiz-step-status = { $current } / { $total }. lépés
quiz-cat-heading = Mihez készül?
quiz-cat-game = Játék
quiz-cat-game-desc = Videojáték vagy interaktív játék
quiz-cat-software = Szoftver
quiz-cat-software-desc = Alkalmazás, eszköz vagy program
quiz-cat-website = Webhely
quiz-cat-website-desc = Weboldal vagy webáruház
quiz-cat-service = Szolgáltatás
quiz-cat-service-desc = Banki ügyintézés, foglalás, utazás vagy ügyfélszolgálat
quiz-cat-experience = Élmény
quiz-cat-experience-desc = VR/AR, szabadulószoba vagy múzeum
quiz-cat-thing = Dolog
quiz-cat-thing-desc = Eszköz, jegyautomata vagy más dolog

quiz-v-tier-heading = Mennyi látásra van szüksége { $categoryType ->
    [g] ennek a játéknak
    [s] ennek a szoftvernek
    [w] ennek a webhelynek
    [v] ennek a szolgáltatásnak
    [e] ennek az élménynek
   *[t] ennek a dolognak
}?
quiz-v-assisted-heading = Tartalmaz { $subject-mid } látást segítő lehetőségeket?
quiz-v-assisted-yes-desc = Színvak módok, méretezhető felület, magas kontraszt vagy képernyőolvasás
quiz-v-assisted-no-desc = Nincsenek beépített látási lehetőségek

quiz-a-tier-heading = Mennyi hallásra van szüksége { $categoryType ->
    [g] ennek a játéknak
    [s] ennek a szoftvernek
    [w] ennek a webhelynek
    [v] ennek a szolgáltatásnak
    [e] ennek az élménynek
   *[t] ennek a dolognak
}?
quiz-a-assisted-heading = Tartalmaz { $subject-mid } hangot segítő lehetőségeket?
quiz-a-assisted-yes-desc = Feliratok, vizuális hangjelzések vagy külön hangerő-csúszkák
quiz-a-assisted-no-desc = Nincsenek beépített hangbeállítások

quiz-i-tier-heading = Mennyire megterhelő az irányítás és az időzítés { $categoryType ->
    [g] ennél a játéknál
    [s] ennél a szoftvernél
    [w] ennél a webhelynél
    [v] ennél a szolgáltatásnál
    [e] ennél az élménynél
   *[t] ennél a dolognál
}?
quiz-i-tier-note = Bevitelre mindig szükség van, így a `0` és az `1` nem alkalmazható.
quiz-i-assisted-heading = Tartalmaz { $subject-mid } beviteli lehetőségeket?
quiz-i-assisted-yes-desc = Egyéni billentyűk, nyomva tartás helyett váltás, sebességcsúszkák vagy segédmódok
quiz-i-assisted-no-desc = Nincsenek beépített beviteli lehetőségek
quiz-i-methods-heading = Milyen beviteli eszközökkel működik?
quiz-i-methods-placeholder = pl. Egér + Billentyűzet, Érintés
quiz-i-methods-group = { $index }. beviteli lehetőség
quiz-i-methods-remove = Beviteli lehetőség eltávolítása
quiz-i-methods-add = + Másik beviteli lehetőség hozzáadása

quiz-l-tier-heading = Mennyire összetett a nyelv { $categoryType ->
    [g] ebben a játékban
    [s] ebben a szoftverben
    [w] ezen a webhelyen
    [v] ebben a szolgáltatásban
    [e] ebben az élményben
   *[t] ebben a dologban
}?
quiz-l-assisted-heading = Tartalmaz { $subject-mid } nyelvi lehetőségeket?
quiz-l-assisted-yes-desc = Diszlexiabarát betűtípusok, közérthető nyelv vagy szómagyarázatok
quiz-l-assisted-no-desc = Nincsenek beépített nyelvi lehetőségek
quiz-l-count-heading = Hány nyelvet támogat { $subject-mid }?
quiz-l-count-aria = Támogatott nyelvek száma
quiz-l-count-error = Adj meg egy 1-nél nem kisebb egész számot.
quiz-l-count-note = Írásmódja: `({ $count })`.
quiz-l-codes-heading = Milyen { $count ->
    [one] nyelvet
   *[other] nyelveket
} támogat { $subject-mid }?
quiz-l-search-placeholder = Nyelvek keresése (pl. Magyar, ja, Spanyol)
quiz-l-search-aria = Nyelvek keresése
quiz-l-selected-count = { $selected } / { $total } kiválasztva
quiz-l-empty = Egyetlen nyelv sem felel meg a(z) „{ $query }” keresésnek.

quiz-yes = Igen
quiz-no = Nem
quiz-result-heading = Elkészült a VAIL-címkéd
quiz-open-explainer = Megnyitás az értelmezőben
quiz-snippet-url = Értelmező linkje
quiz-snippet-tag = Sima címke
quiz-copy = Másolás
quiz-copied = Másolva!
quiz-back = Vissza
quiz-start-over = Újrakezdés
quiz-continue = Tovább
quiz-finish = Befejezés
quiz-add-to-registry = Hozzáadás a jegyzékhez

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL akadálymentességi címke: { $vail }.
item-edit-entry = Szerkesztés a GitHubon
item-like-this-g = Hasonló játékok
item-like-this-s = Hasonló szoftverek
item-like-this-w = Hasonló webhelyek
item-like-this-v = Hasonló szolgáltatások
item-like-this-e = Hasonló élmények
item-like-this-t = Hasonló dolgok

trait-across-categories = Minden kategóriában ({ $count })
trait-no-vision = Nem igényel látást
trait-optional-vision = Opcionális látás
trait-low-vision = Kevés látást igényel
trait-assisted-vision = Látást segítő lehetőségek
trait-heavy-vision = Sok látást igényel
trait-no-audio = Nem igényel hangot
trait-optional-audio = Opcionális hallás
trait-low-audio = Alapvető hangérzékelés
trait-assisted-audio = Hangot segítő lehetőségek
trait-heavy-audio = Jó hallást igényel
trait-low-input = Alacsony beviteli igény
trait-assisted-input = Bevitelt segítő lehetőségek
trait-heavy-input = Magas beviteli igény
trait-no-language = Nyelvmentes
trait-optional-language = Opcionális nyelv
trait-low-language = Egyszerű nyelv
trait-assisted-language = Nyelvi lehetőségek
trait-heavy-language = Nehéz nyelvezet

# Submit page
submit-title = Hozzáadás a jegyzékhez
submit-lead = Adj hozzá egy sort a registry.csv fájlhoz a GitHubon, és nyiss egy pull requestet.
submit-open-github = A registry.csv szerkesztése a GitHubon
