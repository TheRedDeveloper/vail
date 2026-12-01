# Shared / Navigation
skip-to-main = Skip to main content
nav-primary = Primary
nav-create = Create
nav-create-aria = Create VAIL tag
nav-search = Search
nav-search-aria = Search registry
nav-search-placeholder = Search by title or VAIL tag (e.g. Celeste, L0, I!*)
nav-a11y-aria = Display and reading accommodations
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
site-title = VAIL - Vision · Audio · Input · Language
site-description = VAIL is a compact, human-readable accessibility tag for software, games, and interactive things.
home-subtitle = Vision · Audio · Input · Language
home-lead = A compact accessibility tag for games, software, and interactive things. A VAIL tag tells you upfront what something expects from your sight, hearing, motor input, and language understanding.
home-create-cta = Create a VAIL Tag
home-example = Example:
home-example-aria = Inspect example VAIL tag { $tag }

home-demands = Demands
pillar-vision = Vision
pillar-vision-desc = Visual perception needed, from blind-playable to high visual clutter.
pillar-audio = Audio
pillar-audio-desc = Hearing needed, from silent-friendly to rhythm or sound-hunting cues.
pillar-input = Input
pillar-input-desc = Motor and timing demand plus supported hardware.
pillar-language = Language
pillar-language-desc = Reading load and localization support.

home-scale = Scale
tier-0-label = Unnecessary
tier-0-desc = Not needed for the full experience; nothing is lost without it (e.g. A0 silent or fully captioned, L0 wordless).
tier-1-label = Optional
tier-1-desc = Adds meaning, atmosphere, or gamefeel, but fully usable without it (e.g. music in A1, visuals in V1).
tier-low-label = Low
tier-low-desc = Minimal demand: large UI, relaxed pacing, or short basic labels.
tier-std-label = Standard
tier-std-desc = Typical baseline expectations for everyday software or games.
tier-heavy-label = Heavy
tier-heavy-desc = Strict demand: tight timers, audio-mandatory cues, tiny UI, or dense prose.
tier-assisted-label = Assisted
tier-assisted-desc = Append to any when accessibility accommodations or customization options exist.

home-devices-title = Input Device Codes (I)
home-devices-note = Adjacency = AND (mk), slash = OR (m/t).
home-lang-codes-title = Language Codes (L)
home-lang-codes-note = Lowercase ISO 639-1 codes follow the L tier.
home-lang-code-0 = Language-free (no code)
home-lang-code-1-3 = Codes joined by / (e.g. Len/de)
home-lang-code-4-plus = Total count in parens (e.g. L(12))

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

# Categories
cat-g = game
cat-s = software
cat-t = thing

# Tag explainer & parser
explainer-no-tag = No VAIL tag provided
explainer-hint-other = Put the type of thing first (using + between words), then =, then the VAIL tag after the #.
explainer-hint-default = Put the VAIL tag after the # in the URL.
explainer-rejected-notice = Custom product label was replaced with "{ $label }" because only plain, safe words are shown.
explainer-invalid-title = Invalid VAIL Tag
explainer-expected-format = Expected format: V[tier][*]:A[tier][*]:I[tier][*][methods]:L[tier][*][langs]
explainer-read-overview = Read the VAIL overview
tag-aria = VAIL tag { $tag }

error-empty-tag = Empty VAIL tag.
error-slot-count = Expected 4 colon-separated slots (V:A:I:L), found { $count }.
error-invalid-input-tier = Input (I) cannot use tier 0 or 1; input is always required.
error-invalid-syntax = One or more slots do not match the VAIL syntax.

desc-v-0 = This { $category } needs no vision at all. Blind users can experience and discuss everything in it.
desc-v-1 = This { $category } has visuals that add atmosphere or feel, but it is fully usable without sight.
desc-v-low = This { $category } only needs basic sight, using large shapes, high contrast, and minimal UI.
desc-v-std = This { $category } expects standard vision for typical UI, text, and visual cues.
desc-v-heavy = This { $category } has high visual demand, such as tiny UI, color-only cues, or visual clutter.

desc-a-0 = This { $category } needs no audio at all. Deaf users can experience and discuss everything in it.
desc-a-1 = This { $category } has audio that adds atmosphere or feel, but it is fully usable without sound.
desc-a-low = This { $category } only needs minimal audio awareness.
desc-a-std = This { $category } expects standard hearing for typical dialogue and sound cues.
desc-a-heavy = This { $category } requires audio, such as rhythm timing or directional sound cues.

desc-i-0 = Input is always required to use this { $category }.
desc-i-1 = Input is always required to use this { $category }.
desc-i-low = This { $category } uses relaxed, simple actions with low cognitive load.
desc-i-std = This { $category } uses standard pacing and typical real-time interaction.
desc-i-heavy = This { $category } demands strict reflexes, tight timers, or heavy cognitive and motor load.

desc-l-0 = This { $category } is completely language-free with no words anywhere.
desc-l-1 = This { $category } includes words, but it is usable through icons and visuals alone.
desc-l-low = This { $category } only uses basic words, short UI labels, and simple prompts.
desc-l-std = This { $category } expects standard reading for normal dialogue and menus.
desc-l-heavy = This { $category } has heavy language demand, such as dense prose, wordplay, or fast reading.

assisted-v = Includes visual accommodations like colorblind modes or scalable UI.
assisted-a = Includes audio accommodations like captions or separate volume sliders.
assisted-i = Includes input accommodations like remappable controls or assist modes.
assisted-l = Includes language accommodations like dyslexia-friendly fonts or plain-language modes.

extra-accepted-input = Accepted input: { $methods }.
extra-or = or
extra-no-lang = No written or spoken language.
extra-lang-count = Supports { $count } languages.
extra-lang-list = Supported { $count ->
    [one] language
   *[other] languages
}: { $list }.

# Search page
search-title = Search Registry - VAIL
search-empty-title = No matching entries found
search-empty-body = Don't see what you're looking for? You can add a game, software, or thing to registry.csv by opening a pull request on GitHub.
search-empty-cta = Add via GitHub PR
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
quiz-cat-heading = What is it that we are talking about?
quiz-cat-game = Game
quiz-cat-game-desc = Video game or interactive game
quiz-cat-software = Software
quiz-cat-software-desc = App, tool, or web service
quiz-cat-thing = Thing
quiz-cat-thing-desc = General interactive object or media
quiz-cat-other = Other
quiz-cat-other-placeholder = e.g. board game, kiosk
quiz-cat-other-error = Please enter plain words (letters, numbers, spaces), up to 40 characters, without symbols or blocked words.

quiz-v-tier-heading = How much vision does this { $category } require?
quiz-v-assisted-heading = Does this { $category } include visual accommodations?
quiz-v-assisted-yes-desc = Colorblind palettes, scalable UI, high contrast, or menu narration
quiz-v-assisted-no-desc = No built-in visual accommodations

quiz-a-tier-heading = How much audio/hearing does this { $category } require?
quiz-a-assisted-heading = Does this { $category } include audio accommodations?
quiz-a-assisted-yes-desc = Captions, visual sound radars, or separate volume sliders
quiz-a-assisted-no-desc = No built-in audio accommodations

quiz-i-tier-heading = What is the motor & pacing demand for this { $category }?
quiz-i-tier-note = Input is always required, so 0 and 1 do not apply.
quiz-i-assisted-heading = Does this { $category } include input accommodations?
quiz-i-assisted-yes-desc = Remappable controls, toggle-to-hold, speed sliders, or assist modes
quiz-i-assisted-no-desc = No built-in input accommodations
quiz-i-methods-heading = Which input methods are supported?
quiz-i-methods-placeholder = e.g. Mouse + Keyboard, Touch
quiz-i-methods-group = Input option { $index }
quiz-i-methods-remove = Remove input option
quiz-i-methods-add = + Add another input option

quiz-l-tier-heading = How much reading/language does this { $category } require?
quiz-l-assisted-heading = Does this { $category } include language accommodations?
quiz-l-assisted-yes-desc = Dyslexia-friendly fonts, plain-language modes, or term glossaries
quiz-l-assisted-no-desc = No built-in language accommodations
quiz-l-count-heading = How many languages does this { $category } support?
quiz-l-count-aria = Number of supported languages
quiz-l-count-error = Enter a whole number of 1 or more.
quiz-l-count-note = Written as ({ $count }).
quiz-l-codes-heading = Which ISO 639-1 { $count ->
    [one] language code
   *[other] language codes
} does this { $category } support?
quiz-l-search-placeholder = Search languages (e.g. English, ja, Spanish)
quiz-l-search-aria = Search languages
quiz-l-selected-count = { $selected } / { $total } selected
quiz-l-empty = No languages match "{ $query }".

quiz-yes = Yes
quiz-no = No
quiz-result-heading = Your VAIL tag is ready
quiz-open-explainer = Open in Explainer
quiz-snippet-md = Markdown
quiz-snippet-html = HTML
quiz-snippet-url = Explainer Link
quiz-snippet-tag = Plain Tag
quiz-copy = Copy
quiz-copied = Copied!
quiz-back = Back
quiz-start-over = Start Over
quiz-continue = Continue
quiz-finish = Finish
