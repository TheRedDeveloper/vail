# Made by me (RedDev)

# Shared / Navigation
skip-to-main = Zum Hauptinhalt springen
nav-primary = Hauptnavigation
nav-create = Erstellen
nav-create-aria = VAIL-Tag erstellen
nav-search = Stöbern
nav-search-aria = Im Verzeichnis stöbern
nav-search-placeholder = Nach Titel oder VAIL-Tag suchen (z. B. Celeste, L0, I!*)
nav-a11y-aria = Anzeige- und Leseoptionen
nav-lang-aria = Sprache: { $name }
opens-new-tab = (öffnet in neuem Tab)

# Accessibility menu
a11y-menu-title = Anzeige & Lesen
a11y-theme-label = Farbschema
a11y-theme-dark = Dunkel
a11y-theme-light = Hell
a11y-theme-high-contrast = Hoher Kontrast
a11y-scale-label = Textgröße
a11y-font-label = Leseschriftart
a11y-font-default = Standard
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Zurücksetzen

# Language menu
lang-menu-title = Sprache
lang-search-placeholder = Sprachen suchen...
lang-search-aria = Oberflächensprachen durchsuchen
lang-empty = Keine passenden Sprachen

# Home page
site-description = VAIL ist ein kurzer, leicht lesbarer Tag für Barrierefreiheit bei Spielen, Software und interaktiven Dingen.
home-lead = Ein kompakter Tag für Barrierefreiheit bei Spielen, Software und interaktiven Dingen. Ein VAIL-Tag zeigt dir vorab, was etwas von deinem Sehen, Hören, deiner Eingabe und deinem Sprachverständnis erwartet.
home-example = Beispiel:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klicke um zu sehen was das bedeutet oder
home-example-aria = Beispiel-VAIL-Tag { $tag } ansehen
home-browse-tags = Tags durchstöbern
home-create-own = selber erstellen

home-demands = Anforderungen
pillar-vision = Sehen
pillar-vision-desc = Wie viel Sehen nötig ist, von blind spielbar bis zu überladenen Bildschirmen.
pillar-audio = Hören
pillar-audio-desc = Wie viel Hören nötig ist, von komplett lautlos bis zu wichtigen Soundhinweisen.
pillar-input = Eingabe
pillar-input-desc = Wie schnell oder schwer die Steuerung ist, plus unterstützte Geräte.
pillar-language = Sprache
pillar-language-desc = Wie komplex die Sprache ist und welche Sprachen enthalten sind.

home-scale = Skala
tier-0-label = Nicht nötig
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Für das volle Erlebnis nicht nötig; nichts geht verloren (z. B. `A0` lautlos oder vollständig untertitelt, `L0` ohne Wörter).
tier-1-label = Optional
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Fügt Bedeutung, Atmosphäre oder Spielgefühl hinzu, funktioniert aber komplett ohne (z. B. Musik bei `A1`, Grafik bei `V1`).
tier-low-label = Gering
tier-low-symbol-sr = Symbol - (Bindestrich):
tier-low-desc = Sehr wenig nötig: große Oberfläche, ruhiges Tempo oder kurze, einfache Wörter.
tier-std-label = Standard
tier-std-symbol-sr = Leer (kein Symbol):
tier-std-desc = Normale Anforderungen für alltägliche Software oder Spiele.
tier-heavy-label = Hoch
tier-heavy-symbol-sr = Symbol ! (Ausrufezeichen):
tier-heavy-desc = Hohe Anforderung: knappe Timer, nötige Soundhinweise, winzige Oberfläche oder komplexe Sprache.
tier-assisted-label = Unterstützt
tier-assisted-symbol-sr = Symbol * (Sternchen):
tier-assisted-desc = Überall anhängen, wenn eingebaute Barrierefreiheits-Optionen vorhanden sind.

home-devices-title = Eingabegeräte-Codes
home-devices-note = Zusammen = UND (`mk`), Schrägstrich = ODER (`m/t`).
home-lang-codes-title = Sprachcodes
home-lang-codes-note = Sprachcodes mit 2 Buchstaben folgen der `L`-Stufe.
home-lang-code-0 = Ohne Wörter (kein Code)
home-lang-code-1-3 = Codes mit `/` verbunden (z. B. `Len/de`)
home-lang-code-4-plus = Gesamtanzahl in Klammern (z. B. `L(12)`)

# Input devices
device-m = Maus
device-k = Tastatur
device-t = Touch
device-p = Stift
device-g = Gamepad
device-w = Lenkrad
device-w-full = Lenkrad
device-n = Bewegung
device-b = Körper
device-c = Kamera
device-v = Sprache
device-s = Schalter
device-s-full = Adaptiver Schalter
device-o = Sonstiges
device-o-full = Sonstige Eingabe

# Tag explainer & parser
explainer-no-tag = Kein VAIL-Tag angegeben
explainer-hint-default = Füge den VAIL-Tag nach `#` in der URL an.
explainer-invalid-title = Ungültiger VAIL-Tag
explainer-expected-format = Erwartetes Format: V[Stufe][*]:A[Stufe][*]:I[Stufe][*][Geräte]:L[Stufe][*][Sprachen]
explainer-read-overview = VAIL-Übersicht lesen
tag-aria = VAIL-Tag { $tag }

error-empty-tag = Leerer VAIL-Tag.
error-slot-count = 4 durch Doppelpunkt getrennte Teile (V:A:I:L) erwartet, { $count } gefunden.
error-invalid-input-tier = Eingabe (I) kann nicht 0 oder 1 verwenden; Eingabe ist immer nötig.
error-invalid-syntax = Mindestens ein Teil passt nicht zum VAIL-Format.

subject = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [w] Diese Website
    [v] Dieser Dienst
    [e] Dieses Erlebnis
   *[t] Diese Sache
}
subject-mid = { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [w] diese Website
    [v] dieser Dienst
    [e] dieses Erlebnis
   *[t] diese Sache
}

desc-v-0 = { $subject } braucht überhaupt kein Sehen. Blinde Menschen können alles nutzen und mitreden.
desc-v-1 = { $subject } hat Grafik, die Bedeutung oder Gefühl hinzufügt, klappt aber komplett ohne Sehen.
desc-v-low = { $subject } braucht nur grobes Sehen, mit großen Formen, hohem Kontrast und einfacher Oberfläche.
desc-v-std = { $subject } nutzt normales Sehen für übliche Menüs, Texte und Hinweise.
desc-v-heavy = { $subject } stellt hohe visuelle Anforderungen, z. B. durch winzige UI, reine Farbcodes oder überladene Bildschirme.

desc-a-0 = { $subject } braucht überhaupt keinen Ton. Gehörlose Menschen können alles nutzen und mitreden.
desc-a-1 = { $subject } hat Ton, der Bedeutung oder Gefühl hinzufügt, klappt aber komplett ohne Ton.
desc-a-low = { $subject } braucht nur grobe akustische Wahrnehmung.
desc-a-std = { $subject } nutzt normales Hören für übliche Sprache und Soundhinweise.
desc-a-heavy = { $subject } braucht gutes Hören, z. B. für Rhythmus oder das Hören der Richtung.

desc-i-low = { $subject } nutzt ruhige, einfache Aktionen ohne Zeitdruck.
desc-i-std = { $subject } nutzt normales Tempo und alltägliche Steuerung.
desc-i-heavy = { $subject } braucht schnelle Reaktionen, knappe Timer oder anspruchsvolle Steuerung.

desc-l-0 = { $subject } enthält nirgendwo Wörter.
desc-l-1 = { $subject } enthält Wörter, klappt aber allein über Symbole und Bilder.
desc-l-low = { $subject } nutzt nur einfache Wörter, kurze Beschriftungen und klare Hinweise.
desc-l-std = { $subject } nutzt normale Sprache für übliche Menüs und Dialoge.
desc-l-heavy = { $subject } nutzt komplexe Sprache, z. B. lange Texte, Wortspiele oder schnelles Sprechen.

assisted-v = Bietet Sehhilfen wie Optionen für Farbenblindheit oder anpassbare Oberfläche.
assisted-a = Bietet Tonhilfen wie Untertitel oder getrennte Lautstärkeregler.
assisted-i = Bietet Steuerungshilfen wie frei belegbare Tasten oder Hilfsfunktionen.
assisted-l = Bietet Sprachhilfen wie legastheniefreundliche Schriften oder Leichte Sprache.

extra-accepted-input = Unterstützte Eingabe: { $methods }.
extra-or = oder
extra-no-lang = Keine geschriebenen oder gesprochenen Wörter.
extra-lang-count = Unterstützt { $count } Sprachen.
extra-lang-list = Unterstützte { $count ->
    [one] Sprache
   *[other] Sprachen
}: { $list }.

# Browse page
search-title = Im Verzeichnis stöbern - VAIL
search-empty-title = Keine passenden Einträge gefunden
search-empty-body = Nicht gefunden, wonach du suchst?
search-empty-cta = Selbst hinzufügen
search-inspect-tag = VAIL-Tag ansehen
search-pagination = Seitennavigation
search-prev = Zurück
search-next = Weiter
search-page-of = Seite { $current } von { $total }
search-status = Zeige { $shown } von { $total } { $total ->
    [one] Eintrag
   *[other] Einträgen
}, Seite { $current } von { $totalPages }.
search-status-empty = Keine passenden Einträge gefunden.

# Quiz page
quiz-title = VAIL-Tag erstellen - VAIL
quiz-step-status = Schritt { $current } von { $total }
quiz-cat-heading = Worum geht es?
quiz-cat-game = Spiel
quiz-cat-game-desc = Videospiel oder interaktives Spiel
quiz-cat-software = Software
quiz-cat-software-desc = App, Werkzeug oder Programm
quiz-cat-website = Website
quiz-cat-website-desc = Webseite oder Online-Shop
quiz-cat-service = Dienst
quiz-cat-service-desc = Banking, Buchung, Nahverkehr oder Support
quiz-cat-experience = Erlebnis
quiz-cat-experience-desc = VR/AR, Escape Room oder Ausstellung
quiz-cat-thing = Sache
quiz-cat-thing-desc = Gerät, Automat oder etwas anderes

quiz-v-tier-heading = Wie viel Sehen braucht { $subject-mid }?
quiz-v-assisted-heading = Bietet { $subject-mid } Sehhilfen?
quiz-v-assisted-yes-desc = Optionen für Farbenblindheit, anpassbare Oberfläche, hoher Kontrast oder Vorlesen
quiz-v-assisted-no-desc = Keine eingebauten Sehhilfen

quiz-a-tier-heading = Wie viel Hören braucht { $subject-mid }?
quiz-a-assisted-heading = Bietet { $subject-mid } Tonhilfen?
quiz-a-assisted-yes-desc = Untertitel, visuelle Tonhinweise oder getrennte Lautstärkeregler
quiz-a-assisted-no-desc = Keine eingebauten Tonhilfen

quiz-i-tier-heading = Wie anspruchsvoll sind Steuerung und Tempo für { $categoryType ->
    [v] diesen Dienst
   *[other] { $subject-mid }
}?
quiz-i-tier-note = Eingabe ist immer nötig, daher fallen `0` und `1` weg.
quiz-i-assisted-heading = Bietet { $subject-mid } Steuerungshilfen?
quiz-i-assisted-yes-desc = Frei belegbare Tasten, Umschalten statt Halten, Tempo-Regler oder Hilfsfunktionen
quiz-i-assisted-no-desc = Keine eingebauten Steuerungshilfen
quiz-i-methods-heading = Welche Eingabegeräte funktionieren damit?
quiz-i-methods-placeholder = z. B. Maus + Tastatur, Touch
quiz-i-methods-group = Eingabeoption { $index }
quiz-i-methods-remove = Eingabeoption entfernen
quiz-i-methods-add = + Weitere Eingabeoption hinzufügen

quiz-l-tier-heading = Wie komplex ist die Sprache { $categoryType ->
    [g] in diesem Spiel
    [s] in dieser Software
    [w] auf dieser Website
    [v] in diesem Dienst
    [e] in diesem Erlebnis
   *[t] in dieser Sache
}?
quiz-l-assisted-heading = Bietet { $subject-mid } Sprachhilfen?
quiz-l-assisted-yes-desc = Legastheniefreundliche Schriften, Leichte Sprache oder Wort-Erklärungen
quiz-l-assisted-no-desc = Keine eingebauten Sprachhilfen
quiz-l-count-heading = Wie viele Sprachen hat { $subject-mid }?
quiz-l-count-aria = Anzahl unterstützter Sprachen
quiz-l-count-error = Gib eine ganze Zahl ab 1 ein.
quiz-l-count-note = Wird als `({ $count })` geschrieben.
quiz-l-codes-heading = Welche { $count ->
    [one] Sprache hat
   *[other] Sprachen hat
} { $subject-mid }?
quiz-l-search-placeholder = Sprachen suchen (z. B. Deutsch, ja, Spanisch)
quiz-l-search-aria = Sprachen durchsuchen
quiz-l-selected-count = { $selected } / { $total } ausgewählt
quiz-l-empty = Keine Sprachen passen zu „{ $query }“.

quiz-yes = Ja
quiz-no = Nein
quiz-result-heading = Dein VAIL-Tag ist fertig
quiz-open-explainer = Im Erklärer öffnen
quiz-snippet-url = Erklärer-Link
quiz-snippet-tag = Nur der Tag
quiz-copy = Kopieren
quiz-copied = Kopiert!
quiz-back = Zurück
quiz-start-over = Neu starten
quiz-continue = Weiter
quiz-finish = Fertigstellen
quiz-add-to-registry = Zum Verzeichnis hinzufügen

# Registry item & trait pages
item-meta-desc = VAIL-Tag für Barrierefreiheit von { $title } ({ $category }): { $vail }.
item-edit-entry = Auf GitHub bearbeiten
item-like-this-g = Ähnliche Spiele
item-like-this-s = Ähnliche Software
item-like-this-w = Ähnliche Websites
item-like-this-v = Ähnliche Dienste
item-like-this-e = Ähnliche Erlebnisse
item-like-this-t = Ähnliche Dinge

trait-across-categories = Über alle Kategorien ({ $count })
trait-no-vision = Kein Sehen nötig
trait-optional-vision = Sehen optional
trait-low-vision = Wenig Sehen nötig
trait-assisted-vision = Sehhilfen
trait-heavy-vision = Viel Sehen nötig
trait-no-audio = Kein Hören nötig
trait-optional-audio = Hören optional
trait-low-audio = Wenig Hören nötig
trait-assisted-audio = Tonhilfen
trait-heavy-audio = Viel Hören nötig
trait-low-input = Einfache Steuerung
trait-assisted-input = Steuerungshilfen
trait-heavy-input = Anspruchsvolle Steuerung
trait-no-language = Ohne Sprache
trait-optional-language = Sprache optional
trait-low-language = Einfache Sprache
trait-assisted-language = Sprachhilfen
trait-heavy-language = Komplexe Sprache

# Submit page
submit-title = Zum Verzeichnis hinzufügen
submit-lead = Füge eine Zeile zu registry.csv auf GitHub hinzu und öffne einen Pull Request.
submit-open-github = registry.csv auf GitHub bearbeiten
