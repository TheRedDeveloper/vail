var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Aller au contenu principal\r
nav-primary = Navigation principale\r
nav-create = Créer\r
nav-create-aria = Créer un tag VAIL\r
nav-search = Parcourir\r
nav-search-aria = Parcourir le répertoire\r
nav-search-placeholder = Chercher par titre ou tag VAIL (ex. Celeste, L0, I!*)\r
nav-a11y-aria = Options d'affichage et de lecture\r
nav-lang-aria = Langue : { $name }\r
opens-new-tab = (ouvre un nouvel onglet)\r
\r
# Accessibility menu\r
a11y-menu-title = Affichage et lecture\r
a11y-theme-label = Thème\r
a11y-theme-dark = Sombre\r
a11y-theme-light = Clair\r
a11y-theme-high-contrast = Contraste élevé\r
a11y-scale-label = Taille du texte\r
a11y-font-label = Police de lecture\r
a11y-font-default = Par défaut\r
a11y-font-hyperlegible = Hyperlisible\r
a11y-reset = Réinitialiser\r
\r
# Language menu\r
lang-menu-title = Langue\r
lang-search-placeholder = Chercher une langue...\r
lang-search-aria = Chercher parmi les langues de l'interface\r
lang-empty = Aucune langue correspondante\r
\r
# Home page\r
site-description = VAIL est un tag d'accessibilité court et facile à lire pour les jeux, logiciels et choses interactives.\r
home-lead = Un tag d'accessibilité court pour les jeux, logiciels et choses interactives. Un tag VAIL montre ce que quelque chose demande en vue, en ouïe, en contrôles et en langue.\r
home-example = Exemple :\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = clique pour voir ce que ça veut dire ou\r
home-example-aria = Inspecter le tag VAIL d'exemple { $tag }\r
home-browse-tags = parcours les tags\r
home-create-own = crée le tien\r
\r
home-demands = Critères\r
pillar-vision = Vue\r
pillar-vision-desc = Quel niveau de vue est nécessaire, du jouable à l'aveugle aux visuels chargés.\r
pillar-audio = Son\r
pillar-audio-desc = Quel niveau d'audition est nécessaire, du sans-son aux indices sonores.\r
pillar-input = Contrôles\r
pillar-input-desc = À quel point les contrôles sont rapides ou complexes, plus les appareils compatibles.\r
pillar-language = Langue\r
pillar-language-desc = À quel point la langue est complexe et quelles langues sont incluses.\r
\r
home-scale = Échelle\r
tier-0-label = Non nécessaire\r
tier-0-symbol-sr = Symbole 0 :\r
tier-0-desc = Pas nécessaire pour l'expérience complète ; rien n'est perdu sans (ex. \`A0\` silencieux ou entièrement sous-titré, \`L0\` sans mots).\r
tier-1-label = Optionnel\r
tier-1-symbol-sr = Symbole 1 :\r
tier-1-desc = Ajoute du sens, de l'ambiance ou du ressenti, mais fonctionne entièrement sans (ex. musique en \`A1\`, visuels en \`V1\`).\r
tier-low-label = Faible\r
tier-low-symbol-sr = Symbole - (tiret) :\r
tier-low-desc = Besoin très léger : grande interface, rythme calme ou libellés courts et simples.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Vide (aucun symbole) :\r
tier-std-desc = Attentes habituelles du quotidien pour un logiciel ou un jeu.\r
tier-heavy-label = Élevé\r
tier-heavy-symbol-sr = Symbole ! (point d'exclamation) :\r
tier-heavy-desc = Forte demande : chronos stricts, indices sonores obligatoires, interface minuscule ou langue exigeante.\r
tier-assisted-label = Assisté\r
tier-assisted-symbol-sr = Symbole * (astérisque) :\r
tier-assisted-desc = À ajouter à n'importe quel niveau quand des options d'aide intégrées sont incluses.\r
\r
home-devices-title = Codes des périphériques d'entrée\r
home-devices-note = Ensemble = ET (\`mk\`), barre oblique = OU (\`m/t\`).\r
home-lang-codes-title = Codes de langue\r
home-lang-codes-note = Les codes de langue à deux lettres suivent le niveau \`L\`.\r
home-lang-code-0 = Aucun mot (pas de code)\r
home-lang-code-1-3 = Codes reliés par \`/\` (ex. \`Len/de\`)\r
home-lang-code-4-plus = Nombre total entre parenthèses (ex. \`L(12)\`)\r
\r
# Input devices\r
device-m = Souris\r
device-k = Clavier\r
device-t = Tactile\r
device-p = Stylet\r
device-g = Manette\r
device-w = Volant\r
device-w-full = Volant de course\r
device-n = Mouvement\r
device-b = Corps\r
device-c = Caméra\r
device-v = Voix\r
device-s = Contacteur\r
device-s-full = Contacteur adapté\r
device-o = Autre\r
device-o-full = Autre entrée\r
\r
# Tag explainer & parser\r
explainer-no-tag = Aucun tag VAIL fourni\r
explainer-hint-default = Mets le tag VAIL après \`#\` dans l'URL.\r
explainer-invalid-title = Tag VAIL invalide\r
explainer-expected-format = Format attendu : V[niveau][*]:A[niveau][*]:I[niveau][*][appareils]:L[niveau][*][langues]\r
explainer-read-overview = Lire la présentation de VAIL\r
tag-aria = Tag VAIL { $tag }\r
\r
error-empty-tag = Tag VAIL vide.\r
error-slot-count = 4 parties séparées par des deux-points (V:A:I:L) attendues, { $count } trouvées.\r
error-invalid-input-tier = L'entrée (I) ne peut pas utiliser 0 ou 1 ; une action est toujours nécessaire.\r
error-invalid-syntax = Au moins une partie ne correspond pas au format VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Ce jeu\r
    [s] Ce logiciel\r
    [w] Ce site web\r
    [v] Ce service\r
    [e] Cette expérience\r
   *[t] Cette chose\r
}\r
subject-mid = { $categoryType ->\r
    [g] ce jeu\r
    [s] ce logiciel\r
    [w] ce site web\r
    [v] ce service\r
    [e] cette expérience\r
   *[t] cette chose\r
}\r
\r
desc-v-0 = { $subject } ne demande aucune vue. Les personnes aveugles peuvent tout utiliser et en parler.\r
desc-v-1 = { $subject } a des visuels qui ajoutent du sens ou du ressenti, mais fonctionne entièrement sans voir.\r
desc-v-low = { $subject } ne demande qu'une vue basique, avec de grandes formes, un contraste élevé et une interface simple.\r
desc-v-std = { $subject } utilise une vision normale pour des menus, textes et indices visuels classiques.\r
desc-v-heavy = { $subject } demande beaucoup à la vue, comme une interface minuscule, des codes couleur seuls ou des écrans chargés.\r
\r
desc-a-0 = { $subject } ne demande aucun son. Les personnes sourdes peuvent tout utiliser et en parler.\r
desc-a-1 = { $subject } a du son qui ajoute du sens ou du ressenti, mais fonctionne entièrement sans entendre.\r
desc-a-low = { $subject } ne demande qu'une écoute basique.\r
desc-a-std = { $subject } utilise une audition normale pour des dialogues et indices sonores classiques.\r
desc-a-heavy = { $subject } demande une bonne audition, par exemple pour le rythme ou pour repérer la direction d'un bruit.\r
\r
desc-i-low = { $subject } utilise des actions calmes et simples.\r
desc-i-std = { $subject } utilise une vitesse normale et des contrôles courants.\r
desc-i-heavy = { $subject } demande des réflexes rapides, des chronos stricts ou des contrôles intenses.\r
\r
desc-l-0 = { $subject } ne contient aucun mot.\r
desc-l-1 = { $subject } contient des mots, mais fonctionne uniquement avec des icônes et des images.\r
desc-l-low = { $subject } utilise seulement des mots simples, des libellés courts et des indications claires.\r
desc-l-std = { $subject } utilise une langue normale pour des menus et dialogues courants.\r
desc-l-heavy = { $subject } utilise une langue exigeante, comme de longs textes, des jeux de mots ou un débit rapide.\r
\r
assisted-v = Inclut des options visuelles comme des modes pour daltoniens ou une interface redimensionnable.\r
assisted-a = Inclut des options sonores comme des sous-titres ou des réglages de volume séparés.\r
assisted-i = Inclut des options de contrôle comme des touches personnalisables ou des aides.\r
assisted-l = Inclut des options de langue comme des polices adaptées à la dyslexie ou un langage simple.\r
\r
extra-accepted-input = Entrées acceptées : { $methods }.\r
extra-or = ou\r
extra-no-lang = Aucun mot écrit ou parlé.\r
extra-lang-count = Prend en charge { $count } langues.\r
extra-lang-list = { $count ->\r
    [one] Langue prise en charge\r
   *[other] Langues prises en charge\r
} : { $list }.\r
\r
# Browse page\r
search-title = Parcourir le répertoire - VAIL\r
search-empty-title = Aucune entrée correspondante\r
search-empty-body = Tu ne trouves pas ce qu'il te faut ?\r
search-empty-cta = Ajoute-le toi-même\r
search-inspect-tag = Inspecter le tag VAIL\r
search-pagination = Pagination\r
search-prev = Précédent\r
search-next = Suivant\r
search-page-of = Page { $current } sur { $total }\r
search-status = Affichage de { $shown } { $total ->\r
    [one] entrée\r
   *[other] entrées\r
} sur { $total }, page { $current } sur { $totalPages }.\r
search-status-empty = Aucune entrée correspondante.\r
\r
# Quiz page\r
quiz-title = Créer un tag VAIL - VAIL\r
quiz-step-status = Étape { $current } sur { $total }\r
quiz-cat-heading = De quoi s'agit-il ?\r
quiz-cat-game = Jeu\r
quiz-cat-game-desc = Jeu vidéo ou jeu interactif\r
quiz-cat-software = Logiciel\r
quiz-cat-software-desc = Application, outil ou programme\r
quiz-cat-website = Site web\r
quiz-cat-website-desc = Page web ou boutique en ligne\r
quiz-cat-service = Service\r
quiz-cat-service-desc = Banque, réservation, transport ou assistance\r
quiz-cat-experience = Expérience\r
quiz-cat-experience-desc = VR/AR, escape game ou musée\r
quiz-cat-thing = Chose\r
quiz-cat-thing-desc = Appareil, borne de tickets ou autre chose\r
\r
quiz-v-tier-heading = Quel niveau de vue faut-il pour { $subject-mid } ?\r
quiz-v-assisted-heading = Est-ce que { $subject-mid } inclut des options visuelles ?\r
quiz-v-assisted-yes-desc = Modes pour daltoniens, interface redimensionnable, contraste élevé ou lecture d'écran\r
quiz-v-assisted-no-desc = Aucune option visuelle intégrée\r
\r
quiz-a-tier-heading = Quel niveau d'audition faut-il pour { $subject-mid } ?\r
quiz-a-assisted-heading = Est-ce que { $subject-mid } inclut des options sonores ?\r
quiz-a-assisted-yes-desc = Sous-titres, indices sonores visuels ou volumes séparés\r
quiz-a-assisted-no-desc = Aucune option sonore intégrée\r
\r
quiz-i-tier-heading = À quel point les contrôles et le rythme sont-ils exigeants pour { $subject-mid } ?\r
quiz-i-tier-note = Une entrée est toujours nécessaire, donc \`0\` et \`1\` ne s'appliquent pas.\r
quiz-i-assisted-heading = Est-ce que { $subject-mid } inclut des options de contrôle ?\r
quiz-i-assisted-yes-desc = Touches personnalisables, bascule au lieu de maintenir, vitesse réglable ou aides\r
quiz-i-assisted-no-desc = Aucune option de contrôle intégrée\r
quiz-i-methods-heading = Quels périphériques d'entrée sont compatibles ?\r
quiz-i-methods-placeholder = ex. Souris + Clavier, Tactile\r
quiz-i-methods-group = Option d'entrée { $index }\r
quiz-i-methods-remove = Supprimer l'option d'entrée\r
quiz-i-methods-add = + Ajouter une autre option d'entrée\r
\r
quiz-l-tier-heading = À quel point la langue est-elle complexe dans { $subject-mid } ?\r
quiz-l-assisted-heading = Est-ce que { $subject-mid } inclut des options de langue ?\r
quiz-l-assisted-yes-desc = Polices pour la dyslexie, langage simple ou guides de mots\r
quiz-l-assisted-no-desc = Aucune option de langue intégrée\r
quiz-l-count-heading = Combien de langues sont disponibles dans { $subject-mid } ?\r
quiz-l-count-aria = Nombre de langues prises en charge\r
quiz-l-count-error = Entre un nombre entier à partir de 1.\r
quiz-l-count-note = S'écrit \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Quelle langue est disponible\r
   *[other] Quelles langues sont disponibles\r
} dans { $subject-mid } ?\r
quiz-l-search-placeholder = Chercher des langues (ex. Français, ja, Espagnol)\r
quiz-l-search-aria = Chercher des langues\r
quiz-l-selected-count = { $selected } / { $total } { $selected ->\r
    [one] sélectionnée\r
   *[other] sélectionnées\r
}\r
quiz-l-empty = Aucune langue ne correspond à « { $query } ».\r
\r
quiz-yes = Oui\r
quiz-no = Non\r
quiz-result-heading = Ton tag VAIL est prêt\r
quiz-open-explainer = Ouvrir dans l'analyseur\r
quiz-snippet-url = Lien de l'analyseur\r
quiz-snippet-tag = Tag brut\r
quiz-copy = Copier\r
quiz-copied = Copié !\r
quiz-back = Retour\r
quiz-start-over = Recommencer\r
quiz-continue = Continuer\r
quiz-finish = Terminer\r
quiz-add-to-registry = Ajouter au répertoire\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) — tag d'accessibilité VAIL : { $vail }.\r
item-edit-entry = Modifier sur GitHub\r
item-like-this-g = Jeux similaires\r
item-like-this-s = Logiciels similaires\r
item-like-this-w = Sites web similaires\r
item-like-this-v = Services similaires\r
item-like-this-e = Expériences similaires\r
item-like-this-t = Choses similaires\r
\r
trait-across-categories = Toutes catégories ({ $count })\r
trait-no-vision = Pas besoin de la vue\r
trait-optional-vision = Vue optionnelle\r
trait-low-vision = Vue basique\r
trait-assisted-vision = Options visuelles\r
trait-heavy-vision = Demande beaucoup à la vue\r
trait-no-audio = Pas besoin du son\r
trait-optional-audio = Son optionnel\r
trait-low-audio = Écoute basique\r
trait-assisted-audio = Options sonores\r
trait-heavy-audio = Demande une bonne audition\r
trait-low-input = Contrôles simples\r
trait-assisted-input = Options de contrôle\r
trait-heavy-input = Contrôles exigeants\r
trait-no-language = Sans langue\r
trait-optional-language = Langue optionnelle\r
trait-low-language = Langue simple\r
trait-assisted-language = Options de langue\r
trait-heavy-language = Langue exigeante\r
\r
# Submit page\r
submit-title = Ajouter au répertoire\r
submit-lead = Ajoute une ligne à registry.csv sur GitHub et ouvre une pull request.\r
submit-open-github = Modifier registry.csv sur GitHub\r
`;export{e as default};