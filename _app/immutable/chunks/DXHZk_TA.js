var e=`# Made by me (RedDev)\r
\r
# Shared / Navigation\r
skip-to-main = Zum Hauptinhalt springen\r
nav-primary = Hauptnavigation\r
nav-create = Erstellen\r
nav-create-aria = VAIL-Tag erstellen\r
nav-search = Stöbern\r
nav-search-aria = Im Verzeichnis stöbern\r
nav-search-placeholder = Nach Titel oder VAIL-Tag suchen (z. B. Celeste, L0, I!*)\r
nav-a11y-aria = Anzeige- und Leseoptionen\r
nav-lang-aria = Sprache: { $name }\r
opens-new-tab = (öffnet in neuem Tab)\r
\r
# Accessibility menu\r
a11y-menu-title = Anzeige & Lesen\r
a11y-theme-label = Farbschema\r
a11y-theme-dark = Dunkel\r
a11y-theme-light = Hell\r
a11y-theme-high-contrast = Hoher Kontrast\r
a11y-scale-label = Textgröße\r
a11y-font-label = Leseschriftart\r
a11y-font-default = Standard\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Zurücksetzen\r
\r
# Language menu\r
lang-menu-title = Sprache\r
lang-search-placeholder = Sprachen suchen...\r
lang-search-aria = Oberflächensprachen durchsuchen\r
lang-empty = Keine passenden Sprachen\r
\r
# Home page\r
site-description = VAIL ist ein kurzer, leicht lesbarer Tag für Barrierefreiheit bei Spielen, Software und interaktiven Dingen.\r
home-lead = Ein kompakter Tag für Barrierefreiheit bei Spielen, Software und interaktiven Dingen. Ein VAIL-Tag zeigt dir vorab, was etwas von deinem Sehen, Hören, deiner Eingabe und deinem Sprachverständnis erwartet.\r
home-example = Beispiel:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klicke um zu sehen was das bedeutet oder\r
home-example-aria = Beispiel-VAIL-Tag { $tag } ansehen\r
home-browse-tags = Tags durchstöbern\r
home-create-own = selber erstellen\r
\r
home-demands = Anforderungen\r
pillar-vision = Sehen\r
pillar-vision-desc = Wie viel Sehen nötig ist, von blind spielbar bis zu überladenen Bildschirmen.\r
pillar-audio = Hören\r
pillar-audio-desc = Wie viel Hören nötig ist, von komplett lautlos bis zu wichtigen Soundhinweisen.\r
pillar-input = Eingabe\r
pillar-input-desc = Wie schnell oder schwer die Steuerung ist, plus unterstützte Geräte.\r
pillar-language = Sprache\r
pillar-language-desc = Wie komplex die Sprache ist und welche Sprachen enthalten sind.\r
\r
home-scale = Skala\r
tier-0-label = Nicht nötig\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Für das volle Erlebnis nicht nötig; nichts geht verloren (z. B. \`A0\` lautlos oder vollständig untertitelt, \`L0\` ohne Wörter).\r
tier-1-label = Optional\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Fügt Bedeutung, Atmosphäre oder Spielgefühl hinzu, funktioniert aber komplett ohne (z. B. Musik bei \`A1\`, Grafik bei \`V1\`).\r
tier-low-label = Gering\r
tier-low-symbol-sr = Symbol - (Bindestrich):\r
tier-low-desc = Sehr wenig nötig: große Oberfläche, ruhiges Tempo oder kurze, einfache Wörter.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Leer (kein Symbol):\r
tier-std-desc = Normale Anforderungen für alltägliche Software oder Spiele.\r
tier-heavy-label = Hoch\r
tier-heavy-symbol-sr = Symbol ! (Ausrufezeichen):\r
tier-heavy-desc = Hohe Anforderung: knappe Timer, nötige Soundhinweise, winzige Oberfläche oder komplexe Sprache.\r
tier-assisted-label = Unterstützt\r
tier-assisted-symbol-sr = Symbol * (Sternchen):\r
tier-assisted-desc = Überall anhängen, wenn eingebaute Barrierefreiheits-Optionen vorhanden sind.\r
\r
home-devices-title = Eingabegeräte-Codes\r
home-devices-note = Zusammen = UND (\`mk\`), Schrägstrich = ODER (\`m/t\`).\r
home-lang-codes-title = Sprachcodes\r
home-lang-codes-note = Sprachcodes mit 2 Buchstaben folgen der \`L\`-Stufe.\r
home-lang-code-0 = Ohne Wörter (kein Code)\r
home-lang-code-1-3 = Codes mit \`/\` verbunden (z. B. \`Len/de\`)\r
home-lang-code-4-plus = Gesamtanzahl in Klammern (z. B. \`L(12)\`)\r
\r
# Input devices\r
device-m = Maus\r
device-k = Tastatur\r
device-t = Touch\r
device-p = Stift\r
device-g = Gamepad\r
device-w = Lenkrad\r
device-w-full = Lenkrad\r
device-n = Bewegung\r
device-b = Körper\r
device-c = Kamera\r
device-v = Sprache\r
device-s = Schalter\r
device-s-full = Adaptiver Schalter\r
device-o = Sonstiges\r
device-o-full = Sonstige Eingabe\r
\r
# Tag explainer & parser\r
explainer-no-tag = Kein VAIL-Tag angegeben\r
explainer-hint-default = Füge den VAIL-Tag nach \`#\` in der URL an.\r
explainer-invalid-title = Ungültiger VAIL-Tag\r
explainer-expected-format = Erwartetes Format: V[Stufe][*]:A[Stufe][*]:I[Stufe][*][Geräte]:L[Stufe][*][Sprachen]\r
explainer-read-overview = VAIL-Übersicht lesen\r
tag-aria = VAIL-Tag { $tag }\r
\r
error-empty-tag = Leerer VAIL-Tag.\r
error-slot-count = 4 durch Doppelpunkt getrennte Teile (V:A:I:L) erwartet, { $count } gefunden.\r
error-invalid-input-tier = Eingabe (I) kann nicht 0 oder 1 verwenden; Eingabe ist immer nötig.\r
error-invalid-syntax = Mindestens ein Teil passt nicht zum VAIL-Format.\r
\r
subject = { $categoryType ->\r
    [g] Dieses Spiel\r
    [s] Diese Software\r
    [w] Diese Website\r
    [v] Dieser Dienst\r
    [e] Dieses Erlebnis\r
   *[t] Diese Sache\r
}\r
subject-mid = { $categoryType ->\r
    [g] dieses Spiel\r
    [s] diese Software\r
    [w] diese Website\r
    [v] dieser Dienst\r
    [e] dieses Erlebnis\r
   *[t] diese Sache\r
}\r
\r
desc-v-0 = { $subject } braucht überhaupt kein Sehen. Blinde Menschen können alles nutzen und mitreden.\r
desc-v-1 = { $subject } hat Grafik, die Bedeutung oder Gefühl hinzufügt, klappt aber komplett ohne Sehen.\r
desc-v-low = { $subject } braucht nur grobes Sehen, mit großen Formen, hohem Kontrast und einfacher Oberfläche.\r
desc-v-std = { $subject } nutzt normales Sehen für übliche Menüs, Texte und Hinweise.\r
desc-v-heavy = { $subject } stellt hohe visuelle Anforderungen, z. B. durch winzige UI, reine Farbcodes oder überladene Bildschirme.\r
\r
desc-a-0 = { $subject } braucht überhaupt keinen Ton. Gehörlose Menschen können alles nutzen und mitreden.\r
desc-a-1 = { $subject } hat Ton, der Bedeutung oder Gefühl hinzufügt, klappt aber komplett ohne Ton.\r
desc-a-low = { $subject } braucht nur grobe akustische Wahrnehmung.\r
desc-a-std = { $subject } nutzt normales Hören für übliche Sprache und Soundhinweise.\r
desc-a-heavy = { $subject } braucht gutes Hören, z. B. für Rhythmus oder das Hören der Richtung.\r
\r
desc-i-low = { $subject } nutzt ruhige, einfache Aktionen ohne Zeitdruck.\r
desc-i-std = { $subject } nutzt normales Tempo und alltägliche Steuerung.\r
desc-i-heavy = { $subject } braucht schnelle Reaktionen, knappe Timer oder anspruchsvolle Steuerung.\r
\r
desc-l-0 = { $subject } enthält nirgendwo Wörter.\r
desc-l-1 = { $subject } enthält Wörter, klappt aber allein über Symbole und Bilder.\r
desc-l-low = { $subject } nutzt nur einfache Wörter, kurze Beschriftungen und klare Hinweise.\r
desc-l-std = { $subject } nutzt normale Sprache für übliche Menüs und Dialoge.\r
desc-l-heavy = { $subject } nutzt komplexe Sprache, z. B. lange Texte, Wortspiele oder schnelles Sprechen.\r
\r
assisted-v = Bietet Sehhilfen wie Optionen für Farbenblindheit oder anpassbare Oberfläche.\r
assisted-a = Bietet Tonhilfen wie Untertitel oder getrennte Lautstärkeregler.\r
assisted-i = Bietet Steuerungshilfen wie frei belegbare Tasten oder Hilfsfunktionen.\r
assisted-l = Bietet Sprachhilfen wie legastheniefreundliche Schriften oder Leichte Sprache.\r
\r
extra-accepted-input = Unterstützte Eingabe: { $methods }.\r
extra-or = oder\r
extra-no-lang = Keine geschriebenen oder gesprochenen Wörter.\r
extra-lang-count = Unterstützt { $count } Sprachen.\r
extra-lang-list = Unterstützte { $count ->\r
    [one] Sprache\r
   *[other] Sprachen\r
}: { $list }.\r
\r
# Browse page\r
search-title = Im Verzeichnis stöbern - VAIL\r
search-empty-title = Keine passenden Einträge gefunden\r
search-empty-body = Nicht gefunden, wonach du suchst?\r
search-empty-cta = Selbst hinzufügen\r
search-inspect-tag = VAIL-Tag ansehen\r
search-pagination = Seitennavigation\r
search-prev = Zurück\r
search-next = Weiter\r
search-page-of = Seite { $current } von { $total }\r
search-status = Zeige { $shown } von { $total } { $total ->\r
    [one] Eintrag\r
   *[other] Einträgen\r
}, Seite { $current } von { $totalPages }.\r
search-status-empty = Keine passenden Einträge gefunden.\r
\r
# Quiz page\r
quiz-title = VAIL-Tag erstellen - VAIL\r
quiz-step-status = Schritt { $current } von { $total }\r
quiz-cat-heading = Worum geht es?\r
quiz-cat-game = Spiel\r
quiz-cat-game-desc = Videospiel oder interaktives Spiel\r
quiz-cat-software = Software\r
quiz-cat-software-desc = App, Werkzeug oder Programm\r
quiz-cat-website = Website\r
quiz-cat-website-desc = Webseite oder Online-Shop\r
quiz-cat-service = Dienst\r
quiz-cat-service-desc = Banking, Buchung, Nahverkehr oder Support\r
quiz-cat-experience = Erlebnis\r
quiz-cat-experience-desc = VR/AR, Escape Room oder Ausstellung\r
quiz-cat-thing = Sache\r
quiz-cat-thing-desc = Gerät, Automat oder etwas anderes\r
\r
quiz-v-tier-heading = Wie viel Sehen braucht { $subject-mid }?\r
quiz-v-assisted-heading = Bietet { $subject-mid } Sehhilfen?\r
quiz-v-assisted-yes-desc = Optionen für Farbenblindheit, anpassbare Oberfläche, hoher Kontrast oder Vorlesen\r
quiz-v-assisted-no-desc = Keine eingebauten Sehhilfen\r
\r
quiz-a-tier-heading = Wie viel Hören braucht { $subject-mid }?\r
quiz-a-assisted-heading = Bietet { $subject-mid } Tonhilfen?\r
quiz-a-assisted-yes-desc = Untertitel, visuelle Tonhinweise oder getrennte Lautstärkeregler\r
quiz-a-assisted-no-desc = Keine eingebauten Tonhilfen\r
\r
quiz-i-tier-heading = Wie anspruchsvoll sind Steuerung und Tempo für { $categoryType ->\r
    [v] diesen Dienst\r
   *[other] { $subject-mid }\r
}?\r
quiz-i-tier-note = Eingabe ist immer nötig, daher fallen \`0\` und \`1\` weg.\r
quiz-i-assisted-heading = Bietet { $subject-mid } Steuerungshilfen?\r
quiz-i-assisted-yes-desc = Frei belegbare Tasten, Umschalten statt Halten, Tempo-Regler oder Hilfsfunktionen\r
quiz-i-assisted-no-desc = Keine eingebauten Steuerungshilfen\r
quiz-i-methods-heading = Welche Eingabegeräte funktionieren damit?\r
quiz-i-methods-placeholder = z. B. Maus + Tastatur, Touch\r
quiz-i-methods-group = Eingabeoption { $index }\r
quiz-i-methods-remove = Eingabeoption entfernen\r
quiz-i-methods-add = + Weitere Eingabeoption hinzufügen\r
\r
quiz-l-tier-heading = Wie komplex ist die Sprache { $categoryType ->\r
    [g] in diesem Spiel\r
    [s] in dieser Software\r
    [w] auf dieser Website\r
    [v] in diesem Dienst\r
    [e] in diesem Erlebnis\r
   *[t] in dieser Sache\r
}?\r
quiz-l-assisted-heading = Bietet { $subject-mid } Sprachhilfen?\r
quiz-l-assisted-yes-desc = Legastheniefreundliche Schriften, Leichte Sprache oder Wort-Erklärungen\r
quiz-l-assisted-no-desc = Keine eingebauten Sprachhilfen\r
quiz-l-count-heading = Wie viele Sprachen hat { $subject-mid }?\r
quiz-l-count-aria = Anzahl unterstützter Sprachen\r
quiz-l-count-error = Gib eine ganze Zahl ab 1 ein.\r
quiz-l-count-note = Wird als \`({ $count })\` geschrieben.\r
quiz-l-codes-heading = Welche { $count ->\r
    [one] Sprache hat\r
   *[other] Sprachen hat\r
} { $subject-mid }?\r
quiz-l-search-placeholder = Sprachen suchen (z. B. Deutsch, ja, Spanisch)\r
quiz-l-search-aria = Sprachen durchsuchen\r
quiz-l-selected-count = { $selected } / { $total } ausgewählt\r
quiz-l-empty = Keine Sprachen passen zu „{ $query }“.\r
\r
quiz-yes = Ja\r
quiz-no = Nein\r
quiz-result-heading = Dein VAIL-Tag ist fertig\r
quiz-open-explainer = Im Erklärer öffnen\r
quiz-snippet-url = Erklärer-Link\r
quiz-snippet-tag = Nur der Tag\r
quiz-copy = Kopieren\r
quiz-copied = Kopiert!\r
quiz-back = Zurück\r
quiz-start-over = Neu starten\r
quiz-continue = Weiter\r
quiz-finish = Fertigstellen\r
quiz-add-to-registry = Zum Verzeichnis hinzufügen\r
\r
# Registry item & trait pages\r
item-meta-desc = VAIL-Tag für Barrierefreiheit von { $title } ({ $category }): { $vail }.\r
item-edit-entry = Auf GitHub bearbeiten\r
item-like-this-g = Ähnliche Spiele\r
item-like-this-s = Ähnliche Software\r
item-like-this-w = Ähnliche Websites\r
item-like-this-v = Ähnliche Dienste\r
item-like-this-e = Ähnliche Erlebnisse\r
item-like-this-t = Ähnliche Dinge\r
\r
trait-across-categories = Über alle Kategorien ({ $count })\r
trait-no-vision = Kein Sehen nötig\r
trait-optional-vision = Sehen optional\r
trait-low-vision = Wenig Sehen nötig\r
trait-assisted-vision = Sehhilfen\r
trait-heavy-vision = Viel Sehen nötig\r
trait-no-audio = Kein Hören nötig\r
trait-optional-audio = Hören optional\r
trait-low-audio = Wenig Hören nötig\r
trait-assisted-audio = Tonhilfen\r
trait-heavy-audio = Viel Hören nötig\r
trait-low-input = Einfache Steuerung\r
trait-assisted-input = Steuerungshilfen\r
trait-heavy-input = Anspruchsvolle Steuerung\r
trait-no-language = Ohne Sprache\r
trait-optional-language = Sprache optional\r
trait-low-language = Einfache Sprache\r
trait-assisted-language = Sprachhilfen\r
trait-heavy-language = Komplexe Sprache\r
\r
# Submit page\r
submit-title = Zum Verzeichnis hinzufügen\r
submit-lead = Füge eine Zeile zu registry.csv auf GitHub hinzu und öffne einen Pull Request.\r
submit-open-github = registry.csv auf GitHub bearbeiten\r
`;export{e as default};