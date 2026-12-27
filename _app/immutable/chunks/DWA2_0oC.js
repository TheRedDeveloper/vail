var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Ana içeriğe geç\r
nav-primary = Ana gezinme\r
nav-create = Oluştur\r
nav-create-aria = VAIL etiketi oluştur\r
nav-search = Göz at\r
nav-search-aria = Kayda göz at\r
nav-search-placeholder = Başlık veya VAIL etiketine göre ara (ör. Celeste, L0, I!*)\r
nav-a11y-aria = Görünüm ve okuma seçenekleri\r
nav-lang-aria = Dil: { $name }\r
opens-new-tab = (yeni sekmede açılır)\r
\r
# Accessibility menu\r
a11y-menu-title = Görünüm ve Okuma\r
a11y-theme-label = Tema\r
a11y-theme-dark = Koyu\r
a11y-theme-light = Açık\r
a11y-theme-high-contrast = Yüksek Kontrast\r
a11y-scale-label = Metin Boyutu\r
a11y-font-label = Okuma Yazı Tipi\r
a11y-font-default = Varsayılan\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Varsayılanlara sıfırla\r
\r
# Language menu\r
lang-menu-title = Dil\r
lang-search-placeholder = Dil ara...\r
lang-search-aria = Arayüz dillerini ara\r
lang-empty = Eşleşen dil yok\r
\r
# Home page\r
site-description = VAIL; oyunlar, yazılımlar ve etkileşimli şeyler için kısa, kolay okunan bir erişilebilirlik etiketidir.\r
home-lead = Oyunlar, yazılımlar ve etkileşimli şeyler için kısa bir erişilebilirlik etiketi. VAIL etiketi, bir şeyin görme, işitme, fiziksel girdi ve dil açısından senden ne istediğini gösterir.\r
home-example = Örnek:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = ne anlama geldiğini görmek için tıkla veya\r
home-example-aria = Örnek VAIL etiketini incele: { $tag }\r
home-browse-tags = etiketlere göz at\r
home-create-own = kendi etiketini oluştur\r
\r
home-demands = Gereksinimler\r
pillar-vision = Görme\r
pillar-vision-desc = Ne kadar görme gerektiği; görmeden oynanabilirden karmaşık ekranlara kadar.\r
pillar-audio = İşitme\r
pillar-audio-desc = Ne kadar işitme gerektiği; sessiz kullanımdan sesli ipuçlarına kadar.\r
pillar-input = Girdi\r
pillar-input-desc = Kontrollerin ne kadar hızlı veya karmaşık olduğu ve desteklenen cihazlar.\r
pillar-language = Dil\r
pillar-language-desc = Dilin ne kadar karmaşık olduğu ve hangi dillerin bulunduğu.\r
\r
home-scale = Ölçek\r
tier-0-label = Gerekli değil\r
tier-0-symbol-sr = Sembol 0:\r
tier-0-desc = Tam deneyim için gerekmez; onsuz hiçbir şey eksilmez (ör. \`A0\` sessiz veya tam altyazılı, \`L0\` sözsüz).\r
tier-1-label = İsteğe bağlı\r
tier-1-symbol-sr = Sembol 1:\r
tier-1-desc = Anlam, atmosfer veya his katar ama onsuz da eksiksiz çalışır (ör. \`A1\`'de müzik, \`V1\`'de görseller).\r
tier-low-label = Düşük\r
tier-low-symbol-sr = Sembol - (kısa çizgi):\r
tier-low-desc = Çok hafif gereksinim: büyük arayüz, sakin tempo veya kısa, basit ifadeler.\r
tier-std-label = Standart\r
tier-std-symbol-sr = Boş (sembol yok):\r
tier-std-desc = Yazılımlar veya oyunlar için normal gündelik beklentiler.\r
tier-heavy-label = Yüksek\r
tier-heavy-symbol-sr = Sembol ! (ünlem işareti):\r
tier-heavy-desc = Yüksek gereksinim: sıkı zamanlayıcılar, zorunlu ses ipuçları, çok küçük arayüz veya ağır dil.\r
tier-assisted-label = Destekli\r
tier-assisted-symbol-sr = Sembol * (yıldız):\r
tier-assisted-desc = Yerleşik erişilebilirlik seçenekleri varsa herhangi bir düzeye ekle.\r
\r
home-devices-title = Girdi Cihazı Kodları\r
home-devices-note = Birlikte = VE (\`mk\`), eğik çizgi = VEYA (\`m/t\`).\r
home-lang-codes-title = Dil Kodları\r
home-lang-codes-note = İki harfli dil kodları \`L\` düzeyinin ardından gelir.\r
home-lang-code-0 = Söz yok (kod yok)\r
home-lang-code-1-3 = Kodlar \`/\` ile birleşir (ör. \`Len/de\`)\r
home-lang-code-4-plus = Toplam sayı parantez içinde (ör. \`L(12)\`)\r
\r
# Input devices\r
device-m = Fare\r
device-k = Klavye\r
device-t = Dokunmatik\r
device-p = Kalem\r
device-g = Oyun kumandası\r
device-w = Direksiyon\r
device-w-full = Yarış direksiyonu\r
device-n = Hareket\r
device-b = Vücut\r
device-c = Kamera\r
device-v = Ses\r
device-s = Anahtar\r
device-s-full = Uyarlanabilir anahtar\r
device-o = Diğer\r
device-o-full = Diğer girdi\r
\r
# Tag explainer & parser\r
explainer-no-tag = VAIL etiketi verilmedi\r
explainer-hint-default = VAIL etiketini URL'deki \`#\` işaretinden sonraya koy.\r
explainer-invalid-title = Geçersiz VAIL Etiketi\r
explainer-expected-format = Beklenen biçim: V[düzey][*]:A[düzey][*]:I[düzey][*][cihazlar]:L[düzey][*][diller]\r
explainer-read-overview = VAIL özetini oku\r
tag-aria = VAIL etiketi { $tag }\r
\r
error-empty-tag = Boş VAIL etiketi.\r
error-slot-count = İki nokta üst üste ile ayrılmış 4 bölüm (V:A:I:L) bekleniyordu, { $count } bulundu.\r
error-invalid-input-tier = Girdi (I) 0 veya 1 kullanamaz; girdi her zaman gereklidir.\r
error-invalid-syntax = Bir veya daha fazla bölüm VAIL biçimiyle eşleşmiyor.\r
\r
subject = { $categoryType ->\r
    [g] Bu oyun\r
    [s] Bu yazılım\r
    [w] Bu web sitesi\r
    [v] Bu hizmet\r
    [e] Bu deneyim\r
   *[t] Bu şey\r
}\r
subject-mid = { $categoryType ->\r
    [g] bu oyun\r
    [s] bu yazılım\r
    [w] bu web sitesi\r
    [v] bu hizmet\r
    [e] bu deneyim\r
   *[t] bu şey\r
}\r
\r
desc-v-0 = { $subject } hiç görme gerektirmez. Görme engelli kullanıcılar içindeki her şeyi kullanabilir ve hakkında konuşabilir.\r
desc-v-1 = { $subject } anlam veya his katan görsellere sahiptir ama görmeden de eksiksiz çalışır.\r
desc-v-low = { $subject } büyük şekiller, yüksek kontrast ve sade arayüzle yalnızca temel düzeyde görme gerektirir.\r
desc-v-std = { $subject } alışılagelmiş menüler, metinler ve görsel ipuçları için normal görme kullanır.\r
desc-v-heavy = { $subject } çok küçük arayüz, yalnızca renge dayalı ipuçları veya kalabalık ekranlar gibi yüksek görsel gereksinime sahiptir.\r
\r
desc-a-0 = { $subject } hiç ses gerektirmez. İşitme engelli kullanıcılar içindeki her şeyi kullanabilir ve hakkında konuşabilir.\r
desc-a-1 = { $subject } anlam veya his katan seslere sahiptir ama duymadan da eksiksiz çalışır.\r
desc-a-low = { $subject } yalnızca temel düzeyde ses farkındalığı gerektirir.\r
desc-a-std = { $subject } olağan konuşma ve ses ipuçları için normal işitme kullanır.\r
desc-a-heavy = { $subject } ritim tutma veya sesin yönünü dinleme gibi iyi işitme gerektirir.\r
\r
desc-i-low = { $subject } sakin ve basit eylemler kullanır.\r
desc-i-std = { $subject } normal hız ve günlük kontroller kullanır.\r
desc-i-heavy = { $subject } hızlı tepkiler, sıkı zamanlayıcılar veya yoğun kontroller gerektirir.\r
\r
desc-l-0 = { $subject } hiçbir yerde söz içermez.\r
desc-l-1 = { $subject } söz içerir ama yalnızca simge ve görsellerle çalışır.\r
desc-l-low = { $subject } yalnızca basit sözcükler, kısa etiketler ve net yönergeler kullanır.\r
desc-l-std = { $subject } günlük menüler ve diyaloglar için normal dil kullanır.\r
desc-l-heavy = { $subject } uzun metinler, kelime oyunları veya hızlı konuşma gibi ağır bir dil kullanır.\r
\r
assisted-v = Renk körlüğü modları veya boyutlandırılabilir arayüz gibi görme seçenekleri içerir.\r
assisted-a = Altyazılar veya ayrı ses düzeyi kaydırıcıları gibi ses seçenekleri içerir.\r
assisted-i = Özel tuş atamaları veya yardım modları gibi kontrol seçenekleri içerir.\r
assisted-l = Disleksi dostu yazı tipleri veya sade dil gibi dil seçenekleri içerir.\r
\r
extra-accepted-input = Kabul edilen girdi: { $methods }.\r
extra-or = veya\r
extra-no-lang = Yazılı veya sözlü ifade yok.\r
extra-lang-count = { $count } dil destekler.\r
extra-lang-list = { $count ->\r
    [one] Desteklenen dil\r
   *[other] Desteklenen diller\r
}: { $list }.\r
\r
# Browse page\r
search-title = Kayda Göz At - VAIL\r
search-empty-title = Eşleşen kayıt bulunamadı\r
search-empty-body = Aradığını bulamıyor musun?\r
search-empty-cta = Kendin ekle\r
search-inspect-tag = VAIL etiketini incele\r
search-pagination = Sayfalama\r
search-prev = Önceki\r
search-next = Sonraki\r
search-page-of = Sayfa { $current } / { $total }\r
search-status = Toplam { $total } { $total ->\r
    [one] kayıttan\r
   *[other] kayıttan\r
} { $shown } tanesi gösteriliyor, sayfa { $current } / { $totalPages }.\r
search-status-empty = Eşleşen kayıt bulunamadı.\r
\r
# Quiz page\r
quiz-title = VAIL Etiketi Oluştur - VAIL\r
quiz-step-status = Adım { $current } / { $total }\r
quiz-cat-heading = Bu ne için?\r
quiz-cat-game = Oyun\r
quiz-cat-game-desc = Video oyunu veya etkileşimli oyun\r
quiz-cat-software = Yazılım\r
quiz-cat-software-desc = Uygulama, araç veya program\r
quiz-cat-website = Web sitesi\r
quiz-cat-website-desc = Web sayfası veya çevrimiçi mağaza\r
quiz-cat-service = Hizmet\r
quiz-cat-service-desc = Bankacılık, rezervasyon, ulaşım veya destek\r
quiz-cat-experience = Deneyim\r
quiz-cat-experience-desc = VR/AR, kaçış odası veya müze\r
quiz-cat-thing = Şey\r
quiz-cat-thing-desc = Cihaz, bilet makinesi veya başka bir şey\r
\r
quiz-v-tier-heading = { $subject } ne kadar görme gerektirir?\r
quiz-v-assisted-heading = { $subject } görme seçenekleri içeriyor mu?\r
quiz-v-assisted-yes-desc = Renk körlüğü modları, boyutlandırılabilir arayüz, yüksek kontrast veya ekran seslendirme\r
quiz-v-assisted-no-desc = Yerleşik görme seçeneği yok\r
\r
quiz-a-tier-heading = { $subject } ne kadar işitme gerektirir?\r
quiz-a-assisted-heading = { $subject } ses seçenekleri içeriyor mu?\r
quiz-a-assisted-yes-desc = Altyazılar, görsel ses ipuçları veya ayrı ses düzeyi kaydırıcıları\r
quiz-a-assisted-no-desc = Yerleşik ses seçeneği yok\r
\r
quiz-i-tier-heading = { $subject } için kontroller ve zamanlama ne kadar zorlayıcı?\r
quiz-i-tier-note = Girdi her zaman gereklidir, bu yüzden \`0\` ve \`1\` uygulanmaz.\r
quiz-i-assisted-heading = { $subject } kontrol seçenekleri içeriyor mu?\r
quiz-i-assisted-yes-desc = Özel tuş atamaları, basılı tutma yerine aç-kapa, hız kaydırıcıları veya yardım modları\r
quiz-i-assisted-no-desc = Yerleşik kontrol seçeneği yok\r
quiz-i-methods-heading = Bununla hangi girdi cihazları çalışır?\r
quiz-i-methods-placeholder = ör. Fare + Klavye, Dokunmatik\r
quiz-i-methods-group = Girdi seçeneği { $index }\r
quiz-i-methods-remove = Girdi seçeneğini kaldır\r
quiz-i-methods-add = + Başka bir girdi seçeneği ekle\r
\r
quiz-l-tier-heading = { $subject } içindeki dil ne kadar karmaşık?\r
quiz-l-assisted-heading = { $subject } dil seçenekleri içeriyor mu?\r
quiz-l-assisted-yes-desc = Disleksi dostu yazı tipleri, sade dil veya sözcük rehberleri\r
quiz-l-assisted-no-desc = Yerleşik dil seçeneği yok\r
quiz-l-count-heading = { $subject } kaç dile sahip?\r
quiz-l-count-aria = Desteklenen dil sayısı\r
quiz-l-count-error = 1 veya daha büyük bir tam sayı gir.\r
quiz-l-count-note = \`({ $count })\` şeklinde yazılır.\r
quiz-l-codes-heading = { $subject } hangi { $count ->\r
    [one] dile\r
   *[other] dillere\r
} sahip?\r
quiz-l-search-placeholder = Dil ara (ör. Türkçe, ja, İspanyolca)\r
quiz-l-search-aria = Dil ara\r
quiz-l-selected-count = { $selected } / { $total } seçildi\r
quiz-l-empty = "{ $query }" ile eşleşen dil yok.\r
\r
quiz-yes = Evet\r
quiz-no = Hayır\r
quiz-result-heading = VAIL etiketin hazır\r
quiz-open-explainer = Açıklayıcıda Aç\r
quiz-snippet-url = Açıklayıcı Bağlantısı\r
quiz-snippet-tag = Düz Etiket\r
quiz-copy = Kopyala\r
quiz-copied = Kopyalandı!\r
quiz-back = Geri\r
quiz-start-over = Baştan Başla\r
quiz-continue = Devam Et\r
quiz-finish = Bitir\r
quiz-add-to-registry = Kayda ekle\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL erişilebilirlik etiketi: { $vail }.\r
item-edit-entry = GitHub'da düzenle\r
item-like-this-g = Bunun gibi oyunlar\r
item-like-this-s = Bunun gibi yazılımlar\r
item-like-this-w = Bunun gibi web siteleri\r
item-like-this-v = Bunun gibi hizmetler\r
item-like-this-e = Bunun gibi deneyimler\r
item-like-this-t = Bunun gibi şeyler\r
\r
trait-across-categories = Tüm kategorilerde ({ $count })\r
trait-no-vision = Görme gerekmez\r
trait-optional-vision = İsteğe bağlı görme\r
trait-low-vision = Düşük görme gereksinimi\r
trait-assisted-vision = Görme seçenekleri\r
trait-heavy-vision = Yüksek görme gereksinimi\r
trait-no-audio = Ses gerekmez\r
trait-optional-audio = İsteğe bağlı işitme\r
trait-low-audio = Düşük işitme gereksinimi\r
trait-assisted-audio = Ses seçenekleri\r
trait-heavy-audio = Yüksek işitme gereksinimi\r
trait-low-input = Düşük kontrol gereksinimi\r
trait-assisted-input = Kontrol seçenekleri\r
trait-heavy-input = Yüksek kontrol gereksinimi\r
trait-no-language = Dil gerektirmez\r
trait-optional-language = İsteğe bağlı dil\r
trait-low-language = Temel dil\r
trait-assisted-language = Dil seçenekleri\r
trait-heavy-language = Yüksek dil gereksinimi\r
\r
# Submit page\r
submit-title = Kayda Ekle\r
submit-lead = GitHub'daki registry.csv dosyasına bir satır ekle ve bir pull request aç.\r
submit-open-github = registry.csv dosyasını GitHub'da düzenle\r
`;export{e as default};