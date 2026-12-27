var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Vai al contenuto principale\r
nav-primary = Navigazione principale\r
nav-create = Crea\r
nav-create-aria = Crea tag VAIL\r
nav-search = Sfoglia\r
nav-search-aria = Sfoglia il registro\r
nav-search-placeholder = Cerca per titolo o tag VAIL (es. Celeste, L0, I!*)\r
nav-a11y-aria = Opzioni di visualizzazione e lettura\r
nav-lang-aria = Lingua: { $name }\r
opens-new-tab = (si apre in una nuova scheda)\r
\r
# Accessibility menu\r
a11y-menu-title = Visualizzazione e lettura\r
a11y-theme-label = Tema\r
a11y-theme-dark = Scuro\r
a11y-theme-light = Chiaro\r
a11y-theme-high-contrast = Alto contrasto\r
a11y-scale-label = Dimensione testo\r
a11y-font-label = Carattere di lettura\r
a11y-font-default = Predefinito\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Ripristina predefiniti\r
\r
# Language menu\r
lang-menu-title = Lingua\r
lang-search-placeholder = Cerca lingue...\r
lang-search-aria = Cerca lingue dell'interfaccia\r
lang-empty = Nessuna lingua corrispondente\r
\r
# Home page\r
site-description = VAIL è un tag di accessibilità corto e facile da leggere per giochi, software e cose interattive.\r
home-lead = Un tag di accessibilità corto per giochi, software e cose interattive. Un tag VAIL mostra cosa richiede qualcosa alla tua vista, al tuo udito, ai comandi fisici e alla lingua.\r
home-example = Esempio:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = clicca per vedere cosa significa o\r
home-example-aria = Esamina il tag VAIL di esempio { $tag }\r
home-browse-tags = sfoglia i tag\r
home-create-own = crea il tuo\r
\r
home-demands = Requisiti\r
pillar-vision = Vista\r
pillar-vision-desc = Quanta vista serve, dal giocabile da ciechi a schermate molto dense.\r
pillar-audio = Udito\r
pillar-audio-desc = Quanto udito serve, dall'uso senza audio ai segnali sonori essenziali.\r
pillar-input = Comandi\r
pillar-input-desc = Quanto sono rapidi o complessi i comandi, più i dispositivi supportati.\r
pillar-language = Lingua\r
pillar-language-desc = Quanto è complessa la lingua e quali lingue sono incluse.\r
\r
home-scale = Scala\r
tier-0-label = Non necessario\r
tier-0-symbol-sr = Simbolo 0:\r
tier-0-desc = Non serve per l'esperienza completa; non si perde nulla senza (es. \`A0\` silenzioso o interamente sottotitolato, \`L0\` senza parole).\r
tier-1-label = Opzionale\r
tier-1-symbol-sr = Simbolo 1:\r
tier-1-desc = Aggiunge significato, atmosfera o sensazioni, ma funziona del tutto senza (es. musica in \`A1\`, grafica in \`V1\`).\r
tier-low-label = Basso\r
tier-low-symbol-sr = Simbolo - (trattino):\r
tier-low-desc = Richiesta molto leggera: interfaccia grande, ritmo calmo o testi brevi e semplici.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Vuoto (nessun simbolo):\r
tier-std-desc = Aspettative normali di tutti i giorni per software o giochi.\r
tier-heavy-label = Alto\r
tier-heavy-symbol-sr = Simbolo ! (punto esclamativo):\r
tier-heavy-desc = Richiesta elevata: timer rigidi, segnali sonori obbligatori, interfaccia minuscola o lingua complessa.\r
tier-assisted-label = Assistito\r
tier-assisted-symbol-sr = Simbolo * (asterisco):\r
tier-assisted-desc = Aggiungilo a qualsiasi livello quando sono incluse opzioni di accessibilità integrate.\r
\r
home-devices-title = Codici dei dispositivi di input\r
home-devices-note = Insieme = E (\`mk\`), barra = O (\`m/t\`).\r
home-lang-codes-title = Codici lingua\r
home-lang-codes-note = I codici lingua di due lettere seguono il livello \`L\`.\r
home-lang-code-0 = Nessuna parola (nessun codice)\r
home-lang-code-1-3 = Codici uniti con \`/\` (es. \`Len/de\`)\r
home-lang-code-4-plus = Numero totale tra parentesi (es. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mouse\r
device-k = Tastiera\r
device-t = Touch\r
device-p = Penna\r
device-g = Gamepad\r
device-w = Volante\r
device-w-full = Volante da corsa\r
device-n = Movimento\r
device-b = Corpo\r
device-c = Fotocamera\r
device-v = Voce\r
device-s = Pulsante\r
device-s-full = Pulsante adattivo\r
device-o = Altro\r
device-o-full = Altro input\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nessun tag VAIL indicato\r
explainer-hint-default = Inserisci il tag VAIL dopo \`#\` nell'URL.\r
explainer-invalid-title = Tag VAIL non valido\r
explainer-expected-format = Formato previsto: V[livello][*]:A[livello][*]:I[livello][*][dispositivi]:L[livello][*][lingue]\r
explainer-read-overview = Leggi la panoramica di VAIL\r
tag-aria = Tag VAIL { $tag }\r
\r
error-empty-tag = Tag VAIL vuoto.\r
error-slot-count = Previste 4 parti separate da due punti (V:A:I:L), trovate { $count }.\r
error-invalid-input-tier = Input (I) non può usare 0 o 1; un input è sempre necessario.\r
error-invalid-syntax = Una o più parti non corrispondono al formato VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Questo gioco\r
    [s] Questo software\r
    [w] Questo sito web\r
    [v] Questo servizio\r
    [e] Questa esperienza\r
   *[t] Questa cosa\r
}\r
subject-mid = { $categoryType ->\r
    [g] questo gioco\r
    [s] questo software\r
    [w] questo sito web\r
    [v] questo servizio\r
    [e] questa esperienza\r
   *[t] questa cosa\r
}\r
\r
desc-v-0 = { $subject } non richiede affatto la vista. Le persone cieche possono usare e commentare tutto.\r
desc-v-1 = { $subject } ha elementi visivi che aggiungono significato o atmosfera, ma funziona del tutto senza vedere.\r
desc-v-low = { $subject } richiede solo una vista di base, con forme grandi, alto contrasto e interfaccia semplice.\r
desc-v-std = { $subject } usa una vista normale per menu, testi e segnali visivi comuni.\r
desc-v-heavy = { $subject } ha richieste visive elevate, come interfaccia minuscola, indizi solo a colori o schermate affollate.\r
\r
desc-a-0 = { $subject } non richiede affatto l'udito. Le persone sorde possono usare e commentare tutto.\r
desc-a-1 = { $subject } ha suoni che aggiungono significato o atmosfera, ma funziona del tutto senza sentire.\r
desc-a-low = { $subject } richiede solo una percezione di base dei suoni.\r
desc-a-std = { $subject } usa un udito normale per dialoghi e segnali sonori comuni.\r
desc-a-heavy = { $subject } richiede un buon udito, ad esempio per il ritmo o per capire la direzione dei suoni.\r
\r
desc-i-low = { $subject } usa azioni calme e semplici.\r
desc-i-std = { $subject } usa una velocità normale e comandi comuni.\r
desc-i-heavy = { $subject } richiede riflessi rapidi, timer rigidi o comandi intensi.\r
\r
desc-l-0 = { $subject } non contiene parole da nessuna parte.\r
desc-l-1 = { $subject } contiene parole, ma funziona usando solo icone e immagini.\r
desc-l-low = { $subject } usa solo parole semplici, etichette brevi e indicazioni chiare.\r
desc-l-std = { $subject } usa una lingua normale per menu e dialoghi di tutti i giorni.\r
desc-l-heavy = { $subject } usa una lingua impegnativa, come testi lunghi, giochi di parole o parlato veloce.\r
\r
assisted-v = Include opzioni visive come modalità per daltonismo o interfaccia ridimensionabile.\r
assisted-a = Include opzioni audio come sottotitoli o cursori del volume separati.\r
assisted-i = Include opzioni per i comandi come tasti personalizzabili o modalità assistite.\r
assisted-l = Include opzioni linguistiche come caratteri per dislessia o linguaggio semplice.\r
\r
extra-accepted-input = Input accettati: { $methods }.\r
extra-or = o\r
extra-no-lang = Nessuna parola scritta o parlata.\r
extra-lang-count = Supporta { $count } lingue.\r
extra-lang-list = { $count ->\r
    [one] Lingua supportata\r
   *[other] Lingue supportate\r
}: { $list }.\r
\r
# Browse page\r
search-title = Sfoglia il registro - VAIL\r
search-empty-title = Nessuna voce trovata\r
search-empty-body = Non trovi quello che cerchi?\r
search-empty-cta = Aggiungilo tu\r
search-inspect-tag = Esamina tag VAIL\r
search-pagination = Paginazione\r
search-prev = Precedente\r
search-next = Successiva\r
search-page-of = Pagina { $current } di { $total }\r
search-status = { $shown } di { $total } { $total ->\r
    [one] voce\r
   *[other] voci\r
}, pagina { $current } di { $totalPages }.\r
search-status-empty = Nessuna voce trovata.\r
\r
# Quiz page\r
quiz-title = Crea un tag VAIL - VAIL\r
quiz-step-status = Passaggio { $current } di { $total }\r
quiz-cat-heading = Di cosa si tratta?\r
quiz-cat-game = Gioco\r
quiz-cat-game-desc = Videogioco o gioco interattivo\r
quiz-cat-software = Software\r
quiz-cat-software-desc = App, strumento o programma\r
quiz-cat-website = Sito web\r
quiz-cat-website-desc = Pagina web o negozio online\r
quiz-cat-service = Servizio\r
quiz-cat-service-desc = Banca, prenotazioni, trasporti o assistenza\r
quiz-cat-experience = Esperienza\r
quiz-cat-experience-desc = VR/AR, escape room o museo\r
quiz-cat-thing = Cosa\r
quiz-cat-thing-desc = Dispositivo, biglietteria automatica o altro\r
\r
quiz-v-tier-heading = Quanta vista richiede { $subject-mid }?\r
quiz-v-assisted-heading = { $subject } include opzioni visive?\r
quiz-v-assisted-yes-desc = Modalità per daltonismo, interfaccia ridimensionabile, alto contrasto o lettura dello schermo\r
quiz-v-assisted-no-desc = Nessuna opzione visiva integrata\r
\r
quiz-a-tier-heading = Quanto udito richiede { $subject-mid }?\r
quiz-a-assisted-heading = { $subject } include opzioni audio?\r
quiz-a-assisted-yes-desc = Sottotitoli, segnali visivi per i suoni o volumi separati\r
quiz-a-assisted-no-desc = Nessuna opzione audio integrata\r
\r
quiz-i-tier-heading = Quanto sono impegnativi i comandi e il ritmo per { $subject-mid }?\r
quiz-i-tier-note = L'input è sempre necessario, quindi \`0\` e \`1\` non si applicano.\r
quiz-i-assisted-heading = { $subject } include opzioni per i comandi?\r
quiz-i-assisted-yes-desc = Tasti personalizzabili, attiva/disattiva invece di tenere premuto, regolazione velocità o aiuti\r
quiz-i-assisted-no-desc = Nessuna opzione integrata per i comandi\r
quiz-i-methods-heading = Quali dispositivi di input funzionano?\r
quiz-i-methods-placeholder = es. Mouse + Tastiera, Touch\r
quiz-i-methods-group = Opzione di input { $index }\r
quiz-i-methods-remove = Rimuovi opzione di input\r
quiz-i-methods-add = + Aggiungi un'altra opzione di input\r
\r
quiz-l-tier-heading = Quanto è complessa la lingua in { $subject-mid }?\r
quiz-l-assisted-heading = { $subject } include opzioni linguistiche?\r
quiz-l-assisted-yes-desc = Caratteri per dislessia, linguaggio semplice o guide alle parole\r
quiz-l-assisted-no-desc = Nessuna opzione linguistica integrata\r
quiz-l-count-heading = Quante lingue ha { $subject-mid }?\r
quiz-l-count-aria = Numero di lingue supportate\r
quiz-l-count-error = Inserisci un numero intero da 1 in su.\r
quiz-l-count-note = Scritto come \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Quale lingua\r
   *[other] Quali lingue\r
} ha { $subject-mid }?\r
quiz-l-search-placeholder = Cerca lingue (es. Italiano, ja, Spagnolo)\r
quiz-l-search-aria = Cerca lingue\r
quiz-l-selected-count = { $selected } / { $total } { $selected ->\r
    [one] selezionata\r
   *[other] selezionate\r
}\r
quiz-l-empty = Nessuna lingua corrisponde a "{ $query }".\r
\r
quiz-yes = Sì\r
quiz-no = No\r
quiz-result-heading = Il tuo tag VAIL è pronto\r
quiz-open-explainer = Apri nello strumento di spiegazione\r
quiz-snippet-url = Link di spiegazione\r
quiz-snippet-tag = Tag semplice\r
quiz-copy = Copia\r
quiz-copied = Copiato!\r
quiz-back = Indietro\r
quiz-start-over = Ricomincia\r
quiz-continue = Continua\r
quiz-finish = Fine\r
quiz-add-to-registry = Aggiungi al registro\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) tag di accessibilità VAIL: { $vail }.\r
item-edit-entry = Modifica su GitHub\r
item-like-this-g = Giochi simili\r
item-like-this-s = Software simili\r
item-like-this-w = Siti web simili\r
item-like-this-v = Servizi simili\r
item-like-this-e = Esperienze simili\r
item-like-this-t = Cose simili\r
\r
trait-across-categories = In tutte le categorie ({ $count })\r
trait-no-vision = Vista non necessaria\r
trait-optional-vision = Vista opzionale\r
trait-low-vision = Vista di base\r
trait-assisted-vision = Opzioni visive\r
trait-heavy-vision = Richieste visive elevate\r
trait-no-audio = Udito non necessario\r
trait-optional-audio = Udito opzionale\r
trait-low-audio = Poco audio richiesto\r
trait-assisted-audio = Opzioni audio\r
trait-heavy-audio = Buon udito richiesto\r
trait-low-input = Comandi semplici\r
trait-assisted-input = Opzioni per i comandi\r
trait-heavy-input = Comandi impegnativi\r
trait-no-language = Senza lingua\r
trait-optional-language = Lingua opzionale\r
trait-low-language = Lingua semplice\r
trait-assisted-language = Opzioni linguistiche\r
trait-heavy-language = Lingua impegnativa\r
\r
# Submit page\r
submit-title = Aggiungi al registro\r
submit-lead = Aggiungi una riga a registry.csv su GitHub e apri una pull request.\r
submit-open-github = Modifica registry.csv su GitHub\r
`;export{e as default};