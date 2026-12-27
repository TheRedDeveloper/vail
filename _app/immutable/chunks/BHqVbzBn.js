var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Asosiy mazmunga o'tish\r
nav-primary = Asosiy navigatsiya\r
nav-create = Yaratish\r
nav-create-aria = VAIL tegini yaratish\r
nav-search = Ko'rib chiqish\r
nav-search-aria = Reyestrni ko'rib chiqish\r
nav-search-placeholder = Nomi yoki VAIL tegi bo'yicha qidirish (masalan, Celeste, L0, I!*)\r
nav-a11y-aria = Ko'rinish va o'qish parametrlari\r
nav-lang-aria = Til: { $name }\r
opens-new-tab = (yangi varaqda ochiladi)\r
\r
# Accessibility menu\r
a11y-menu-title = Ko'rinish va o'qish\r
a11y-theme-label = Mavzu\r
a11y-theme-dark = Qorong'i\r
a11y-theme-light = Yorug'\r
a11y-theme-high-contrast = Yuqori kontrast\r
a11y-scale-label = Matn o'lchami\r
a11y-font-label = O'qish shrifti\r
a11y-font-default = Standart\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Standartga qaytarish\r
\r
# Language menu\r
lang-menu-title = Til\r
lang-search-placeholder = Tillarni qidirish...\r
lang-search-aria = Interfeys tillarini qidirish\r
lang-empty = Mos keladigan tillar yo'q\r
\r
# Home page\r
site-description = VAIL — o'yinlar, dasturlar va interaktiv narsalar uchun qisqa, o'qishga oson qulaylik tegi.\r
home-lead = O'yinlar, dasturlar va interaktiv narsalar uchun qisqa qulaylik tegi. VAIL tegi biror narsa ko'rishing, eshitishing, jismoniy kiritishing va tilingdan nima talab qilishini ko'rsatadi.\r
home-example = Misol:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = ma'nosini bilish uchun bosing yoki\r
home-example-aria = Namuna VAIL tegini ko'rish: { $tag }\r
home-browse-tags = teglarni ko'rib chiqing\r
home-create-own = o'zingiznikini yarating\r
\r
home-demands = Talablar\r
pillar-vision = Ko'rish\r
pillar-vision-desc = Qanchalik ko'rish kerak — ko'rmasdan o'ynashdan tortib gavjum ekranlargacha.\r
pillar-audio = Eshitish\r
pillar-audio-desc = Qanchalik eshitish kerak — ovozsiz foydalanishdan tortib majburiy ovozli signallargacha.\r
pillar-input = Kiritish\r
pillar-input-desc = Boshqaruv qanchalik tez yoki murakkab va qaysi qurilmalar qo'llab-quvvatlanadi.\r
pillar-language = Til\r
pillar-language-desc = Til qanchalik murakkab va qaysi tillar kiritilgan.\r
\r
home-scale = Shkala\r
tier-0-label = Kerak emas\r
tier-0-symbol-sr = Belgi 0:\r
tier-0-desc = To'liq tajriba uchun shart emas; usiz hech narsa yo'qotilmaydi (masalan, \`A0\` ovozsiz yoki to'liq subtitrlar bilan, \`L0\` so'zlarsiz).\r
tier-1-label = Ixtiyoriy\r
tier-1-symbol-sr = Belgi 1:\r
tier-1-desc = Ma'no, muhit yoki his qo'shadi, lekin usiz ham to'liq ishlaydi (masalan, \`A1\` dagi musiqa, \`V1\` dagi tasvirlar).\r
tier-low-label = Past\r
tier-low-symbol-sr = Belgi - (chiziqcha):\r
tier-low-desc = Juda yengil talab: katta interfeys, sokin sur'at yoki qisqa, oddiy yozuvlar.\r
tier-std-label = Standart\r
tier-std-symbol-sr = Bo'sh (belgisiz):\r
tier-std-desc = Dasturlar yoki o'yinlar uchun odatiy kundalik talablar.\r
tier-heavy-label = Yuqori\r
tier-heavy-symbol-sr = Belgi ! (undov belgisi):\r
tier-heavy-desc = Yuqori talab: qat'iy taymerlar, majburiy ovozli signallar, juda kichik interfeys yoki qiyin til.\r
tier-assisted-label = Yordamli\r
tier-assisted-symbol-sr = Belgi * (yulduzcha):\r
tier-assisted-desc = O'rnatilgan qulaylik parametrlari mavjud bo'lganda istalgan darajaga qo'sh.\r
\r
home-devices-title = Kiritish qurilmalari kodlari\r
home-devices-note = Birga = VA (\`mk\`), qiyshiq chiziq = YOKI (\`m/t\`).\r
home-lang-codes-title = Til kodlari\r
home-lang-codes-note = Ikki harfli til kodlari \`L\` darajasidan keyin keladi.\r
home-lang-code-0 = So'zlar yo'q (kod yo'q)\r
home-lang-code-1-3 = \`/\` bilan birlashtirilgan kodlar (masalan, \`Len/de\`)\r
home-lang-code-4-plus = Qavs ichidagi umumiy soni (masalan, \`L(12)\`)\r
\r
# Input devices\r
device-m = Sichqoncha\r
device-k = Klaviatura\r
device-t = Sensor\r
device-p = Qalam\r
device-g = Geympad\r
device-w = Rul\r
device-w-full = Poyga ruli\r
device-n = Harakat\r
device-b = Tana\r
device-c = Kamera\r
device-v = Ovoz\r
device-s = Kalit\r
device-s-full = Moslashuvchan kalit\r
device-o = Boshqa\r
device-o-full = Boshqa kiritish\r
\r
# Tag explainer & parser\r
explainer-no-tag = VAIL tegi berilmagan\r
explainer-hint-default = URL manzilidagi \`#\` belgisidan keyin VAIL tegini qo'y.\r
explainer-invalid-title = Noto'g'ri VAIL tegi\r
explainer-expected-format = Kutilayotgan format: V[daraja][*]:A[daraja][*]:I[daraja][*][qurilmalar]:L[daraja][*][tillar]\r
explainer-read-overview = VAIL sharhini o'qish\r
tag-aria = VAIL tegi { $tag }\r
\r
error-empty-tag = Bo'sh VAIL tegi.\r
error-slot-count = Ikki nuqta bilan ajratilgan 4 qism (V:A:I:L) kutilgan edi, { $count } ta topildi.\r
error-invalid-input-tier = Kiritish (I) 0 yoki 1 dan foydalana olmaydi; kiritish har doim kerak.\r
error-invalid-syntax = Bir yoki bir nechta qism VAIL formatiga mos kelmaydi.\r
\r
subject = { $categoryType ->\r
    [g] Bu o'yin\r
    [s] Bu dastur\r
    [w] Bu veb-sayt\r
    [v] Bu xizmat\r
    [e] Bu tajriba\r
   *[t] Bu narsa\r
}\r
subject-mid = { $categoryType ->\r
    [g] bu o'yin\r
    [s] bu dastur\r
    [w] bu veb-sayt\r
    [v] bu xizmat\r
    [e] bu tajriba\r
   *[t] bu narsa\r
}\r
\r
desc-v-0 = { $subject } umuman ko'rishni talab qilmaydi. Ko'zi ojiz foydalanuvchilar undagi hamma narsadan foydalanishi va u haqida gaplashishi mumkin.\r
desc-v-1 = { $subject } ma'no yoki his qo'shadigan tasvirlarga ega, lekin ko'rishsiz ham to'liq ishlaydi.\r
desc-v-low = { $subject } katta shakllar, yuqori kontrast va oddiy interfeys bilan faqat asosiy ko'rishni talab qiladi.\r
desc-v-std = { $subject } odatiy menyular, matn va vizual signallar uchun oddiy ko'rishdan foydalanadi.\r
desc-v-heavy = { $subject } juda kichik interfeys, faqat rangga asoslangan signallar yoki gavjum ekranlar kabi yuqori ko'rish talabiga ega.\r
\r
desc-a-0 = { $subject } umuman ovozni talab qilmaydi. Kar foydalanuvchilar undagi hamma narsadan foydalanishi va u haqida gaplashishi mumkin.\r
desc-a-1 = { $subject } ma'no yoki his qo'shadigan ovozga ega, lekin eshitishsiz ham to'liq ishlaydi.\r
desc-a-low = { $subject } faqat asosiy ovoz idrokini talab qiladi.\r
desc-a-std = { $subject } odatiy nutq va ovozli signallar uchun oddiy eshitishdan foydalanadi.\r
desc-a-heavy = { $subject } ritm vaqtini sezish yoki ovoz yo'nalishini eshitish kabi yaxshi eshitishni talab qiladi.\r
\r
desc-i-low = { $subject } sokin, oddiy harakatlardan foydalanadi.\r
desc-i-std = { $subject } odatiy tezlik va kundalik boshqaruvlardan foydalanadi.\r
desc-i-heavy = { $subject } tezkor reaksiyalar, qat'iy taymerlar yoki shiddatli boshqaruvni talab qiladi.\r
\r
desc-l-0 = { $categoryType ->\r
    [g] Bu o'yinda\r
    [s] Bu dasturda\r
    [w] Bu veb-saytda\r
    [v] Bu xizmatda\r
    [e] Bu tajribada\r
   *[t] Bu narsada\r
} hech qayerda so'zlar yo'q.\r
desc-l-1 = { $categoryType ->\r
    [g] Bu o'yinda\r
    [s] Bu dasturda\r
    [w] Bu veb-saytda\r
    [v] Bu xizmatda\r
    [e] Bu tajribada\r
   *[t] Bu narsada\r
} so'zlar bor, lekin faqat belgilar va rasmlar yordamida ishlaydi.\r
desc-l-low = { $subject } faqat oddiy so'zlar, qisqa yozuvlar va aniq ko'rsatmalardan foydalanadi.\r
desc-l-std = { $subject } kundalik menyular va suhbatlar uchun oddiy tildan foydalanadi.\r
desc-l-heavy = { $subject } uzun matnlar, so'z o'yinlari yoki tez nutq kabi murakkab tildan foydalanadi.\r
\r
assisted-v = Rang ajrata olmaslik rejimlari yoki o'lchami o'zgaradigan interfeys kabi ko'rish parametrlarini o'z ichiga oladi.\r
assisted-a = Subtitrlar yoki alohida ovoz balandligi slayderlari kabi ovoz parametrlarini o'z ichiga oladi.\r
assisted-i = Moslashtiriladigan tugmalar yoki yordam rejimlari kabi kiritish parametrlarini o'z ichiga oladi.\r
assisted-l = Disleksiyaga mos shriftlar yoki oddiy til kabi til parametrlarini o'z ichiga oladi.\r
\r
extra-accepted-input = Qabul qilinadigan kiritish: { $methods }.\r
extra-or = yoki\r
extra-no-lang = Yozma yoki og'zaki so'zlar yo'q.\r
extra-lang-count = { $count } ta tilni qo'llab-quvvatlaydi.\r
extra-lang-list = { $count ->\r
    [one] Qo'llab-quvvatlanadigan til\r
   *[other] Qo'llab-quvvatlanadigan tillar\r
}: { $list }.\r
\r
# Browse page\r
search-title = Reyestrni ko'rib chiqish - VAIL\r
search-empty-title = Mos keladigan yozuvlar topilmadi\r
search-empty-body = Kerakli narsani topa olmayapsanmi?\r
search-empty-cta = O'zing qo'sh\r
search-inspect-tag = VAIL tegini ko'rish\r
search-pagination = Sahifalash\r
search-prev = Oldingi\r
search-next = Keyingi\r
search-page-of = { $current } / { $total }-sahifa\r
search-status = { $total } tadan { $shown } ta yozuv ko'rsatilmoqda, { $current } / { $totalPages }-sahifa.\r
search-status-empty = Mos keladigan yozuvlar topilmadi.\r
\r
# Quiz page\r
quiz-title = VAIL tegini yaratish - VAIL\r
quiz-step-status = { $current } / { $total }-qadam\r
quiz-cat-heading = Bu nima uchun?\r
quiz-cat-game = O'yin\r
quiz-cat-game-desc = Video o'yin yoki interaktiv o'yin\r
quiz-cat-software = Dastur\r
quiz-cat-software-desc = Ilova, vosita yoki dastur\r
quiz-cat-website = Veb-sayt\r
quiz-cat-website-desc = Veb-sahifa yoki onlayn do'kon\r
quiz-cat-service = Xizmat\r
quiz-cat-service-desc = Bank, band qilish, sayohat yoki qo'llab-quvvatlash\r
quiz-cat-experience = Tajriba\r
quiz-cat-experience-desc = VR/AR, kvest xonasi yoki muzey\r
quiz-cat-thing = Narsa\r
quiz-cat-thing-desc = Qurilma, chipta avtomati yoki boshqa narsa\r
\r
quiz-v-tier-heading = { $subject-mid } qanchalik ko'rishni talab qiladi?\r
quiz-v-assisted-heading = { $categoryType ->\r
    [g] Bu o'yinda\r
    [s] Bu dasturda\r
    [w] Bu veb-saytda\r
    [v] Bu xizmatda\r
    [e] Bu tajribada\r
   *[t] Bu narsada\r
} ko'rish parametrlari bormi?\r
quiz-v-assisted-yes-desc = Rang ajrata olmaslik rejimlari, o'lchami o'zgaradigan interfeys, yuqori kontrast yoki ekranni o'qish\r
quiz-v-assisted-no-desc = O'rnatilgan ko'rish parametrlari yo'q\r
\r
quiz-a-tier-heading = { $subject-mid } qanchalik eshitishni talab qiladi?\r
quiz-a-assisted-heading = { $categoryType ->\r
    [g] Bu o'yinda\r
    [s] Bu dasturda\r
    [w] Bu veb-saytda\r
    [v] Bu xizmatda\r
    [e] Bu tajribada\r
   *[t] Bu narsada\r
} ovoz parametrlari bormi?\r
quiz-a-assisted-yes-desc = Subtitrlar, vizual ovoz signallari yoki alohida ovoz balandligi slayderlari\r
quiz-a-assisted-no-desc = O'rnatilgan ovoz parametrlari yo'q\r
\r
quiz-i-tier-heading = { $subject-mid } uchun boshqaruv va vaqt chegarasi qanchalik qiyin?\r
quiz-i-tier-note = Kiritish har doim kerak, shuning uchun \`0\` va \`1\` qo'llanilmaydi.\r
quiz-i-assisted-heading = { $categoryType ->\r
    [g] Bu o'yinda\r
    [s] Bu dasturda\r
    [w] Bu veb-saytda\r
    [v] Bu xizmatda\r
    [e] Bu tajribada\r
   *[t] Bu narsada\r
} kiritish parametrlari bormi?\r
quiz-i-assisted-yes-desc = Moslashtiriladigan tugmalar, bosib turish o'rniga almashtirish, tezlik slayderlari yoki yordam rejimlari\r
quiz-i-assisted-no-desc = O'rnatilgan kiritish parametrlari yo'q\r
quiz-i-methods-heading = U bilan qaysi kiritish qurilmalari ishlaydi?\r
quiz-i-methods-placeholder = masalan, Sichqoncha + Klaviatura, Sensor\r
quiz-i-methods-group = Kiritish parametri { $index }\r
quiz-i-methods-remove = Kiritish parametrini olib tashlash\r
quiz-i-methods-add = + Yana bir kiritish parametrini qo'shish\r
\r
quiz-l-tier-heading = { $categoryType ->\r
    [g] Bu o'yindagi\r
    [s] Bu dasturdagi\r
    [w] Bu veb-saytdagi\r
    [v] Bu xizmatdagi\r
    [e] Bu tajribadagi\r
   *[t] Bu narsadagi\r
} til qanchalik murakkab?\r
quiz-l-assisted-heading = { $categoryType ->\r
    [g] Bu o'yinda\r
    [s] Bu dasturda\r
    [w] Bu veb-saytda\r
    [v] Bu xizmatda\r
    [e] Bu tajribada\r
   *[t] Bu narsada\r
} til parametrlari bormi?\r
quiz-l-assisted-yes-desc = Disleksiyaga mos shriftlar, oddiy til yoki so'z qo'llanmalari\r
quiz-l-assisted-no-desc = O'rnatilgan til parametrlari yo'q\r
quiz-l-count-heading = { $categoryType ->\r
    [g] Bu o'yinda\r
    [s] Bu dasturda\r
    [w] Bu veb-saytda\r
    [v] Bu xizmatda\r
    [e] Bu tajribada\r
   *[t] Bu narsada\r
} nechta til bor?\r
quiz-l-count-aria = Qo'llab-quvvatlanadigan tillar soni\r
quiz-l-count-error = 1 yoki undan katta butun son kirit.\r
quiz-l-count-note = \`({ $count })\` ko'rinishida yoziladi.\r
quiz-l-codes-heading = { $categoryType ->\r
    [g] Bu o'yinda\r
    [s] Bu dasturda\r
    [w] Bu veb-saytda\r
    [v] Bu xizmatda\r
    [e] Bu tajribada\r
   *[t] Bu narsada\r
} qaysi { $count ->\r
    [one] til\r
   *[other] tillar\r
} bor?\r
quiz-l-search-placeholder = Tillarni qidirish (masalan, o'zbekcha, ja, ispancha)\r
quiz-l-search-aria = Tillarni qidirish\r
quiz-l-selected-count = { $selected } / { $total } tanlandi\r
quiz-l-empty = "{ $query }" ga mos keladigan til yo'q.\r
\r
quiz-yes = Ha\r
quiz-no = Yo'q\r
quiz-result-heading = Sening VAIL teging tayyor\r
quiz-open-explainer = Izohlovchida ochish\r
quiz-snippet-url = Izohlovchi havolasi\r
quiz-snippet-tag = Oddiy teg\r
quiz-copy = Nusxalash\r
quiz-copied = Nusxalandi!\r
quiz-back = Orqaga\r
quiz-start-over = Qaytadan boshlash\r
quiz-continue = Davom etish\r
quiz-finish = Tugatish\r
quiz-add-to-registry = Reyestrga qo'shish\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL qulaylik tegi: { $vail }.\r
item-edit-entry = GitHub'da tahrirlash\r
item-like-this-g = Bunga o'xshash o'yinlar\r
item-like-this-s = Bunga o'xshash dasturlar\r
item-like-this-w = Bunga o'xshash veb-saytlar\r
item-like-this-v = Bunga o'xshash xizmatlar\r
item-like-this-e = Bunga o'xshash tajribalar\r
item-like-this-t = Bunga o'xshash narsalar\r
\r
trait-across-categories = Barcha toifalarda ({ $count })\r
trait-no-vision = Ko'rish kerak emas\r
trait-optional-vision = Ixtiyoriy ko'rish\r
trait-low-vision = Past ko'rish talabi\r
trait-assisted-vision = Ko'rish parametrlari\r
trait-heavy-vision = Yuqori ko'rish talabi\r
trait-no-audio = Ovoz kerak emas\r
trait-optional-audio = Ixtiyoriy eshitish\r
trait-low-audio = Past eshitish talabi\r
trait-assisted-audio = Ovoz parametrlari\r
trait-heavy-audio = Yuqori eshitish talabi\r
trait-low-input = Past kiritish talabi\r
trait-assisted-input = Kiritish parametrlari\r
trait-heavy-input = Yuqori kiritish talabi\r
trait-no-language = Tilsiz\r
trait-optional-language = Ixtiyoriy til\r
trait-low-language = Oddiy til\r
trait-assisted-language = Til parametrlari\r
trait-heavy-language = Yuqori til talabi\r
\r
# Submit page\r
submit-title = Reyestrga qo'shish\r
submit-lead = GitHub'dagi registry.csv fayliga bitta qator qo'sh va pull request och.\r
submit-open-github = GitHub'da registry.csv faylini tahrirlash\r
`;export{e as default};