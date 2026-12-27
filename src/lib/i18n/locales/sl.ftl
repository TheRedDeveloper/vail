# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Skoči na glavno vsebino
nav-primary = Glavna navigacija
nav-create = Ustvari
nav-create-aria = Ustvari oznako VAIL
nav-search = Brskaj
nav-search-aria = Brskaj po registru
nav-search-placeholder = Išči po naslovu ali oznaki VAIL (npr. Celeste, L0, I!*)
nav-a11y-aria = Možnosti prikaza in branja
nav-lang-aria = Jezik: { $name }
opens-new-tab = (odpre se v novem zavihku)

# Accessibility menu
a11y-menu-title = Prikaz in branje
a11y-theme-label = Tema
a11y-theme-dark = Temna
a11y-theme-light = Svetla
a11y-theme-high-contrast = Visok kontrast
a11y-scale-label = Velikost besedila
a11y-font-label = Pisava za branje
a11y-font-default = Privzeta
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Ponastavi na privzeto

# Language menu
lang-menu-title = Jezik
lang-search-placeholder = Išči jezike...
lang-search-aria = Išči jezike vmesnika
lang-empty = Ni ujemajočih se jezikov

# Home page
site-description = VAIL je kratka, lahko berljiva oznaka dostopnosti za igre, programsko opremo in interaktivne stvari.
home-lead = Kratka oznaka dostopnosti za igre, programsko opremo in interaktivne stvari. Oznaka VAIL pokaže, kaj nekaj zahteva od tvojega vida, sluha, fizičnega vnosa in jezika.
home-example = Primer:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klikni, da vidiš, kaj pomeni, ali
home-example-aria = Preglej primer oznake VAIL { $tag }
home-browse-tags = brskaj po oznakah
home-create-own = ustvari svojo

home-demands = Zahteve
pillar-vision = Vid
pillar-vision-desc = Koliko vida je potrebnega, od igranja brez vida do natrpanih zaslonov.
pillar-audio = Sluh
pillar-audio-desc = Koliko sluha je potrebnega, od uporabe brez zvoka do obveznih zvočnih signalov.
pillar-input = Vnos
pillar-input-desc = Kako hitre ali zapletene so kontrole ter katere naprave so podprte.
pillar-language = Jezik
pillar-language-desc = Kako zahteven je jezik in kateri jeziki so vključeni.

home-scale = Lestvica
tier-0-label = Nepotrebno
tier-0-symbol-sr = Simbol 0:
tier-0-desc = Ni potrebno za popolno izkušnjo; brez tega se nič ne izgubi (npr. `A0` brez zvoka ali s celotnimi podnapisi, `L0` brez besed).
tier-1-label = Izbirno
tier-1-symbol-sr = Simbol 1:
tier-1-desc = Doda pomen, vzdušje ali občutek, vendar v celoti deluje tudi brez tega (npr. glasba pri `A1`, podoba pri `V1`).
tier-low-label = Nizko
tier-low-symbol-sr = Simbol - (vezaj):
tier-low-desc = Zelo blaga zahteva: velik vmesnik, miren tempo ali kratki, preprosti napisi.
tier-std-label = Standardno
tier-std-symbol-sr = Prazno (brez simbola):
tier-std-desc = Običajna vsakodnevna pričakovanja za programsko opremo ali igre.
tier-heavy-label = Visoko
tier-heavy-symbol-sr = Simbol ! (klicaj):
tier-heavy-desc = Visoka zahteva: strogi časovniki, obvezni zvočni signali, droben vmesnik ali zahteven jezik.
tier-assisted-label = S podporo
tier-assisted-symbol-sr = Simbol * (zvezdica):
tier-assisted-desc = Dodaj kateri koli ravni, kadar so vključene vgrajene možnosti dostopnosti.

home-devices-title = Kode vhodnih naprav
home-devices-note = Skupaj = IN (`mk`), poševnica = ALI (`m/t`).
home-lang-codes-title = Kode jezikov
home-lang-codes-note = Dvočrkovne kode jezikov sledijo ravni `L`.
home-lang-code-0 = Brez besed (brez kode)
home-lang-code-1-3 = Kode, povezane z `/` (npr. `Len/de`)
home-lang-code-4-plus = Skupno število v oklepajih (npr. `L(12)`)

# Input devices
device-m = Miška
device-k = Tipkovnica
device-t = Dotik
device-p = Pero
device-g = Igralni plošček
device-w = Volan
device-w-full = Dirkalni volan
device-n = Gibanje
device-b = Telo
device-c = Kamera
device-v = Glas
device-s = Stikalo
device-s-full = Prilagodljivo stikalo
device-o = Drugo
device-o-full = Drug vnos

# Tag explainer & parser
explainer-no-tag = Oznaka VAIL ni podana
explainer-hint-default = Vnesi oznako VAIL za `#` v URL-ju.
explainer-invalid-title = Neveljavna oznaka VAIL
explainer-expected-format = Pričakovana oblika: V[raven][*]:A[raven][*]:I[raven][*][naprave]:L[raven][*][jeziki]
explainer-read-overview = Preberi pregled VAIL
tag-aria = Oznaka VAIL { $tag }

error-empty-tag = Prazna oznaka VAIL.
error-slot-count = Pričakovani 4 deli, ločeni z dvopičjem (V:A:I:L), najdenih { $count }.
error-invalid-input-tier = Vnos (I) ne more uporabiti 0 ali 1; vnos je vedno potreben.
error-invalid-syntax = Eden ali več delov ne ustreza obliki VAIL.

subject = { $categoryType ->
    [g] Ta igra
    [s] Ta programska oprema
    [w] To spletno mesto
    [v] Ta storitev
    [e] Ta izkušnja
   *[t] Ta stvar
}
subject-mid = { $categoryType ->
    [g] ta igra
    [s] ta programska oprema
    [w] to spletno mesto
    [v] ta storitev
    [e] ta izkušnja
   *[t] ta stvar
}

desc-v-0 = { $subject } sploh ne potrebuje vida. Slepi uporabniki lahko uporabljajo in se pogovarjajo o vsem v { $categoryType ->
    [w] njem
   *[other] njej
}.
desc-v-1 = { $subject } ima podobo, ki doda pomen ali občutek, vendar popolnoma deluje tudi brez vida.
desc-v-low = { $subject } potrebuje le osnovni vid, z velikimi oblikami, visokim kontrastom in preprostim vmesnikom.
desc-v-std = { $subject } uporablja običajen vid za tipične menije, besedilo in vidne signale.
desc-v-heavy = { $subject } ima visoke zahteve za vid, kot so droben vmesnik, signali samo z barvo ali natrpani zasloni.

desc-a-0 = { $subject } sploh ne potrebuje zvoka. Gluhi uporabniki lahko uporabljajo in se pogovarjajo o vsem v { $categoryType ->
    [w] njem
   *[other] njej
}.
desc-a-1 = { $subject } ima zvok, ki doda pomen ali občutek, vendar popolnoma deluje tudi brez sluha.
desc-a-low = { $subject } potrebuje le osnovno zaznavanje zvoka.
desc-a-std = { $subject } uporablja običajen sluh za tipičen govor in zvočne signale.
desc-a-heavy = { $subject } zahteva dober sluh, na primer za ritem ali poslušanje smeri zvoka.

desc-i-low = { $subject } uporablja mirna, preprosta dejanja.
desc-i-std = { $subject } uporablja običajen tempo in vsakodnevne kontrole.
desc-i-heavy = { $subject } zahteva hitre odzive, stroge časovnike ali intenzivne kontrole.

desc-l-0 = { $subject } nikjer ne vsebuje besed.
desc-l-1 = { $subject } vsebuje besede, vendar deluje samo z ikonami in slikami.
desc-l-low = { $subject } uporablja le preproste besede, kratke napise in jasna navodila.
desc-l-std = { $subject } uporablja običajen jezik za vsakodnevne menije in pogovore.
desc-l-heavy = { $subject } uporablja zahteven jezik, kot so dolga besedila, besedne igre ali hiter govor.

assisted-v = Vključuje možnosti za vid, kot so načini za barvno slepoto ali prilagodljiv vmesnik.
assisted-a = Vključuje možnosti za zvok, kot so podnapisi ali ločeni drsniki za glasnost.
assisted-i = Vključuje možnosti vnosa, kot so tipke po meri ali pomožni načini.
assisted-l = Vključuje jezikovne možnosti, kot so pisave za disleksijo ali preprost jezik.

extra-accepted-input = Sprejeti vnosi: { $methods }.
extra-or = ali
extra-no-lang = Brez zapisanih ali govorjenih besed.
extra-lang-count = Podpira { $count } { $count ->
    [one] jezik
    [two] jezika
    [few] jezike
   *[other] jezikov
}.
extra-lang-list = { $count ->
    [one] Podprt jezik
    [two] Podprta jezika
   *[other] Podprti jeziki
}: { $list }.

# Browse page
search-title = Brskaj po registru - VAIL
search-empty-title = Ni najdenih ujemajočih se vnosov
search-empty-body = Ne najdeš, kar iščeš?
search-empty-cta = Dodaj sam
search-inspect-tag = Preglej oznako VAIL
search-pagination = Oštevilčenje strani
search-prev = Prejšnja
search-next = Naslednja
search-page-of = Stran { $current } od { $total }
search-status = Prikazanih { $shown } od { $total } { $total ->
    [one] vnosa
    [two] vnosov
    [few] vnosov
   *[other] vnosov
}, stran { $current } od { $totalPages }.
search-status-empty = Ni najdenih ujemajočih se vnosov.

# Quiz page
quiz-title = Ustvari oznako VAIL - VAIL
quiz-step-status = Korak { $current } od { $total }
quiz-cat-heading = Za kaj je to?
quiz-cat-game = Igra
quiz-cat-game-desc = Videoigra ali interaktivna igra
quiz-cat-software = Programska oprema
quiz-cat-software-desc = Aplikacija, orodje ali program
quiz-cat-website = Spletno mesto
quiz-cat-website-desc = Spletna stran ali spletna trgovina
quiz-cat-service = Storitev
quiz-cat-service-desc = Bančništvo, rezervacije, potovanja ali podpora
quiz-cat-experience = Izkušnja
quiz-cat-experience-desc = VR/AR, soba pobega ali muzej
quiz-cat-thing = Stvar
quiz-cat-thing-desc = Naprava, avtomat za vozovnice ali druga stvar

quiz-v-tier-heading = Koliko vida potrebuje { $subject-mid }?
quiz-v-assisted-heading = Ali { $subject-mid } vključuje možnosti za vid?
quiz-v-assisted-yes-desc = Načini za barvno slepoto, prilagodljiv vmesnik, visok kontrast ali branje zaslona
quiz-v-assisted-no-desc = Brez vgrajenih možnosti za vid

quiz-a-tier-heading = Koliko sluha potrebuje { $subject-mid }?
quiz-a-assisted-heading = Ali { $subject-mid } vključuje možnosti za zvok?
quiz-a-assisted-yes-desc = Podnapisi, vidni zvočni signali ali ločeni drsniki za glasnost
quiz-a-assisted-no-desc = Brez vgrajenih možnosti za zvok

quiz-i-tier-heading = Kako zahtevni so nadzor in časovne omejitve { $categoryType ->
    [g] v tej igri
    [s] v tej programski opremi
    [w] na tem spletnem mestu
    [v] v tej storitvi
    [e] v tej izkušnji
   *[t] pri tej stvari
}?
quiz-i-tier-note = Vnos je vedno potreben, zato `0` in `1` ne veljata.
quiz-i-assisted-heading = Ali { $subject-mid } vključuje možnosti vnosa?
quiz-i-assisted-yes-desc = Tipke po meri, preklop namesto držanja, drsniki hitrosti ali pomožni načini
quiz-i-assisted-no-desc = Brez vgrajenih možnosti vnosa
quiz-i-methods-heading = Katere vhodne naprave delujejo { $categoryType ->
    [g] s to igro
    [s] s to programsko opremo
    [w] s tem spletnim mestom
    [v] s to storitvijo
    [e] s to izkušnjo
   *[t] s to stvarjo
}?
quiz-i-methods-placeholder = npr. Miška + Tipkovnica, Dotik
quiz-i-methods-group = Možnost vnosa { $index }
quiz-i-methods-remove = Odstrani možnost vnosa
quiz-i-methods-add = + Dodaj drugo možnost vnosa

quiz-l-tier-heading = Kako zapleten je jezik { $categoryType ->
    [g] v tej igri
    [s] v tej programski opremi
    [w] na tem spletnem mestu
    [v] v tej storitvi
    [e] v tej izkušnji
   *[t] pri tej stvari
}?
quiz-l-assisted-heading = Ali { $subject-mid } vključuje jezikovne možnosti?
quiz-l-assisted-yes-desc = Pisave za disleksijo, preprost jezik ali vodniki za besede
quiz-l-assisted-no-desc = Brez vgrajenih jezikovnih možnosti
quiz-l-count-heading = Koliko jezikov ima { $subject-mid }?
quiz-l-count-aria = Število podprtih jezikov
quiz-l-count-error = Vnesi celo število, ki je enako ali večje od 1.
quiz-l-count-note = Zapiše se kot `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Kateri jezik
    [two] Katera jezika
   *[other] Katere jezike
} ima { $subject-mid }?
quiz-l-search-placeholder = Išči jezike (npr. slovenščina, ja, španščina)
quiz-l-search-aria = Išči jezike
quiz-l-selected-count = Izbrano { $selected } / { $total }
quiz-l-empty = Noben jezik se ne ujema z „{ $query }“.

quiz-yes = Da
quiz-no = Ne
quiz-result-heading = Tvoja oznaka VAIL je pripravljena
quiz-open-explainer = Odpri v razlagalniku
quiz-snippet-url = Povezava do razlagalnika
quiz-snippet-tag = Navadna oznaka
quiz-copy = Kopiraj
quiz-copied = Kopirano!
quiz-back = Nazaj
quiz-start-over = Začni znova
quiz-continue = Nadaljuj
quiz-finish = Končaj
quiz-add-to-registry = Dodaj v register

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) – oznaka dostopnosti VAIL: { $vail }.
item-edit-entry = Uredi na GitHubu
item-like-this-g = Podobne igre
item-like-this-s = Podobna programska oprema
item-like-this-w = Podobna spletna mesta
item-like-this-v = Podobne storitve
item-like-this-e = Podobne izkušnje
item-like-this-t = Podobne stvari

trait-across-categories = V vseh kategorijah ({ $count })
trait-no-vision = Vid ni potreben
trait-optional-vision = Izbirni vid
trait-low-vision = Nizke zahteve za vid
trait-assisted-vision = Možnosti za vid
trait-heavy-vision = Visoke zahteve za vid
trait-no-audio = Sluh ni potreben
trait-optional-audio = Izbirni sluh
trait-low-audio = Nizke zahteve za sluh
trait-assisted-audio = Možnosti za zvok
trait-heavy-audio = Visoke zahteve za sluh
trait-low-input = Nizke zahteve za vnos
trait-assisted-input = Možnosti vnosa
trait-heavy-input = Visoke zahteve za vnos
trait-no-language = Brez jezika
trait-optional-language = Izbirni jezik
trait-low-language = Osnovni jezik
trait-assisted-language = Jezikovne možnosti
trait-heavy-language = Visoke zahteve za jezik

# Submit page
submit-title = Dodaj v register
submit-lead = Dodaj vrstico v registry.csv na GitHubu in odpri pull request.
submit-open-github = Uredi registry.csv na GitHubu
