# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Asosiy mazmunga o'tish
nav-primary = Asosiy navigatsiya
nav-create = Yaratish
nav-create-aria = VAIL tegini yaratish
nav-search = Ko'rib chiqish
nav-search-aria = Reyestrni ko'rib chiqish
nav-search-placeholder = Nomi yoki VAIL tegi bo'yicha qidirish (masalan, Celeste, L0, I!*)
nav-a11y-aria = Ko'rinish va o'qish parametrlari
nav-lang-aria = Til: { $name }
opens-new-tab = (yangi varaqda ochiladi)

# Accessibility menu
a11y-menu-title = Ko'rinish va o'qish
a11y-theme-label = Mavzu
a11y-theme-dark = Qorong'i
a11y-theme-light = Yorug'
a11y-theme-high-contrast = Yuqori kontrast
a11y-scale-label = Matn o'lchami
a11y-font-label = O'qish shrifti
a11y-font-default = Standart
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Standartga qaytarish

# Language menu
lang-menu-title = Til
lang-search-placeholder = Tillarni qidirish...
lang-search-aria = Interfeys tillarini qidirish
lang-empty = Mos keladigan tillar yo'q

# Home page
site-description = VAIL — o'yinlar, dasturlar va interaktiv narsalar uchun qisqa, o'qishga oson qulaylik tegi.
home-lead = O'yinlar, dasturlar va interaktiv narsalar uchun qisqa qulaylik tegi. VAIL tegi biror narsa ko'rishing, eshitishing, jismoniy kiritishing va tilingdan nima talab qilishini ko'rsatadi.
home-example = Misol:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = ma'nosini bilish uchun bosing yoki
home-example-aria = Namuna VAIL tegini ko'rish: { $tag }
home-browse-tags = teglarni ko'rib chiqing
home-create-own = o'zingiznikini yarating

home-demands = Talablar
pillar-vision = Ko'rish
pillar-vision-desc = Qanchalik ko'rish kerak — ko'rmasdan o'ynashdan tortib gavjum ekranlargacha.
pillar-audio = Eshitish
pillar-audio-desc = Qanchalik eshitish kerak — ovozsiz foydalanishdan tortib majburiy ovozli signallargacha.
pillar-input = Kiritish
pillar-input-desc = Boshqaruv qanchalik tez yoki murakkab va qaysi qurilmalar qo'llab-quvvatlanadi.
pillar-language = Til
pillar-language-desc = Til qanchalik murakkab va qaysi tillar kiritilgan.

home-scale = Shkala
tier-0-label = Kerak emas
tier-0-symbol-sr = Belgi 0:
tier-0-desc = To'liq tajriba uchun shart emas; usiz hech narsa yo'qotilmaydi (masalan, `A0` ovozsiz yoki to'liq subtitrlar bilan, `L0` so'zlarsiz).
tier-1-label = Ixtiyoriy
tier-1-symbol-sr = Belgi 1:
tier-1-desc = Ma'no, muhit yoki his qo'shadi, lekin usiz ham to'liq ishlaydi (masalan, `A1` dagi musiqa, `V1` dagi tasvirlar).
tier-low-label = Past
tier-low-symbol-sr = Belgi - (chiziqcha):
tier-low-desc = Juda yengil talab: katta interfeys, sokin sur'at yoki qisqa, oddiy yozuvlar.
tier-std-label = Standart
tier-std-symbol-sr = Bo'sh (belgisiz):
tier-std-desc = Dasturlar yoki o'yinlar uchun odatiy kundalik talablar.
tier-heavy-label = Yuqori
tier-heavy-symbol-sr = Belgi ! (undov belgisi):
tier-heavy-desc = Yuqori talab: qat'iy taymerlar, majburiy ovozli signallar, juda kichik interfeys yoki qiyin til.
tier-assisted-label = Yordamli
tier-assisted-symbol-sr = Belgi * (yulduzcha):
tier-assisted-desc = O'rnatilgan qulaylik parametrlari mavjud bo'lganda istalgan darajaga qo'sh.

home-devices-title = Kiritish qurilmalari kodlari
home-devices-note = Birga = VA (`mk`), qiyshiq chiziq = YOKI (`m/t`).
home-lang-codes-title = Til kodlari
home-lang-codes-note = Ikki harfli til kodlari `L` darajasidan keyin keladi.
home-lang-code-0 = So'zlar yo'q (kod yo'q)
home-lang-code-1-3 = `/` bilan birlashtirilgan kodlar (masalan, `Len/de`)
home-lang-code-4-plus = Qavs ichidagi umumiy soni (masalan, `L(12)`)

# Input devices
device-m = Sichqoncha
device-k = Klaviatura
device-t = Sensor
device-p = Qalam
device-g = Geympad
device-w = Rul
device-w-full = Poyga ruli
device-n = Harakat
device-b = Tana
device-c = Kamera
device-v = Ovoz
device-s = Kalit
device-s-full = Moslashuvchan kalit
device-o = Boshqa
device-o-full = Boshqa kiritish

# Tag explainer & parser
explainer-no-tag = VAIL tegi berilmagan
explainer-hint-default = URL manzilidagi `#` belgisidan keyin VAIL tegini qo'y.
explainer-invalid-title = Noto'g'ri VAIL tegi
explainer-expected-format = Kutilayotgan format: V[daraja][*]:A[daraja][*]:I[daraja][*][qurilmalar]:L[daraja][*][tillar]
explainer-read-overview = VAIL sharhini o'qish
tag-aria = VAIL tegi { $tag }

error-empty-tag = Bo'sh VAIL tegi.
error-slot-count = Ikki nuqta bilan ajratilgan 4 qism (V:A:I:L) kutilgan edi, { $count } ta topildi.
error-invalid-input-tier = Kiritish (I) 0 yoki 1 dan foydalana olmaydi; kiritish har doim kerak.
error-invalid-syntax = Bir yoki bir nechta qism VAIL formatiga mos kelmaydi.

subject = { $categoryType ->
    [g] Bu o'yin
    [s] Bu dastur
    [w] Bu veb-sayt
    [v] Bu xizmat
    [e] Bu tajriba
   *[t] Bu narsa
}
subject-mid = { $categoryType ->
    [g] bu o'yin
    [s] bu dastur
    [w] bu veb-sayt
    [v] bu xizmat
    [e] bu tajriba
   *[t] bu narsa
}

desc-v-0 = { $subject } umuman ko'rishni talab qilmaydi. Ko'zi ojiz foydalanuvchilar undagi hamma narsadan foydalanishi va u haqida gaplashishi mumkin.
desc-v-1 = { $subject } ma'no yoki his qo'shadigan tasvirlarga ega, lekin ko'rishsiz ham to'liq ishlaydi.
desc-v-low = { $subject } katta shakllar, yuqori kontrast va oddiy interfeys bilan faqat asosiy ko'rishni talab qiladi.
desc-v-std = { $subject } odatiy menyular, matn va vizual signallar uchun oddiy ko'rishdan foydalanadi.
desc-v-heavy = { $subject } juda kichik interfeys, faqat rangga asoslangan signallar yoki gavjum ekranlar kabi yuqori ko'rish talabiga ega.

desc-a-0 = { $subject } umuman ovozni talab qilmaydi. Kar foydalanuvchilar undagi hamma narsadan foydalanishi va u haqida gaplashishi mumkin.
desc-a-1 = { $subject } ma'no yoki his qo'shadigan ovozga ega, lekin eshitishsiz ham to'liq ishlaydi.
desc-a-low = { $subject } faqat asosiy ovoz idrokini talab qiladi.
desc-a-std = { $subject } odatiy nutq va ovozli signallar uchun oddiy eshitishdan foydalanadi.
desc-a-heavy = { $subject } ritm vaqtini sezish yoki ovoz yo'nalishini eshitish kabi yaxshi eshitishni talab qiladi.

desc-i-low = { $subject } sokin, oddiy harakatlardan foydalanadi.
desc-i-std = { $subject } odatiy tezlik va kundalik boshqaruvlardan foydalanadi.
desc-i-heavy = { $subject } tezkor reaksiyalar, qat'iy taymerlar yoki shiddatli boshqaruvni talab qiladi.

desc-l-0 = { $categoryType ->
    [g] Bu o'yinda
    [s] Bu dasturda
    [w] Bu veb-saytda
    [v] Bu xizmatda
    [e] Bu tajribada
   *[t] Bu narsada
} hech qayerda so'zlar yo'q.
desc-l-1 = { $categoryType ->
    [g] Bu o'yinda
    [s] Bu dasturda
    [w] Bu veb-saytda
    [v] Bu xizmatda
    [e] Bu tajribada
   *[t] Bu narsada
} so'zlar bor, lekin faqat belgilar va rasmlar yordamida ishlaydi.
desc-l-low = { $subject } faqat oddiy so'zlar, qisqa yozuvlar va aniq ko'rsatmalardan foydalanadi.
desc-l-std = { $subject } kundalik menyular va suhbatlar uchun oddiy tildan foydalanadi.
desc-l-heavy = { $subject } uzun matnlar, so'z o'yinlari yoki tez nutq kabi murakkab tildan foydalanadi.

assisted-v = Rang ajrata olmaslik rejimlari yoki o'lchami o'zgaradigan interfeys kabi ko'rish parametrlarini o'z ichiga oladi.
assisted-a = Subtitrlar yoki alohida ovoz balandligi slayderlari kabi ovoz parametrlarini o'z ichiga oladi.
assisted-i = Moslashtiriladigan tugmalar yoki yordam rejimlari kabi kiritish parametrlarini o'z ichiga oladi.
assisted-l = Disleksiyaga mos shriftlar yoki oddiy til kabi til parametrlarini o'z ichiga oladi.

extra-accepted-input = Qabul qilinadigan kiritish: { $methods }.
extra-or = yoki
extra-no-lang = Yozma yoki og'zaki so'zlar yo'q.
extra-lang-count = { $count } ta tilni qo'llab-quvvatlaydi.
extra-lang-list = { $count ->
    [one] Qo'llab-quvvatlanadigan til
   *[other] Qo'llab-quvvatlanadigan tillar
}: { $list }.

# Browse page
search-title = Reyestrni ko'rib chiqish - VAIL
search-empty-title = Mos keladigan yozuvlar topilmadi
search-empty-body = Kerakli narsani topa olmayapsanmi?
search-empty-cta = O'zing qo'sh
search-inspect-tag = VAIL tegini ko'rish
search-pagination = Sahifalash
search-prev = Oldingi
search-next = Keyingi
search-page-of = { $current } / { $total }-sahifa
search-status = { $total } tadan { $shown } ta yozuv ko'rsatilmoqda, { $current } / { $totalPages }-sahifa.
search-status-empty = Mos keladigan yozuvlar topilmadi.

# Quiz page
quiz-title = VAIL tegini yaratish - VAIL
quiz-step-status = { $current } / { $total }-qadam
quiz-cat-heading = Bu nima uchun?
quiz-cat-game = O'yin
quiz-cat-game-desc = Video o'yin yoki interaktiv o'yin
quiz-cat-software = Dastur
quiz-cat-software-desc = Ilova, vosita yoki dastur
quiz-cat-website = Veb-sayt
quiz-cat-website-desc = Veb-sahifa yoki onlayn do'kon
quiz-cat-service = Xizmat
quiz-cat-service-desc = Bank, band qilish, sayohat yoki qo'llab-quvvatlash
quiz-cat-experience = Tajriba
quiz-cat-experience-desc = VR/AR, kvest xonasi yoki muzey
quiz-cat-thing = Narsa
quiz-cat-thing-desc = Qurilma, chipta avtomati yoki boshqa narsa

quiz-v-tier-heading = { $subject-mid } qanchalik ko'rishni talab qiladi?
quiz-v-assisted-heading = { $categoryType ->
    [g] Bu o'yinda
    [s] Bu dasturda
    [w] Bu veb-saytda
    [v] Bu xizmatda
    [e] Bu tajribada
   *[t] Bu narsada
} ko'rish parametrlari bormi?
quiz-v-assisted-yes-desc = Rang ajrata olmaslik rejimlari, o'lchami o'zgaradigan interfeys, yuqori kontrast yoki ekranni o'qish
quiz-v-assisted-no-desc = O'rnatilgan ko'rish parametrlari yo'q

quiz-a-tier-heading = { $subject-mid } qanchalik eshitishni talab qiladi?
quiz-a-assisted-heading = { $categoryType ->
    [g] Bu o'yinda
    [s] Bu dasturda
    [w] Bu veb-saytda
    [v] Bu xizmatda
    [e] Bu tajribada
   *[t] Bu narsada
} ovoz parametrlari bormi?
quiz-a-assisted-yes-desc = Subtitrlar, vizual ovoz signallari yoki alohida ovoz balandligi slayderlari
quiz-a-assisted-no-desc = O'rnatilgan ovoz parametrlari yo'q

quiz-i-tier-heading = { $subject-mid } uchun boshqaruv va vaqt chegarasi qanchalik qiyin?
quiz-i-tier-note = Kiritish har doim kerak, shuning uchun `0` va `1` qo'llanilmaydi.
quiz-i-assisted-heading = { $categoryType ->
    [g] Bu o'yinda
    [s] Bu dasturda
    [w] Bu veb-saytda
    [v] Bu xizmatda
    [e] Bu tajribada
   *[t] Bu narsada
} kiritish parametrlari bormi?
quiz-i-assisted-yes-desc = Moslashtiriladigan tugmalar, bosib turish o'rniga almashtirish, tezlik slayderlari yoki yordam rejimlari
quiz-i-assisted-no-desc = O'rnatilgan kiritish parametrlari yo'q
quiz-i-methods-heading = U bilan qaysi kiritish qurilmalari ishlaydi?
quiz-i-methods-placeholder = masalan, Sichqoncha + Klaviatura, Sensor
quiz-i-methods-group = Kiritish parametri { $index }
quiz-i-methods-remove = Kiritish parametrini olib tashlash
quiz-i-methods-add = + Yana bir kiritish parametrini qo'shish

quiz-l-tier-heading = { $categoryType ->
    [g] Bu o'yindagi
    [s] Bu dasturdagi
    [w] Bu veb-saytdagi
    [v] Bu xizmatdagi
    [e] Bu tajribadagi
   *[t] Bu narsadagi
} til qanchalik murakkab?
quiz-l-assisted-heading = { $categoryType ->
    [g] Bu o'yinda
    [s] Bu dasturda
    [w] Bu veb-saytda
    [v] Bu xizmatda
    [e] Bu tajribada
   *[t] Bu narsada
} til parametrlari bormi?
quiz-l-assisted-yes-desc = Disleksiyaga mos shriftlar, oddiy til yoki so'z qo'llanmalari
quiz-l-assisted-no-desc = O'rnatilgan til parametrlari yo'q
quiz-l-count-heading = { $categoryType ->
    [g] Bu o'yinda
    [s] Bu dasturda
    [w] Bu veb-saytda
    [v] Bu xizmatda
    [e] Bu tajribada
   *[t] Bu narsada
} nechta til bor?
quiz-l-count-aria = Qo'llab-quvvatlanadigan tillar soni
quiz-l-count-error = 1 yoki undan katta butun son kirit.
quiz-l-count-note = `({ $count })` ko'rinishida yoziladi.
quiz-l-codes-heading = { $categoryType ->
    [g] Bu o'yinda
    [s] Bu dasturda
    [w] Bu veb-saytda
    [v] Bu xizmatda
    [e] Bu tajribada
   *[t] Bu narsada
} qaysi { $count ->
    [one] til
   *[other] tillar
} bor?
quiz-l-search-placeholder = Tillarni qidirish (masalan, o'zbekcha, ja, ispancha)
quiz-l-search-aria = Tillarni qidirish
quiz-l-selected-count = { $selected } / { $total } tanlandi
quiz-l-empty = "{ $query }" ga mos keladigan til yo'q.

quiz-yes = Ha
quiz-no = Yo'q
quiz-result-heading = Sening VAIL teging tayyor
quiz-open-explainer = Izohlovchida ochish
quiz-snippet-url = Izohlovchi havolasi
quiz-snippet-tag = Oddiy teg
quiz-copy = Nusxalash
quiz-copied = Nusxalandi!
quiz-back = Orqaga
quiz-start-over = Qaytadan boshlash
quiz-continue = Davom etish
quiz-finish = Tugatish
quiz-add-to-registry = Reyestrga qo'shish

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) VAIL qulaylik tegi: { $vail }.
item-edit-entry = GitHub'da tahrirlash
item-like-this-g = Bunga o'xshash o'yinlar
item-like-this-s = Bunga o'xshash dasturlar
item-like-this-w = Bunga o'xshash veb-saytlar
item-like-this-v = Bunga o'xshash xizmatlar
item-like-this-e = Bunga o'xshash tajribalar
item-like-this-t = Bunga o'xshash narsalar

trait-across-categories = Barcha toifalarda ({ $count })
trait-no-vision = Ko'rish kerak emas
trait-optional-vision = Ixtiyoriy ko'rish
trait-low-vision = Past ko'rish talabi
trait-assisted-vision = Ko'rish parametrlari
trait-heavy-vision = Yuqori ko'rish talabi
trait-no-audio = Ovoz kerak emas
trait-optional-audio = Ixtiyoriy eshitish
trait-low-audio = Past eshitish talabi
trait-assisted-audio = Ovoz parametrlari
trait-heavy-audio = Yuqori eshitish talabi
trait-low-input = Past kiritish talabi
trait-assisted-input = Kiritish parametrlari
trait-heavy-input = Yuqori kiritish talabi
trait-no-language = Tilsiz
trait-optional-language = Ixtiyoriy til
trait-low-language = Oddiy til
trait-assisted-language = Til parametrlari
trait-heavy-language = Yuqori til talabi

# Submit page
submit-title = Reyestrga qo'shish
submit-lead = GitHub'dagi registry.csv fayliga bitta qator qo'sh va pull request och.
submit-open-github = GitHub'da registry.csv faylini tahrirlash
