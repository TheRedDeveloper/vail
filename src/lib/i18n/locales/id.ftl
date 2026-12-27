# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Lompat ke konten utama
nav-primary = Navigasi utama
nav-create = Buat
nav-create-aria = Buat tag VAIL
nav-search = Jelajahi
nav-search-aria = Jelajahi registri
nav-search-placeholder = Cari berdasarkan judul atau tag VAIL (mis. Celeste, L0, I!*)
nav-a11y-aria = Opsi tampilan dan baca
nav-lang-aria = Bahasa: { $name }
opens-new-tab = (terbuka di tab baru)

# Accessibility menu
a11y-menu-title = Tampilan & Baca
a11y-theme-label = Tema
a11y-theme-dark = Gelap
a11y-theme-light = Terang
a11y-theme-high-contrast = Kontras Tinggi
a11y-scale-label = Ukuran Teks
a11y-font-label = Font Baca
a11y-font-default = Bawaan
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Reset ke bawaan

# Language menu
lang-menu-title = Bahasa
lang-search-placeholder = Cari bahasa...
lang-search-aria = Cari bahasa antarmuka
lang-empty = Tidak ada bahasa yang cocok

# Home page
site-description = VAIL adalah tag aksesibilitas yang singkat dan mudah dibaca untuk game, perangkat lunak, dan hal interaktif.
home-lead = Tag aksesibilitas singkat untuk game, perangkat lunak, dan hal interaktif. Tag VAIL menunjukkan apa yang dibutuhkan sesuatu dari penglihatan, pendengaran, input fisik, dan bahasamu.
home-example = Contoh:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = klik untuk melihat artinya atau
home-example-aria = Periksa contoh tag VAIL { $tag }
home-browse-tags = jelajahi tag
home-create-own = buat punyamu

home-demands = Kebutuhan
pillar-vision = Penglihatan
pillar-vision-desc = Seberapa banyak penglihatan yang dibutuhkan, dari bisa dimainkan tanpa melihat hingga layar yang ramai.
pillar-audio = Pendengaran
pillar-audio-desc = Seberapa banyak pendengaran yang dibutuhkan, dari bisa dipakai tanpa suara hingga petunjuk suara wajib.
pillar-input = Input
pillar-input-desc = Seberapa cepat atau rumit kontrolnya, serta perangkat yang didukung.
pillar-language = Bahasa
pillar-language-desc = Seberapa rumit bahasanya dan bahasa apa saja yang tersedia.

home-scale = Skala
tier-0-label = Tidak perlu
tier-0-symbol-sr = Simbol 0:
tier-0-desc = Tidak dibutuhkan untuk pengalaman penuh; tidak ada yang hilang tanpanya (mis. `A0` tanpa suara atau teks lengkap, `L0` tanpa kata).
tier-1-label = Opsional
tier-1-symbol-sr = Simbol 1:
tier-1-desc = Menambah makna, suasana, atau rasa, tetapi tetap berfungsi penuh tanpanya (mis. musik di `A1`, visual di `V1`).
tier-low-label = Rendah
tier-low-symbol-sr = Simbol - (tanda hubung):
tier-low-desc = Kebutuhan sangat ringan: antarmuka besar, tempo santai, atau label singkat dan sederhana.
tier-std-label = Standar
tier-std-symbol-sr = Kosong (tanpa simbol):
tier-std-desc = Ekspektasi sehari-hari yang wajar untuk perangkat lunak atau game.
tier-heavy-label = Tinggi
tier-heavy-symbol-sr = Simbol ! (tanda seru):
tier-heavy-desc = Kebutuhan tinggi: batas waktu ketat, petunjuk suara wajib, antarmuka sangat kecil, atau bahasa berat.
tier-assisted-label = Berbantuan
tier-assisted-symbol-sr = Simbol * (tanda bintang):
tier-assisted-desc = Tambahkan ke tingkat mana pun jika tersedia opsi aksesibilitas bawaan.

home-devices-title = Kode Perangkat Input
home-devices-note = Digabung = DAN (`mk`), garis miring = ATAU (`m/t`).
home-lang-codes-title = Kode Bahasa
home-lang-codes-note = Kode bahasa dua huruf mengikuti tingkat `L`.
home-lang-code-0 = Tanpa kata (tanpa kode)
home-lang-code-1-3 = Kode digabung dengan `/` (mis. `Len/de`)
home-lang-code-4-plus = Jumlah total dalam kurung (mis. `L(12)`)

# Input devices
device-m = Tetikus
device-k = Papan ketik
device-t = Sentuh
device-p = Pena
device-g = Gamepad
device-w = Setir
device-w-full = Setir balap
device-n = Gerak
device-b = Tubuh
device-c = Kamera
device-v = Suara
device-s = Sakelar
device-s-full = Sakelar adaptif
device-o = Lainnya
device-o-full = Input lainnya

# Tag explainer & parser
explainer-no-tag = Tidak ada tag VAIL yang diberikan
explainer-hint-default = Letakkan tag VAIL setelah `#` di URL.
explainer-invalid-title = Tag VAIL Tidak Valid
explainer-expected-format = Format yang diharapkan: V[tingkat][*]:A[tingkat][*]:I[tingkat][*][perangkat]:L[tingkat][*][bahasa]
explainer-read-overview = Baca ringkasan VAIL
tag-aria = Tag VAIL { $tag }

error-empty-tag = Tag VAIL kosong.
error-slot-count = Diharapkan 4 bagian yang dipisahkan titik dua (V:A:I:L), ditemukan { $count }.
error-invalid-input-tier = Input (I) tidak boleh memakai 0 atau 1; input selalu dibutuhkan.
error-invalid-syntax = Satu atau beberapa bagian tidak cocok dengan format VAIL.

subject = { $categoryType ->
    [g] Game ini
    [s] Perangkat lunak ini
    [w] Situs web ini
    [v] Layanan ini
    [e] Pengalaman ini
   *[t] Benda ini
}
subject-mid = { $categoryType ->
    [g] game ini
    [s] perangkat lunak ini
    [w] situs web ini
    [v] layanan ini
    [e] pengalaman ini
   *[t] benda ini
}

desc-v-0 = { $subject } sama sekali tidak membutuhkan penglihatan. Pengguna tunanetra dapat memakai dan membicarakan semuanya di dalamnya.
desc-v-1 = { $subject } memiliki visual yang menambah makna atau rasa, tetapi berfungsi penuh tanpa melihat.
desc-v-low = { $subject } hanya membutuhkan penglihatan dasar, dengan bentuk besar, kontras tinggi, dan antarmuka sederhana.
desc-v-std = { $subject } menggunakan penglihatan normal untuk menu, teks, dan petunjuk visual biasa.
desc-v-heavy = { $subject } memiliki kebutuhan visual tinggi, seperti antarmuka sangat kecil, petunjuk hanya warna, atau layar ramai.

desc-a-0 = { $subject } sama sekali tidak membutuhkan suara. Pengguna tuli dapat memakai dan membicarakan semuanya di dalamnya.
desc-a-1 = { $subject } memiliki suara yang menambah makna atau rasa, tetapi berfungsi penuh tanpa mendengar.
desc-a-low = { $subject } hanya membutuhkan kepekaan suara dasar.
desc-a-std = { $subject } menggunakan pendengaran normal untuk percakapan dan petunjuk suara biasa.
desc-a-heavy = { $subject } membutuhkan pendengaran yang baik, seperti ketepatan ritme atau mendengar arah suara.

desc-i-low = { $subject } menggunakan aksi yang tenang dan sederhana.
desc-i-std = { $subject } menggunakan kecepatan normal dan kontrol sehari-hari.
desc-i-heavy = { $subject } membutuhkan reaksi cepat, batas waktu ketat, atau kontrol intens.

desc-l-0 = { $subject } tidak memiliki kata sama sekali.
desc-l-1 = { $subject } memiliki kata, tetapi berfungsi hanya dengan ikon dan gambar.
desc-l-low = { $subject } hanya memakai kata sederhana, label pendek, dan petunjuk jelas.
desc-l-std = { $subject } memakai bahasa normal untuk menu dan dialog sehari-hari.
desc-l-heavy = { $subject } memakai bahasa yang berat, seperti teks panjang, permainan kata, atau ucapan cepat.

assisted-v = Menyertakan opsi penglihatan seperti mode buta warna atau antarmuka yang dapat diubah ukurannya.
assisted-a = Menyertakan opsi suara seperti takarir atau penggeser volume terpisah.
assisted-i = Menyertakan opsi kontrol seperti tombol ubah suai atau mode bantuan.
assisted-l = Menyertakan opsi bahasa seperti font ramah disleksia atau bahasa sederhana.

extra-accepted-input = Input yang diterima: { $methods }.
extra-or = atau
extra-no-lang = Tidak ada kata tertulis atau terucap.
extra-lang-count = Mendukung { $count } bahasa.
extra-lang-list = { $count ->
    [one] Bahasa yang didukung
   *[other] Bahasa yang didukung
}: { $list }.

# Browse page
search-title = Jelajahi Registri - VAIL
search-empty-title = Tidak ada entri yang cocok
search-empty-body = Tidak menemukan yang kamu cari?
search-empty-cta = Tambahkan sendiri
search-inspect-tag = Periksa tag VAIL
search-pagination = Penomoran halaman
search-prev = Sebelumnya
search-next = Berikutnya
search-page-of = Halaman { $current } dari { $total }
search-status = Menampilkan { $shown } dari { $total } { $total ->
    [one] entri
   *[other] entri
}, halaman { $current } dari { $totalPages }.
search-status-empty = Tidak ada entri yang cocok.

# Quiz page
quiz-title = Buat Tag VAIL - VAIL
quiz-step-status = Langkah { $current } dari { $total }
quiz-cat-heading = Ini untuk apa?
quiz-cat-game = Game
quiz-cat-game-desc = Video game atau game interaktif
quiz-cat-software = Perangkat lunak
quiz-cat-software-desc = Aplikasi, alat, atau program
quiz-cat-website = Situs web
quiz-cat-website-desc = Halaman web atau toko online
quiz-cat-service = Layanan
quiz-cat-service-desc = Perbankan, pemesanan, perjalanan, atau dukungan
quiz-cat-experience = Pengalaman
quiz-cat-experience-desc = VR/AR, ruang pelarian, atau museum
quiz-cat-thing = Benda
quiz-cat-thing-desc = Perangkat, mesin tiket, atau benda lainnya

quiz-v-tier-heading = Seberapa banyak penglihatan yang dibutuhkan { $subject-mid }?
quiz-v-assisted-heading = Apakah { $subject-mid } menyertakan opsi penglihatan?
quiz-v-assisted-yes-desc = Mode buta warna, antarmuka ubah ukuran, kontras tinggi, atau narasi layar
quiz-v-assisted-no-desc = Tidak ada opsi penglihatan bawaan

quiz-a-tier-heading = Seberapa banyak pendengaran yang dibutuhkan { $subject-mid }?
quiz-a-assisted-heading = Apakah { $subject-mid } menyertakan opsi suara?
quiz-a-assisted-yes-desc = Takarir, petunjuk suara visual, atau penggeser volume terpisah
quiz-a-assisted-no-desc = Tidak ada opsi suara bawaan

quiz-i-tier-heading = Seberapa menuntut kontrol dan ketepatan waktu untuk { $subject-mid }?
quiz-i-tier-note = Input selalu dibutuhkan, jadi `0` dan `1` tidak berlaku.
quiz-i-assisted-heading = Apakah { $subject-mid } menyertakan opsi kontrol?
quiz-i-assisted-yes-desc = Tombol ubah suai, beralih alih-alih menahan, penggeser kecepatan, atau mode bantuan
quiz-i-assisted-no-desc = Tidak ada opsi kontrol bawaan
quiz-i-methods-heading = Perangkat input apa saja yang berfungsi?
quiz-i-methods-placeholder = mis. Tetikus + Papan ketik, Sentuh
quiz-i-methods-group = Opsi input { $index }
quiz-i-methods-remove = Hapus opsi input
quiz-i-methods-add = + Tambah opsi input lain

quiz-l-tier-heading = Seberapa rumit bahasa di dalam { $subject-mid }?
quiz-l-assisted-heading = Apakah { $subject-mid } menyertakan opsi bahasa?
quiz-l-assisted-yes-desc = Font ramah disleksia, bahasa sederhana, atau panduan kata
quiz-l-assisted-no-desc = Tidak ada opsi bahasa bawaan
quiz-l-count-heading = Berapa banyak bahasa yang dimiliki { $subject-mid }?
quiz-l-count-aria = Jumlah bahasa yang didukung
quiz-l-count-error = Masukkan bilangan bulat 1 atau lebih.
quiz-l-count-note = Ditulis sebagai `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Bahasa apa
   *[other] Bahasa apa saja
} yang dimiliki { $subject-mid }?
quiz-l-search-placeholder = Cari bahasa (mis. Indonesia, ja, Spanyol)
quiz-l-search-aria = Cari bahasa
quiz-l-selected-count = { $selected } / { $total } dipilih
quiz-l-empty = Tidak ada bahasa yang cocok dengan "{ $query }".

quiz-yes = Ya
quiz-no = Tidak
quiz-result-heading = Tag VAIL-mu sudah siap
quiz-open-explainer = Buka di Penjelas
quiz-snippet-url = Tautan Penjelas
quiz-snippet-tag = Tag Polos
quiz-copy = Salin
quiz-copied = Tersalin!
quiz-back = Kembali
quiz-start-over = Mulai Ulang
quiz-continue = Lanjut
quiz-finish = Selesai
quiz-add-to-registry = Tambah ke registri

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) tag aksesibilitas VAIL: { $vail }.
item-edit-entry = Edit di GitHub
item-like-this-g = Game seperti ini
item-like-this-s = Perangkat lunak seperti ini
item-like-this-w = Situs web seperti ini
item-like-this-v = Layanan seperti ini
item-like-this-e = Pengalaman seperti ini
item-like-this-t = Benda seperti ini

trait-across-categories = Di semua kategori ({ $count })
trait-no-vision = Tidak butuh penglihatan
trait-optional-vision = Penglihatan opsional
trait-low-vision = Butuh sedikit penglihatan
trait-assisted-vision = Opsi penglihatan
trait-heavy-vision = Butuh banyak penglihatan
trait-no-audio = Tidak butuh suara
trait-optional-audio = Pendengaran opsional
trait-low-audio = Butuh sedikit suara
trait-assisted-audio = Opsi suara
trait-heavy-audio = Butuh banyak suara
trait-low-input = Kontrol ringan
trait-assisted-input = Opsi kontrol
trait-heavy-input = Kontrol berat
trait-no-language = Tanpa bahasa
trait-optional-language = Bahasa opsional
trait-low-language = Bahasa sederhana
trait-assisted-language = Opsi bahasa
trait-heavy-language = Bahasa berat

# Submit page
submit-title = Tambah ke Registri
submit-lead = Tambahkan satu baris ke registry.csv di GitHub lalu buka pull request.
submit-open-github = Edit registry.csv di GitHub
