var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Ugrás a fő tartalomra\r
nav-primary = Fő navigáció\r
nav-create = Létrehozás\r
nav-create-aria = VAIL-címke létrehozása\r
nav-search = Böngészés\r
nav-search-aria = Böngészés a jegyzékben\r
nav-search-placeholder = Keresés cím vagy VAIL-címke alapján (pl. Celeste, L0, I!*)\r
nav-a11y-aria = Megjelenítési és olvasási beállítások\r
nav-lang-aria = Nyelv: { $name }\r
opens-new-tab = (új lapon nyílik meg)\r
\r
# Accessibility menu\r
a11y-menu-title = Megjelenítés és olvasás\r
a11y-theme-label = Téma\r
a11y-theme-dark = Sötét\r
a11y-theme-light = Világos\r
a11y-theme-high-contrast = Magas kontraszt\r
a11y-scale-label = Szövegméret\r
a11y-font-label = Olvasási betűtípus\r
a11y-font-default = Alapértelmezett\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Alaphelyzetbe állítás\r
\r
# Language menu\r
lang-menu-title = Nyelv\r
lang-search-placeholder = Nyelvek keresése...\r
lang-search-aria = Felületi nyelvek keresése\r
lang-empty = Nincs találat\r
\r
# Home page\r
site-description = A VAIL egy rövid, könnyen érthető akadálymentességi címke játékokhoz, szoftverekhez és interaktív dolgokhoz.\r
home-lead = Rövid akadálymentességi címke játékokhoz, szoftverekhez és interaktív dolgokhoz. A VAIL-címke megmutatja, mire van szüksége valaminek a látásodból, hallásodból, fizikai bevitelből és nyelvtudásból.\r
home-example = Példa:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = kattints rá, hogy lásd, mit jelent, vagy\r
home-example-aria = Példa VAIL-címke megtekintése: { $tag }\r
home-browse-tags = böngéssz a címkék között\r
home-create-own = hozz létre sajátot\r
\r
home-demands = Igények\r
pillar-vision = Látás\r
pillar-vision-desc = Mennyi látásra van szükség, a vakon játszhatótól a zsúfolt képernyőkig.\r
pillar-audio = Hallás\r
pillar-audio-desc = Mennyi hallásra van szükség, a hang nélkül használhatótól a kötelező hangjelzésekig.\r
pillar-input = Bevitel\r
pillar-input-desc = Mennyire gyors vagy összetett az irányítás, valamint a támogatott eszközök.\r
pillar-language = Nyelv\r
pillar-language-desc = Mennyire összetett a nyelv, és milyen nyelvek érhetők el.\r
\r
home-scale = Skála\r
tier-0-label = Nem szükséges\r
tier-0-symbol-sr = 0 szimbólum:\r
tier-0-desc = A teljes élményhez nem kell; semmi sem vész el nélküle (pl. \`A0\` hang nélkül vagy teljes feliratozással, \`L0\` szavak nélkül).\r
tier-1-label = Opcionális\r
tier-1-symbol-sr = 1 szimbólum:\r
tier-1-desc = Jelentést, hangulatot vagy érzést ad hozzá, de nélküle is teljes értékűen működik (pl. zene az \`A1\`-ben, látvány a \`V1\`-ben).\r
tier-low-label = Alacsony\r
tier-low-symbol-sr = - szimbólum (kötőjel):\r
tier-low-desc = Nagyon csekély igény: nagy felület, nyugodt tempó vagy rövid, egyszerű címkék.\r
tier-std-label = Normál\r
tier-std-symbol-sr = Üres (nincs szimbólum):\r
tier-std-desc = Szokásos, mindennapi elvárások szoftvereknél vagy játékoknál.\r
tier-heavy-label = Magas\r
tier-heavy-symbol-sr = ! szimbólum (felkiáltójel):\r
tier-heavy-desc = Nagy igénybevétel: szigorú időkorlátok, kötelező hangjelzések, apró felület vagy nehéz nyelvezet.\r
tier-assisted-label = Támogatott\r
tier-assisted-symbol-sr = * szimbólum (csillag):\r
tier-assisted-desc = Add hozzá bármelyik szinthez, ha beépített akadálymentességi lehetőségek is vannak.\r
\r
home-devices-title = Beviteli eszközök kódjai\r
home-devices-note = Együtt = ÉS (\`mk\`), perjel = VAGY (\`m/t\`).\r
home-lang-codes-title = Nyelvkódok\r
home-lang-codes-note = A kétbetűs nyelvkódok az \`L\` szint után következnek.\r
home-lang-code-0 = Nincsenek szavak (nincs kód)\r
home-lang-code-1-3 = Kódok \`/\` jellel összekötve (pl. \`Len/de\`)\r
home-lang-code-4-plus = Összesen zárójelben (pl. \`L(12)\`)\r
\r
# Input devices\r
device-m = Egér\r
device-k = Billentyűzet\r
device-t = Érintés\r
device-p = Toll\r
device-g = Kontroller\r
device-w = Kormány\r
device-w-full = Versenykormány\r
device-n = Mozgás\r
device-b = Test\r
device-c = Kamera\r
device-v = Hang\r
device-s = Kapcsoló\r
device-s-full = Adaptív kapcsoló\r
device-o = Egyéb\r
device-o-full = Egyéb bevitel\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nincs megadva VAIL-címke\r
explainer-hint-default = Írd be a VAIL-címkét az URL-ben a \`#\` jel után.\r
explainer-invalid-title = Érvénytelen VAIL-címke\r
explainer-expected-format = Elvárt formátum: V[szint][*]:A[szint][*]:I[szint][*][eszközök]:L[szint][*][nyelvek]\r
explainer-read-overview = A VAIL áttekintés elolvasása\r
tag-aria = VAIL-címke: { $tag }\r
\r
error-empty-tag = Üres VAIL-címke.\r
error-slot-count = 4 kettősponttal elválasztott rész (V:A:I:L) szükséges, de { $count } található.\r
error-invalid-input-tier = A bevitel (I) nem használhat 0-t vagy 1-et; bevitelre mindig szükség van.\r
error-invalid-syntax = Egy vagy több rész nem felel meg a VAIL formátumnak.\r
\r
subject = { $categoryType ->\r
    [g] Ez a játék\r
    [s] Ez a szoftver\r
    [w] Ez a webhely\r
    [v] Ez a szolgáltatás\r
    [e] Ez az élmény\r
   *[t] Ez a dolog\r
}\r
subject-mid = { $categoryType ->\r
    [g] ez a játék\r
    [s] ez a szoftver\r
    [w] ez a webhely\r
    [v] ez a szolgáltatás\r
    [e] ez az élmény\r
   *[t] ez a dolog\r
}\r
\r
desc-v-0 = { $subject } egyáltalán nem igényel látást. A vak felhasználók mindent használhatnak és megbeszélhetnek benne.\r
desc-v-1 = { $subject } látványelemeket is tartalmaz, amelyek jelentést vagy hangulatot adnak, de látás nélkül is teljesen működik.\r
desc-v-low = { $subject } csak alapvető látást igényel, nagy formákkal, magas kontraszttal és egyszerű felülettel.\r
desc-v-std = { $subject } normál látást igényel a szokásos menükhöz, szövegekhez és vizuális jelzésekhez.\r
desc-v-heavy = { $subject } nagy látásigényű, például apró felülettel, csak színnel jelzett elemekkel vagy zsúfolt képernyőkkel.\r
\r
desc-a-0 = { $subject } egyáltalán nem igényel hangot. A siket felhasználók mindent használhatnak és megbeszélhetnek benne.\r
desc-a-1 = { $subject } hangokat is tartalmaz, amelyek jelentést vagy hangulatot adnak, de hallás nélkül is teljesen működik.\r
desc-a-low = { $subject } csak alapvető hangérzékelést igényel.\r
desc-a-std = { $subject } normál hallást igényel a szokásos beszédhez és hangjelzésekhez.\r
desc-a-heavy = { $subject } jó hallást igényel, például ritmusérzéket vagy a hang irányának felismerését.\r
\r
desc-i-low = { $subject } nyugodt, egyszerű műveleteket használ.\r
desc-i-std = { $subject } normál tempót és mindennapi irányítást használ.\r
desc-i-heavy = { $subject } gyors reakciót, szigorú időkorlátokat vagy intenzív irányítást igényel.\r
\r
desc-l-0 = { $subject } sehol sem tartalmaz szavakat.\r
desc-l-1 = { $subject } tartalmaz szavakat, de pusztán ikonokkal és képekkel is használható.\r
desc-l-low = { $subject } csak egyszerű szavakat, rövid címkéket és egyértelmű utasításokat használ.\r
desc-l-std = { $subject } normál nyelvezetet használ a mindennapi menükhöz és párbeszédekhez.\r
desc-l-heavy = { $subject } nehéz nyelvezetet használ, például hosszú szövegeket, szójátékokat vagy gyors beszédet.\r
\r
assisted-v = Látást segítő lehetőségeket tartalmaz, például színvak módokat vagy méretezhető felületet.\r
assisted-a = Hangot segítő lehetőségeket tartalmaz, például feliratokat vagy külön hangerő-csúszkákat.\r
assisted-i = Bevitelt segítő lehetőségeket tartalmaz, például egyéni billentyűkiosztást vagy segédmódokat.\r
assisted-l = Nyelvi lehetőségeket tartalmaz, például diszlexiabarát betűtípusokat vagy közérthető nyelvet.\r
\r
extra-accepted-input = Támogatott bevitel: { $methods }.\r
extra-or = vagy\r
extra-no-lang = Nincsenek írott vagy kimondott szavak.\r
extra-lang-count = { $count } nyelvet támogat.\r
extra-lang-list = Támogatott { $count ->\r
    [one] nyelv\r
   *[other] nyelvek\r
}: { $list }.\r
\r
# Browse page\r
search-title = Böngészés a jegyzékben - VAIL\r
search-empty-title = Nincs találat\r
search-empty-body = Nem találod, amit keresel?\r
search-empty-cta = Add hozzá magad\r
search-inspect-tag = VAIL-címke megtekintése\r
search-pagination = Lapozás\r
search-prev = Előző\r
search-next = Következő\r
search-page-of = { $current } / { $total }. oldal\r
search-status = { $shown } / { $total } bejegyzés megjelenítve, { $current } / { $totalPages }. oldal.\r
search-status-empty = Nincs találat.\r
\r
# Quiz page\r
quiz-title = VAIL-címke létrehozása - VAIL\r
quiz-step-status = { $current } / { $total }. lépés\r
quiz-cat-heading = Mihez készül?\r
quiz-cat-game = Játék\r
quiz-cat-game-desc = Videojáték vagy interaktív játék\r
quiz-cat-software = Szoftver\r
quiz-cat-software-desc = Alkalmazás, eszköz vagy program\r
quiz-cat-website = Webhely\r
quiz-cat-website-desc = Weboldal vagy webáruház\r
quiz-cat-service = Szolgáltatás\r
quiz-cat-service-desc = Banki ügyintézés, foglalás, utazás vagy ügyfélszolgálat\r
quiz-cat-experience = Élmény\r
quiz-cat-experience-desc = VR/AR, szabadulószoba vagy múzeum\r
quiz-cat-thing = Dolog\r
quiz-cat-thing-desc = Eszköz, jegyautomata vagy más dolog\r
\r
quiz-v-tier-heading = Mennyi látásra van szüksége { $categoryType ->\r
    [g] ennek a játéknak\r
    [s] ennek a szoftvernek\r
    [w] ennek a webhelynek\r
    [v] ennek a szolgáltatásnak\r
    [e] ennek az élménynek\r
   *[t] ennek a dolognak\r
}?\r
quiz-v-assisted-heading = Tartalmaz { $subject-mid } látást segítő lehetőségeket?\r
quiz-v-assisted-yes-desc = Színvak módok, méretezhető felület, magas kontraszt vagy képernyőolvasás\r
quiz-v-assisted-no-desc = Nincsenek beépített látási lehetőségek\r
\r
quiz-a-tier-heading = Mennyi hallásra van szüksége { $categoryType ->\r
    [g] ennek a játéknak\r
    [s] ennek a szoftvernek\r
    [w] ennek a webhelynek\r
    [v] ennek a szolgáltatásnak\r
    [e] ennek az élménynek\r
   *[t] ennek a dolognak\r
}?\r
quiz-a-assisted-heading = Tartalmaz { $subject-mid } hangot segítő lehetőségeket?\r
quiz-a-assisted-yes-desc = Feliratok, vizuális hangjelzések vagy külön hangerő-csúszkák\r
quiz-a-assisted-no-desc = Nincsenek beépített hangbeállítások\r
\r
quiz-i-tier-heading = Mennyire megterhelő az irányítás és az időzítés { $categoryType ->\r
    [g] ennél a játéknál\r
    [s] ennél a szoftvernél\r
    [w] ennél a webhelynél\r
    [v] ennél a szolgáltatásnál\r
    [e] ennél az élménynél\r
   *[t] ennél a dolognál\r
}?\r
quiz-i-tier-note = Bevitelre mindig szükség van, így a \`0\` és az \`1\` nem alkalmazható.\r
quiz-i-assisted-heading = Tartalmaz { $subject-mid } beviteli lehetőségeket?\r
quiz-i-assisted-yes-desc = Egyéni billentyűk, nyomva tartás helyett váltás, sebességcsúszkák vagy segédmódok\r
quiz-i-assisted-no-desc = Nincsenek beépített beviteli lehetőségek\r
quiz-i-methods-heading = Milyen beviteli eszközökkel működik?\r
quiz-i-methods-placeholder = pl. Egér + Billentyűzet, Érintés\r
quiz-i-methods-group = { $index }. beviteli lehetőség\r
quiz-i-methods-remove = Beviteli lehetőség eltávolítása\r
quiz-i-methods-add = + Másik beviteli lehetőség hozzáadása\r
\r
quiz-l-tier-heading = Mennyire összetett a nyelv { $categoryType ->\r
    [g] ebben a játékban\r
    [s] ebben a szoftverben\r
    [w] ezen a webhelyen\r
    [v] ebben a szolgáltatásban\r
    [e] ebben az élményben\r
   *[t] ebben a dologban\r
}?\r
quiz-l-assisted-heading = Tartalmaz { $subject-mid } nyelvi lehetőségeket?\r
quiz-l-assisted-yes-desc = Diszlexiabarát betűtípusok, közérthető nyelv vagy szómagyarázatok\r
quiz-l-assisted-no-desc = Nincsenek beépített nyelvi lehetőségek\r
quiz-l-count-heading = Hány nyelvet támogat { $subject-mid }?\r
quiz-l-count-aria = Támogatott nyelvek száma\r
quiz-l-count-error = Adj meg egy 1-nél nem kisebb egész számot.\r
quiz-l-count-note = Írásmódja: \`({ $count })\`.\r
quiz-l-codes-heading = Milyen { $count ->\r
    [one] nyelvet\r
   *[other] nyelveket\r
} támogat { $subject-mid }?\r
quiz-l-search-placeholder = Nyelvek keresése (pl. Magyar, ja, Spanyol)\r
quiz-l-search-aria = Nyelvek keresése\r
quiz-l-selected-count = { $selected } / { $total } kiválasztva\r
quiz-l-empty = Egyetlen nyelv sem felel meg a(z) „{ $query }” keresésnek.\r
\r
quiz-yes = Igen\r
quiz-no = Nem\r
quiz-result-heading = Elkészült a VAIL-címkéd\r
quiz-open-explainer = Megnyitás az értelmezőben\r
quiz-snippet-url = Értelmező linkje\r
quiz-snippet-tag = Sima címke\r
quiz-copy = Másolás\r
quiz-copied = Másolva!\r
quiz-back = Vissza\r
quiz-start-over = Újrakezdés\r
quiz-continue = Tovább\r
quiz-finish = Befejezés\r
quiz-add-to-registry = Hozzáadás a jegyzékhez\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL akadálymentességi címke: { $vail }.\r
item-edit-entry = Szerkesztés a GitHubon\r
item-like-this-g = Hasonló játékok\r
item-like-this-s = Hasonló szoftverek\r
item-like-this-w = Hasonló webhelyek\r
item-like-this-v = Hasonló szolgáltatások\r
item-like-this-e = Hasonló élmények\r
item-like-this-t = Hasonló dolgok\r
\r
trait-across-categories = Minden kategóriában ({ $count })\r
trait-no-vision = Nem igényel látást\r
trait-optional-vision = Opcionális látás\r
trait-low-vision = Kevés látást igényel\r
trait-assisted-vision = Látást segítő lehetőségek\r
trait-heavy-vision = Sok látást igényel\r
trait-no-audio = Nem igényel hangot\r
trait-optional-audio = Opcionális hallás\r
trait-low-audio = Alapvető hangérzékelés\r
trait-assisted-audio = Hangot segítő lehetőségek\r
trait-heavy-audio = Jó hallást igényel\r
trait-low-input = Alacsony beviteli igény\r
trait-assisted-input = Bevitelt segítő lehetőségek\r
trait-heavy-input = Magas beviteli igény\r
trait-no-language = Nyelvmentes\r
trait-optional-language = Opcionális nyelv\r
trait-low-language = Egyszerű nyelv\r
trait-assisted-language = Nyelvi lehetőségek\r
trait-heavy-language = Nehéz nyelvezet\r
\r
# Submit page\r
submit-title = Hozzáadás a jegyzékhez\r
submit-lead = Adj hozzá egy sort a registry.csv fájlhoz a GitHubon, és nyiss egy pull requestet.\r
submit-open-github = A registry.csv szerkesztése a GitHubon\r
`;export{e as default};