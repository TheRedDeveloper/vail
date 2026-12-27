# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Vai al contenuto principale
nav-primary = Navigazione principale
nav-create = Crea
nav-create-aria = Crea tag VAIL
nav-search = Sfoglia
nav-search-aria = Sfoglia il registro
nav-search-placeholder = Cerca per titolo o tag VAIL (es. Celeste, L0, I!*)
nav-a11y-aria = Opzioni di visualizzazione e lettura
nav-lang-aria = Lingua: { $name }
opens-new-tab = (si apre in una nuova scheda)

# Accessibility menu
a11y-menu-title = Visualizzazione e lettura
a11y-theme-label = Tema
a11y-theme-dark = Scuro
a11y-theme-light = Chiaro
a11y-theme-high-contrast = Alto contrasto
a11y-scale-label = Dimensione testo
a11y-font-label = Carattere di lettura
a11y-font-default = Predefinito
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Ripristina predefiniti

# Language menu
lang-menu-title = Lingua
lang-search-placeholder = Cerca lingue...
lang-search-aria = Cerca lingue dell'interfaccia
lang-empty = Nessuna lingua corrispondente

# Home page
site-description = VAIL è un tag di accessibilità corto e facile da leggere per giochi, software e cose interattive.
home-lead = Un tag di accessibilità corto per giochi, software e cose interattive. Un tag VAIL mostra cosa richiede qualcosa alla tua vista, al tuo udito, ai comandi fisici e alla lingua.
home-example = Esempio:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = clicca per vedere cosa significa o
home-example-aria = Esamina il tag VAIL di esempio { $tag }
home-browse-tags = sfoglia i tag
home-create-own = crea il tuo

home-demands = Requisiti
pillar-vision = Vista
pillar-vision-desc = Quanta vista serve, dal giocabile da ciechi a schermate molto dense.
pillar-audio = Udito
pillar-audio-desc = Quanto udito serve, dall'uso senza audio ai segnali sonori essenziali.
pillar-input = Comandi
pillar-input-desc = Quanto sono rapidi o complessi i comandi, più i dispositivi supportati.
pillar-language = Lingua
pillar-language-desc = Quanto è complessa la lingua e quali lingue sono incluse.

home-scale = Scala
tier-0-label = Non necessario
tier-0-symbol-sr = Simbolo 0:
tier-0-desc = Non serve per l'esperienza completa; non si perde nulla senza (es. `A0` silenzioso o interamente sottotitolato, `L0` senza parole).
tier-1-label = Opzionale
tier-1-symbol-sr = Simbolo 1:
tier-1-desc = Aggiunge significato, atmosfera o sensazioni, ma funziona del tutto senza (es. musica in `A1`, grafica in `V1`).
tier-low-label = Basso
tier-low-symbol-sr = Simbolo - (trattino):
tier-low-desc = Richiesta molto leggera: interfaccia grande, ritmo calmo o testi brevi e semplici.
tier-std-label = Standard
tier-std-symbol-sr = Vuoto (nessun simbolo):
tier-std-desc = Aspettative normali di tutti i giorni per software o giochi.
tier-heavy-label = Alto
tier-heavy-symbol-sr = Simbolo ! (punto esclamativo):
tier-heavy-desc = Richiesta elevata: timer rigidi, segnali sonori obbligatori, interfaccia minuscola o lingua complessa.
tier-assisted-label = Assistito
tier-assisted-symbol-sr = Simbolo * (asterisco):
tier-assisted-desc = Aggiungilo a qualsiasi livello quando sono incluse opzioni di accessibilità integrate.

home-devices-title = Codici dei dispositivi di input
home-devices-note = Insieme = E (`mk`), barra = O (`m/t`).
home-lang-codes-title = Codici lingua
home-lang-codes-note = I codici lingua di due lettere seguono il livello `L`.
home-lang-code-0 = Nessuna parola (nessun codice)
home-lang-code-1-3 = Codici uniti con `/` (es. `Len/de`)
home-lang-code-4-plus = Numero totale tra parentesi (es. `L(12)`)

# Input devices
device-m = Mouse
device-k = Tastiera
device-t = Touch
device-p = Penna
device-g = Gamepad
device-w = Volante
device-w-full = Volante da corsa
device-n = Movimento
device-b = Corpo
device-c = Fotocamera
device-v = Voce
device-s = Pulsante
device-s-full = Pulsante adattivo
device-o = Altro
device-o-full = Altro input

# Tag explainer & parser
explainer-no-tag = Nessun tag VAIL indicato
explainer-hint-default = Inserisci il tag VAIL dopo `#` nell'URL.
explainer-invalid-title = Tag VAIL non valido
explainer-expected-format = Formato previsto: V[livello][*]:A[livello][*]:I[livello][*][dispositivi]:L[livello][*][lingue]
explainer-read-overview = Leggi la panoramica di VAIL
tag-aria = Tag VAIL { $tag }

error-empty-tag = Tag VAIL vuoto.
error-slot-count = Previste 4 parti separate da due punti (V:A:I:L), trovate { $count }.
error-invalid-input-tier = Input (I) non può usare 0 o 1; un input è sempre necessario.
error-invalid-syntax = Una o più parti non corrispondono al formato VAIL.

subject = { $categoryType ->
    [g] Questo gioco
    [s] Questo software
    [w] Questo sito web
    [v] Questo servizio
    [e] Questa esperienza
   *[t] Questa cosa
}
subject-mid = { $categoryType ->
    [g] questo gioco
    [s] questo software
    [w] questo sito web
    [v] questo servizio
    [e] questa esperienza
   *[t] questa cosa
}

desc-v-0 = { $subject } non richiede affatto la vista. Le persone cieche possono usare e commentare tutto.
desc-v-1 = { $subject } ha elementi visivi che aggiungono significato o atmosfera, ma funziona del tutto senza vedere.
desc-v-low = { $subject } richiede solo una vista di base, con forme grandi, alto contrasto e interfaccia semplice.
desc-v-std = { $subject } usa una vista normale per menu, testi e segnali visivi comuni.
desc-v-heavy = { $subject } ha richieste visive elevate, come interfaccia minuscola, indizi solo a colori o schermate affollate.

desc-a-0 = { $subject } non richiede affatto l'udito. Le persone sorde possono usare e commentare tutto.
desc-a-1 = { $subject } ha suoni che aggiungono significato o atmosfera, ma funziona del tutto senza sentire.
desc-a-low = { $subject } richiede solo una percezione di base dei suoni.
desc-a-std = { $subject } usa un udito normale per dialoghi e segnali sonori comuni.
desc-a-heavy = { $subject } richiede un buon udito, ad esempio per il ritmo o per capire la direzione dei suoni.

desc-i-low = { $subject } usa azioni calme e semplici.
desc-i-std = { $subject } usa una velocità normale e comandi comuni.
desc-i-heavy = { $subject } richiede riflessi rapidi, timer rigidi o comandi intensi.

desc-l-0 = { $subject } non contiene parole da nessuna parte.
desc-l-1 = { $subject } contiene parole, ma funziona usando solo icone e immagini.
desc-l-low = { $subject } usa solo parole semplici, etichette brevi e indicazioni chiare.
desc-l-std = { $subject } usa una lingua normale per menu e dialoghi di tutti i giorni.
desc-l-heavy = { $subject } usa una lingua impegnativa, come testi lunghi, giochi di parole o parlato veloce.

assisted-v = Include opzioni visive come modalità per daltonismo o interfaccia ridimensionabile.
assisted-a = Include opzioni audio come sottotitoli o cursori del volume separati.
assisted-i = Include opzioni per i comandi come tasti personalizzabili o modalità assistite.
assisted-l = Include opzioni linguistiche come caratteri per dislessia o linguaggio semplice.

extra-accepted-input = Input accettati: { $methods }.
extra-or = o
extra-no-lang = Nessuna parola scritta o parlata.
extra-lang-count = Supporta { $count } lingue.
extra-lang-list = { $count ->
    [one] Lingua supportata
   *[other] Lingue supportate
}: { $list }.

# Browse page
search-title = Sfoglia il registro - VAIL
search-empty-title = Nessuna voce trovata
search-empty-body = Non trovi quello che cerchi?
search-empty-cta = Aggiungilo tu
search-inspect-tag = Esamina tag VAIL
search-pagination = Paginazione
search-prev = Precedente
search-next = Successiva
search-page-of = Pagina { $current } di { $total }
search-status = { $shown } di { $total } { $total ->
    [one] voce
   *[other] voci
}, pagina { $current } di { $totalPages }.
search-status-empty = Nessuna voce trovata.

# Quiz page
quiz-title = Crea un tag VAIL - VAIL
quiz-step-status = Passaggio { $current } di { $total }
quiz-cat-heading = Di cosa si tratta?
quiz-cat-game = Gioco
quiz-cat-game-desc = Videogioco o gioco interattivo
quiz-cat-software = Software
quiz-cat-software-desc = App, strumento o programma
quiz-cat-website = Sito web
quiz-cat-website-desc = Pagina web o negozio online
quiz-cat-service = Servizio
quiz-cat-service-desc = Banca, prenotazioni, trasporti o assistenza
quiz-cat-experience = Esperienza
quiz-cat-experience-desc = VR/AR, escape room o museo
quiz-cat-thing = Cosa
quiz-cat-thing-desc = Dispositivo, biglietteria automatica o altro

quiz-v-tier-heading = Quanta vista richiede { $subject-mid }?
quiz-v-assisted-heading = { $subject } include opzioni visive?
quiz-v-assisted-yes-desc = Modalità per daltonismo, interfaccia ridimensionabile, alto contrasto o lettura dello schermo
quiz-v-assisted-no-desc = Nessuna opzione visiva integrata

quiz-a-tier-heading = Quanto udito richiede { $subject-mid }?
quiz-a-assisted-heading = { $subject } include opzioni audio?
quiz-a-assisted-yes-desc = Sottotitoli, segnali visivi per i suoni o volumi separati
quiz-a-assisted-no-desc = Nessuna opzione audio integrata

quiz-i-tier-heading = Quanto sono impegnativi i comandi e il ritmo per { $subject-mid }?
quiz-i-tier-note = L'input è sempre necessario, quindi `0` e `1` non si applicano.
quiz-i-assisted-heading = { $subject } include opzioni per i comandi?
quiz-i-assisted-yes-desc = Tasti personalizzabili, attiva/disattiva invece di tenere premuto, regolazione velocità o aiuti
quiz-i-assisted-no-desc = Nessuna opzione integrata per i comandi
quiz-i-methods-heading = Quali dispositivi di input funzionano?
quiz-i-methods-placeholder = es. Mouse + Tastiera, Touch
quiz-i-methods-group = Opzione di input { $index }
quiz-i-methods-remove = Rimuovi opzione di input
quiz-i-methods-add = + Aggiungi un'altra opzione di input

quiz-l-tier-heading = Quanto è complessa la lingua in { $subject-mid }?
quiz-l-assisted-heading = { $subject } include opzioni linguistiche?
quiz-l-assisted-yes-desc = Caratteri per dislessia, linguaggio semplice o guide alle parole
quiz-l-assisted-no-desc = Nessuna opzione linguistica integrata
quiz-l-count-heading = Quante lingue ha { $subject-mid }?
quiz-l-count-aria = Numero di lingue supportate
quiz-l-count-error = Inserisci un numero intero da 1 in su.
quiz-l-count-note = Scritto come `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Quale lingua
   *[other] Quali lingue
} ha { $subject-mid }?
quiz-l-search-placeholder = Cerca lingue (es. Italiano, ja, Spagnolo)
quiz-l-search-aria = Cerca lingue
quiz-l-selected-count = { $selected } / { $total } { $selected ->
    [one] selezionata
   *[other] selezionate
}
quiz-l-empty = Nessuna lingua corrisponde a "{ $query }".

quiz-yes = Sì
quiz-no = No
quiz-result-heading = Il tuo tag VAIL è pronto
quiz-open-explainer = Apri nello strumento di spiegazione
quiz-snippet-url = Link di spiegazione
quiz-snippet-tag = Tag semplice
quiz-copy = Copia
quiz-copied = Copiato!
quiz-back = Indietro
quiz-start-over = Ricomincia
quiz-continue = Continua
quiz-finish = Fine
quiz-add-to-registry = Aggiungi al registro

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) tag di accessibilità VAIL: { $vail }.
item-edit-entry = Modifica su GitHub
item-like-this-g = Giochi simili
item-like-this-s = Software simili
item-like-this-w = Siti web simili
item-like-this-v = Servizi simili
item-like-this-e = Esperienze simili
item-like-this-t = Cose simili

trait-across-categories = In tutte le categorie ({ $count })
trait-no-vision = Vista non necessaria
trait-optional-vision = Vista opzionale
trait-low-vision = Vista di base
trait-assisted-vision = Opzioni visive
trait-heavy-vision = Richieste visive elevate
trait-no-audio = Udito non necessario
trait-optional-audio = Udito opzionale
trait-low-audio = Poco audio richiesto
trait-assisted-audio = Opzioni audio
trait-heavy-audio = Buon udito richiesto
trait-low-input = Comandi semplici
trait-assisted-input = Opzioni per i comandi
trait-heavy-input = Comandi impegnativi
trait-no-language = Senza lingua
trait-optional-language = Lingua opzionale
trait-low-language = Lingua semplice
trait-assisted-language = Opzioni linguistiche
trait-heavy-language = Lingua impegnativa

# Submit page
submit-title = Aggiungi al registro
submit-lead = Aggiungi una riga a registry.csv su GitHub e apri una pull request.
submit-open-github = Modifica registry.csv su GitHub
