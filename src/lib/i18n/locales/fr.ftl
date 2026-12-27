# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Aller au contenu principal
nav-primary = Navigation principale
nav-create = Créer
nav-create-aria = Créer un tag VAIL
nav-search = Parcourir
nav-search-aria = Parcourir le répertoire
nav-search-placeholder = Chercher par titre ou tag VAIL (ex. Celeste, L0, I!*)
nav-a11y-aria = Options d'affichage et de lecture
nav-lang-aria = Langue : { $name }
opens-new-tab = (ouvre un nouvel onglet)

# Accessibility menu
a11y-menu-title = Affichage et lecture
a11y-theme-label = Thème
a11y-theme-dark = Sombre
a11y-theme-light = Clair
a11y-theme-high-contrast = Contraste élevé
a11y-scale-label = Taille du texte
a11y-font-label = Police de lecture
a11y-font-default = Par défaut
a11y-font-hyperlegible = Hyperlisible
a11y-reset = Réinitialiser

# Language menu
lang-menu-title = Langue
lang-search-placeholder = Chercher une langue...
lang-search-aria = Chercher parmi les langues de l'interface
lang-empty = Aucune langue correspondante

# Home page
site-description = VAIL est un tag d'accessibilité court et facile à lire pour les jeux, logiciels et choses interactives.
home-lead = Un tag d'accessibilité court pour les jeux, logiciels et choses interactives. Un tag VAIL montre ce que quelque chose demande en vue, en ouïe, en contrôles et en langue.
home-example = Exemple :
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = clique pour voir ce que ça veut dire ou
home-example-aria = Inspecter le tag VAIL d'exemple { $tag }
home-browse-tags = parcours les tags
home-create-own = crée le tien

home-demands = Critères
pillar-vision = Vue
pillar-vision-desc = Quel niveau de vue est nécessaire, du jouable à l'aveugle aux visuels chargés.
pillar-audio = Son
pillar-audio-desc = Quel niveau d'audition est nécessaire, du sans-son aux indices sonores.
pillar-input = Contrôles
pillar-input-desc = À quel point les contrôles sont rapides ou complexes, plus les appareils compatibles.
pillar-language = Langue
pillar-language-desc = À quel point la langue est complexe et quelles langues sont incluses.

home-scale = Échelle
tier-0-label = Non nécessaire
tier-0-symbol-sr = Symbole 0 :
tier-0-desc = Pas nécessaire pour l'expérience complète ; rien n'est perdu sans (ex. `A0` silencieux ou entièrement sous-titré, `L0` sans mots).
tier-1-label = Optionnel
tier-1-symbol-sr = Symbole 1 :
tier-1-desc = Ajoute du sens, de l'ambiance ou du ressenti, mais fonctionne entièrement sans (ex. musique en `A1`, visuels en `V1`).
tier-low-label = Faible
tier-low-symbol-sr = Symbole - (tiret) :
tier-low-desc = Besoin très léger : grande interface, rythme calme ou libellés courts et simples.
tier-std-label = Standard
tier-std-symbol-sr = Vide (aucun symbole) :
tier-std-desc = Attentes habituelles du quotidien pour un logiciel ou un jeu.
tier-heavy-label = Élevé
tier-heavy-symbol-sr = Symbole ! (point d'exclamation) :
tier-heavy-desc = Forte demande : chronos stricts, indices sonores obligatoires, interface minuscule ou langue exigeante.
tier-assisted-label = Assisté
tier-assisted-symbol-sr = Symbole * (astérisque) :
tier-assisted-desc = À ajouter à n'importe quel niveau quand des options d'aide intégrées sont incluses.

home-devices-title = Codes des périphériques d'entrée
home-devices-note = Ensemble = ET (`mk`), barre oblique = OU (`m/t`).
home-lang-codes-title = Codes de langue
home-lang-codes-note = Les codes de langue à deux lettres suivent le niveau `L`.
home-lang-code-0 = Aucun mot (pas de code)
home-lang-code-1-3 = Codes reliés par `/` (ex. `Len/de`)
home-lang-code-4-plus = Nombre total entre parenthèses (ex. `L(12)`)

# Input devices
device-m = Souris
device-k = Clavier
device-t = Tactile
device-p = Stylet
device-g = Manette
device-w = Volant
device-w-full = Volant de course
device-n = Mouvement
device-b = Corps
device-c = Caméra
device-v = Voix
device-s = Contacteur
device-s-full = Contacteur adapté
device-o = Autre
device-o-full = Autre entrée

# Tag explainer & parser
explainer-no-tag = Aucun tag VAIL fourni
explainer-hint-default = Mets le tag VAIL après `#` dans l'URL.
explainer-invalid-title = Tag VAIL invalide
explainer-expected-format = Format attendu : V[niveau][*]:A[niveau][*]:I[niveau][*][appareils]:L[niveau][*][langues]
explainer-read-overview = Lire la présentation de VAIL
tag-aria = Tag VAIL { $tag }

error-empty-tag = Tag VAIL vide.
error-slot-count = 4 parties séparées par des deux-points (V:A:I:L) attendues, { $count } trouvées.
error-invalid-input-tier = L'entrée (I) ne peut pas utiliser 0 ou 1 ; une action est toujours nécessaire.
error-invalid-syntax = Au moins une partie ne correspond pas au format VAIL.

subject = { $categoryType ->
    [g] Ce jeu
    [s] Ce logiciel
    [w] Ce site web
    [v] Ce service
    [e] Cette expérience
   *[t] Cette chose
}
subject-mid = { $categoryType ->
    [g] ce jeu
    [s] ce logiciel
    [w] ce site web
    [v] ce service
    [e] cette expérience
   *[t] cette chose
}

desc-v-0 = { $subject } ne demande aucune vue. Les personnes aveugles peuvent tout utiliser et en parler.
desc-v-1 = { $subject } a des visuels qui ajoutent du sens ou du ressenti, mais fonctionne entièrement sans voir.
desc-v-low = { $subject } ne demande qu'une vue basique, avec de grandes formes, un contraste élevé et une interface simple.
desc-v-std = { $subject } utilise une vision normale pour des menus, textes et indices visuels classiques.
desc-v-heavy = { $subject } demande beaucoup à la vue, comme une interface minuscule, des codes couleur seuls ou des écrans chargés.

desc-a-0 = { $subject } ne demande aucun son. Les personnes sourdes peuvent tout utiliser et en parler.
desc-a-1 = { $subject } a du son qui ajoute du sens ou du ressenti, mais fonctionne entièrement sans entendre.
desc-a-low = { $subject } ne demande qu'une écoute basique.
desc-a-std = { $subject } utilise une audition normale pour des dialogues et indices sonores classiques.
desc-a-heavy = { $subject } demande une bonne audition, par exemple pour le rythme ou pour repérer la direction d'un bruit.

desc-i-low = { $subject } utilise des actions calmes et simples.
desc-i-std = { $subject } utilise une vitesse normale et des contrôles courants.
desc-i-heavy = { $subject } demande des réflexes rapides, des chronos stricts ou des contrôles intenses.

desc-l-0 = { $subject } ne contient aucun mot.
desc-l-1 = { $subject } contient des mots, mais fonctionne uniquement avec des icônes et des images.
desc-l-low = { $subject } utilise seulement des mots simples, des libellés courts et des indications claires.
desc-l-std = { $subject } utilise une langue normale pour des menus et dialogues courants.
desc-l-heavy = { $subject } utilise une langue exigeante, comme de longs textes, des jeux de mots ou un débit rapide.

assisted-v = Inclut des options visuelles comme des modes pour daltoniens ou une interface redimensionnable.
assisted-a = Inclut des options sonores comme des sous-titres ou des réglages de volume séparés.
assisted-i = Inclut des options de contrôle comme des touches personnalisables ou des aides.
assisted-l = Inclut des options de langue comme des polices adaptées à la dyslexie ou un langage simple.

extra-accepted-input = Entrées acceptées : { $methods }.
extra-or = ou
extra-no-lang = Aucun mot écrit ou parlé.
extra-lang-count = Prend en charge { $count } langues.
extra-lang-list = { $count ->
    [one] Langue prise en charge
   *[other] Langues prises en charge
} : { $list }.

# Browse page
search-title = Parcourir le répertoire - VAIL
search-empty-title = Aucune entrée correspondante
search-empty-body = Tu ne trouves pas ce qu'il te faut ?
search-empty-cta = Ajoute-le toi-même
search-inspect-tag = Inspecter le tag VAIL
search-pagination = Pagination
search-prev = Précédent
search-next = Suivant
search-page-of = Page { $current } sur { $total }
search-status = Affichage de { $shown } { $total ->
    [one] entrée
   *[other] entrées
} sur { $total }, page { $current } sur { $totalPages }.
search-status-empty = Aucune entrée correspondante.

# Quiz page
quiz-title = Créer un tag VAIL - VAIL
quiz-step-status = Étape { $current } sur { $total }
quiz-cat-heading = De quoi s'agit-il ?
quiz-cat-game = Jeu
quiz-cat-game-desc = Jeu vidéo ou jeu interactif
quiz-cat-software = Logiciel
quiz-cat-software-desc = Application, outil ou programme
quiz-cat-website = Site web
quiz-cat-website-desc = Page web ou boutique en ligne
quiz-cat-service = Service
quiz-cat-service-desc = Banque, réservation, transport ou assistance
quiz-cat-experience = Expérience
quiz-cat-experience-desc = VR/AR, escape game ou musée
quiz-cat-thing = Chose
quiz-cat-thing-desc = Appareil, borne de tickets ou autre chose

quiz-v-tier-heading = Quel niveau de vue faut-il pour { $subject-mid } ?
quiz-v-assisted-heading = Est-ce que { $subject-mid } inclut des options visuelles ?
quiz-v-assisted-yes-desc = Modes pour daltoniens, interface redimensionnable, contraste élevé ou lecture d'écran
quiz-v-assisted-no-desc = Aucune option visuelle intégrée

quiz-a-tier-heading = Quel niveau d'audition faut-il pour { $subject-mid } ?
quiz-a-assisted-heading = Est-ce que { $subject-mid } inclut des options sonores ?
quiz-a-assisted-yes-desc = Sous-titres, indices sonores visuels ou volumes séparés
quiz-a-assisted-no-desc = Aucune option sonore intégrée

quiz-i-tier-heading = À quel point les contrôles et le rythme sont-ils exigeants pour { $subject-mid } ?
quiz-i-tier-note = Une entrée est toujours nécessaire, donc `0` et `1` ne s'appliquent pas.
quiz-i-assisted-heading = Est-ce que { $subject-mid } inclut des options de contrôle ?
quiz-i-assisted-yes-desc = Touches personnalisables, bascule au lieu de maintenir, vitesse réglable ou aides
quiz-i-assisted-no-desc = Aucune option de contrôle intégrée
quiz-i-methods-heading = Quels périphériques d'entrée sont compatibles ?
quiz-i-methods-placeholder = ex. Souris + Clavier, Tactile
quiz-i-methods-group = Option d'entrée { $index }
quiz-i-methods-remove = Supprimer l'option d'entrée
quiz-i-methods-add = + Ajouter une autre option d'entrée

quiz-l-tier-heading = À quel point la langue est-elle complexe dans { $subject-mid } ?
quiz-l-assisted-heading = Est-ce que { $subject-mid } inclut des options de langue ?
quiz-l-assisted-yes-desc = Polices pour la dyslexie, langage simple ou guides de mots
quiz-l-assisted-no-desc = Aucune option de langue intégrée
quiz-l-count-heading = Combien de langues sont disponibles dans { $subject-mid } ?
quiz-l-count-aria = Nombre de langues prises en charge
quiz-l-count-error = Entre un nombre entier à partir de 1.
quiz-l-count-note = S'écrit `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Quelle langue est disponible
   *[other] Quelles langues sont disponibles
} dans { $subject-mid } ?
quiz-l-search-placeholder = Chercher des langues (ex. Français, ja, Espagnol)
quiz-l-search-aria = Chercher des langues
quiz-l-selected-count = { $selected } / { $total } { $selected ->
    [one] sélectionnée
   *[other] sélectionnées
}
quiz-l-empty = Aucune langue ne correspond à « { $query } ».

quiz-yes = Oui
quiz-no = Non
quiz-result-heading = Ton tag VAIL est prêt
quiz-open-explainer = Ouvrir dans l'analyseur
quiz-snippet-url = Lien de l'analyseur
quiz-snippet-tag = Tag brut
quiz-copy = Copier
quiz-copied = Copié !
quiz-back = Retour
quiz-start-over = Recommencer
quiz-continue = Continuer
quiz-finish = Terminer
quiz-add-to-registry = Ajouter au répertoire

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) — tag d'accessibilité VAIL : { $vail }.
item-edit-entry = Modifier sur GitHub
item-like-this-g = Jeux similaires
item-like-this-s = Logiciels similaires
item-like-this-w = Sites web similaires
item-like-this-v = Services similaires
item-like-this-e = Expériences similaires
item-like-this-t = Choses similaires

trait-across-categories = Toutes catégories ({ $count })
trait-no-vision = Pas besoin de la vue
trait-optional-vision = Vue optionnelle
trait-low-vision = Vue basique
trait-assisted-vision = Options visuelles
trait-heavy-vision = Demande beaucoup à la vue
trait-no-audio = Pas besoin du son
trait-optional-audio = Son optionnel
trait-low-audio = Écoute basique
trait-assisted-audio = Options sonores
trait-heavy-audio = Demande une bonne audition
trait-low-input = Contrôles simples
trait-assisted-input = Options de contrôle
trait-heavy-input = Contrôles exigeants
trait-no-language = Sans langue
trait-optional-language = Langue optionnelle
trait-low-language = Langue simple
trait-assisted-language = Options de langue
trait-heavy-language = Langue exigeante

# Submit page
submit-title = Ajouter au répertoire
submit-lead = Ajoute une ligne à registry.csv sur GitHub et ouvre une pull request.
submit-open-github = Modifier registry.csv sur GitHub
