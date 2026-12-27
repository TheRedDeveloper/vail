# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Langkau ke kandungan utama
nav-primary = Navigasi utama
nav-create = Cipta
nav-create-aria = Cipta tag VAIL
nav-search = Layari
nav-search-aria = Layari daftar
nav-search-placeholder = Cari mengikut tajuk atau tag VAIL (cth. Celeste, L0, I!*)
nav-a11y-aria = Pilihan paparan dan bacaan
nav-lang-aria = Bahasa: { $name }
opens-new-tab = (dibuka dalam tab baharu)

# Accessibility menu
a11y-menu-title = Paparan & Bacaan
a11y-theme-label = Tema
a11y-theme-dark = Gelap
a11y-theme-light = Cerah
a11y-theme-high-contrast = Kontras Tinggi
a11y-scale-label = Saiz Teks
a11y-font-label = Fon Bacaan
a11y-font-default = Lalai
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Tetapkan semula ke lalai

# Language menu
lang-menu-title = Bahasa
lang-search-placeholder = Cari bahasa...
lang-search-aria = Cari bahasa antara muka
lang-empty = Tiada bahasa yang sepadan

# Home page
site-description = VAIL ialah tag kebolehcapaian yang ringkas dan mudah dibaca untuk permainan, perisian dan perkara interaktif.
home-lead = Tag kebolehcapaian ringkas untuk permainan, perisian dan perkara interaktif. Tag VAIL menunjukkan apa yang diperlukan oleh sesuatu daripada penglihatan, pendengaran, input fizikal dan bahasa kamu.
home-example = Contoh:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klik untuk lihat maksudnya atau
home-example-aria = Periksa contoh tag VAIL { $tag }
home-browse-tags = layari tag
home-create-own = cipta sendiri

home-demands = Keperluan
pillar-vision = Penglihatan
pillar-vision-desc = Sejauh mana penglihatan diperlukan, daripada boleh dimainkan tanpa melihat hingga skrin yang padat.
pillar-audio = Pendengaran
pillar-audio-desc = Sejauh mana pendengaran diperlukan, daripada mesra senyap hingga petunjuk bunyi wajib.
pillar-input = Input
pillar-input-desc = Sejauh mana pantas atau rumit kawalannya, serta peranti yang disokong.
pillar-language = Bahasa
pillar-language-desc = Sejauh mana rumit bahasanya dan bahasa apa yang disertakan.

home-scale = Skala
tier-0-label = Tidak perlu
tier-0-symbol-sr = Simbol 0:
tier-0-desc = Tidak diperlukan untuk pengalaman penuh; tiada yang hilang tanpanya (cth. `A0` senyap atau sari kata penuh, `L0` tiada perkataan).
tier-1-label = Pilihan
tier-1-symbol-sr = Simbol 1:
tier-1-desc = Menambah makna, suasana atau rasa, tetapi berfungsi sepenuhnya tanpanya (cth. muzik dalam `A1`, visual dalam `V1`).
tier-low-label = Rendah
tier-low-symbol-sr = Simbol - (sengkang):
tier-low-desc = Keperluan sangat ringan: antara muka besar, rentak santai atau label ringkas dan pendek.
tier-std-label = Standard
tier-std-symbol-sr = Kosong (tiada simbol):
tier-std-desc = Jangkaan harian biasa untuk perisian atau permainan.
tier-heavy-label = Tinggi
tier-heavy-symbol-sr = Simbol ! (tanda seru):
tier-heavy-desc = Keperluan tinggi: pemasa ketat, petunjuk bunyi wajib, antara muka sangat kecil atau bahasa berat.
tier-assisted-label = Berbantu
tier-assisted-symbol-sr = Simbol * (asterisk):
tier-assisted-desc = Tambah pada mana-mana tahap apabila pilihan kebolehcapaian terbina dalam disertakan.

home-devices-title = Kod Peranti Input
home-devices-note = Bersama = DAN (`mk`), garis miring = ATAU (`m/t`).
home-lang-codes-title = Kod Bahasa
home-lang-codes-note = Kod bahasa dua huruf mengikut selepas tahap `L`.
home-lang-code-0 = Tiada perkataan (tiada kod)
home-lang-code-1-3 = Kod disambung dengan `/` (cth. `Len/de`)
home-lang-code-4-plus = Jumlah keseluruhan dalam kurungan (cth. `L(12)`)

# Input devices
device-m = Tetikus
device-k = Papan kekunci
device-t = Sentuh
device-p = Pen
device-g = Pad permainan
device-w = Stereng
device-w-full = Stereng perlumbaan
device-n = Gerakan
device-b = Badan
device-c = Kamera
device-v = Suara
device-s = Suis
device-s-full = Suis adaptif
device-o = Lain-lain
device-o-full = Input lain

# Tag explainer & parser
explainer-no-tag = Tiada tag VAIL diberikan
explainer-hint-default = Letakkan tag VAIL selepas `#` dalam URL.
explainer-invalid-title = Tag VAIL Tidak Sah
explainer-expected-format = Format dijangka: V[tahap][*]:A[tahap][*]:I[tahap][*][peranti]:L[tahap][*][bahasa]
explainer-read-overview = Baca ringkasan VAIL
tag-aria = Tag VAIL { $tag }

error-empty-tag = Tag VAIL kosong.
error-slot-count = Dijangka 4 bahagian dipisahkan oleh titik bertindih (V:A:I:L), ditemui { $count }.
error-invalid-input-tier = Input (I) tidak boleh menggunakan 0 atau 1; input sentiasa diperlukan.
error-invalid-syntax = Satu atau lebih bahagian tidak sepadan dengan format VAIL.

subject = { $categoryType ->
    [g] Permainan ini
    [s] Perisian ini
    [w] Laman web ini
    [v] Perkhidmatan ini
    [e] Pengalaman ini
   *[t] Benda ini
}
subject-mid = { $categoryType ->
    [g] permainan ini
    [s] perisian ini
    [w] laman web ini
    [v] perkhidmatan ini
    [e] pengalaman ini
   *[t] benda ini
}

desc-v-0 = { $subject } tidak memerlukan penglihatan langsung. Pengguna buta boleh menggunakan dan membincangkan segala-galanya di dalamnya.
desc-v-1 = { $subject } mempunyai visual yang menambah makna atau rasa, tetapi berfungsi sepenuhnya tanpa penglihatan.
desc-v-low = { $subject } hanya memerlukan penglihatan asas, dengan bentuk besar, kontras tinggi dan antara muka ringkas.
desc-v-std = { $subject } menggunakan penglihatan normal untuk menu, teks dan petunjuk visual biasa.
desc-v-heavy = { $subject } mempunyai keperluan penglihatan yang tinggi, seperti antara muka sangat kecil, petunjuk warna sahaja atau skrin padat.

desc-a-0 = { $subject } tidak memerlukan bunyi langsung. Pengguna pekak boleh menggunakan dan membincangkan segala-galanya di dalamnya.
desc-a-1 = { $subject } mempunyai bunyi yang menambah makna atau rasa, tetapi berfungsi sepenuhnya tanpa pendengaran.
desc-a-low = { $subject } hanya memerlukan kesedaran bunyi asas.
desc-a-std = { $subject } menggunakan pendengaran normal untuk pertuturan dan petunjuk bunyi biasa.
desc-a-heavy = { $subject } memerlukan pendengaran yang baik, seperti ketepatan irama atau mendengar arah bunyi.

desc-i-low = { $subject } menggunakan tindakan yang tenang dan ringkas.
desc-i-std = { $subject } menggunakan kelajuan normal dan kawalan harian.
desc-i-heavy = { $subject } memerlukan tindak balas pantas, pemasa ketat atau kawalan intensif.

desc-l-0 = { $subject } tiada perkataan di mana-mana.
desc-l-1 = { $subject } mempunyai perkataan, tetapi berfungsi menggunakan ikon dan visual semata-mata.
desc-l-low = { $subject } hanya menggunakan perkataan mudah, label pendek dan arahan jelas.
desc-l-std = { $subject } menggunakan bahasa normal untuk menu dan dialog harian.
desc-l-heavy = { $subject } menggunakan bahasa yang berat, seperti teks panjang, permainan kata atau pertuturan pantas.

assisted-v = Menyertakan pilihan penglihatan seperti mod buta warna atau antara muka boleh ubah saiz.
assisted-a = Menyertakan pilihan bunyi seperti sari kata atau peluncur kelantangan berasingan.
assisted-i = Menyertakan pilihan input seperti kekunci tersuai atau mod bantuan.
assisted-l = Menyertakan pilihan bahasa seperti fon mesra disleksia atau bahasa mudah.

extra-accepted-input = Input diterima: { $methods }.
extra-or = atau
extra-no-lang = Tiada perkataan bertulis atau pertuturan.
extra-lang-count = Menyokong { $count } bahasa.
extra-lang-list = Bahasa yang disokong: { $list }.

# Browse page
search-title = Layari Daftar - VAIL
search-empty-title = Tiada entri yang sepadan ditemui
search-empty-body = Tidak jumpa apa yang kamu cari?
search-empty-cta = Tambah sendiri
search-inspect-tag = Periksa tag VAIL
search-pagination = Penomboran halaman
search-prev = Sebelumnya
search-next = Seterusnya
search-page-of = Halaman { $current } daripada { $total }
search-status = Memaparkan { $shown } daripada { $total } entri, halaman { $current } daripada { $totalPages }.
search-status-empty = Tiada entri yang sepadan ditemui.

# Quiz page
quiz-title = Cipta Tag VAIL - VAIL
quiz-step-status = Langkah { $current } daripada { $total }
quiz-cat-heading = Untuk apakah ini?
quiz-cat-game = Permainan
quiz-cat-game-desc = Permainan video atau permainan interaktif
quiz-cat-software = Perisian
quiz-cat-software-desc = Aplikasi, alat atau program
quiz-cat-website = Laman web
quiz-cat-website-desc = Halaman web atau kedai dalam talian
quiz-cat-service = Perkhidmatan
quiz-cat-service-desc = Perbankan, tempahan, perjalanan atau sokongan
quiz-cat-experience = Pengalaman
quiz-cat-experience-desc = VR/AR, bilik melarikan diri atau muzium
quiz-cat-thing = Benda
quiz-cat-thing-desc = Peranti, mesin tiket atau benda lain

quiz-v-tier-heading = Berapa banyak penglihatan yang diperlukan oleh { $subject-mid }?
quiz-v-assisted-heading = Adakah { $subject-mid } menyertakan pilihan penglihatan?
quiz-v-assisted-yes-desc = Mod buta warna, antara muka boleh ubah saiz, kontras tinggi atau penceritaan skrin
quiz-v-assisted-no-desc = Tiada pilihan penglihatan terbina dalam

quiz-a-tier-heading = Berapa banyak pendengaran yang diperlukan oleh { $subject-mid }?
quiz-a-assisted-heading = Adakah { $subject-mid } menyertakan pilihan bunyi?
quiz-a-assisted-yes-desc = Sari kata, petunjuk bunyi visual atau peluncur kelantangan berasingan
quiz-a-assisted-no-desc = Tiada pilihan bunyi terbina dalam

quiz-i-tier-heading = Sejauh mana mencabarnya kawalan dan masa untuk { $subject-mid }?
quiz-i-tier-note = Input sentiasa diperlukan, jadi `0` dan `1` tidak terpakai.
quiz-i-assisted-heading = Adakah { $subject-mid } menyertakan pilihan input?
quiz-i-assisted-yes-desc = Kekunci tersuai, togol dan bukannya tahan, peluncur kelajuan atau mod bantuan
quiz-i-assisted-no-desc = Tiada pilihan input terbina dalam
quiz-i-methods-heading = Peranti input manakah yang berfungsi dengannya?
quiz-i-methods-placeholder = cth. Tetikus + Papan kekunci, Sentuh
quiz-i-methods-group = Pilihan input { $index }
quiz-i-methods-remove = Buang pilihan input
quiz-i-methods-add = + Tambah pilihan input lain

quiz-l-tier-heading = Sejauh mana rumitnya bahasa dalam { $subject-mid }?
quiz-l-assisted-heading = Adakah { $subject-mid } menyertakan pilihan bahasa?
quiz-l-assisted-yes-desc = Fon mesra disleksia, bahasa mudah atau panduan perkataan
quiz-l-assisted-no-desc = Tiada pilihan bahasa terbina dalam
quiz-l-count-heading = Berapa banyak bahasa yang ada pada { $subject-mid }?
quiz-l-count-aria = Bilangan bahasa yang disokong
quiz-l-count-error = Masukkan nombor bulat 1 atau lebih.
quiz-l-count-note = Ditulis sebagai `({ $count })`.
quiz-l-codes-heading = Apakah { $count ->
    [one] bahasa
   *[other] bahasa-bahasa
} yang ada pada { $subject-mid }?
quiz-l-search-placeholder = Cari bahasa (cth. Melayu, ja, Sepanyol)
quiz-l-search-aria = Cari bahasa
quiz-l-selected-count = { $selected } / { $total } dipilih
quiz-l-empty = Tiada bahasa yang sepadan dengan "{ $query }".

quiz-yes = Ya
quiz-no = Tidak
quiz-result-heading = Tag VAIL kamu sudah sedia
quiz-open-explainer = Buka dalam Penerang
quiz-snippet-url = Pautan Penerang
quiz-snippet-tag = Tag Biasa
quiz-copy = Salin
quiz-copied = Disalin!
quiz-back = Kembali
quiz-start-over = Mula Semula
quiz-continue = Teruskan
quiz-finish = Tamat
quiz-add-to-registry = Tambah ke daftar

# Registry item & trait pages
item-meta-desc = Tag kebolehcapaian VAIL untuk { $title } ({ $category }): { $vail }.
item-edit-entry = Sunting di GitHub
item-like-this-g = Permainan seperti ini
item-like-this-s = Perisian seperti ini
item-like-this-w = Laman web seperti ini
item-like-this-v = Perkhidmatan seperti ini
item-like-this-e = Pengalaman seperti ini
item-like-this-t = Benda seperti ini

trait-across-categories = Merentas kategori ({ $count })
trait-no-vision = Penglihatan tidak diperlukan
trait-optional-vision = Penglihatan pilihan
trait-low-vision = Keperluan penglihatan rendah
trait-assisted-vision = Pilihan penglihatan
trait-heavy-vision = Keperluan penglihatan tinggi
trait-no-audio = Pendengaran tidak diperlukan
trait-optional-audio = Pendengaran pilihan
trait-low-audio = Keperluan pendengaran rendah
trait-assisted-audio = Pilihan bunyi
trait-heavy-audio = Keperluan pendengaran tinggi
trait-low-input = Keperluan input rendah
trait-assisted-input = Pilihan input
trait-heavy-input = Keperluan input tinggi
trait-no-language = Tanpa bahasa
trait-optional-language = Bahasa pilihan
trait-low-language = Bahasa asas
trait-assisted-language = Pilihan bahasa
trait-heavy-language = Keperluan bahasa tinggi

# Submit page
submit-title = Tambah ke Daftar
submit-lead = Tambah satu baris ke registry.csv di GitHub dan buka pull request.
submit-open-github = Sunting registry.csv di GitHub
