var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Langkau ke kandungan utama\r
nav-primary = Navigasi utama\r
nav-create = Cipta\r
nav-create-aria = Cipta tag VAIL\r
nav-search = Layari\r
nav-search-aria = Layari daftar\r
nav-search-placeholder = Cari mengikut tajuk atau tag VAIL (cth. Celeste, L0, I!*)\r
nav-a11y-aria = Pilihan paparan dan bacaan\r
nav-lang-aria = Bahasa: { $name }\r
opens-new-tab = (dibuka dalam tab baharu)\r
\r
# Accessibility menu\r
a11y-menu-title = Paparan & Bacaan\r
a11y-theme-label = Tema\r
a11y-theme-dark = Gelap\r
a11y-theme-light = Cerah\r
a11y-theme-high-contrast = Kontras Tinggi\r
a11y-scale-label = Saiz Teks\r
a11y-font-label = Fon Bacaan\r
a11y-font-default = Lalai\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Tetapkan semula ke lalai\r
\r
# Language menu\r
lang-menu-title = Bahasa\r
lang-search-placeholder = Cari bahasa...\r
lang-search-aria = Cari bahasa antara muka\r
lang-empty = Tiada bahasa yang sepadan\r
\r
# Home page\r
site-description = VAIL ialah tag kebolehcapaian yang ringkas dan mudah dibaca untuk permainan, perisian dan perkara interaktif.\r
home-lead = Tag kebolehcapaian ringkas untuk permainan, perisian dan perkara interaktif. Tag VAIL menunjukkan apa yang diperlukan oleh sesuatu daripada penglihatan, pendengaran, input fizikal dan bahasa kamu.\r
home-example = Contoh:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klik untuk lihat maksudnya atau\r
home-example-aria = Periksa contoh tag VAIL { $tag }\r
home-browse-tags = layari tag\r
home-create-own = cipta sendiri\r
\r
home-demands = Keperluan\r
pillar-vision = Penglihatan\r
pillar-vision-desc = Sejauh mana penglihatan diperlukan, daripada boleh dimainkan tanpa melihat hingga skrin yang padat.\r
pillar-audio = Pendengaran\r
pillar-audio-desc = Sejauh mana pendengaran diperlukan, daripada mesra senyap hingga petunjuk bunyi wajib.\r
pillar-input = Input\r
pillar-input-desc = Sejauh mana pantas atau rumit kawalannya, serta peranti yang disokong.\r
pillar-language = Bahasa\r
pillar-language-desc = Sejauh mana rumit bahasanya dan bahasa apa yang disertakan.\r
\r
home-scale = Skala\r
tier-0-label = Tidak perlu\r
tier-0-symbol-sr = Simbol 0:\r
tier-0-desc = Tidak diperlukan untuk pengalaman penuh; tiada yang hilang tanpanya (cth. \`A0\` senyap atau sari kata penuh, \`L0\` tiada perkataan).\r
tier-1-label = Pilihan\r
tier-1-symbol-sr = Simbol 1:\r
tier-1-desc = Menambah makna, suasana atau rasa, tetapi berfungsi sepenuhnya tanpanya (cth. muzik dalam \`A1\`, visual dalam \`V1\`).\r
tier-low-label = Rendah\r
tier-low-symbol-sr = Simbol - (sengkang):\r
tier-low-desc = Keperluan sangat ringan: antara muka besar, rentak santai atau label ringkas dan pendek.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Kosong (tiada simbol):\r
tier-std-desc = Jangkaan harian biasa untuk perisian atau permainan.\r
tier-heavy-label = Tinggi\r
tier-heavy-symbol-sr = Simbol ! (tanda seru):\r
tier-heavy-desc = Keperluan tinggi: pemasa ketat, petunjuk bunyi wajib, antara muka sangat kecil atau bahasa berat.\r
tier-assisted-label = Berbantu\r
tier-assisted-symbol-sr = Simbol * (asterisk):\r
tier-assisted-desc = Tambah pada mana-mana tahap apabila pilihan kebolehcapaian terbina dalam disertakan.\r
\r
home-devices-title = Kod Peranti Input\r
home-devices-note = Bersama = DAN (\`mk\`), garis miring = ATAU (\`m/t\`).\r
home-lang-codes-title = Kod Bahasa\r
home-lang-codes-note = Kod bahasa dua huruf mengikut selepas tahap \`L\`.\r
home-lang-code-0 = Tiada perkataan (tiada kod)\r
home-lang-code-1-3 = Kod disambung dengan \`/\` (cth. \`Len/de\`)\r
home-lang-code-4-plus = Jumlah keseluruhan dalam kurungan (cth. \`L(12)\`)\r
\r
# Input devices\r
device-m = Tetikus\r
device-k = Papan kekunci\r
device-t = Sentuh\r
device-p = Pen\r
device-g = Pad permainan\r
device-w = Stereng\r
device-w-full = Stereng perlumbaan\r
device-n = Gerakan\r
device-b = Badan\r
device-c = Kamera\r
device-v = Suara\r
device-s = Suis\r
device-s-full = Suis adaptif\r
device-o = Lain-lain\r
device-o-full = Input lain\r
\r
# Tag explainer & parser\r
explainer-no-tag = Tiada tag VAIL diberikan\r
explainer-hint-default = Letakkan tag VAIL selepas \`#\` dalam URL.\r
explainer-invalid-title = Tag VAIL Tidak Sah\r
explainer-expected-format = Format dijangka: V[tahap][*]:A[tahap][*]:I[tahap][*][peranti]:L[tahap][*][bahasa]\r
explainer-read-overview = Baca ringkasan VAIL\r
tag-aria = Tag VAIL { $tag }\r
\r
error-empty-tag = Tag VAIL kosong.\r
error-slot-count = Dijangka 4 bahagian dipisahkan oleh titik bertindih (V:A:I:L), ditemui { $count }.\r
error-invalid-input-tier = Input (I) tidak boleh menggunakan 0 atau 1; input sentiasa diperlukan.\r
error-invalid-syntax = Satu atau lebih bahagian tidak sepadan dengan format VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Permainan ini\r
    [s] Perisian ini\r
    [w] Laman web ini\r
    [v] Perkhidmatan ini\r
    [e] Pengalaman ini\r
   *[t] Benda ini\r
}\r
subject-mid = { $categoryType ->\r
    [g] permainan ini\r
    [s] perisian ini\r
    [w] laman web ini\r
    [v] perkhidmatan ini\r
    [e] pengalaman ini\r
   *[t] benda ini\r
}\r
\r
desc-v-0 = { $subject } tidak memerlukan penglihatan langsung. Pengguna buta boleh menggunakan dan membincangkan segala-galanya di dalamnya.\r
desc-v-1 = { $subject } mempunyai visual yang menambah makna atau rasa, tetapi berfungsi sepenuhnya tanpa penglihatan.\r
desc-v-low = { $subject } hanya memerlukan penglihatan asas, dengan bentuk besar, kontras tinggi dan antara muka ringkas.\r
desc-v-std = { $subject } menggunakan penglihatan normal untuk menu, teks dan petunjuk visual biasa.\r
desc-v-heavy = { $subject } mempunyai keperluan penglihatan yang tinggi, seperti antara muka sangat kecil, petunjuk warna sahaja atau skrin padat.\r
\r
desc-a-0 = { $subject } tidak memerlukan bunyi langsung. Pengguna pekak boleh menggunakan dan membincangkan segala-galanya di dalamnya.\r
desc-a-1 = { $subject } mempunyai bunyi yang menambah makna atau rasa, tetapi berfungsi sepenuhnya tanpa pendengaran.\r
desc-a-low = { $subject } hanya memerlukan kesedaran bunyi asas.\r
desc-a-std = { $subject } menggunakan pendengaran normal untuk pertuturan dan petunjuk bunyi biasa.\r
desc-a-heavy = { $subject } memerlukan pendengaran yang baik, seperti ketepatan irama atau mendengar arah bunyi.\r
\r
desc-i-low = { $subject } menggunakan tindakan yang tenang dan ringkas.\r
desc-i-std = { $subject } menggunakan kelajuan normal dan kawalan harian.\r
desc-i-heavy = { $subject } memerlukan tindak balas pantas, pemasa ketat atau kawalan intensif.\r
\r
desc-l-0 = { $subject } tiada perkataan di mana-mana.\r
desc-l-1 = { $subject } mempunyai perkataan, tetapi berfungsi menggunakan ikon dan visual semata-mata.\r
desc-l-low = { $subject } hanya menggunakan perkataan mudah, label pendek dan arahan jelas.\r
desc-l-std = { $subject } menggunakan bahasa normal untuk menu dan dialog harian.\r
desc-l-heavy = { $subject } menggunakan bahasa yang berat, seperti teks panjang, permainan kata atau pertuturan pantas.\r
\r
assisted-v = Menyertakan pilihan penglihatan seperti mod buta warna atau antara muka boleh ubah saiz.\r
assisted-a = Menyertakan pilihan bunyi seperti sari kata atau peluncur kelantangan berasingan.\r
assisted-i = Menyertakan pilihan input seperti kekunci tersuai atau mod bantuan.\r
assisted-l = Menyertakan pilihan bahasa seperti fon mesra disleksia atau bahasa mudah.\r
\r
extra-accepted-input = Input diterima: { $methods }.\r
extra-or = atau\r
extra-no-lang = Tiada perkataan bertulis atau pertuturan.\r
extra-lang-count = Menyokong { $count } bahasa.\r
extra-lang-list = Bahasa yang disokong: { $list }.\r
\r
# Browse page\r
search-title = Layari Daftar - VAIL\r
search-empty-title = Tiada entri yang sepadan ditemui\r
search-empty-body = Tidak jumpa apa yang kamu cari?\r
search-empty-cta = Tambah sendiri\r
search-inspect-tag = Periksa tag VAIL\r
search-pagination = Penomboran halaman\r
search-prev = Sebelumnya\r
search-next = Seterusnya\r
search-page-of = Halaman { $current } daripada { $total }\r
search-status = Memaparkan { $shown } daripada { $total } entri, halaman { $current } daripada { $totalPages }.\r
search-status-empty = Tiada entri yang sepadan ditemui.\r
\r
# Quiz page\r
quiz-title = Cipta Tag VAIL - VAIL\r
quiz-step-status = Langkah { $current } daripada { $total }\r
quiz-cat-heading = Untuk apakah ini?\r
quiz-cat-game = Permainan\r
quiz-cat-game-desc = Permainan video atau permainan interaktif\r
quiz-cat-software = Perisian\r
quiz-cat-software-desc = Aplikasi, alat atau program\r
quiz-cat-website = Laman web\r
quiz-cat-website-desc = Halaman web atau kedai dalam talian\r
quiz-cat-service = Perkhidmatan\r
quiz-cat-service-desc = Perbankan, tempahan, perjalanan atau sokongan\r
quiz-cat-experience = Pengalaman\r
quiz-cat-experience-desc = VR/AR, bilik melarikan diri atau muzium\r
quiz-cat-thing = Benda\r
quiz-cat-thing-desc = Peranti, mesin tiket atau benda lain\r
\r
quiz-v-tier-heading = Berapa banyak penglihatan yang diperlukan oleh { $subject-mid }?\r
quiz-v-assisted-heading = Adakah { $subject-mid } menyertakan pilihan penglihatan?\r
quiz-v-assisted-yes-desc = Mod buta warna, antara muka boleh ubah saiz, kontras tinggi atau penceritaan skrin\r
quiz-v-assisted-no-desc = Tiada pilihan penglihatan terbina dalam\r
\r
quiz-a-tier-heading = Berapa banyak pendengaran yang diperlukan oleh { $subject-mid }?\r
quiz-a-assisted-heading = Adakah { $subject-mid } menyertakan pilihan bunyi?\r
quiz-a-assisted-yes-desc = Sari kata, petunjuk bunyi visual atau peluncur kelantangan berasingan\r
quiz-a-assisted-no-desc = Tiada pilihan bunyi terbina dalam\r
\r
quiz-i-tier-heading = Sejauh mana mencabarnya kawalan dan masa untuk { $subject-mid }?\r
quiz-i-tier-note = Input sentiasa diperlukan, jadi \`0\` dan \`1\` tidak terpakai.\r
quiz-i-assisted-heading = Adakah { $subject-mid } menyertakan pilihan input?\r
quiz-i-assisted-yes-desc = Kekunci tersuai, togol dan bukannya tahan, peluncur kelajuan atau mod bantuan\r
quiz-i-assisted-no-desc = Tiada pilihan input terbina dalam\r
quiz-i-methods-heading = Peranti input manakah yang berfungsi dengannya?\r
quiz-i-methods-placeholder = cth. Tetikus + Papan kekunci, Sentuh\r
quiz-i-methods-group = Pilihan input { $index }\r
quiz-i-methods-remove = Buang pilihan input\r
quiz-i-methods-add = + Tambah pilihan input lain\r
\r
quiz-l-tier-heading = Sejauh mana rumitnya bahasa dalam { $subject-mid }?\r
quiz-l-assisted-heading = Adakah { $subject-mid } menyertakan pilihan bahasa?\r
quiz-l-assisted-yes-desc = Fon mesra disleksia, bahasa mudah atau panduan perkataan\r
quiz-l-assisted-no-desc = Tiada pilihan bahasa terbina dalam\r
quiz-l-count-heading = Berapa banyak bahasa yang ada pada { $subject-mid }?\r
quiz-l-count-aria = Bilangan bahasa yang disokong\r
quiz-l-count-error = Masukkan nombor bulat 1 atau lebih.\r
quiz-l-count-note = Ditulis sebagai \`({ $count })\`.\r
quiz-l-codes-heading = Apakah { $count ->\r
    [one] bahasa\r
   *[other] bahasa-bahasa\r
} yang ada pada { $subject-mid }?\r
quiz-l-search-placeholder = Cari bahasa (cth. Melayu, ja, Sepanyol)\r
quiz-l-search-aria = Cari bahasa\r
quiz-l-selected-count = { $selected } / { $total } dipilih\r
quiz-l-empty = Tiada bahasa yang sepadan dengan "{ $query }".\r
\r
quiz-yes = Ya\r
quiz-no = Tidak\r
quiz-result-heading = Tag VAIL kamu sudah sedia\r
quiz-open-explainer = Buka dalam Penerang\r
quiz-snippet-url = Pautan Penerang\r
quiz-snippet-tag = Tag Biasa\r
quiz-copy = Salin\r
quiz-copied = Disalin!\r
quiz-back = Kembali\r
quiz-start-over = Mula Semula\r
quiz-continue = Teruskan\r
quiz-finish = Tamat\r
quiz-add-to-registry = Tambah ke daftar\r
\r
# Registry item & trait pages\r
item-meta-desc = Tag kebolehcapaian VAIL untuk { $title } ({ $category }): { $vail }.\r
item-edit-entry = Sunting di GitHub\r
item-like-this-g = Permainan seperti ini\r
item-like-this-s = Perisian seperti ini\r
item-like-this-w = Laman web seperti ini\r
item-like-this-v = Perkhidmatan seperti ini\r
item-like-this-e = Pengalaman seperti ini\r
item-like-this-t = Benda seperti ini\r
\r
trait-across-categories = Merentas kategori ({ $count })\r
trait-no-vision = Penglihatan tidak diperlukan\r
trait-optional-vision = Penglihatan pilihan\r
trait-low-vision = Keperluan penglihatan rendah\r
trait-assisted-vision = Pilihan penglihatan\r
trait-heavy-vision = Keperluan penglihatan tinggi\r
trait-no-audio = Pendengaran tidak diperlukan\r
trait-optional-audio = Pendengaran pilihan\r
trait-low-audio = Keperluan pendengaran rendah\r
trait-assisted-audio = Pilihan bunyi\r
trait-heavy-audio = Keperluan pendengaran tinggi\r
trait-low-input = Keperluan input rendah\r
trait-assisted-input = Pilihan input\r
trait-heavy-input = Keperluan input tinggi\r
trait-no-language = Tanpa bahasa\r
trait-optional-language = Bahasa pilihan\r
trait-low-language = Bahasa asas\r
trait-assisted-language = Pilihan bahasa\r
trait-heavy-language = Keperluan bahasa tinggi\r
\r
# Submit page\r
submit-title = Tambah ke Daftar\r
submit-lead = Tambah satu baris ke registry.csv di GitHub dan buka pull request.\r
submit-open-github = Sunting registry.csv di GitHub\r
`;export{e as default};