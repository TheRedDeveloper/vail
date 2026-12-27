# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = الانتقال إلى المحتوى الرئيسي
nav-primary = التنقل الرئيسي
nav-create = إنشاء
nav-create-aria = إنشاء وسم VAIL
nav-search = تصفح
nav-search-aria = تصفح السجل
nav-search-placeholder = ابحث بالعنوان أو وسم VAIL (مثل Celeste، L0، I!*)
nav-a11y-aria = خيارات العرض والقراءة
nav-lang-aria = اللغة: { $name }
opens-new-tab = (يفتح في تبويب جديد)

# Accessibility menu
a11y-menu-title = العرض والقراءة
a11y-theme-label = المظهر
a11y-theme-dark = داكن
a11y-theme-light = فاتح
a11y-theme-high-contrast = تباين عالٍ
a11y-scale-label = حجم النص
a11y-font-label = خط القراءة
a11y-font-default = الافتراضي
a11y-font-hyperlegible = Hyperlegible
a11y-reset = إعادة ضبط الافتراضيات

# Language menu
lang-menu-title = اللغة
lang-search-placeholder = ابحث عن اللغات...
lang-search-aria = البحث في لغات الواجهة
lang-empty = لا توجد لغات مطابقة

# Home page
site-description = VAIL هو وسم سهولة وصول قصير وسهل القراءة للألعاب والبرمجيات والأشياء التفاعلية.
home-lead = وسم سهولة وصول قصير للألعاب والبرمجيات والأشياء التفاعلية. يوضح وسم VAIL ما يتطلبه الشيء من البصر والسمع والإدخال الحركي واللغة.
home-example = مثال:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = اضغط لمعرفة معناه أو
home-example-aria = فحص مثال وسم VAIL { $tag }
home-browse-tags = تصفح الوسوم
home-create-own = أنشئ وسمك الخاص

home-demands = المتطلبات
pillar-vision = البصر
pillar-vision-desc = مقدار البصر المطلوب، من القابل للعب دون رؤية إلى الشاشات المزدحمة.
pillar-audio = السمع
pillar-audio-desc = مقدار السمع المطلوب، من القابل للاستخدام بلا صوت إلى الإشارات الصوتية الأساسية.
pillar-input = الإدخال
pillar-input-desc = سرعة التحكم أو تعقيده، بالإضافة إلى الأجهزة المدعومة.
pillar-language = اللغة
pillar-language-desc = مدى تعقيد اللغة واللغات المتوفرة.

home-scale = المقياس
tier-0-label = غير مطلوب
tier-0-symbol-sr = الرمز 0:
tier-0-desc = غير مطلوب للتجربة الكاملة؛ لا يُفقد أي شيء بدونه (مثل `A0` صامت أو مترجم نصياً بالكامل، و`L0` بلا كلمات).
tier-1-label = اختياري
tier-1-symbol-sr = الرمز 1:
tier-1-desc = يضيف معنى أو أجواءً أو إحساساً، لكنه يعمل بالكامل بدونه (مثل الموسيقى في `A1`، والرسوم في `V1`).
tier-low-label = منخفض
tier-low-symbol-sr = الرمز - (شرطة):
tier-low-desc = متطلب خفيف جداً: واجهة كبيرة، أو وتيرة هادئة، أو تسميات قصيرة وبسيطة.
tier-std-label = قياسي
tier-std-symbol-sr = فارغ (بدون رمز):
tier-std-desc = التوقعات اليومية المعتادة للبرمجيات أو الألعاب.
tier-heavy-label = مرتفع
tier-heavy-symbol-sr = الرمز ! (علامة تعجب):
tier-heavy-desc = متطلب عالٍ: مؤقتات صارمة، أو إشارات صوتية إلزامية، أو واجهة صغيرة جداً، أو لغة صعبة.
tier-assisted-label = مدعوم
tier-assisted-symbol-sr = الرمز * (نجمة):
tier-assisted-desc = يُضاف إلى أي مستوى عند توفر خيارات سهولة وصول مدمجة.

home-devices-title = رموز أجهزة الإدخال
home-devices-note = معاً = و (`mk`)، شرطة مائلة = أو (`m/t`).
home-lang-codes-title = رموز اللغات
home-lang-codes-note = تتبع رموز اللغات المكونة من حرفين مستوى `L`.
home-lang-code-0 = بلا كلمات (بدون رمز)
home-lang-code-1-3 = رموز موصولة بـ `/` (مثل `Len/de`)
home-lang-code-4-plus = العدد الإجمالي بين قوسين (مثل `L(12)`)

# Input devices
device-m = فأرة
device-k = لوحة مفاتيح
device-t = لمس
device-p = قلم
device-g = يد تحكم
device-w = عجلة قيادة
device-w-full = عجلة قيادة سباقات
device-n = حركة
device-b = جسم
device-c = كاميرا
device-v = صوت
device-s = مفتاح تحكم
device-s-full = مفتاح تحكم تكيفي
device-o = أخرى
device-o-full = إدخال آخر

# Tag explainer & parser
explainer-no-tag = لم يُحدَّد وسم VAIL
explainer-hint-default = ضع وسم VAIL بعد `#` في رابط الصفحة.
explainer-invalid-title = وسم VAIL غير صالح
explainer-expected-format = الصيغة المتوقعة: V[مستوى][*]:A[مستوى][*]:I[مستوى][*][أجهزة]:L[مستوى][*][لغات]
explainer-read-overview = اقرأ نظرة عامة على VAIL
tag-aria = وسم VAIL { $tag }

error-empty-tag = وسم VAIL فارغ.
error-slot-count = يُتوقع 4 أجزاء مفصولة بنقطتين رأسيتين (V:A:I:L)، تم العثور على { $count }.
error-invalid-input-tier = الإدخال (I) لا يمكن أن يستخدم 0 أو 1؛ الإدخال مطلوب دائماً.
error-invalid-syntax = جزء واحد أو أكثر لا يطابق صيغة VAIL.

subject = { $categoryType ->
    [g] هذه اللعبة
    [s] هذا البرنامج
    [w] هذا الموقع
    [v] هذه الخدمة
    [e] هذه التجربة
   *[t] هذا الشيء
}
subject-mid = { $categoryType ->
    [g] هذه اللعبة
    [s] هذا البرنامج
    [w] هذا الموقع
    [v] هذه الخدمة
    [e] هذه التجربة
   *[t] هذا الشيء
}

desc-v-0 = { $subject } { $categoryType ->
    [g] لا تتطلب
    [v] لا تتطلب
    [e] لا تتطلب
   *[other] لا يتطلب
} أي بصر على الإطلاق. يمكن للمكفوفين استخدام كل شيء { $categoryType ->
    [g] فيها
    [v] فيها
    [e] فيها
   *[other] فيه
} والتحدث عنه.
desc-v-1 = { $subject } { $categoryType ->
    [g] تحتوي
    [v] تحتوي
    [e] تحتوي
   *[other] يحتوي
} على مرئيات تضيف معنى أو إحساساً، { $categoryType ->
    [g] لكنها تعمل
    [v] لكنها تعمل
    [e] لكنها تعمل
   *[other] لكنه يعمل
} بالكامل دون رؤية.
desc-v-low = { $subject } { $categoryType ->
    [g] تتطلب
    [v] تتطلب
    [e] تتطلب
   *[other] يتطلب
} رؤية أساسية فقط، مع أشكال كبيرة وتباين عالٍ وواجهة بسيطة.
desc-v-std = { $subject } { $categoryType ->
    [g] تستخدم
    [v] تستخدم
    [e] تستخدم
   *[other] يستخدم
} رؤية عادية للقوائم والنصوص والإشارات البصرية المعتادة.
desc-v-heavy = { $subject } { $categoryType ->
    [g] تتطلب
    [v] تتطلب
    [e] تتطلب
   *[other] يتطلب
} جهداً بصرياً عالياً، مثل واجهة صغيرة جداً أو إشارات لونية فقط أو شاشات مزدحمة.

desc-a-0 = { $subject } { $categoryType ->
    [g] لا تتطلب
    [v] لا تتطلب
    [e] لا تتطلب
   *[other] لا يتطلب
} أي صوت على الإطلاق. يمكن للصم استخدام كل شيء { $categoryType ->
    [g] فيها
    [v] فيها
    [e] فيها
   *[other] فيه
} والتحدث عنه.
desc-a-1 = { $subject } { $categoryType ->
    [g] تحتوي
    [v] تحتوي
    [e] تحتوي
   *[other] يحتوي
} على صوت يضيف معنى أو إحساساً، { $categoryType ->
    [g] لكنها تعمل
    [v] لكنها تعمل
    [e] لكنها تعمل
   *[other] لكنه يعمل
} بالكامل دون سمع.
desc-a-low = { $subject } { $categoryType ->
    [g] تتطلب
    [v] تتطلب
    [e] تتطلب
   *[other] يتطلب
} إدراكاً صوتياً أساسياً فقط.
desc-a-std = { $subject } { $categoryType ->
    [g] تستخدم
    [v] تستخدم
    [e] تستخدم
   *[other] يستخدم
} سمعاً عادياً للكلام والإشارات الصوتية المعتادة.
desc-a-heavy = { $subject } { $categoryType ->
    [g] تتطلب
    [v] تتطلب
    [e] تتطلب
   *[other] يتطلب
} سمعاً جيداً، مثل متابعة الإيقاع أو تحديد اتجاه الصوت.

desc-i-low = { $subject } { $categoryType ->
    [g] تستخدم
    [v] تستخدم
    [e] تستخدم
   *[other] يستخدم
} إجراءات هادئة وبسيطة.
desc-i-std = { $subject } { $categoryType ->
    [g] تستخدم
    [v] تستخدم
    [e] تستخدم
   *[other] يستخدم
} سرعة عادية وتحكماً معتاداً.
desc-i-heavy = { $subject } { $categoryType ->
    [g] تتطلب
    [v] تتطلب
    [e] تتطلب
   *[other] يتطلب
} ردود فعل سريعة أو مؤقتات صارمة أو تحكماً مكثفاً.

desc-l-0 = { $subject } { $categoryType ->
    [g] لا تحتوي
    [v] لا تحتوي
    [e] لا تحتوي
   *[other] لا يحتوي
} على كلمات في أي مكان.
desc-l-1 = { $subject } { $categoryType ->
    [g] تحتوي
    [v] تحتوي
    [e] تحتوي
   *[other] يحتوي
} على كلمات، { $categoryType ->
    [g] لكنها تعمل
    [v] لكنها تعمل
    [e] لكنها تعمل
   *[other] لكنه يعمل
} بالرموز والصور وحدها.
desc-l-low = { $subject } { $categoryType ->
    [g] تستخدم
    [v] تستخدم
    [e] تستخدم
   *[other] يستخدم
} كلمات بسيطة وتسميات قصيرة وتوجيهات واضحة فقط.
desc-l-std = { $subject } { $categoryType ->
    [g] تستخدم
    [v] تستخدم
    [e] تستخدم
   *[other] يستخدم
} لغة عادية للقوائم والحوارات اليومية.
desc-l-heavy = { $subject } { $categoryType ->
    [g] تستخدم
    [v] تستخدم
    [e] تستخدم
   *[other] يستخدم
} لغة صعبة، مثل نصوص طويلة أو تلاعب بالألفاظ أو حديث سريع.

assisted-v = يتضمن خيارات بصرية مثل أوضاع عمى الألوان أو واجهة قابلة لتغيير الحجم.
assisted-a = يتضمن خيارات صوتية مثل الترجمة النصية أو منزلقات صوت منفصلة.
assisted-i = يتضمن خيارات تحكم مثل تخصيص الأزرار أو أوضاع المساعدة.
assisted-l = يتضمن خيارات لغوية مثل خطوط مناسبة لعسر القراءة أو لغة مبسطة.

extra-accepted-input = طرق الإدخال المقبولة: { $methods }.
extra-or = أو
extra-no-lang = لا توجد كلمات مكتوبة أو منطوقة.
extra-lang-count = يدعم { $count } { $count ->
    [few] لغات
   *[other] لغة
}.
extra-lang-list = { $count ->
    [zero] اللغات المدعومة
    [one] اللغة المدعومة
    [two] اللغتان المدعومتان
    [few] اللغات المدعومة
    [many] اللغات المدعومة
   *[other] اللغات المدعومة
}: { $list }.

# Browse page
search-title = تصفح السجل - VAIL
search-empty-title = لم يتم العثور على نتائج مطابقة
search-empty-body = ألا تجد ما تحتاج إليه؟
search-empty-cta = أضفه بنفسك
search-inspect-tag = فحص وسم VAIL
search-pagination = ترقيم الصفحات
search-prev = السابق
search-next = التالي
search-page-of = صفحة { $current } من { $total }
search-status = عرض { $shown } من أصل { $total } { $total ->
    [zero] سجل
    [one] سجل
    [two] سجلين
    [few] سجلات
    [many] سجلاً
   *[other] سجل
}، صفحة { $current } من { $totalPages }.
search-status-empty = لم يتم العثور على نتائج مطابقة.

# Quiz page
quiz-title = إنشاء وسم VAIL - VAIL
quiz-step-status = الخطوة { $current } من { $total }
quiz-cat-heading = ما نوع هذا؟
quiz-cat-game = لعبة
quiz-cat-game-desc = لعبة فيديو أو لعبة تفاعلية
quiz-cat-software = برنامج
quiz-cat-software-desc = تطبيق أو أداة أو برنامج
quiz-cat-website = موقع إلكتروني
quiz-cat-website-desc = صفحة ويب أو متجر إلكتروني
quiz-cat-service = خدمة
quiz-cat-service-desc = خدمات مصرفية أو حجوزات أو نقل أو دعم
quiz-cat-experience = تجربة
quiz-cat-experience-desc = واقع افتراضي/معزز أو غرفة هروب أو متحف
quiz-cat-thing = شيء
quiz-cat-thing-desc = جهاز أو آلة تذاكر أو شيء آخر

quiz-v-tier-heading = ما مقدار البصر المطلوب في { $subject-mid }؟
quiz-v-assisted-heading = هل { $categoryType ->
    [g] تتضمن
    [v] تتضمن
    [e] تتضمن
   *[other] يتضمن
} { $subject-mid } خيارات بصرية؟
quiz-v-assisted-yes-desc = أوضاع عمى الألوان أو واجهة قابلة لتغيير الحجم أو تباين عالٍ أو قراءة الشاشة
quiz-v-assisted-no-desc = لا توجد خيارات بصرية مدمجة

quiz-a-tier-heading = ما مقدار السمع المطلوب في { $subject-mid }؟
quiz-a-assisted-heading = هل { $categoryType ->
    [g] تتضمن
    [v] تتضمن
    [e] تتضمن
   *[other] يتضمن
} { $subject-mid } خيارات صوتية؟
quiz-a-assisted-yes-desc = ترجمة نصية أو إشارات بصرية للصوت أو مستويات صوت منفصلة
quiz-a-assisted-no-desc = لا توجد خيارات صوتية مدمجة

quiz-i-tier-heading = ما مدى صعوبة التحكم والتوقيت في { $subject-mid }؟
quiz-i-tier-note = الإدخال مطلوب دائماً، لذا لا ينطبق `0` و `1`.
quiz-i-assisted-heading = هل { $categoryType ->
    [g] تتضمن
    [v] تتضمن
    [e] تتضمن
   *[other] يتضمن
} { $subject-mid } خيارات تحكم؟
quiz-i-assisted-yes-desc = تخصيص الأزرار أو التبديل بدلاً من الضغط المستمر أو التحكم بالسرعة أو أوضاع المساعدة
quiz-i-assisted-no-desc = لا توجد خيارات تحكم مدمجة
quiz-i-methods-heading = ما أجهزة الإدخال التي تعمل معه؟
quiz-i-methods-placeholder = مثل: فأرة + لوحة مفاتيح، لمس
quiz-i-methods-group = خيار الإدخال { $index }
quiz-i-methods-remove = إزالة خيار الإدخال
quiz-i-methods-add = + إضافة خيار إدخال آخر

quiz-l-tier-heading = ما مدى تعقيد اللغة في { $subject-mid }؟
quiz-l-assisted-heading = هل { $categoryType ->
    [g] تتضمن
    [v] تتضمن
    [e] تتضمن
   *[other] يتضمن
} { $subject-mid } خيارات لغوية؟
quiz-l-assisted-yes-desc = خطوط مناسبة لعسر القراءة أو لغة مبسطة أو شروحات للكلمات
quiz-l-assisted-no-desc = لا توجد خيارات لغوية مدمجة
quiz-l-count-heading = كم لغة تتوفر في { $subject-mid }؟
quiz-l-count-aria = عدد اللغات المدعومة
quiz-l-count-error = أدخل عدداً صحيحاً من 1 فأكثر.
quiz-l-count-note = يُكتب على شكل `({ $count })`.
quiz-l-codes-heading = ما { $count ->
    [zero] اللغات المتوفرة
    [one] اللغة المتوفرة
    [two] اللغتان المتوفرتان
    [few] اللغات المتوفرة
    [many] اللغات المتوفرة
   *[other] اللغات المتوفرة
} في { $subject-mid }؟
quiz-l-search-placeholder = ابحث عن اللغات (مثل العربية، ja، الإسبانية)
quiz-l-search-aria = ابحث عن اللغات
quiz-l-selected-count = تم تحديد { $selected } / { $total }
quiz-l-empty = لا توجد لغات تطابق "{ $query }".

quiz-yes = نعم
quiz-no = لا
quiz-result-heading = وسم VAIL الخاص بك جاهز
quiz-open-explainer = فتح في المفسّر
quiz-snippet-url = رابط المفسّر
quiz-snippet-tag = الوسم فقط
quiz-copy = نسخ
quiz-copied = تم النسخ!
quiz-back = رجوع
quiz-start-over = البدء من جديد
quiz-continue = متابعة
quiz-finish = إنهاء
quiz-add-to-registry = أضف إلى السجل

# Registry item & trait pages
item-meta-desc = وسم سهولة الوصول VAIL لـ { $title } ({ $category }): { $vail }.
item-edit-entry = تعديل على GitHub
item-like-this-g = ألعاب مشابهة
item-like-this-s = برامج مشابهة
item-like-this-w = مواقع إلكترونية مشابهة
item-like-this-v = خدمات مشابهة
item-like-this-e = تجارب مشابهة
item-like-this-t = أشياء مشابهة

trait-across-categories = عبر الفئات ({ $count })
trait-no-vision = لا يتطلب البصر
trait-optional-vision = البصر اختياري
trait-low-vision = حاجة منخفضة للبصر
trait-assisted-vision = خيارات بصرية
trait-heavy-vision = جهد بصري عالٍ
trait-no-audio = لا يتطلب السمع
trait-optional-audio = السمع اختياري
trait-low-audio = حاجة منخفضة للسمع
trait-assisted-audio = خيارات صوتية
trait-heavy-audio = حاجة عالية للسمع
trait-low-input = تحكم بسيط
trait-assisted-input = خيارات تحكم
trait-heavy-input = تحكم مكثف
trait-no-language = بدون لغة
trait-optional-language = اللغة اختيارية
trait-low-language = لغة بسيطة
trait-assisted-language = خيارات لغوية
trait-heavy-language = لغة صعبة

# Submit page
submit-title = الإضافة إلى السجل
submit-lead = أضف سطرًا إلى registry.csv على GitHub وافتح طلب سحب.
submit-open-github = تعديل registry.csv على GitHub
