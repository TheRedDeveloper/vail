# Made by me (RedDev)

# Shared / Navigation
skip-to-main = Skip to main content
nav-primary = Primary
nav-create = Create
nav-create-aria = Create VAIL tag
nav-search = Browse
nav-search-aria = Browse registry
nav-search-placeholder = Search by title or VAIL tag (e.g. Celeste, L0, I!*)
nav-a11y-aria = Display and reading options
nav-lang-aria = Language: { $name }
opens-new-tab = (opens in a new tab)

# Accessibility menu
a11y-menu-title = Display & Reading
a11y-theme-label = Theme
a11y-theme-dark = Dark
a11y-theme-light = Light
a11y-theme-high-contrast = High Contrast
a11y-scale-label = Text Size
a11y-font-label = Reading Font
a11y-font-default = Default
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Reset to defaults

# Language menu
lang-menu-title = Language
lang-search-placeholder = Search languages...
lang-search-aria = Search interface languages
lang-empty = No matching languages

# Home page
site-description = VAIL is a short, easy-to-read accessibility tag for games, software, and interactive things.
home-lead = A short accessibility tag for games, software, and interactive things. A VAIL tag shows what something needs from your sight, hearing, physical input, and language.
home-example = Example:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = click to see what it means or
home-example-aria = Inspect example VAIL tag { $tag }
home-browse-tags = browse tags
home-create-own = create your own

home-demands = Demands
pillar-vision = Vision
pillar-vision-desc = How much sight is needed, from blind-playable to busy visuals.
pillar-audio = Audio
pillar-audio-desc = How much hearing is needed, from silent-friendly to sound-based cues.
pillar-input = Input
pillar-input-desc = How fast or complex the controls are, plus supported devices.
pillar-language = Language
pillar-language-desc = How complex the language is and which languages are included.

home-scale = Scale
tier-0-label = Unnecessary
tier-0-symbol-sr = Symbol 0:
tier-0-desc = Not needed for the full experience; nothing is lost without it (e.g. `A0` silent or fully captioned, `L0` no words).
tier-1-label = Optional
tier-1-symbol-sr = Symbol 1:
tier-1-desc = Adds meaning, atmosphere, or feel, but works fully without it (e.g. music in `A1`, visuals in `V1`).
tier-low-label = Low
tier-low-symbol-sr = Symbol - (hyphen):
tier-low-desc = Very light need: big UI, relaxed pace, or short simple labels.
tier-std-label = Standard
tier-std-symbol-sr = Empty (no symbol):
tier-std-desc = Normal everyday expectations for software or games.
tier-heavy-label = Heavy
tier-heavy-symbol-sr = Symbol ! (exclamation mark):
tier-heavy-desc = High demand: strict timers, required sound cues, tiny UI, or heavy language.
tier-assisted-label = Assisted
tier-assisted-symbol-sr = Symbol * (asterisk):
tier-assisted-desc = Add to any level when built-in accessibility options are included.

home-devices-title = Input Device Codes
home-devices-note = Together = AND (`mk`), slash = OR (`m/t`).
home-lang-codes-title = Language Codes
home-lang-codes-note = Two-letter language codes follow the `L` level.
home-lang-code-0 = No words (no code)
home-lang-code-1-3 = Codes joined with `/` (e.g. `Len/de`)
home-lang-code-4-plus = Total count in parens (e.g. `L(12)`)

# Input devices
device-m = Mouse
device-k = Keyboard
device-t = Touch
device-p = Pen
device-g = Gamepad
device-w = Wheel
device-w-full = Steering wheel
device-n = Motion
device-b = Body
device-c = Camera
device-v = Voice
device-s = Switch
device-s-full = Adaptive switch
device-o = Other
device-o-full = Other input

# Tag explainer & parser
explainer-no-tag = No VAIL tag given
explainer-hint-default = Put the VAIL tag after `#` in the URL.
explainer-invalid-title = Invalid VAIL Tag
explainer-expected-format = Expected format: V[level][*]:A[level][*]:I[level][*][devices]:L[level][*][langs]
explainer-read-overview = Read the VAIL overview
tag-aria = VAIL tag { $tag }

error-empty-tag = Empty VAIL tag.
error-slot-count = Expected 4 parts separated by colons (V:A:I:L), found { $count }.
error-invalid-input-tier = Input (I) cannot use 0 or 1; input is always needed.
error-invalid-syntax = One or more parts do not match the VAIL format.

subject = { $categoryType ->
    [g] This game
    [s] This software
    [w] This website
    [v] This service
    [e] This experience
   *[t] This thing
}
subject-mid = { $categoryType ->
    [g] this game
    [s] this software
    [w] this website
    [v] this service
    [e] this experience
   *[t] this thing
}

desc-v-0 = { $subject } needs no sight at all. Blind users can use and talk about everything in it.
desc-v-1 = { $subject } has visuals that add meaning or feel, but works fully without sight.
desc-v-low = { $subject } only needs basic sight, with large shapes, high contrast, and simple UI.
desc-v-std = { $subject } uses normal vision for typical menus, text, and visual cues.
desc-v-heavy = { $subject } has high visual demand, like tiny UI, color-only cues, or busy screens.

desc-a-0 = { $subject } needs no sound at all. Deaf users can use and talk about everything in it.
desc-a-1 = { $subject } has sound that adds meaning or feel, but works fully without sound.
desc-a-low = { $subject } only needs basic sound awareness.
desc-a-std = { $subject } uses normal hearing for typical speech and sound cues.
desc-a-heavy = { $subject } requires good hearing, like rhythm timing or listening for sound direction.

desc-i-low = { $subject } uses calm, simple actions.
desc-i-std = { $subject } uses normal speed and everyday controls.
desc-i-heavy = { $subject } needs fast reactions, strict timers, or intense controls.

desc-l-0 = { $subject } has no words anywhere.
desc-l-1 = { $subject } has words, but works using icons and visuals alone.
desc-l-low = { $subject } only uses simple words, short labels, and clear prompts.
desc-l-std = { $subject } uses normal language for everyday menus and dialogue.
desc-l-heavy = { $subject } uses heavy language, like long text, wordplay, or fast speech.

assisted-v = Includes vision options like colorblind modes or resizable UI.
assisted-a = Includes sound options like captions or separate volume sliders.
assisted-i = Includes input options like custom keybinds or assist modes.
assisted-l = Includes language options like dyslexia-friendly fonts or plain language.

extra-accepted-input = Accepted input: { $methods }.
extra-or = or
extra-no-lang = No written or spoken words.
extra-lang-count = Supports { $count } languages.
extra-lang-list = Supported { $count ->
    [one] language
   *[other] languages
}: { $list }.

# Browse page
search-title = Browse Registry - VAIL
search-empty-title = No matching entries found
search-empty-body = Can't find what you need?
search-empty-cta = Add it yourself
search-inspect-tag = Inspect VAIL tag
search-pagination = Pagination
search-prev = Previous
search-next = Next
search-page-of = Page { $current } of { $total }
search-status = Showing { $shown } of { $total } { $total ->
    [one] entry
   *[other] entries
}, page { $current } of { $totalPages }.
search-status-empty = No matching entries found.

# Quiz page
quiz-title = Create a VAIL Tag - VAIL
quiz-step-status = Step { $current } of { $total }
quiz-cat-heading = What is this for?
quiz-cat-game = Game
quiz-cat-game-desc = Video game or interactive game
quiz-cat-software = Software
quiz-cat-software-desc = App, tool, or program
quiz-cat-website = Website
quiz-cat-website-desc = Web page or online store
quiz-cat-service = Service
quiz-cat-service-desc = Banking, booking, travel, or support
quiz-cat-experience = Experience
quiz-cat-experience-desc = VR/AR, escape room, or museum
quiz-cat-thing = Thing
quiz-cat-thing-desc = Device, ticket machine, or other thing

quiz-v-tier-heading = How much sight does { $subject-mid } need?
quiz-v-assisted-heading = Does { $subject-mid } include vision options?
quiz-v-assisted-yes-desc = Colorblind modes, resizable UI, high contrast, or screen narration
quiz-v-assisted-no-desc = No built-in vision options

quiz-a-tier-heading = How much hearing does { $subject-mid } need?
quiz-a-assisted-heading = Does { $subject-mid } include sound options?
quiz-a-assisted-yes-desc = Captions, visual sound cues, or separate volume sliders
quiz-a-assisted-no-desc = No built-in sound options

quiz-i-tier-heading = How demanding are the controls and timing for { $subject-mid }?
quiz-i-tier-note = Input is always needed, so `0` and `1` do not apply.
quiz-i-assisted-heading = Does { $subject-mid } include input options?
quiz-i-assisted-yes-desc = Custom keybinds, toggle instead of hold, speed sliders, or assist modes
quiz-i-assisted-no-desc = No built-in input options
quiz-i-methods-heading = Which input devices work with it?
quiz-i-methods-placeholder = e.g. Mouse + Keyboard, Touch
quiz-i-methods-group = Input option { $index }
quiz-i-methods-remove = Remove input option
quiz-i-methods-add = + Add another input option

quiz-l-tier-heading = How complex is the language in { $subject-mid }?
quiz-l-assisted-heading = Does { $subject-mid } include language options?
quiz-l-assisted-yes-desc = Dyslexia-friendly fonts, plain language, or word guides
quiz-l-assisted-no-desc = No built-in language options
quiz-l-count-heading = How many languages does { $subject-mid } have?
quiz-l-count-aria = Number of supported languages
quiz-l-count-error = Enter a whole number of 1 or more.
quiz-l-count-note = Written as `({ $count })`.
quiz-l-codes-heading = Which { $count ->
    [one] language
   *[other] languages
} does { $subject-mid } have?
quiz-l-search-placeholder = Search languages (e.g. English, ja, Spanish)
quiz-l-search-aria = Search languages
quiz-l-selected-count = { $selected } / { $total } selected
quiz-l-empty = No languages match "{ $query }".

quiz-yes = Yes
quiz-no = No
quiz-result-heading = Your VAIL tag is ready
quiz-open-explainer = Open in Explainer
quiz-snippet-url = Explainer Link
quiz-snippet-tag = Plain Tag
quiz-copy = Copy
quiz-copied = Copied!
quiz-back = Back
quiz-start-over = Start Over
quiz-continue = Continue
quiz-finish = Finish
quiz-add-to-registry = Add to registry

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL accessibility tag: { $vail }.
item-edit-entry = Edit on GitHub
item-like-this-g = Games like this
item-like-this-s = Software like this
item-like-this-w = Websites like this
item-like-this-v = Services like this
item-like-this-e = Experiences like this
item-like-this-t = Things like this

trait-across-categories = Across categories ({ $count })
trait-no-vision = No vision needed
trait-optional-vision = Optional vision
trait-low-vision = Low vision demand
trait-assisted-vision = Assisted vision options
trait-heavy-vision = Heavy vision demand
trait-no-audio = No audio needed
trait-optional-audio = Optional audio
trait-low-audio = Low audio demand
trait-assisted-audio = Assisted audio options
trait-heavy-audio = Heavy audio demand
trait-low-input = Low input demand
trait-assisted-input = Assisted input options
trait-heavy-input = Heavy input demand
trait-no-language = Language-free
trait-optional-language = Optional language
trait-low-language = Basic language
trait-assisted-language = Assisted language options
trait-heavy-language = Heavy language demand

# Submit page
submit-title = Add to Registry
submit-lead = Add a line to registry.csv on GitHub and open a pull request.
submit-open-github = Edit registry.csv on GitHub

# Toki Pona lacks CLDR data
lang-tp = Toki Pona
