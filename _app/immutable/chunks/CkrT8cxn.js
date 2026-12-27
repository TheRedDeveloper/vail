var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Lompat ke konten utama\r
nav-primary = Navigasi utama\r
nav-create = Buat\r
nav-create-aria = Buat tag VAIL\r
nav-search = Jelajahi\r
nav-search-aria = Jelajahi registri\r
nav-search-placeholder = Cari berdasarkan judul atau tag VAIL (mis. Celeste, L0, I!*)\r
nav-a11y-aria = Opsi tampilan dan baca\r
nav-lang-aria = Bahasa: { $name }\r
opens-new-tab = (terbuka di tab baru)\r
\r
# Accessibility menu\r
a11y-menu-title = Tampilan & Baca\r
a11y-theme-label = Tema\r
a11y-theme-dark = Gelap\r
a11y-theme-light = Terang\r
a11y-theme-high-contrast = Kontras Tinggi\r
a11y-scale-label = Ukuran Teks\r
a11y-font-label = Font Baca\r
a11y-font-default = Bawaan\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Reset ke bawaan\r
\r
# Language menu\r
lang-menu-title = Bahasa\r
lang-search-placeholder = Cari bahasa...\r
lang-search-aria = Cari bahasa antarmuka\r
lang-empty = Tidak ada bahasa yang cocok\r
\r
# Home page\r
site-description = VAIL adalah tag aksesibilitas yang singkat dan mudah dibaca untuk game, perangkat lunak, dan hal interaktif.\r
home-lead = Tag aksesibilitas singkat untuk game, perangkat lunak, dan hal interaktif. Tag VAIL menunjukkan apa yang dibutuhkan sesuatu dari penglihatan, pendengaran, input fisik, dan bahasamu.\r
home-example = Contoh:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = klik untuk melihat artinya atau\r
home-example-aria = Periksa contoh tag VAIL { $tag }\r
home-browse-tags = jelajahi tag\r
home-create-own = buat punyamu\r
\r
home-demands = Kebutuhan\r
pillar-vision = Penglihatan\r
pillar-vision-desc = Seberapa banyak penglihatan yang dibutuhkan, dari bisa dimainkan tanpa melihat hingga layar yang ramai.\r
pillar-audio = Pendengaran\r
pillar-audio-desc = Seberapa banyak pendengaran yang dibutuhkan, dari bisa dipakai tanpa suara hingga petunjuk suara wajib.\r
pillar-input = Input\r
pillar-input-desc = Seberapa cepat atau rumit kontrolnya, serta perangkat yang didukung.\r
pillar-language = Bahasa\r
pillar-language-desc = Seberapa rumit bahasanya dan bahasa apa saja yang tersedia.\r
\r
home-scale = Skala\r
tier-0-label = Tidak perlu\r
tier-0-symbol-sr = Simbol 0:\r
tier-0-desc = Tidak dibutuhkan untuk pengalaman penuh; tidak ada yang hilang tanpanya (mis. \`A0\` tanpa suara atau teks lengkap, \`L0\` tanpa kata).\r
tier-1-label = Opsional\r
tier-1-symbol-sr = Simbol 1:\r
tier-1-desc = Menambah makna, suasana, atau rasa, tetapi tetap berfungsi penuh tanpanya (mis. musik di \`A1\`, visual di \`V1\`).\r
tier-low-label = Rendah\r
tier-low-symbol-sr = Simbol - (tanda hubung):\r
tier-low-desc = Kebutuhan sangat ringan: antarmuka besar, tempo santai, atau label singkat dan sederhana.\r
tier-std-label = Standar\r
tier-std-symbol-sr = Kosong (tanpa simbol):\r
tier-std-desc = Ekspektasi sehari-hari yang wajar untuk perangkat lunak atau game.\r
tier-heavy-label = Tinggi\r
tier-heavy-symbol-sr = Simbol ! (tanda seru):\r
tier-heavy-desc = Kebutuhan tinggi: batas waktu ketat, petunjuk suara wajib, antarmuka sangat kecil, atau bahasa berat.\r
tier-assisted-label = Berbantuan\r
tier-assisted-symbol-sr = Simbol * (tanda bintang):\r
tier-assisted-desc = Tambahkan ke tingkat mana pun jika tersedia opsi aksesibilitas bawaan.\r
\r
home-devices-title = Kode Perangkat Input\r
home-devices-note = Digabung = DAN (\`mk\`), garis miring = ATAU (\`m/t\`).\r
home-lang-codes-title = Kode Bahasa\r
home-lang-codes-note = Kode bahasa dua huruf mengikuti tingkat \`L\`.\r
home-lang-code-0 = Tanpa kata (tanpa kode)\r
home-lang-code-1-3 = Kode digabung dengan \`/\` (mis. \`Len/de\`)\r
home-lang-code-4-plus = Jumlah total dalam kurung (mis. \`L(12)\`)\r
\r
# Input devices\r
device-m = Tetikus\r
device-k = Papan ketik\r
device-t = Sentuh\r
device-p = Pena\r
device-g = Gamepad\r
device-w = Setir\r
device-w-full = Setir balap\r
device-n = Gerak\r
device-b = Tubuh\r
device-c = Kamera\r
device-v = Suara\r
device-s = Sakelar\r
device-s-full = Sakelar adaptif\r
device-o = Lainnya\r
device-o-full = Input lainnya\r
\r
# Tag explainer & parser\r
explainer-no-tag = Tidak ada tag VAIL yang diberikan\r
explainer-hint-default = Letakkan tag VAIL setelah \`#\` di URL.\r
explainer-invalid-title = Tag VAIL Tidak Valid\r
explainer-expected-format = Format yang diharapkan: V[tingkat][*]:A[tingkat][*]:I[tingkat][*][perangkat]:L[tingkat][*][bahasa]\r
explainer-read-overview = Baca ringkasan VAIL\r
tag-aria = Tag VAIL { $tag }\r
\r
error-empty-tag = Tag VAIL kosong.\r
error-slot-count = Diharapkan 4 bagian yang dipisahkan titik dua (V:A:I:L), ditemukan { $count }.\r
error-invalid-input-tier = Input (I) tidak boleh memakai 0 atau 1; input selalu dibutuhkan.\r
error-invalid-syntax = Satu atau beberapa bagian tidak cocok dengan format VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Game ini\r
    [s] Perangkat lunak ini\r
    [w] Situs web ini\r
    [v] Layanan ini\r
    [e] Pengalaman ini\r
   *[t] Benda ini\r
}\r
subject-mid = { $categoryType ->\r
    [g] game ini\r
    [s] perangkat lunak ini\r
    [w] situs web ini\r
    [v] layanan ini\r
    [e] pengalaman ini\r
   *[t] benda ini\r
}\r
\r
desc-v-0 = { $subject } sama sekali tidak membutuhkan penglihatan. Pengguna tunanetra dapat memakai dan membicarakan semuanya di dalamnya.\r
desc-v-1 = { $subject } memiliki visual yang menambah makna atau rasa, tetapi berfungsi penuh tanpa melihat.\r
desc-v-low = { $subject } hanya membutuhkan penglihatan dasar, dengan bentuk besar, kontras tinggi, dan antarmuka sederhana.\r
desc-v-std = { $subject } menggunakan penglihatan normal untuk menu, teks, dan petunjuk visual biasa.\r
desc-v-heavy = { $subject } memiliki kebutuhan visual tinggi, seperti antarmuka sangat kecil, petunjuk hanya warna, atau layar ramai.\r
\r
desc-a-0 = { $subject } sama sekali tidak membutuhkan suara. Pengguna tuli dapat memakai dan membicarakan semuanya di dalamnya.\r
desc-a-1 = { $subject } memiliki suara yang menambah makna atau rasa, tetapi berfungsi penuh tanpa mendengar.\r
desc-a-low = { $subject } hanya membutuhkan kepekaan suara dasar.\r
desc-a-std = { $subject } menggunakan pendengaran normal untuk percakapan dan petunjuk suara biasa.\r
desc-a-heavy = { $subject } membutuhkan pendengaran yang baik, seperti ketepatan ritme atau mendengar arah suara.\r
\r
desc-i-low = { $subject } menggunakan aksi yang tenang dan sederhana.\r
desc-i-std = { $subject } menggunakan kecepatan normal dan kontrol sehari-hari.\r
desc-i-heavy = { $subject } membutuhkan reaksi cepat, batas waktu ketat, atau kontrol intens.\r
\r
desc-l-0 = { $subject } tidak memiliki kata sama sekali.\r
desc-l-1 = { $subject } memiliki kata, tetapi berfungsi hanya dengan ikon dan gambar.\r
desc-l-low = { $subject } hanya memakai kata sederhana, label pendek, dan petunjuk jelas.\r
desc-l-std = { $subject } memakai bahasa normal untuk menu dan dialog sehari-hari.\r
desc-l-heavy = { $subject } memakai bahasa yang berat, seperti teks panjang, permainan kata, atau ucapan cepat.\r
\r
assisted-v = Menyertakan opsi penglihatan seperti mode buta warna atau antarmuka yang dapat diubah ukurannya.\r
assisted-a = Menyertakan opsi suara seperti takarir atau penggeser volume terpisah.\r
assisted-i = Menyertakan opsi kontrol seperti tombol ubah suai atau mode bantuan.\r
assisted-l = Menyertakan opsi bahasa seperti font ramah disleksia atau bahasa sederhana.\r
\r
extra-accepted-input = Input yang diterima: { $methods }.\r
extra-or = atau\r
extra-no-lang = Tidak ada kata tertulis atau terucap.\r
extra-lang-count = Mendukung { $count } bahasa.\r
extra-lang-list = { $count ->\r
    [one] Bahasa yang didukung\r
   *[other] Bahasa yang didukung\r
}: { $list }.\r
\r
# Browse page\r
search-title = Jelajahi Registri - VAIL\r
search-empty-title = Tidak ada entri yang cocok\r
search-empty-body = Tidak menemukan yang kamu cari?\r
search-empty-cta = Tambahkan sendiri\r
search-inspect-tag = Periksa tag VAIL\r
search-pagination = Penomoran halaman\r
search-prev = Sebelumnya\r
search-next = Berikutnya\r
search-page-of = Halaman { $current } dari { $total }\r
search-status = Menampilkan { $shown } dari { $total } { $total ->\r
    [one] entri\r
   *[other] entri\r
}, halaman { $current } dari { $totalPages }.\r
search-status-empty = Tidak ada entri yang cocok.\r
\r
# Quiz page\r
quiz-title = Buat Tag VAIL - VAIL\r
quiz-step-status = Langkah { $current } dari { $total }\r
quiz-cat-heading = Ini untuk apa?\r
quiz-cat-game = Game\r
quiz-cat-game-desc = Video game atau game interaktif\r
quiz-cat-software = Perangkat lunak\r
quiz-cat-software-desc = Aplikasi, alat, atau program\r
quiz-cat-website = Situs web\r
quiz-cat-website-desc = Halaman web atau toko online\r
quiz-cat-service = Layanan\r
quiz-cat-service-desc = Perbankan, pemesanan, perjalanan, atau dukungan\r
quiz-cat-experience = Pengalaman\r
quiz-cat-experience-desc = VR/AR, ruang pelarian, atau museum\r
quiz-cat-thing = Benda\r
quiz-cat-thing-desc = Perangkat, mesin tiket, atau benda lainnya\r
\r
quiz-v-tier-heading = Seberapa banyak penglihatan yang dibutuhkan { $subject-mid }?\r
quiz-v-assisted-heading = Apakah { $subject-mid } menyertakan opsi penglihatan?\r
quiz-v-assisted-yes-desc = Mode buta warna, antarmuka ubah ukuran, kontras tinggi, atau narasi layar\r
quiz-v-assisted-no-desc = Tidak ada opsi penglihatan bawaan\r
\r
quiz-a-tier-heading = Seberapa banyak pendengaran yang dibutuhkan { $subject-mid }?\r
quiz-a-assisted-heading = Apakah { $subject-mid } menyertakan opsi suara?\r
quiz-a-assisted-yes-desc = Takarir, petunjuk suara visual, atau penggeser volume terpisah\r
quiz-a-assisted-no-desc = Tidak ada opsi suara bawaan\r
\r
quiz-i-tier-heading = Seberapa menuntut kontrol dan ketepatan waktu untuk { $subject-mid }?\r
quiz-i-tier-note = Input selalu dibutuhkan, jadi \`0\` dan \`1\` tidak berlaku.\r
quiz-i-assisted-heading = Apakah { $subject-mid } menyertakan opsi kontrol?\r
quiz-i-assisted-yes-desc = Tombol ubah suai, beralih alih-alih menahan, penggeser kecepatan, atau mode bantuan\r
quiz-i-assisted-no-desc = Tidak ada opsi kontrol bawaan\r
quiz-i-methods-heading = Perangkat input apa saja yang berfungsi?\r
quiz-i-methods-placeholder = mis. Tetikus + Papan ketik, Sentuh\r
quiz-i-methods-group = Opsi input { $index }\r
quiz-i-methods-remove = Hapus opsi input\r
quiz-i-methods-add = + Tambah opsi input lain\r
\r
quiz-l-tier-heading = Seberapa rumit bahasa di dalam { $subject-mid }?\r
quiz-l-assisted-heading = Apakah { $subject-mid } menyertakan opsi bahasa?\r
quiz-l-assisted-yes-desc = Font ramah disleksia, bahasa sederhana, atau panduan kata\r
quiz-l-assisted-no-desc = Tidak ada opsi bahasa bawaan\r
quiz-l-count-heading = Berapa banyak bahasa yang dimiliki { $subject-mid }?\r
quiz-l-count-aria = Jumlah bahasa yang didukung\r
quiz-l-count-error = Masukkan bilangan bulat 1 atau lebih.\r
quiz-l-count-note = Ditulis sebagai \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Bahasa apa\r
   *[other] Bahasa apa saja\r
} yang dimiliki { $subject-mid }?\r
quiz-l-search-placeholder = Cari bahasa (mis. Indonesia, ja, Spanyol)\r
quiz-l-search-aria = Cari bahasa\r
quiz-l-selected-count = { $selected } / { $total } dipilih\r
quiz-l-empty = Tidak ada bahasa yang cocok dengan "{ $query }".\r
\r
quiz-yes = Ya\r
quiz-no = Tidak\r
quiz-result-heading = Tag VAIL-mu sudah siap\r
quiz-open-explainer = Buka di Penjelas\r
quiz-snippet-url = Tautan Penjelas\r
quiz-snippet-tag = Tag Polos\r
quiz-copy = Salin\r
quiz-copied = Tersalin!\r
quiz-back = Kembali\r
quiz-start-over = Mulai Ulang\r
quiz-continue = Lanjut\r
quiz-finish = Selesai\r
quiz-add-to-registry = Tambah ke registri\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) tag aksesibilitas VAIL: { $vail }.\r
item-edit-entry = Edit di GitHub\r
item-like-this-g = Game seperti ini\r
item-like-this-s = Perangkat lunak seperti ini\r
item-like-this-w = Situs web seperti ini\r
item-like-this-v = Layanan seperti ini\r
item-like-this-e = Pengalaman seperti ini\r
item-like-this-t = Benda seperti ini\r
\r
trait-across-categories = Di semua kategori ({ $count })\r
trait-no-vision = Tidak butuh penglihatan\r
trait-optional-vision = Penglihatan opsional\r
trait-low-vision = Butuh sedikit penglihatan\r
trait-assisted-vision = Opsi penglihatan\r
trait-heavy-vision = Butuh banyak penglihatan\r
trait-no-audio = Tidak butuh suara\r
trait-optional-audio = Pendengaran opsional\r
trait-low-audio = Butuh sedikit suara\r
trait-assisted-audio = Opsi suara\r
trait-heavy-audio = Butuh banyak suara\r
trait-low-input = Kontrol ringan\r
trait-assisted-input = Opsi kontrol\r
trait-heavy-input = Kontrol berat\r
trait-no-language = Tanpa bahasa\r
trait-optional-language = Bahasa opsional\r
trait-low-language = Bahasa sederhana\r
trait-assisted-language = Opsi bahasa\r
trait-heavy-language = Bahasa berat\r
\r
# Submit page\r
submit-title = Tambah ke Registri\r
submit-lead = Tambahkan satu baris ke registry.csv di GitHub lalu buka pull request.\r
submit-open-github = Edit registry.csv di GitHub\r
`;export{e as default};