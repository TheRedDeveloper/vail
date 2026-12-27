# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = דלג לתוכן הראשי
nav-primary = ניווט ראשי
nav-create = צור
nav-create-aria = צור תגית VAIL
nav-search = עיון
nav-search-aria = עיון במאגר
nav-search-placeholder = חיפוש לפי שם או תגית VAIL (למשל Celeste, L0, I!*)
nav-a11y-aria = אפשרויות תצוגה וקריאה
nav-lang-aria = שפה: { $name }
opens-new-tab = (נפתח בלשונית חדשה)

# Accessibility menu
a11y-menu-title = תצוגה וקריאה
a11y-theme-label = ערכת נושא
a11y-theme-dark = כהה
a11y-theme-light = בהירה
a11y-theme-high-contrast = ניגודיות גבוהה
a11y-scale-label = גודל טקסט
a11y-font-label = גופן קריאה
a11y-font-default = ברירת מחדל
a11y-font-hyperlegible = Hyperlegible
a11y-reset = איפוס לברירת מחדל

# Language menu
lang-menu-title = שפה
lang-search-placeholder = חיפוש שפות...
lang-search-aria = חיפוש שפות ממשק
lang-empty = לא נמצאו שפות מתאימות

# Home page
site-description = VAIL היא תגית נגישות קצרה וקלה להבנה עבור משחקים, תוכנות ודברים אינטראקטיביים.
home-lead = תגית נגישות קצרה למשחקים, תוכנות ודברים אינטראקטיביים. תגית VAIL מראה מה משהו דורש מהראייה, השמיעה, הקלט הפיזי והשפה שלך.
home-example = דוגמה:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = לחץ כדי לראות מה זה אומר או
home-example-aria = בדוק את תגית ה-VAIL לדוגמה { $tag }
home-browse-tags = עיין בתגיות
home-create-own = צור משלך

home-demands = דרישות
pillar-vision = ראייה
pillar-vision-desc = כמה ראייה נדרשת, ממשחק ללא ראייה ועד מסכים עמוסים.
pillar-audio = שמיעה
pillar-audio-desc = כמה שמיעה נדרשת, משימוש ללא קול ועד רמזי שמע הכרחיים.
pillar-input = קלט
pillar-input-desc = כמה מהירה או מורכבת השליטה, ואילו התקנים נתמכים.
pillar-language = שפה
pillar-language-desc = כמה מורכבת השפה ואילו שפות כלולות.

home-scale = סולם
tier-0-label = לא נדרש
tier-0-symbol-sr = סמל 0:
tier-0-desc = לא נדרש לחוויה המלאה; שום דבר לא אובד בלעדיו (למשל `A0` ללא קול או עם כתוביות מלאות, `L0` ללא מילים).
tier-1-label = אופציונלי
tier-1-symbol-sr = סמל 1:
tier-1-desc = מוסיף משמעות, אווירה או תחושה, אך עובד באופן מלא גם בלעדיו (למשל מוזיקה ב-`A1`, גרפיקה ב-`V1`).
tier-low-label = נמוך
tier-low-symbol-sr = סמל - (מקף):
tier-low-desc = דרישה קלה מאוד: ממשק גדול, קצב רגוע או תוויות קצרות ופשוטות.
tier-std-label = רגיל
tier-std-symbol-sr = ריק (ללא סמל):
tier-std-desc = ציפיות יומיומיות רגילות מתוכנה או ממשחק.
tier-heavy-label = גבוה
tier-heavy-symbol-sr = סמל ! (סימן קריאה):
tier-heavy-desc = דרישה גבוהה: מגבלות זמן מחמירות, רמזי שמע חובה, ממשק זעיר או שפה כבדה.
tier-assisted-label = מסייע
tier-assisted-symbol-sr = סמל * (כוכבית):
tier-assisted-desc = הוסף לכל רמה כשיש אפשרויות נגישות מובנות.

home-devices-title = קודי התקני קלט
home-devices-note = יחד = וגם (`mk`), קו נטוי = או (`m/t`).
home-lang-codes-title = קודי שפות
home-lang-codes-note = קודי שפה בני שתי אותיות באים אחרי רמת `L`.
home-lang-code-0 = ללא מילים (ללא קוד)
home-lang-code-1-3 = קודים מחוברים עם `/` (למשל `Len/de`)
home-lang-code-4-plus = סה"כ בסוגריים (למשל `L(12)`)

# Input devices
device-m = עכבר
device-k = מקלדת
device-t = מגע
device-p = עט
device-g = בקר משחק
device-w = הגה
device-w-full = הגה מרוצים
device-n = תנועה
device-b = גוף
device-c = מצלמה
device-v = קול
device-s = מתג
device-s-full = מתג מותאם
device-o = אחר
device-o-full = קלט אחר

# Tag explainer & parser
explainer-no-tag = לא סופקה תגית VAIL
explainer-hint-default = הוסף את תגית ה-VAIL אחרי `#` בכתובת ה-URL.
explainer-invalid-title = תגית VAIL לא תקינה
explainer-expected-format = פורמט צפוי: V[רמה][*]:A[רמה][*]:I[רמה][*][התקנים]:L[רמה][*][שפות]
explainer-read-overview = קרא את הסקירה של VAIL
tag-aria = תגית VAIL { $tag }

error-empty-tag = תגית VAIL ריקה.
error-slot-count = צפויים 4 חלקים מופרדים בנקודתיים (V:A:I:L), נמצאו { $count }.
error-invalid-input-tier = קלט (I) לא יכול להשתמש ב-0 או 1; קלט תמיד נדרש.
error-invalid-syntax = חלק אחד או יותר לא תואם לפורמט VAIL.

subject = { $categoryType ->
    [g] משחק זה
    [s] תוכנה זו
    [w] אתר זה
    [v] שירות זה
    [e] חוויה זו
   *[t] דבר זה
}
subject-mid = { $categoryType ->
    [g] משחק זה
    [s] תוכנה זו
    [w] אתר זה
    [v] שירות זה
    [e] חוויה זו
   *[t] דבר זה
}

desc-v-0 = { $subject } { $categoryType ->
    [s] אינה דורשת
    [e] אינה דורשת
   *[other] אינו דורש
} ראייה כלל. משתמשים עיוורים יכולים להשתמש ולדבר על כל מה ש{ $categoryType ->
    [s] בה
    [e] בה
   *[other] בו
}.
desc-v-1 = { $subject } { $categoryType ->
    [s] כוללת
    [e] כוללת
   *[other] כולל
} גרפיקה שמוסיפה משמעות או תחושה, אך { $categoryType ->
    [s] עובדת
    [e] עובדת
   *[other] עובד
} באופן מלא ללא ראייה.
desc-v-low = { $subject } { $categoryType ->
    [s] דורשת
    [e] דורשת
   *[other] דורש
} ראייה בסיסית בלבד, עם צורות גדולות, ניגודיות גבוהה וממשק פשוט.
desc-v-std = { $subject } { $categoryType ->
    [s] משתמשת
    [e] משתמשת
   *[other] משתמש
} בראייה רגילה לתפריטים, טקסט ורמזים חזותיים שגרתיים.
desc-v-heavy = { $subject } { $categoryType ->
    [s] בעלת
    [e] בעלת
   *[other] בעל
} דרישת ראייה גבוהה, כמו ממשק זעיר, רמזים בצבע בלבד או מסכים עמוסים.

desc-a-0 = { $subject } { $categoryType ->
    [s] אינה דורשת
    [e] אינה דורשת
   *[other] אינו דורש
} שמע כלל. משתמשים חירשים יכולים להשתמש ולדבר על כל מה ש{ $categoryType ->
    [s] בה
    [e] בה
   *[other] בו
}.
desc-a-1 = { $subject } { $categoryType ->
    [s] כוללת
    [e] כוללת
   *[other] כולל
} שמע שמוסיף משמעות או תחושה, אך { $categoryType ->
    [s] עובדת
    [e] עובדת
   *[other] עובד
} באופן מלא ללא שמיעה.
desc-a-low = { $subject } { $categoryType ->
    [s] דורשת
    [e] דורשת
   *[other] דורש
} הבחנת שמע בסיסית בלבד.
desc-a-std = { $subject } { $categoryType ->
    [s] משתמשת
    [e] משתמשת
   *[other] משתמש
} בשמיעה רגילה לדיבור ורמזי שמע שגרתיים.
desc-a-heavy = { $subject } { $categoryType ->
    [s] דורשת
    [e] דורשת
   *[other] דורש
} שמיעה טובה, כמו תזמון קצב או זיהוי כיוון הצליל.

desc-i-low = { $subject } { $categoryType ->
    [s] משתמשת
    [e] משתמשת
   *[other] משתמש
} בפעולות רגועות ופשוטות.
desc-i-std = { $subject } { $categoryType ->
    [s] משתמשת
    [e] משתמשת
   *[other] משתמש
} בקצב רגיל ובשליטה יומיומית.
desc-i-heavy = { $subject } { $categoryType ->
    [s] דורשת
    [e] דורשת
   *[other] דורש
} תגובות מהירות, מגבלות זמן מחמירות או שליטה אינטנסיבית.

desc-l-0 = { $subject } { $categoryType ->
    [s] אינה כוללת
    [e] אינה כוללת
   *[other] אינו כולל
} מילים בשום מקום.
desc-l-1 = { $subject } { $categoryType ->
    [s] כוללת
    [e] כוללת
   *[other] כולל
} מילים, אך { $categoryType ->
    [s] עובדת
    [e] עובדת
   *[other] עובד
} באמצעות סמלים ותמונות בלבד.
desc-l-low = { $subject } { $categoryType ->
    [s] משתמשת
    [e] משתמשת
   *[other] משתמש
} רק במילים פשוטות, תוויות קצרות והנחיות ברורות.
desc-l-std = { $subject } { $categoryType ->
    [s] משתמשת
    [e] משתמשת
   *[other] משתמש
} בשפה רגילה לתפריטים ודיאלוגים יומיומיים.
desc-l-heavy = { $subject } { $categoryType ->
    [s] משתמשת
    [e] משתמשת
   *[other] משתמש
} בשפה כבדה, כמו טקסטים ארוכים, משחקי מילים או דיבור מהיר.

assisted-v = כולל אפשרויות ראייה כמו מצבי עיוורון צבעים או ממשק ניתן לשינוי גודל.
assisted-a = כולל אפשרויות שמע כמו כתוביות או מחווני עוצמת שמע נפרדים.
assisted-i = כולל אפשרויות שליטה כמו מיפוי מקשים מותאם או מצבי עזר.
assisted-l = כולל אפשרויות שפה כמו גופנים ידידותיים לדיסלקציה או שפה פשוטה.

extra-accepted-input = קלט נתמך: { $methods }.
extra-or = או
extra-no-lang = ללא מילים כתובות או מדוברות.
extra-lang-count = { $count ->
    [one] תומך בשפה אחת.
   *[other] תומך ב-{ $count } שפות.
}
extra-lang-list = { $count ->
    [one] שפה נתמכת
   *[other] שפות נתמכות
}: { $list }.

# Browse page
search-title = עיון במאגר - VAIL
search-empty-title = לא נמצאו רשומות תואמות
search-empty-body = לא מוצא את מה שצריך?
search-empty-cta = הוסף בעצמך
search-inspect-tag = בדוק תגית VAIL
search-pagination = דפדוף
search-prev = הקודם
search-next = הבא
search-page-of = עמוד { $current } מתוך { $total }
search-status = מציג { $shown } מתוך { $total } { $total ->
    [one] רשומה
   *[other] רשומות
}, עמוד { $current } מתוך { $totalPages }.
search-status-empty = לא נמצאו רשומות תואמות.

# Quiz page
quiz-title = יצירת תגית VAIL - VAIL
quiz-step-status = שלב { $current } מתוך { $total }
quiz-cat-heading = למה זה מיועד?
quiz-cat-game = משחק
quiz-cat-game-desc = משחק וידאו או משחק אינטראקטיבי
quiz-cat-software = תוכנה
quiz-cat-software-desc = אפליקציה, כלי או תוכנית
quiz-cat-website = אתר
quiz-cat-website-desc = דף אינטרנט או חנות מקוונת
quiz-cat-service = שירות
quiz-cat-service-desc = בנקאות, הזמנות, נסיעות או תמיכה
quiz-cat-experience = חוויה
quiz-cat-experience-desc = VR/AR, חדר בריחה או מוזיאון
quiz-cat-thing = דבר
quiz-cat-thing-desc = מכשיר, מכונת כרטיסים או דבר אחר

quiz-v-tier-heading = כמה ראייה { $subject-mid } { $categoryType ->
    [s] דורשת
    [e] דורשת
   *[other] דורש
}?
quiz-v-assisted-heading = האם { $subject-mid } { $categoryType ->
    [s] כוללת
    [e] כוללת
   *[other] כולל
} אפשרויות ראייה?
quiz-v-assisted-yes-desc = מצבי עיוורון צבעים, ממשק ניתן לשינוי גודל, ניגודיות גבוהה או הקראת מסך
quiz-v-assisted-no-desc = ללא אפשרויות ראייה מובנות

quiz-a-tier-heading = כמה שמיעה { $subject-mid } { $categoryType ->
    [s] דורשת
    [e] דורשת
   *[other] דורש
}?
quiz-a-assisted-heading = האם { $subject-mid } { $categoryType ->
    [s] כוללת
    [e] כוללת
   *[other] כולל
} אפשרויות שמע?
quiz-a-assisted-yes-desc = כתוביות, רמזי שמע חזותיים או מחווני עוצמת שמע נפרדים
quiz-a-assisted-no-desc = ללא אפשרויות שמע מובנות

quiz-i-tier-heading = כמה תובעניים השליטה והתזמון ב{ $categoryType ->
    [g] משחק זה
    [s] תוכנה זו
    [w] אתר זה
    [v] שירות זה
    [e] חוויה זו
   *[t] דבר זה
}?
quiz-i-tier-note = קלט נדרש תמיד, ולכן `0` ו-`1` אינם רלוונטיים.
quiz-i-assisted-heading = האם { $subject-mid } { $categoryType ->
    [s] כוללת
    [e] כוללת
   *[other] כולל
} אפשרויות שליטה?
quiz-i-assisted-yes-desc = מיפוי מקשים מותאם, מעבר בלחיצה במקום החזקה, מחווני מהירות או מצבי עזר
quiz-i-assisted-no-desc = ללא אפשרויות שליטה מובנות
quiz-i-methods-heading = אילו התקני קלט עובדים עם { $subject-mid }?
quiz-i-methods-placeholder = למשל עכבר + מקלדת, מגע
quiz-i-methods-group = אפשרות קלט { $index }
quiz-i-methods-remove = הסר אפשרות קלט
quiz-i-methods-add = + הוסף אפשרות קלט נוספת

quiz-l-tier-heading = כמה מורכבת השפה ב{ $categoryType ->
    [g] משחק זה
    [s] תוכנה זו
    [w] אתר זה
    [v] שירות זה
    [e] חוויה זו
   *[t] דבר זה
}?
quiz-l-assisted-heading = האם { $subject-mid } { $categoryType ->
    [s] כוללת
    [e] כוללת
   *[other] כולל
} אפשרויות שפה?
quiz-l-assisted-yes-desc = גופנים ידידותיים לדיסלקציה, שפה פשוטה או מדריכי מילים
quiz-l-assisted-no-desc = ללא אפשרויות שפה מובנות
quiz-l-count-heading = כמה שפות יש ב{ $categoryType ->
    [g] משחק זה
    [s] תוכנה זו
    [w] אתר זה
    [v] שירות זה
    [e] חוויה זו
   *[t] דבר זה
}?
quiz-l-count-aria = מספר השפות הנתמכות
quiz-l-count-error = הזן מספר שלם של 1 ומעלה.
quiz-l-count-note = נכתב כ-`({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] איזו שפה
   *[other] אילו שפות
} יש ב{ $categoryType ->
    [g] משחק זה
    [s] תוכנה זו
    [w] אתר זה
    [v] שירות זה
    [e] חוויה זו
   *[t] דבר זה
}?
quiz-l-search-placeholder = חיפוש שפות (למשל עברית, ja, ספרדית)
quiz-l-search-aria = חיפוש שפות
quiz-l-selected-count = נבחרו { $selected } / { $total }
quiz-l-empty = אף שפה אינה תואמת ל-"{ $query }".

quiz-yes = כן
quiz-no = לא
quiz-result-heading = תגית ה-VAIL שלך מוכנה
quiz-open-explainer = פתח במסביר
quiz-snippet-url = קישור למסביר
quiz-snippet-tag = תגית פשוטה
quiz-copy = העתק
quiz-copied = הועתק!
quiz-back = חזרה
quiz-start-over = התחל מחדש
quiz-continue = המשך
quiz-finish = סיום
quiz-add-to-registry = הוסף למאגר

# Registry item & trait pages
item-meta-desc = { $title } ({ $category }) — תגית נגישות VAIL: { $vail }.
item-edit-entry = ערוך ב-GitHub
item-like-this-g = משחקים כאלה
item-like-this-s = תוכנות כאלה
item-like-this-w = אתרים כאלה
item-like-this-v = שירותים כאלה
item-like-this-e = חוויות כאלה
item-like-this-t = דברים כאלה

trait-across-categories = בכל הקטגוריות ({ $count })
trait-no-vision = לא נדרשת ראייה
trait-optional-vision = ראייה אופציונלית
trait-low-vision = דרישת ראייה נמוכה
trait-assisted-vision = אפשרויות ראייה
trait-heavy-vision = דרישת ראייה גבוהה
trait-no-audio = לא נדרש שמע
trait-optional-audio = שמיעה אופציונלית
trait-low-audio = דרישת שמע נמוכה
trait-assisted-audio = אפשרויות שמע
trait-heavy-audio = דרישת שמע גבוהה
trait-low-input = דרישת שליטה נמוכה
trait-assisted-input = אפשרויות שליטה
trait-heavy-input = דרישת שליטה גבוהה
trait-no-language = ללא שפה
trait-optional-language = שפה אופציונלית
trait-low-language = שפה פשוטה
trait-assisted-language = אפשרויות שפה
trait-heavy-language = שפה כבדה

# Submit page
submit-title = הוספה למאגר
submit-lead = הוסף שורה ל-registry.csv ב-GitHub ופתח pull request.
submit-open-github = ערוך את registry.csv ב-GitHub
