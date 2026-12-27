# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Przejdź do głównej treści
nav-primary = Nawigacja główna
nav-create = Utwórz
nav-create-aria = Utwórz tag VAIL
nav-search = Przeglądaj
nav-search-aria = Przeglądaj rejestr
nav-search-placeholder = Szukaj po tytule lub tagu VAIL (np. Celeste, L0, I!*)
nav-a11y-aria = Opcje wyświetlania i czytania
nav-lang-aria = Język: { $name }
opens-new-tab = (otwiera się w nowej karcie)

# Accessibility menu
a11y-menu-title = Wyświetlanie i czytanie
a11y-theme-label = Motyw
a11y-theme-dark = Ciemny
a11y-theme-light = Jasny
a11y-theme-high-contrast = Wysoki kontrast
a11y-scale-label = Rozmiar tekstu
a11y-font-label = Czcionka do czytania
a11y-font-default = Domyślna
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Przywróć domyślne

# Language menu
lang-menu-title = Język
lang-search-placeholder = Szukaj języków...
lang-search-aria = Szukaj języków interfejsu
lang-empty = Brak pasujących języków

# Home page
site-description = VAIL to krótki, czytelny tag dostępności dla gier, oprogramowania i interaktywnych rzeczy.
home-lead = Krótki tag dostępności dla gier, oprogramowania i interaktywnych rzeczy. Tag VAIL pokazuje, czego coś wymaga od twojego wzroku, słuchu, sterowania i języka.
home-example = Przykład:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = kliknij, żeby zobaczyć, co oznacza, albo
home-example-aria = Zobacz przykładowy tag VAIL { $tag }
home-browse-tags = przeglądaj tagi
home-create-own = utwórz własny

home-demands = Wymagania
pillar-vision = Wzrok
pillar-vision-desc = Ile wzroku potrzeba, od grywalnych bez widzenia po zatłoczone ekrany.
pillar-audio = Słuch
pillar-audio-desc = Ile słuchu potrzeba, od działania bez dźwięku po kluczowe sygnały dźwiękowe.
pillar-input = Sterowanie
pillar-input-desc = Jak szybkie lub złożone jest sterowanie oraz jakie urządzenia są obsługiwane.
pillar-language = Język
pillar-language-desc = Jak złożony jest język i jakie języki są dostępne.

home-scale = Skala
tier-0-label = Niepotrzebne
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Niepotrzebne do pełnego doświadczenia; nic nie tracisz bez tego (np. `A0` bez dźwięku lub z pełnymi napisami, `L0` bez słów).
tier-1-label = Opcjonalne
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Dodaje znaczenie, klimat lub odczucia, ale działa w pełni bez tego (np. muzyka w `A1`, grafika w `V1`).
tier-low-label = Niski
tier-low-symbol-sr = Symbol - (myślnik):
tier-low-desc = Bardzo małe wymagania: duży interfejs, spokojne tempo lub krótkie, proste opisy.
tier-std-label = Standardowy
tier-std-symbol-sr = Puste (brak symbolu):
tier-std-desc = Zwykłe, codzienne oczekiwania dla oprogramowania lub gier.
tier-heavy-label = Wysoki
tier-heavy-symbol-sr = Symbol ! (wykrzyknik):
tier-heavy-desc = Wysokie wymagania: ścisłe limity czasu, obowiązkowe sygnały dźwiękowe, malutki interfejs lub trudny język.
tier-assisted-label = Ze wsparciem
tier-assisted-symbol-sr = Symbol * (gwiazdka):
tier-assisted-desc = Dodaj do dowolnego poziomu, gdy wbudowane są opcje dostępności.

home-devices-title = Kody urządzeń wejściowych
home-devices-note = Razem = I (`mk`), ukośnik = LUB (`m/t`).
home-lang-codes-title = Kody języków
home-lang-codes-note = Dwuliterowe kody języków następują po poziomie `L`.
home-lang-code-0 = Brak słów (bez kodu)
home-lang-code-1-3 = Kody połączone `/` (np. `Len/de`)
home-lang-code-4-plus = Łączna liczba w nawiasie (np. `L(12)`)

# Input devices
device-m = Mysz
device-k = Klawiatura
device-t = Dotyk
device-p = Rysik
device-g = Kontroler
device-w = Kierownica
device-w-full = Kierownica wyścigowa
device-n = Ruch
device-b = Ciało
device-c = Kamera
device-v = Głos
device-s = Przełącznik
device-s-full = Przełącznik adaptacyjny
device-o = Inne
device-o-full = Inne wejście

# Tag explainer & parser
explainer-no-tag = Nie podano tagu VAIL
explainer-hint-default = Wpisz tag VAIL po `#` w adresie URL.
explainer-invalid-title = Nieprawidłowy tag VAIL
explainer-expected-format = Oczekiwany format: V[poziom][*]:A[poziom][*]:I[poziom][*][urządzenia]:L[poziom][*][języki]
explainer-read-overview = Przeczytaj omówienie VAIL
tag-aria = Tag VAIL { $tag }

error-empty-tag = Pusty tag VAIL.
error-slot-count = Oczekiwano 4 części oddzielonych dwukropkami (V:A:I:L), znaleziono { $count }.
error-invalid-input-tier = Sterowanie (I) nie może używać 0 ani 1; wejście jest zawsze potrzebne.
error-invalid-syntax = Co najmniej jedna część nie pasuje do formatu VAIL.

subject = { $categoryType ->
    [g] Ta gra
    [s] To oprogramowanie
    [w] Ta strona
    [v] Ta usługa
    [e] To doświadczenie
   *[t] Ta rzecz
}
subject-mid = { $categoryType ->
    [g] ta gra
    [s] to oprogramowanie
    [w] ta strona
    [v] ta usługa
    [e] to doświadczenie
   *[t] ta rzecz
}

desc-v-0 = { $subject } w ogóle nie wymaga wzroku. Osoby niewidome mogą korzystać ze wszystkiego i o tym rozmawiać.
desc-v-1 = { $subject } ma warstwę wizualną, która dodaje znaczenie lub klimat, ale działa w pełni bez wzroku.
desc-v-low = { $subject } wymaga tylko podstawowego wzroku, z dużymi kształtami, wysokim kontrastem i prostym interfejsem.
desc-v-std = { $subject } wykorzystuje normalny wzrok do typowych menu, tekstów i wskazówek wizualnych.
desc-v-heavy = { $subject } ma wysokie wymagania wzrokowe, takie jak malutki interfejs, wskazówki wyłącznie kolorami lub zatłoczone ekrany.

desc-a-0 = { $subject } w ogóle nie wymaga dźwięku. Osoby głuche mogą korzystać ze wszystkiego i o tym rozmawiać.
desc-a-1 = { $subject } ma dźwięk, który dodaje znaczenie lub klimat, ale działa w pełni bez słuchu.
desc-a-low = { $subject } wymaga tylko podstawowego odbioru dźwięków.
desc-a-std = { $subject } wykorzystuje normalny słuch do typowych dialogów i sygnałów dźwiękowych.
desc-a-heavy = { $subject } wymaga dobrego słuchu, np. do wyczucia rytmu lub rozpoznawania kierunku dźwięku.

desc-i-low = { $subject } wykorzystuje spokojne, proste czynności.
desc-i-std = { $subject } wykorzystuje normalne tempo i codzienne sterowanie.
desc-i-heavy = { $subject } wymaga szybkich reakcji, ścisłych limitów czasu lub intensywnego sterowania.

desc-l-0 = { $subject } nie zawiera żadnych słów.
desc-l-1 = { $subject } zawiera słowa, ale działa za pomocą samych ikon i obrazów.
desc-l-low = { $subject } używa tylko prostych słów, krótkich etykiet i jasnych wskazówek.
desc-l-std = { $subject } używa zwykłego języka w codziennych menu i dialogach.
desc-l-heavy = { $subject } używa wymagającego języka, np. długich tekstów, gier słownych lub szybkiej mowy.

assisted-v = Zawiera opcje wzrokowe, takie jak tryby dla daltonistów lub skalowany interfejs.
assisted-a = Zawiera opcje dźwiękowe, takie jak napisy lub osobne suwaki głośności.
assisted-i = Zawiera opcje sterowania, takie jak własne przypisanie klawiszy lub tryby wspomagania.
assisted-l = Zawiera opcje językowe, takie jak czcionki przyjazne osobom z dysleksją lub prosty język.

extra-accepted-input = Obsługiwane wejście: { $methods }.
extra-or = lub
extra-no-lang = Brak słów pisanych i mówionych.
extra-lang-count = Obsługuje { $count } { $count ->
    [one] język
    [few] języki
    [many] języków
   *[other] języków
}.
extra-lang-list = { $count ->
    [one] Obsługiwany język
   *[other] Obsługiwane języki
}: { $list }.

# Browse page
search-title = Przeglądaj rejestr - VAIL
search-empty-title = Nie znaleziono pasujących wpisów
search-empty-body = Nie możesz znaleźć tego, czego szukasz?
search-empty-cta = Dodaj samodzielnie
search-inspect-tag = Zobacz tag VAIL
search-pagination = Stronicowanie
search-prev = Poprzednia
search-next = Następna
search-page-of = Strona { $current } z { $total }
search-status = Wyświetlanie { $shown } z { $total } { $total ->
    [one] wpisu
    [few] wpisów
    [many] wpisów
   *[other] wpisów
}, strona { $current } z { $totalPages }.
search-status-empty = Nie znaleziono pasujących wpisów.

# Quiz page
quiz-title = Utwórz tag VAIL - VAIL
quiz-step-status = Krok { $current } z { $total }
quiz-cat-heading = Czego to dotyczy?
quiz-cat-game = Gra
quiz-cat-game-desc = Gra wideo lub gra interaktywna
quiz-cat-software = Oprogramowanie
quiz-cat-software-desc = Aplikacja, narzędzie lub program
quiz-cat-website = Strona WWW
quiz-cat-website-desc = Strona internetowa lub sklep online
quiz-cat-service = Usługa
quiz-cat-service-desc = Bankowość, rezerwacje, transport lub wsparcie
quiz-cat-experience = Doświadczenie
quiz-cat-experience-desc = VR/AR, escape room lub muzeum
quiz-cat-thing = Rzecz
quiz-cat-thing-desc = Urządzenie, biletomat lub coś innego

quiz-v-tier-heading = Ile wzroku potrzebuje { $subject-mid }?
quiz-v-assisted-heading = Czy { $subject-mid } zawiera opcje wzrokowe?
quiz-v-assisted-yes-desc = Tryby dla daltonistów, skalowany interfejs, wysoki kontrast lub czytanie ekranu
quiz-v-assisted-no-desc = Brak wbudowanych opcji wzrokowych

quiz-a-tier-heading = Ile słuchu potrzebuje { $subject-mid }?
quiz-a-assisted-heading = Czy { $subject-mid } zawiera opcje dźwiękowe?
quiz-a-assisted-yes-desc = Napisy, wizualne wskazówki dźwiękowe lub osobne suwaki głośności
quiz-a-assisted-no-desc = Brak wbudowanych opcji dźwiękowych

quiz-i-tier-heading = Jak wymagające są sterowanie i tempo { $categoryType ->
    [g] w tej grze
    [s] w tym oprogramowaniu
    [w] na tej stronie
    [v] w tej usłudze
    [e] w tym doświadczeniu
   *[t] w tej rzeczy
}?
quiz-i-tier-note = Sterowanie jest zawsze potrzebne, więc `0` i `1` nie mają zastosowania.
quiz-i-assisted-heading = Czy { $subject-mid } zawiera opcje sterowania?
quiz-i-assisted-yes-desc = Własne klawisze, przełączanie zamiast przytrzymania, suwaki prędkości lub tryby wspomagania
quiz-i-assisted-no-desc = Brak wbudowanych opcji sterowania
quiz-i-methods-heading = Jakie urządzenia wejściowe z tym działają?
quiz-i-methods-placeholder = np. Mysz + Klawiatura, Dotyk
quiz-i-methods-group = Opcja wejścia { $index }
quiz-i-methods-remove = Usuń opcję wejścia
quiz-i-methods-add = + Dodaj kolejną opcję wejścia

quiz-l-tier-heading = Jak złożony jest język { $categoryType ->
    [g] w tej grze
    [s] w tym oprogramowaniu
    [w] na tej stronie
    [v] w tej usłudze
    [e] w tym doświadczeniu
   *[t] w tej rzeczy
}?
quiz-l-assisted-heading = Czy { $subject-mid } zawiera opcje językowe?
quiz-l-assisted-yes-desc = Czcionki przyjazne osobom z dysleksją, prosty język lub objaśnienia słów
quiz-l-assisted-no-desc = Brak wbudowanych opcji językowych
quiz-l-count-heading = Ile języków ma { $subject-mid }?
quiz-l-count-aria = Liczba obsługiwanych języków
quiz-l-count-error = Wpisz liczbę całkowitą równą 1 lub większą.
quiz-l-count-note = Zapisywane jako `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Jaki język
   *[other] Jakie języki
} ma { $subject-mid }?
quiz-l-search-placeholder = Szukaj języków (np. Polski, ja, Hiszpański)
quiz-l-search-aria = Szukaj języków
quiz-l-selected-count = Wybrano { $selected } / { $total }
quiz-l-empty = Żaden język nie pasuje do „{ $query }”.

quiz-yes = Tak
quiz-no = Nie
quiz-result-heading = Twój tag VAIL jest gotowy
quiz-open-explainer = Otwórz w objaśniaczu
quiz-snippet-url = Link do objaśniacza
quiz-snippet-tag = Sam tag
quiz-copy = Kopiuj
quiz-copied = Skopiowano!
quiz-back = Wstecz
quiz-start-over = Zacznij od nowa
quiz-continue = Dalej
quiz-finish = Zakończ
quiz-add-to-registry = Dodaj do rejestru

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) – tag dostępności VAIL: { $vail }.
item-edit-entry = Edytuj na GitHubie
item-like-this-g = Podobne gry
item-like-this-s = Podobne oprogramowanie
item-like-this-w = Podobne strony WWW
item-like-this-v = Podobne usługi
item-like-this-e = Podobne doświadczenia
item-like-this-t = Podobne rzeczy

trait-across-categories = We wszystkich kategoriach ({ $count })
trait-no-vision = Wzrok niepotrzebny
trait-optional-vision = Opcjonalny wzrok
trait-low-vision = Niskie wymagania wzrokowe
trait-assisted-vision = Opcje wzrokowe
trait-heavy-vision = Wysokie wymagania wzrokowe
trait-no-audio = Słuch niepotrzebny
trait-optional-audio = Opcjonalny słuch
trait-low-audio = Niskie wymagania słuchowe
trait-assisted-audio = Opcje dźwiękowe
trait-heavy-audio = Wysokie wymagania słuchowe
trait-low-input = Niskie wymagania sterowania
trait-assisted-input = Opcje sterowania
trait-heavy-input = Wysokie wymagania sterowania
trait-no-language = Bez języka
trait-optional-language = Opcjonalny język
trait-low-language = Podstawowy język
trait-assisted-language = Opcje językowe
trait-heavy-language = Wysokie wymagania językowe

# Submit page
submit-title = Dodaj do rejestru
submit-lead = Dodaj wiersz do registry.csv na GitHubie i otwórz pull request.
submit-open-github = Edytuj registry.csv na GitHubie
