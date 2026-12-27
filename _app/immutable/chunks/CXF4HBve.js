var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Przejdź do głównej treści\r
nav-primary = Nawigacja główna\r
nav-create = Utwórz\r
nav-create-aria = Utwórz tag VAIL\r
nav-search = Przeglądaj\r
nav-search-aria = Przeglądaj rejestr\r
nav-search-placeholder = Szukaj po tytule lub tagu VAIL (np. Celeste, L0, I!*)\r
nav-a11y-aria = Opcje wyświetlania i czytania\r
nav-lang-aria = Język: { $name }\r
opens-new-tab = (otwiera się w nowej karcie)\r
\r
# Accessibility menu\r
a11y-menu-title = Wyświetlanie i czytanie\r
a11y-theme-label = Motyw\r
a11y-theme-dark = Ciemny\r
a11y-theme-light = Jasny\r
a11y-theme-high-contrast = Wysoki kontrast\r
a11y-scale-label = Rozmiar tekstu\r
a11y-font-label = Czcionka do czytania\r
a11y-font-default = Domyślna\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Przywróć domyślne\r
\r
# Language menu\r
lang-menu-title = Język\r
lang-search-placeholder = Szukaj języków...\r
lang-search-aria = Szukaj języków interfejsu\r
lang-empty = Brak pasujących języków\r
\r
# Home page\r
site-description = VAIL to krótki, czytelny tag dostępności dla gier, oprogramowania i interaktywnych rzeczy.\r
home-lead = Krótki tag dostępności dla gier, oprogramowania i interaktywnych rzeczy. Tag VAIL pokazuje, czego coś wymaga od twojego wzroku, słuchu, sterowania i języka.\r
home-example = Przykład:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = kliknij, żeby zobaczyć, co oznacza, albo\r
home-example-aria = Zobacz przykładowy tag VAIL { $tag }\r
home-browse-tags = przeglądaj tagi\r
home-create-own = utwórz własny\r
\r
home-demands = Wymagania\r
pillar-vision = Wzrok\r
pillar-vision-desc = Ile wzroku potrzeba, od grywalnych bez widzenia po zatłoczone ekrany.\r
pillar-audio = Słuch\r
pillar-audio-desc = Ile słuchu potrzeba, od działania bez dźwięku po kluczowe sygnały dźwiękowe.\r
pillar-input = Sterowanie\r
pillar-input-desc = Jak szybkie lub złożone jest sterowanie oraz jakie urządzenia są obsługiwane.\r
pillar-language = Język\r
pillar-language-desc = Jak złożony jest język i jakie języki są dostępne.\r
\r
home-scale = Skala\r
tier-0-label = Niepotrzebne\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Niepotrzebne do pełnego doświadczenia; nic nie tracisz bez tego (np. \`A0\` bez dźwięku lub z pełnymi napisami, \`L0\` bez słów).\r
tier-1-label = Opcjonalne\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Dodaje znaczenie, klimat lub odczucia, ale działa w pełni bez tego (np. muzyka w \`A1\`, grafika w \`V1\`).\r
tier-low-label = Niski\r
tier-low-symbol-sr = Symbol - (myślnik):\r
tier-low-desc = Bardzo małe wymagania: duży interfejs, spokojne tempo lub krótkie, proste opisy.\r
tier-std-label = Standardowy\r
tier-std-symbol-sr = Puste (brak symbolu):\r
tier-std-desc = Zwykłe, codzienne oczekiwania dla oprogramowania lub gier.\r
tier-heavy-label = Wysoki\r
tier-heavy-symbol-sr = Symbol ! (wykrzyknik):\r
tier-heavy-desc = Wysokie wymagania: ścisłe limity czasu, obowiązkowe sygnały dźwiękowe, malutki interfejs lub trudny język.\r
tier-assisted-label = Ze wsparciem\r
tier-assisted-symbol-sr = Symbol * (gwiazdka):\r
tier-assisted-desc = Dodaj do dowolnego poziomu, gdy wbudowane są opcje dostępności.\r
\r
home-devices-title = Kody urządzeń wejściowych\r
home-devices-note = Razem = I (\`mk\`), ukośnik = LUB (\`m/t\`).\r
home-lang-codes-title = Kody języków\r
home-lang-codes-note = Dwuliterowe kody języków następują po poziomie \`L\`.\r
home-lang-code-0 = Brak słów (bez kodu)\r
home-lang-code-1-3 = Kody połączone \`/\` (np. \`Len/de\`)\r
home-lang-code-4-plus = Łączna liczba w nawiasie (np. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mysz\r
device-k = Klawiatura\r
device-t = Dotyk\r
device-p = Rysik\r
device-g = Kontroler\r
device-w = Kierownica\r
device-w-full = Kierownica wyścigowa\r
device-n = Ruch\r
device-b = Ciało\r
device-c = Kamera\r
device-v = Głos\r
device-s = Przełącznik\r
device-s-full = Przełącznik adaptacyjny\r
device-o = Inne\r
device-o-full = Inne wejście\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nie podano tagu VAIL\r
explainer-hint-default = Wpisz tag VAIL po \`#\` w adresie URL.\r
explainer-invalid-title = Nieprawidłowy tag VAIL\r
explainer-expected-format = Oczekiwany format: V[poziom][*]:A[poziom][*]:I[poziom][*][urządzenia]:L[poziom][*][języki]\r
explainer-read-overview = Przeczytaj omówienie VAIL\r
tag-aria = Tag VAIL { $tag }\r
\r
error-empty-tag = Pusty tag VAIL.\r
error-slot-count = Oczekiwano 4 części oddzielonych dwukropkami (V:A:I:L), znaleziono { $count }.\r
error-invalid-input-tier = Sterowanie (I) nie może używać 0 ani 1; wejście jest zawsze potrzebne.\r
error-invalid-syntax = Co najmniej jedna część nie pasuje do formatu VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Ta gra\r
    [s] To oprogramowanie\r
    [w] Ta strona\r
    [v] Ta usługa\r
    [e] To doświadczenie\r
   *[t] Ta rzecz\r
}\r
subject-mid = { $categoryType ->\r
    [g] ta gra\r
    [s] to oprogramowanie\r
    [w] ta strona\r
    [v] ta usługa\r
    [e] to doświadczenie\r
   *[t] ta rzecz\r
}\r
\r
desc-v-0 = { $subject } w ogóle nie wymaga wzroku. Osoby niewidome mogą korzystać ze wszystkiego i o tym rozmawiać.\r
desc-v-1 = { $subject } ma warstwę wizualną, która dodaje znaczenie lub klimat, ale działa w pełni bez wzroku.\r
desc-v-low = { $subject } wymaga tylko podstawowego wzroku, z dużymi kształtami, wysokim kontrastem i prostym interfejsem.\r
desc-v-std = { $subject } wykorzystuje normalny wzrok do typowych menu, tekstów i wskazówek wizualnych.\r
desc-v-heavy = { $subject } ma wysokie wymagania wzrokowe, takie jak malutki interfejs, wskazówki wyłącznie kolorami lub zatłoczone ekrany.\r
\r
desc-a-0 = { $subject } w ogóle nie wymaga dźwięku. Osoby głuche mogą korzystać ze wszystkiego i o tym rozmawiać.\r
desc-a-1 = { $subject } ma dźwięk, który dodaje znaczenie lub klimat, ale działa w pełni bez słuchu.\r
desc-a-low = { $subject } wymaga tylko podstawowego odbioru dźwięków.\r
desc-a-std = { $subject } wykorzystuje normalny słuch do typowych dialogów i sygnałów dźwiękowych.\r
desc-a-heavy = { $subject } wymaga dobrego słuchu, np. do wyczucia rytmu lub rozpoznawania kierunku dźwięku.\r
\r
desc-i-low = { $subject } wykorzystuje spokojne, proste czynności.\r
desc-i-std = { $subject } wykorzystuje normalne tempo i codzienne sterowanie.\r
desc-i-heavy = { $subject } wymaga szybkich reakcji, ścisłych limitów czasu lub intensywnego sterowania.\r
\r
desc-l-0 = { $subject } nie zawiera żadnych słów.\r
desc-l-1 = { $subject } zawiera słowa, ale działa za pomocą samych ikon i obrazów.\r
desc-l-low = { $subject } używa tylko prostych słów, krótkich etykiet i jasnych wskazówek.\r
desc-l-std = { $subject } używa zwykłego języka w codziennych menu i dialogach.\r
desc-l-heavy = { $subject } używa wymagającego języka, np. długich tekstów, gier słownych lub szybkiej mowy.\r
\r
assisted-v = Zawiera opcje wzrokowe, takie jak tryby dla daltonistów lub skalowany interfejs.\r
assisted-a = Zawiera opcje dźwiękowe, takie jak napisy lub osobne suwaki głośności.\r
assisted-i = Zawiera opcje sterowania, takie jak własne przypisanie klawiszy lub tryby wspomagania.\r
assisted-l = Zawiera opcje językowe, takie jak czcionki przyjazne osobom z dysleksją lub prosty język.\r
\r
extra-accepted-input = Obsługiwane wejście: { $methods }.\r
extra-or = lub\r
extra-no-lang = Brak słów pisanych i mówionych.\r
extra-lang-count = Obsługuje { $count } { $count ->\r
    [one] język\r
    [few] języki\r
    [many] języków\r
   *[other] języków\r
}.\r
extra-lang-list = { $count ->\r
    [one] Obsługiwany język\r
   *[other] Obsługiwane języki\r
}: { $list }.\r
\r
# Browse page\r
search-title = Przeglądaj rejestr - VAIL\r
search-empty-title = Nie znaleziono pasujących wpisów\r
search-empty-body = Nie możesz znaleźć tego, czego szukasz?\r
search-empty-cta = Dodaj samodzielnie\r
search-inspect-tag = Zobacz tag VAIL\r
search-pagination = Stronicowanie\r
search-prev = Poprzednia\r
search-next = Następna\r
search-page-of = Strona { $current } z { $total }\r
search-status = Wyświetlanie { $shown } z { $total } { $total ->\r
    [one] wpisu\r
    [few] wpisów\r
    [many] wpisów\r
   *[other] wpisów\r
}, strona { $current } z { $totalPages }.\r
search-status-empty = Nie znaleziono pasujących wpisów.\r
\r
# Quiz page\r
quiz-title = Utwórz tag VAIL - VAIL\r
quiz-step-status = Krok { $current } z { $total }\r
quiz-cat-heading = Czego to dotyczy?\r
quiz-cat-game = Gra\r
quiz-cat-game-desc = Gra wideo lub gra interaktywna\r
quiz-cat-software = Oprogramowanie\r
quiz-cat-software-desc = Aplikacja, narzędzie lub program\r
quiz-cat-website = Strona WWW\r
quiz-cat-website-desc = Strona internetowa lub sklep online\r
quiz-cat-service = Usługa\r
quiz-cat-service-desc = Bankowość, rezerwacje, transport lub wsparcie\r
quiz-cat-experience = Doświadczenie\r
quiz-cat-experience-desc = VR/AR, escape room lub muzeum\r
quiz-cat-thing = Rzecz\r
quiz-cat-thing-desc = Urządzenie, biletomat lub coś innego\r
\r
quiz-v-tier-heading = Ile wzroku potrzebuje { $subject-mid }?\r
quiz-v-assisted-heading = Czy { $subject-mid } zawiera opcje wzrokowe?\r
quiz-v-assisted-yes-desc = Tryby dla daltonistów, skalowany interfejs, wysoki kontrast lub czytanie ekranu\r
quiz-v-assisted-no-desc = Brak wbudowanych opcji wzrokowych\r
\r
quiz-a-tier-heading = Ile słuchu potrzebuje { $subject-mid }?\r
quiz-a-assisted-heading = Czy { $subject-mid } zawiera opcje dźwiękowe?\r
quiz-a-assisted-yes-desc = Napisy, wizualne wskazówki dźwiękowe lub osobne suwaki głośności\r
quiz-a-assisted-no-desc = Brak wbudowanych opcji dźwiękowych\r
\r
quiz-i-tier-heading = Jak wymagające są sterowanie i tempo { $categoryType ->\r
    [g] w tej grze\r
    [s] w tym oprogramowaniu\r
    [w] na tej stronie\r
    [v] w tej usłudze\r
    [e] w tym doświadczeniu\r
   *[t] w tej rzeczy\r
}?\r
quiz-i-tier-note = Sterowanie jest zawsze potrzebne, więc \`0\` i \`1\` nie mają zastosowania.\r
quiz-i-assisted-heading = Czy { $subject-mid } zawiera opcje sterowania?\r
quiz-i-assisted-yes-desc = Własne klawisze, przełączanie zamiast przytrzymania, suwaki prędkości lub tryby wspomagania\r
quiz-i-assisted-no-desc = Brak wbudowanych opcji sterowania\r
quiz-i-methods-heading = Jakie urządzenia wejściowe z tym działają?\r
quiz-i-methods-placeholder = np. Mysz + Klawiatura, Dotyk\r
quiz-i-methods-group = Opcja wejścia { $index }\r
quiz-i-methods-remove = Usuń opcję wejścia\r
quiz-i-methods-add = + Dodaj kolejną opcję wejścia\r
\r
quiz-l-tier-heading = Jak złożony jest język { $categoryType ->\r
    [g] w tej grze\r
    [s] w tym oprogramowaniu\r
    [w] na tej stronie\r
    [v] w tej usłudze\r
    [e] w tym doświadczeniu\r
   *[t] w tej rzeczy\r
}?\r
quiz-l-assisted-heading = Czy { $subject-mid } zawiera opcje językowe?\r
quiz-l-assisted-yes-desc = Czcionki przyjazne osobom z dysleksją, prosty język lub objaśnienia słów\r
quiz-l-assisted-no-desc = Brak wbudowanych opcji językowych\r
quiz-l-count-heading = Ile języków ma { $subject-mid }?\r
quiz-l-count-aria = Liczba obsługiwanych języków\r
quiz-l-count-error = Wpisz liczbę całkowitą równą 1 lub większą.\r
quiz-l-count-note = Zapisywane jako \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Jaki język\r
   *[other] Jakie języki\r
} ma { $subject-mid }?\r
quiz-l-search-placeholder = Szukaj języków (np. Polski, ja, Hiszpański)\r
quiz-l-search-aria = Szukaj języków\r
quiz-l-selected-count = Wybrano { $selected } / { $total }\r
quiz-l-empty = Żaden język nie pasuje do „{ $query }”.\r
\r
quiz-yes = Tak\r
quiz-no = Nie\r
quiz-result-heading = Twój tag VAIL jest gotowy\r
quiz-open-explainer = Otwórz w objaśniaczu\r
quiz-snippet-url = Link do objaśniacza\r
quiz-snippet-tag = Sam tag\r
quiz-copy = Kopiuj\r
quiz-copied = Skopiowano!\r
quiz-back = Wstecz\r
quiz-start-over = Zacznij od nowa\r
quiz-continue = Dalej\r
quiz-finish = Zakończ\r
quiz-add-to-registry = Dodaj do rejestru\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) – tag dostępności VAIL: { $vail }.\r
item-edit-entry = Edytuj na GitHubie\r
item-like-this-g = Podobne gry\r
item-like-this-s = Podobne oprogramowanie\r
item-like-this-w = Podobne strony WWW\r
item-like-this-v = Podobne usługi\r
item-like-this-e = Podobne doświadczenia\r
item-like-this-t = Podobne rzeczy\r
\r
trait-across-categories = We wszystkich kategoriach ({ $count })\r
trait-no-vision = Wzrok niepotrzebny\r
trait-optional-vision = Opcjonalny wzrok\r
trait-low-vision = Niskie wymagania wzrokowe\r
trait-assisted-vision = Opcje wzrokowe\r
trait-heavy-vision = Wysokie wymagania wzrokowe\r
trait-no-audio = Słuch niepotrzebny\r
trait-optional-audio = Opcjonalny słuch\r
trait-low-audio = Niskie wymagania słuchowe\r
trait-assisted-audio = Opcje dźwiękowe\r
trait-heavy-audio = Wysokie wymagania słuchowe\r
trait-low-input = Niskie wymagania sterowania\r
trait-assisted-input = Opcje sterowania\r
trait-heavy-input = Wysokie wymagania sterowania\r
trait-no-language = Bez języka\r
trait-optional-language = Opcjonalny język\r
trait-low-language = Podstawowy język\r
trait-assisted-language = Opcje językowe\r
trait-heavy-language = Wysokie wymagania językowe\r
\r
# Submit page\r
submit-title = Dodaj do rejestru\r
submit-lead = Dodaj wiersz do registry.csv na GitHubie i otwórz pull request.\r
submit-open-github = Edytuj registry.csv na GitHubie\r
`;export{e as default};