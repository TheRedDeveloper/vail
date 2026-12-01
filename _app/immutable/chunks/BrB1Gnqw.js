var e=`# Shared / Navigation
skip-to-main = Zum Hauptinhalt springen
nav-primary = Hauptnavigation
nav-create = Erstellen
nav-create-aria = VAIL-Tag erstellen
nav-search = Suche
nav-search-aria = Verzeichnis durchsuchen
nav-search-placeholder = Nach Titel oder VAIL-Tag suchen (z. B. Celeste, L0, I!*)
nav-a11y-aria = Anzeige- und Lesehilfen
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
site-title = VAIL - Vision · Audio · Input · Language
site-description = VAIL ist ein kompakter, menschenlesbarer Tag für Barrierefreiheit bei Software, Spielen und interaktiven Dingen.
home-subtitle = Vision · Audio · Input · Language
home-lead = Ein kompakter Tag für Barrierefreiheit bei Spielen, Software und interaktiven Dingen. Ein VAIL-Tag zeigt dir vorab, was etwas von deinem Sehen, Hören, deiner Eingabe und deinem Sprachverständnis erwartet.
home-create-cta = VAIL-Tag erstellen
home-example = Beispiel:
home-example-aria = Beispiel-VAIL-Tag { $tag } ansehen

home-demands = Anforderungen
pillar-vision = Sehen
pillar-vision-desc = Erforderliche visuelle Wahrnehmung, von blind spielbar bis zu hoher visueller Dichte.
pillar-audio = Hören
pillar-audio-desc = Erforderliches Hörvermögen, von komplett lautlos bis zu Rhythmus- oder Richtungsaudio.
pillar-input = Eingabe
pillar-input-desc = Motorische und zeitliche Anforderungen sowie unterstützte Eingabegeräte.
pillar-language = Sprache
pillar-language-desc = Leseaufwand und unterstützte Sprachen.

home-scale = Skala
tier-0-label = Nicht nötig
tier-0-desc = Für das volle Erlebnis nicht erforderlich; nichts geht verloren (z. B. A0 lautlos oder vollständig untertitelt, L0 ohne Text).
tier-1-label = Optional
tier-1-desc = Verleiht Atmosphäre oder Spielgefühl, ist aber vollständig ohne nutzbar (z. B. Musik bei A1, Grafik bei V1).
tier-low-label = Gering
tier-low-desc = Minimale Anforderung: große Oberfläche, entspanntes Tempo oder kurze, einfache Beschriftungen.
tier-std-label = Standard
tier-std-desc = Übliche Basisanforderungen für alltägliche Software oder Spiele.
tier-heavy-label = Hoch
tier-heavy-desc = Strenge Anforderungen: knappe Timer, zwingende Audiohinweise, winzige UI oder dichte Texte.
tier-assisted-label = Unterstützt
tier-assisted-desc = Kann überall angehängt werden, wenn Barrierefreiheits-Optionen oder Anpassungen vorhanden sind.

home-devices-title = Eingabegeräte-Codes (I)
home-devices-note = Nebeneinander = UND (mk), Schrägstrich = ODER (m/t).
home-lang-codes-title = Sprachcodes (L)
home-lang-codes-note = Kleingeschriebene ISO-639-1-Codes folgen der L-Stufe.
home-lang-code-0 = Sprachfrei (kein Code)
home-lang-code-1-3 = Codes mit / verbunden (z. B. Len/de)
home-lang-code-4-plus = Gesamtanzahl in Klammern (z. B. L(12))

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

# Categories
cat-g = Spiel
cat-s = Software
cat-t = Sache

# Tag explainer & parser
explainer-no-tag = Kein VAIL-Tag angegeben
explainer-hint-other = Gib zuerst die Art der Sache an (mit + zwischen Wörtern), dann =, dann den VAIL-Tag nach dem #.
explainer-hint-default = Füge den VAIL-Tag nach dem # in der URL an.
explainer-rejected-notice = Die benutzerdefinierte Bezeichnung wurde durch „{ $label }“ ersetzt, da nur einfache, sichere Wörter angezeigt werden.
explainer-invalid-title = Ungültiger VAIL-Tag
explainer-expected-format = Erwartetes Format: V[Stufe][*]:A[Stufe][*]:I[Stufe][*][Geräte]:L[Stufe][*][Sprachen]
explainer-read-overview = VAIL-Übersicht lesen
tag-aria = VAIL-Tag { $tag }

error-empty-tag = Leerer VAIL-Tag.
error-slot-count = 4 durch Doppelpunkt getrennte Bereiche (V:A:I:L) erwartet, { $count } gefunden.
error-invalid-input-tier = Eingabe (I) kann nicht Stufe 0 oder 1 verwenden; Eingabe ist immer erforderlich.
error-invalid-syntax = Mindestens ein Bereich entspricht nicht der VAIL-Syntax.

desc-v-0 = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} benötigt überhaupt kein Sehen. Blinde Menschen können alles vollständig erleben und mitdiskutieren.
desc-v-1 = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} hat visuelle Elemente für Atmosphäre oder Gefühl, ist aber vollständig ohne Sehen nutzbar.
desc-v-low = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} benötigt nur grundlegendes Sehen mit großen Formen, hohem Kontrast und minimaler Oberfläche.
desc-v-std = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} setzt normales Sehen für typische Oberflächen, Texte und visuelle Hinweise voraus.
desc-v-heavy = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} stellt hohe visuelle Anforderungen, etwa durch winzige UI, reine Farbcodes oder visuelle Fülle.

desc-a-0 = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} benötigt überhaupt keinen Ton. Gehörlose Menschen können alles vollständig erleben und mitdiskutieren.
desc-a-1 = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} hat Audio für Atmosphäre oder Gefühl, ist aber vollständig ohne Ton nutzbar.
desc-a-low = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} erfordert nur minimale akustische Wahrnehmung.
desc-a-std = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} setzt normales Hören für typische Dialoge und Soundhinweise voraus.
desc-a-heavy = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} erfordert zwingend Ton, z. B. für Rhythmus-Timing oder Richtungshören.

desc-i-0 = Für { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
} ist immer eine Eingabe erforderlich.
desc-i-1 = Für { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
} ist immer eine Eingabe erforderlich.
desc-i-low = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} nutzt entspannte, einfache Aktionen mit geringer kognitiver Belastung.
desc-i-std = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} nutzt Standard-Tempo und typische Echtzeit-Interaktion.
desc-i-heavy = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} verlangt schnelle Reflexe, knappe Timer oder hohe motorische/kognitive Belastung.

desc-l-0 = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} ist völlig sprachfrei und enthält keinerlei Wörter.
desc-l-1 = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} enthält Wörter, ist aber allein über Symbole und Bilder nutzbar.
desc-l-low = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} verwendet nur einfache Wörter, kurze Beschriftungen und schlichte Hinweise.
desc-l-std = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} setzt normales Lesen für übliche Dialoge und Menüs voraus.
desc-l-heavy = { $categoryType ->
    [g] Dieses Spiel
    [s] Diese Software
    [t] Diese Sache
   *[o] { $category }
} hat hohe Sprachanforderungen, etwa dichte Prosa, Wortspiele oder schnelles Lesen.

assisted-v = Bietet visuelle Hilfen wie Farbenblind-Modi oder skalierbare UI.
assisted-a = Bietet Audiohilfen wie Untertitel oder getrennte Lautstärkeregler.
assisted-i = Bietet Eingabehilfen wie frei belegbare Steuerung oder Hilfsmodi.
assisted-l = Bietet Sprachhilfen wie legastheniefreundliche Schriftarten oder Leichte Sprache.

extra-accepted-input = Unterstützte Eingabe: { $methods }.
extra-or = oder
extra-no-lang = Keine geschriebene oder gesprochene Sprache.
extra-lang-count = Unterstützt { $count } Sprachen.
extra-lang-list = Unterstützte { $count ->
    [one] Sprache
   *[other] Sprachen
}: { $list }.

# Search page
search-title = Verzeichnis durchsuchen - VAIL
search-empty-title = Keine passenden Einträge gefunden
search-empty-body = Nicht gefunden, wonach du suchst? Du kannst ein Spiel, eine Software oder eine Sache per Pull Request auf GitHub zu registry.csv hinzufügen.
search-empty-cta = Per GitHub-PR hinzufügen
search-inspect-tag = VAIL-Tag untersuchen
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
quiz-cat-heading = Worum handelt es sich?
quiz-cat-game = Spiel
quiz-cat-game-desc = Videospiel oder interaktives Spiel
quiz-cat-software = Software
quiz-cat-software-desc = App, Werkzeug oder Webdienst
quiz-cat-thing = Sache
quiz-cat-thing-desc = Allgemeines interaktives Objekt oder Medium
quiz-cat-other = Sonstiges
quiz-cat-other-placeholder = z. B. Brettspiel, Kiosk
quiz-cat-other-error = Bitte gib einfache Wörter ein (Buchstaben, Zahlen, Leerzeichen), maximal 40 Zeichen, ohne Symbole oder gesperrte Wörter.

quiz-v-tier-heading = Wie viel Sehen erfordert { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
}?
quiz-v-assisted-heading = Bietet { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
} visuelle Hilfen?
quiz-v-assisted-yes-desc = Farbenblind-Paletten, skalierbare UI, hoher Kontrast oder Menüvorlesen
quiz-v-assisted-no-desc = Keine eingebauten visuellen Hilfen

quiz-a-tier-heading = Wie viel Hören erfordert { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
}?
quiz-a-assisted-heading = Bietet { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
} Audiohilfen?
quiz-a-assisted-yes-desc = Untertitel, visuelle Geräuschradare oder getrennte Lautstärkeregler
quiz-a-assisted-no-desc = Keine eingebauten Audiohilfen

quiz-i-tier-heading = Wie hoch ist die motorische & zeitliche Anforderung für { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
}?
quiz-i-tier-note = Eingabe ist immer erforderlich, daher entfallen 0 und 1.
quiz-i-assisted-heading = Bietet { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
} Eingabehilfen?
quiz-i-assisted-yes-desc = Frei belegbare Steuerung, Umschalten statt Halten, Geschwindigkeitsregler oder Hilfsmodi
quiz-i-assisted-no-desc = Keine eingebauten Eingabehilfen
quiz-i-methods-heading = Welche Eingabemethoden werden unterstützt?
quiz-i-methods-placeholder = z. B. Maus + Tastatur, Touch
quiz-i-methods-group = Eingabeoption { $index }
quiz-i-methods-remove = Eingabeoption entfernen
quiz-i-methods-add = + Weitere Eingabeoption hinzufügen

quiz-l-tier-heading = Wie viel Lesen/Sprache erfordert { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
}?
quiz-l-assisted-heading = Bietet { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
} Sprachhilfen?
quiz-l-assisted-yes-desc = Legastheniefreundliche Schriftarten, Leichte Sprache oder Glossare
quiz-l-assisted-no-desc = Keine eingebauten Sprachhilfen
quiz-l-count-heading = Wie viele Sprachen unterstützt { $categoryType ->
    [g] dieses Spiel
    [s] diese Software
    [t] diese Sache
   *[o] { $category }
}?
quiz-l-count-aria = Anzahl unterstützter Sprachen
quiz-l-count-error = Gib eine ganze Zahl ab 1 ein.
quiz-l-count-note = Wird als ({ $count }) geschrieben.
quiz-l-codes-heading = { $count ->
    [one] Welcher ISO-639-1-Sprachcode wird unterstützt
   *[other] Welche ISO-639-1-Sprachcodes werden unterstützt
} ({ $category })?
quiz-l-search-placeholder = Sprachen suchen (z. B. Deutsch, ja, Spanisch)
quiz-l-search-aria = Sprachen durchsuchen
quiz-l-selected-count = { $selected } / { $total } ausgewählt
quiz-l-empty = Keine Sprachen passen zu „{ $query }“.

quiz-yes = Ja
quiz-no = Nein
quiz-result-heading = Dein VAIL-Tag ist fertig
quiz-open-explainer = Im Explainer öffnen
quiz-snippet-md = Markdown
quiz-snippet-html = HTML
quiz-snippet-url = Explainer-Link
quiz-snippet-tag = Nur der Tag
quiz-copy = Kopieren
quiz-copied = Kopiert!
quiz-back = Zurück
quiz-start-over = Neu starten
quiz-continue = Weiter
quiz-finish = Fertigstellen
`;export{e as default};