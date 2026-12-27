# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Ana içeriğe geç
nav-primary = Ana gezinme
nav-create = Oluştur
nav-create-aria = VAIL etiketi oluştur
nav-search = Göz at
nav-search-aria = Kayda göz at
nav-search-placeholder = Başlık veya VAIL etiketine göre ara (ör. Celeste, L0, I!*)
nav-a11y-aria = Görünüm ve okuma seçenekleri
nav-lang-aria = Dil: { $name }
opens-new-tab = (yeni sekmede açılır)

# Accessibility menu
a11y-menu-title = Görünüm ve Okuma
a11y-theme-label = Tema
a11y-theme-dark = Koyu
a11y-theme-light = Açık
a11y-theme-high-contrast = Yüksek Kontrast
a11y-scale-label = Metin Boyutu
a11y-font-label = Okuma Yazı Tipi
a11y-font-default = Varsayılan
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Varsayılanlara sıfırla

# Language menu
lang-menu-title = Dil
lang-search-placeholder = Dil ara...
lang-search-aria = Arayüz dillerini ara
lang-empty = Eşleşen dil yok

# Home page
site-description = VAIL; oyunlar, yazılımlar ve etkileşimli şeyler için kısa, kolay okunan bir erişilebilirlik etiketidir.
home-lead = Oyunlar, yazılımlar ve etkileşimli şeyler için kısa bir erişilebilirlik etiketi. VAIL etiketi, bir şeyin görme, işitme, fiziksel girdi ve dil açısından senden ne istediğini gösterir.
home-example = Örnek:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = ne anlama geldiğini görmek için tıkla veya
home-example-aria = Örnek VAIL etiketini incele: { $tag }
home-browse-tags = etiketlere göz at
home-create-own = kendi etiketini oluştur

home-demands = Gereksinimler
pillar-vision = Görme
pillar-vision-desc = Ne kadar görme gerektiği; görmeden oynanabilirden karmaşık ekranlara kadar.
pillar-audio = İşitme
pillar-audio-desc = Ne kadar işitme gerektiği; sessiz kullanımdan sesli ipuçlarına kadar.
pillar-input = Girdi
pillar-input-desc = Kontrollerin ne kadar hızlı veya karmaşık olduğu ve desteklenen cihazlar.
pillar-language = Dil
pillar-language-desc = Dilin ne kadar karmaşık olduğu ve hangi dillerin bulunduğu.

home-scale = Ölçek
tier-0-label = Gerekli değil
tier-0-symbol-sr = Sembol 0:
tier-0-desc = Tam deneyim için gerekmez; onsuz hiçbir şey eksilmez (ör. `A0` sessiz veya tam altyazılı, `L0` sözsüz).
tier-1-label = İsteğe bağlı
tier-1-symbol-sr = Sembol 1:
tier-1-desc = Anlam, atmosfer veya his katar ama onsuz da eksiksiz çalışır (ör. `A1`'de müzik, `V1`'de görseller).
tier-low-label = Düşük
tier-low-symbol-sr = Sembol - (kısa çizgi):
tier-low-desc = Çok hafif gereksinim: büyük arayüz, sakin tempo veya kısa, basit ifadeler.
tier-std-label = Standart
tier-std-symbol-sr = Boş (sembol yok):
tier-std-desc = Yazılımlar veya oyunlar için normal gündelik beklentiler.
tier-heavy-label = Yüksek
tier-heavy-symbol-sr = Sembol ! (ünlem işareti):
tier-heavy-desc = Yüksek gereksinim: sıkı zamanlayıcılar, zorunlu ses ipuçları, çok küçük arayüz veya ağır dil.
tier-assisted-label = Destekli
tier-assisted-symbol-sr = Sembol * (yıldız):
tier-assisted-desc = Yerleşik erişilebilirlik seçenekleri varsa herhangi bir düzeye ekle.

home-devices-title = Girdi Cihazı Kodları
home-devices-note = Birlikte = VE (`mk`), eğik çizgi = VEYA (`m/t`).
home-lang-codes-title = Dil Kodları
home-lang-codes-note = İki harfli dil kodları `L` düzeyinin ardından gelir.
home-lang-code-0 = Söz yok (kod yok)
home-lang-code-1-3 = Kodlar `/` ile birleşir (ör. `Len/de`)
home-lang-code-4-plus = Toplam sayı parantez içinde (ör. `L(12)`)

# Input devices
device-m = Fare
device-k = Klavye
device-t = Dokunmatik
device-p = Kalem
device-g = Oyun kumandası
device-w = Direksiyon
device-w-full = Yarış direksiyonu
device-n = Hareket
device-b = Vücut
device-c = Kamera
device-v = Ses
device-s = Anahtar
device-s-full = Uyarlanabilir anahtar
device-o = Diğer
device-o-full = Diğer girdi

# Tag explainer & parser
explainer-no-tag = VAIL etiketi verilmedi
explainer-hint-default = VAIL etiketini URL'deki `#` işaretinden sonraya koy.
explainer-invalid-title = Geçersiz VAIL Etiketi
explainer-expected-format = Beklenen biçim: V[düzey][*]:A[düzey][*]:I[düzey][*][cihazlar]:L[düzey][*][diller]
explainer-read-overview = VAIL özetini oku
tag-aria = VAIL etiketi { $tag }

error-empty-tag = Boş VAIL etiketi.
error-slot-count = İki nokta üst üste ile ayrılmış 4 bölüm (V:A:I:L) bekleniyordu, { $count } bulundu.
error-invalid-input-tier = Girdi (I) 0 veya 1 kullanamaz; girdi her zaman gereklidir.
error-invalid-syntax = Bir veya daha fazla bölüm VAIL biçimiyle eşleşmiyor.

subject = { $categoryType ->
    [g] Bu oyun
    [s] Bu yazılım
    [w] Bu web sitesi
    [v] Bu hizmet
    [e] Bu deneyim
   *[t] Bu şey
}
subject-mid = { $categoryType ->
    [g] bu oyun
    [s] bu yazılım
    [w] bu web sitesi
    [v] bu hizmet
    [e] bu deneyim
   *[t] bu şey
}

desc-v-0 = { $subject } hiç görme gerektirmez. Görme engelli kullanıcılar içindeki her şeyi kullanabilir ve hakkında konuşabilir.
desc-v-1 = { $subject } anlam veya his katan görsellere sahiptir ama görmeden de eksiksiz çalışır.
desc-v-low = { $subject } büyük şekiller, yüksek kontrast ve sade arayüzle yalnızca temel düzeyde görme gerektirir.
desc-v-std = { $subject } alışılagelmiş menüler, metinler ve görsel ipuçları için normal görme kullanır.
desc-v-heavy = { $subject } çok küçük arayüz, yalnızca renge dayalı ipuçları veya kalabalık ekranlar gibi yüksek görsel gereksinime sahiptir.

desc-a-0 = { $subject } hiç ses gerektirmez. İşitme engelli kullanıcılar içindeki her şeyi kullanabilir ve hakkında konuşabilir.
desc-a-1 = { $subject } anlam veya his katan seslere sahiptir ama duymadan da eksiksiz çalışır.
desc-a-low = { $subject } yalnızca temel düzeyde ses farkındalığı gerektirir.
desc-a-std = { $subject } olağan konuşma ve ses ipuçları için normal işitme kullanır.
desc-a-heavy = { $subject } ritim tutma veya sesin yönünü dinleme gibi iyi işitme gerektirir.

desc-i-low = { $subject } sakin ve basit eylemler kullanır.
desc-i-std = { $subject } normal hız ve günlük kontroller kullanır.
desc-i-heavy = { $subject } hızlı tepkiler, sıkı zamanlayıcılar veya yoğun kontroller gerektirir.

desc-l-0 = { $subject } hiçbir yerde söz içermez.
desc-l-1 = { $subject } söz içerir ama yalnızca simge ve görsellerle çalışır.
desc-l-low = { $subject } yalnızca basit sözcükler, kısa etiketler ve net yönergeler kullanır.
desc-l-std = { $subject } günlük menüler ve diyaloglar için normal dil kullanır.
desc-l-heavy = { $subject } uzun metinler, kelime oyunları veya hızlı konuşma gibi ağır bir dil kullanır.

assisted-v = Renk körlüğü modları veya boyutlandırılabilir arayüz gibi görme seçenekleri içerir.
assisted-a = Altyazılar veya ayrı ses düzeyi kaydırıcıları gibi ses seçenekleri içerir.
assisted-i = Özel tuş atamaları veya yardım modları gibi kontrol seçenekleri içerir.
assisted-l = Disleksi dostu yazı tipleri veya sade dil gibi dil seçenekleri içerir.

extra-accepted-input = Kabul edilen girdi: { $methods }.
extra-or = veya
extra-no-lang = Yazılı veya sözlü ifade yok.
extra-lang-count = { $count } dil destekler.
extra-lang-list = { $count ->
    [one] Desteklenen dil
   *[other] Desteklenen diller
}: { $list }.

# Browse page
search-title = Kayda Göz At - VAIL
search-empty-title = Eşleşen kayıt bulunamadı
search-empty-body = Aradığını bulamıyor musun?
search-empty-cta = Kendin ekle
search-inspect-tag = VAIL etiketini incele
search-pagination = Sayfalama
search-prev = Önceki
search-next = Sonraki
search-page-of = Sayfa { $current } / { $total }
search-status = Toplam { $total } { $total ->
    [one] kayıttan
   *[other] kayıttan
} { $shown } tanesi gösteriliyor, sayfa { $current } / { $totalPages }.
search-status-empty = Eşleşen kayıt bulunamadı.

# Quiz page
quiz-title = VAIL Etiketi Oluştur - VAIL
quiz-step-status = Adım { $current } / { $total }
quiz-cat-heading = Bu ne için?
quiz-cat-game = Oyun
quiz-cat-game-desc = Video oyunu veya etkileşimli oyun
quiz-cat-software = Yazılım
quiz-cat-software-desc = Uygulama, araç veya program
quiz-cat-website = Web sitesi
quiz-cat-website-desc = Web sayfası veya çevrimiçi mağaza
quiz-cat-service = Hizmet
quiz-cat-service-desc = Bankacılık, rezervasyon, ulaşım veya destek
quiz-cat-experience = Deneyim
quiz-cat-experience-desc = VR/AR, kaçış odası veya müze
quiz-cat-thing = Şey
quiz-cat-thing-desc = Cihaz, bilet makinesi veya başka bir şey

quiz-v-tier-heading = { $subject } ne kadar görme gerektirir?
quiz-v-assisted-heading = { $subject } görme seçenekleri içeriyor mu?
quiz-v-assisted-yes-desc = Renk körlüğü modları, boyutlandırılabilir arayüz, yüksek kontrast veya ekran seslendirme
quiz-v-assisted-no-desc = Yerleşik görme seçeneği yok

quiz-a-tier-heading = { $subject } ne kadar işitme gerektirir?
quiz-a-assisted-heading = { $subject } ses seçenekleri içeriyor mu?
quiz-a-assisted-yes-desc = Altyazılar, görsel ses ipuçları veya ayrı ses düzeyi kaydırıcıları
quiz-a-assisted-no-desc = Yerleşik ses seçeneği yok

quiz-i-tier-heading = { $subject } için kontroller ve zamanlama ne kadar zorlayıcı?
quiz-i-tier-note = Girdi her zaman gereklidir, bu yüzden `0` ve `1` uygulanmaz.
quiz-i-assisted-heading = { $subject } kontrol seçenekleri içeriyor mu?
quiz-i-assisted-yes-desc = Özel tuş atamaları, basılı tutma yerine aç-kapa, hız kaydırıcıları veya yardım modları
quiz-i-assisted-no-desc = Yerleşik kontrol seçeneği yok
quiz-i-methods-heading = Bununla hangi girdi cihazları çalışır?
quiz-i-methods-placeholder = ör. Fare + Klavye, Dokunmatik
quiz-i-methods-group = Girdi seçeneği { $index }
quiz-i-methods-remove = Girdi seçeneğini kaldır
quiz-i-methods-add = + Başka bir girdi seçeneği ekle

quiz-l-tier-heading = { $subject } içindeki dil ne kadar karmaşık?
quiz-l-assisted-heading = { $subject } dil seçenekleri içeriyor mu?
quiz-l-assisted-yes-desc = Disleksi dostu yazı tipleri, sade dil veya sözcük rehberleri
quiz-l-assisted-no-desc = Yerleşik dil seçeneği yok
quiz-l-count-heading = { $subject } kaç dile sahip?
quiz-l-count-aria = Desteklenen dil sayısı
quiz-l-count-error = 1 veya daha büyük bir tam sayı gir.
quiz-l-count-note = `({ $count })` şeklinde yazılır.
quiz-l-codes-heading = { $subject } hangi { $count ->
    [one] dile
   *[other] dillere
} sahip?
quiz-l-search-placeholder = Dil ara (ör. Türkçe, ja, İspanyolca)
quiz-l-search-aria = Dil ara
quiz-l-selected-count = { $selected } / { $total } seçildi
quiz-l-empty = "{ $query }" ile eşleşen dil yok.

quiz-yes = Evet
quiz-no = Hayır
quiz-result-heading = VAIL etiketin hazır
quiz-open-explainer = Açıklayıcıda Aç
quiz-snippet-url = Açıklayıcı Bağlantısı
quiz-snippet-tag = Düz Etiket
quiz-copy = Kopyala
quiz-copied = Kopyalandı!
quiz-back = Geri
quiz-start-over = Baştan Başla
quiz-continue = Devam Et
quiz-finish = Bitir
quiz-add-to-registry = Kayda ekle

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL erişilebilirlik etiketi: { $vail }.
item-edit-entry = GitHub'da düzenle
item-like-this-g = Bunun gibi oyunlar
item-like-this-s = Bunun gibi yazılımlar
item-like-this-w = Bunun gibi web siteleri
item-like-this-v = Bunun gibi hizmetler
item-like-this-e = Bunun gibi deneyimler
item-like-this-t = Bunun gibi şeyler

trait-across-categories = Tüm kategorilerde ({ $count })
trait-no-vision = Görme gerekmez
trait-optional-vision = İsteğe bağlı görme
trait-low-vision = Düşük görme gereksinimi
trait-assisted-vision = Görme seçenekleri
trait-heavy-vision = Yüksek görme gereksinimi
trait-no-audio = Ses gerekmez
trait-optional-audio = İsteğe bağlı işitme
trait-low-audio = Düşük işitme gereksinimi
trait-assisted-audio = Ses seçenekleri
trait-heavy-audio = Yüksek işitme gereksinimi
trait-low-input = Düşük kontrol gereksinimi
trait-assisted-input = Kontrol seçenekleri
trait-heavy-input = Yüksek kontrol gereksinimi
trait-no-language = Dil gerektirmez
trait-optional-language = İsteğe bağlı dil
trait-low-language = Temel dil
trait-assisted-language = Dil seçenekleri
trait-heavy-language = Yüksek dil gereksinimi

# Submit page
submit-title = Kayda Ekle
submit-lead = GitHub'daki registry.csv dosyasına bir satır ekle ve bir pull request aç.
submit-open-github = registry.csv dosyasını GitHub'da düzenle
