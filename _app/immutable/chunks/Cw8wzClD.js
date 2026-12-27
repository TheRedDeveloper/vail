var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = דלג לתוכן הראשי\r
nav-primary = ניווט ראשי\r
nav-create = צור\r
nav-create-aria = צור תגית VAIL\r
nav-search = עיון\r
nav-search-aria = עיון במאגר\r
nav-search-placeholder = חיפוש לפי שם או תגית VAIL (למשל Celeste, L0, I!*)\r
nav-a11y-aria = אפשרויות תצוגה וקריאה\r
nav-lang-aria = שפה: { $name }\r
opens-new-tab = (נפתח בלשונית חדשה)\r
\r
# Accessibility menu\r
a11y-menu-title = תצוגה וקריאה\r
a11y-theme-label = ערכת נושא\r
a11y-theme-dark = כהה\r
a11y-theme-light = בהירה\r
a11y-theme-high-contrast = ניגודיות גבוהה\r
a11y-scale-label = גודל טקסט\r
a11y-font-label = גופן קריאה\r
a11y-font-default = ברירת מחדל\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = איפוס לברירת מחדל\r
\r
# Language menu\r
lang-menu-title = שפה\r
lang-search-placeholder = חיפוש שפות...\r
lang-search-aria = חיפוש שפות ממשק\r
lang-empty = לא נמצאו שפות מתאימות\r
\r
# Home page\r
site-description = VAIL היא תגית נגישות קצרה וקלה להבנה עבור משחקים, תוכנות ודברים אינטראקטיביים.\r
home-lead = תגית נגישות קצרה למשחקים, תוכנות ודברים אינטראקטיביים. תגית VAIL מראה מה משהו דורש מהראייה, השמיעה, הקלט הפיזי והשפה שלך.\r
home-example = דוגמה:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = לחץ כדי לראות מה זה אומר או\r
home-example-aria = בדוק את תגית ה-VAIL לדוגמה { $tag }\r
home-browse-tags = עיין בתגיות\r
home-create-own = צור משלך\r
\r
home-demands = דרישות\r
pillar-vision = ראייה\r
pillar-vision-desc = כמה ראייה נדרשת, ממשחק ללא ראייה ועד מסכים עמוסים.\r
pillar-audio = שמיעה\r
pillar-audio-desc = כמה שמיעה נדרשת, משימוש ללא קול ועד רמזי שמע הכרחיים.\r
pillar-input = קלט\r
pillar-input-desc = כמה מהירה או מורכבת השליטה, ואילו התקנים נתמכים.\r
pillar-language = שפה\r
pillar-language-desc = כמה מורכבת השפה ואילו שפות כלולות.\r
\r
home-scale = סולם\r
tier-0-label = לא נדרש\r
tier-0-symbol-sr = סמל 0:\r
tier-0-desc = לא נדרש לחוויה המלאה; שום דבר לא אובד בלעדיו (למשל \`A0\` ללא קול או עם כתוביות מלאות, \`L0\` ללא מילים).\r
tier-1-label = אופציונלי\r
tier-1-symbol-sr = סמל 1:\r
tier-1-desc = מוסיף משמעות, אווירה או תחושה, אך עובד באופן מלא גם בלעדיו (למשל מוזיקה ב-\`A1\`, גרפיקה ב-\`V1\`).\r
tier-low-label = נמוך\r
tier-low-symbol-sr = סמל - (מקף):\r
tier-low-desc = דרישה קלה מאוד: ממשק גדול, קצב רגוע או תוויות קצרות ופשוטות.\r
tier-std-label = רגיל\r
tier-std-symbol-sr = ריק (ללא סמל):\r
tier-std-desc = ציפיות יומיומיות רגילות מתוכנה או ממשחק.\r
tier-heavy-label = גבוה\r
tier-heavy-symbol-sr = סמל ! (סימן קריאה):\r
tier-heavy-desc = דרישה גבוהה: מגבלות זמן מחמירות, רמזי שמע חובה, ממשק זעיר או שפה כבדה.\r
tier-assisted-label = מסייע\r
tier-assisted-symbol-sr = סמל * (כוכבית):\r
tier-assisted-desc = הוסף לכל רמה כשיש אפשרויות נגישות מובנות.\r
\r
home-devices-title = קודי התקני קלט\r
home-devices-note = יחד = וגם (\`mk\`), קו נטוי = או (\`m/t\`).\r
home-lang-codes-title = קודי שפות\r
home-lang-codes-note = קודי שפה בני שתי אותיות באים אחרי רמת \`L\`.\r
home-lang-code-0 = ללא מילים (ללא קוד)\r
home-lang-code-1-3 = קודים מחוברים עם \`/\` (למשל \`Len/de\`)\r
home-lang-code-4-plus = סה"כ בסוגריים (למשל \`L(12)\`)\r
\r
# Input devices\r
device-m = עכבר\r
device-k = מקלדת\r
device-t = מגע\r
device-p = עט\r
device-g = בקר משחק\r
device-w = הגה\r
device-w-full = הגה מרוצים\r
device-n = תנועה\r
device-b = גוף\r
device-c = מצלמה\r
device-v = קול\r
device-s = מתג\r
device-s-full = מתג מותאם\r
device-o = אחר\r
device-o-full = קלט אחר\r
\r
# Tag explainer & parser\r
explainer-no-tag = לא סופקה תגית VAIL\r
explainer-hint-default = הוסף את תגית ה-VAIL אחרי \`#\` בכתובת ה-URL.\r
explainer-invalid-title = תגית VAIL לא תקינה\r
explainer-expected-format = פורמט צפוי: V[רמה][*]:A[רמה][*]:I[רמה][*][התקנים]:L[רמה][*][שפות]\r
explainer-read-overview = קרא את הסקירה של VAIL\r
tag-aria = תגית VAIL { $tag }\r
\r
error-empty-tag = תגית VAIL ריקה.\r
error-slot-count = צפויים 4 חלקים מופרדים בנקודתיים (V:A:I:L), נמצאו { $count }.\r
error-invalid-input-tier = קלט (I) לא יכול להשתמש ב-0 או 1; קלט תמיד נדרש.\r
error-invalid-syntax = חלק אחד או יותר לא תואם לפורמט VAIL.\r
\r
subject = { $categoryType ->\r
    [g] משחק זה\r
    [s] תוכנה זו\r
    [w] אתר זה\r
    [v] שירות זה\r
    [e] חוויה זו\r
   *[t] דבר זה\r
}\r
subject-mid = { $categoryType ->\r
    [g] משחק זה\r
    [s] תוכנה זו\r
    [w] אתר זה\r
    [v] שירות זה\r
    [e] חוויה זו\r
   *[t] דבר זה\r
}\r
\r
desc-v-0 = { $subject } { $categoryType ->\r
    [s] אינה דורשת\r
    [e] אינה דורשת\r
   *[other] אינו דורש\r
} ראייה כלל. משתמשים עיוורים יכולים להשתמש ולדבר על כל מה ש{ $categoryType ->\r
    [s] בה\r
    [e] בה\r
   *[other] בו\r
}.\r
desc-v-1 = { $subject } { $categoryType ->\r
    [s] כוללת\r
    [e] כוללת\r
   *[other] כולל\r
} גרפיקה שמוסיפה משמעות או תחושה, אך { $categoryType ->\r
    [s] עובדת\r
    [e] עובדת\r
   *[other] עובד\r
} באופן מלא ללא ראייה.\r
desc-v-low = { $subject } { $categoryType ->\r
    [s] דורשת\r
    [e] דורשת\r
   *[other] דורש\r
} ראייה בסיסית בלבד, עם צורות גדולות, ניגודיות גבוהה וממשק פשוט.\r
desc-v-std = { $subject } { $categoryType ->\r
    [s] משתמשת\r
    [e] משתמשת\r
   *[other] משתמש\r
} בראייה רגילה לתפריטים, טקסט ורמזים חזותיים שגרתיים.\r
desc-v-heavy = { $subject } { $categoryType ->\r
    [s] בעלת\r
    [e] בעלת\r
   *[other] בעל\r
} דרישת ראייה גבוהה, כמו ממשק זעיר, רמזים בצבע בלבד או מסכים עמוסים.\r
\r
desc-a-0 = { $subject } { $categoryType ->\r
    [s] אינה דורשת\r
    [e] אינה דורשת\r
   *[other] אינו דורש\r
} שמע כלל. משתמשים חירשים יכולים להשתמש ולדבר על כל מה ש{ $categoryType ->\r
    [s] בה\r
    [e] בה\r
   *[other] בו\r
}.\r
desc-a-1 = { $subject } { $categoryType ->\r
    [s] כוללת\r
    [e] כוללת\r
   *[other] כולל\r
} שמע שמוסיף משמעות או תחושה, אך { $categoryType ->\r
    [s] עובדת\r
    [e] עובדת\r
   *[other] עובד\r
} באופן מלא ללא שמיעה.\r
desc-a-low = { $subject } { $categoryType ->\r
    [s] דורשת\r
    [e] דורשת\r
   *[other] דורש\r
} הבחנת שמע בסיסית בלבד.\r
desc-a-std = { $subject } { $categoryType ->\r
    [s] משתמשת\r
    [e] משתמשת\r
   *[other] משתמש\r
} בשמיעה רגילה לדיבור ורמזי שמע שגרתיים.\r
desc-a-heavy = { $subject } { $categoryType ->\r
    [s] דורשת\r
    [e] דורשת\r
   *[other] דורש\r
} שמיעה טובה, כמו תזמון קצב או זיהוי כיוון הצליל.\r
\r
desc-i-low = { $subject } { $categoryType ->\r
    [s] משתמשת\r
    [e] משתמשת\r
   *[other] משתמש\r
} בפעולות רגועות ופשוטות.\r
desc-i-std = { $subject } { $categoryType ->\r
    [s] משתמשת\r
    [e] משתמשת\r
   *[other] משתמש\r
} בקצב רגיל ובשליטה יומיומית.\r
desc-i-heavy = { $subject } { $categoryType ->\r
    [s] דורשת\r
    [e] דורשת\r
   *[other] דורש\r
} תגובות מהירות, מגבלות זמן מחמירות או שליטה אינטנסיבית.\r
\r
desc-l-0 = { $subject } { $categoryType ->\r
    [s] אינה כוללת\r
    [e] אינה כוללת\r
   *[other] אינו כולל\r
} מילים בשום מקום.\r
desc-l-1 = { $subject } { $categoryType ->\r
    [s] כוללת\r
    [e] כוללת\r
   *[other] כולל\r
} מילים, אך { $categoryType ->\r
    [s] עובדת\r
    [e] עובדת\r
   *[other] עובד\r
} באמצעות סמלים ותמונות בלבד.\r
desc-l-low = { $subject } { $categoryType ->\r
    [s] משתמשת\r
    [e] משתמשת\r
   *[other] משתמש\r
} רק במילים פשוטות, תוויות קצרות והנחיות ברורות.\r
desc-l-std = { $subject } { $categoryType ->\r
    [s] משתמשת\r
    [e] משתמשת\r
   *[other] משתמש\r
} בשפה רגילה לתפריטים ודיאלוגים יומיומיים.\r
desc-l-heavy = { $subject } { $categoryType ->\r
    [s] משתמשת\r
    [e] משתמשת\r
   *[other] משתמש\r
} בשפה כבדה, כמו טקסטים ארוכים, משחקי מילים או דיבור מהיר.\r
\r
assisted-v = כולל אפשרויות ראייה כמו מצבי עיוורון צבעים או ממשק ניתן לשינוי גודל.\r
assisted-a = כולל אפשרויות שמע כמו כתוביות או מחווני עוצמת שמע נפרדים.\r
assisted-i = כולל אפשרויות שליטה כמו מיפוי מקשים מותאם או מצבי עזר.\r
assisted-l = כולל אפשרויות שפה כמו גופנים ידידותיים לדיסלקציה או שפה פשוטה.\r
\r
extra-accepted-input = קלט נתמך: { $methods }.\r
extra-or = או\r
extra-no-lang = ללא מילים כתובות או מדוברות.\r
extra-lang-count = { $count ->\r
    [one] תומך בשפה אחת.\r
   *[other] תומך ב-{ $count } שפות.\r
}\r
extra-lang-list = { $count ->\r
    [one] שפה נתמכת\r
   *[other] שפות נתמכות\r
}: { $list }.\r
\r
# Browse page\r
search-title = עיון במאגר - VAIL\r
search-empty-title = לא נמצאו רשומות תואמות\r
search-empty-body = לא מוצא את מה שצריך?\r
search-empty-cta = הוסף בעצמך\r
search-inspect-tag = בדוק תגית VAIL\r
search-pagination = דפדוף\r
search-prev = הקודם\r
search-next = הבא\r
search-page-of = עמוד { $current } מתוך { $total }\r
search-status = מציג { $shown } מתוך { $total } { $total ->\r
    [one] רשומה\r
   *[other] רשומות\r
}, עמוד { $current } מתוך { $totalPages }.\r
search-status-empty = לא נמצאו רשומות תואמות.\r
\r
# Quiz page\r
quiz-title = יצירת תגית VAIL - VAIL\r
quiz-step-status = שלב { $current } מתוך { $total }\r
quiz-cat-heading = למה זה מיועד?\r
quiz-cat-game = משחק\r
quiz-cat-game-desc = משחק וידאו או משחק אינטראקטיבי\r
quiz-cat-software = תוכנה\r
quiz-cat-software-desc = אפליקציה, כלי או תוכנית\r
quiz-cat-website = אתר\r
quiz-cat-website-desc = דף אינטרנט או חנות מקוונת\r
quiz-cat-service = שירות\r
quiz-cat-service-desc = בנקאות, הזמנות, נסיעות או תמיכה\r
quiz-cat-experience = חוויה\r
quiz-cat-experience-desc = VR/AR, חדר בריחה או מוזיאון\r
quiz-cat-thing = דבר\r
quiz-cat-thing-desc = מכשיר, מכונת כרטיסים או דבר אחר\r
\r
quiz-v-tier-heading = כמה ראייה { $subject-mid } { $categoryType ->\r
    [s] דורשת\r
    [e] דורשת\r
   *[other] דורש\r
}?\r
quiz-v-assisted-heading = האם { $subject-mid } { $categoryType ->\r
    [s] כוללת\r
    [e] כוללת\r
   *[other] כולל\r
} אפשרויות ראייה?\r
quiz-v-assisted-yes-desc = מצבי עיוורון צבעים, ממשק ניתן לשינוי גודל, ניגודיות גבוהה או הקראת מסך\r
quiz-v-assisted-no-desc = ללא אפשרויות ראייה מובנות\r
\r
quiz-a-tier-heading = כמה שמיעה { $subject-mid } { $categoryType ->\r
    [s] דורשת\r
    [e] דורשת\r
   *[other] דורש\r
}?\r
quiz-a-assisted-heading = האם { $subject-mid } { $categoryType ->\r
    [s] כוללת\r
    [e] כוללת\r
   *[other] כולל\r
} אפשרויות שמע?\r
quiz-a-assisted-yes-desc = כתוביות, רמזי שמע חזותיים או מחווני עוצמת שמע נפרדים\r
quiz-a-assisted-no-desc = ללא אפשרויות שמע מובנות\r
\r
quiz-i-tier-heading = כמה תובעניים השליטה והתזמון ב{ $categoryType ->\r
    [g] משחק זה\r
    [s] תוכנה זו\r
    [w] אתר זה\r
    [v] שירות זה\r
    [e] חוויה זו\r
   *[t] דבר זה\r
}?\r
quiz-i-tier-note = קלט נדרש תמיד, ולכן \`0\` ו-\`1\` אינם רלוונטיים.\r
quiz-i-assisted-heading = האם { $subject-mid } { $categoryType ->\r
    [s] כוללת\r
    [e] כוללת\r
   *[other] כולל\r
} אפשרויות שליטה?\r
quiz-i-assisted-yes-desc = מיפוי מקשים מותאם, מעבר בלחיצה במקום החזקה, מחווני מהירות או מצבי עזר\r
quiz-i-assisted-no-desc = ללא אפשרויות שליטה מובנות\r
quiz-i-methods-heading = אילו התקני קלט עובדים עם { $subject-mid }?\r
quiz-i-methods-placeholder = למשל עכבר + מקלדת, מגע\r
quiz-i-methods-group = אפשרות קלט { $index }\r
quiz-i-methods-remove = הסר אפשרות קלט\r
quiz-i-methods-add = + הוסף אפשרות קלט נוספת\r
\r
quiz-l-tier-heading = כמה מורכבת השפה ב{ $categoryType ->\r
    [g] משחק זה\r
    [s] תוכנה זו\r
    [w] אתר זה\r
    [v] שירות זה\r
    [e] חוויה זו\r
   *[t] דבר זה\r
}?\r
quiz-l-assisted-heading = האם { $subject-mid } { $categoryType ->\r
    [s] כוללת\r
    [e] כוללת\r
   *[other] כולל\r
} אפשרויות שפה?\r
quiz-l-assisted-yes-desc = גופנים ידידותיים לדיסלקציה, שפה פשוטה או מדריכי מילים\r
quiz-l-assisted-no-desc = ללא אפשרויות שפה מובנות\r
quiz-l-count-heading = כמה שפות יש ב{ $categoryType ->\r
    [g] משחק זה\r
    [s] תוכנה זו\r
    [w] אתר זה\r
    [v] שירות זה\r
    [e] חוויה זו\r
   *[t] דבר זה\r
}?\r
quiz-l-count-aria = מספר השפות הנתמכות\r
quiz-l-count-error = הזן מספר שלם של 1 ומעלה.\r
quiz-l-count-note = נכתב כ-\`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] איזו שפה\r
   *[other] אילו שפות\r
} יש ב{ $categoryType ->\r
    [g] משחק זה\r
    [s] תוכנה זו\r
    [w] אתר זה\r
    [v] שירות זה\r
    [e] חוויה זו\r
   *[t] דבר זה\r
}?\r
quiz-l-search-placeholder = חיפוש שפות (למשל עברית, ja, ספרדית)\r
quiz-l-search-aria = חיפוש שפות\r
quiz-l-selected-count = נבחרו { $selected } / { $total }\r
quiz-l-empty = אף שפה אינה תואמת ל-"{ $query }".\r
\r
quiz-yes = כן\r
quiz-no = לא\r
quiz-result-heading = תגית ה-VAIL שלך מוכנה\r
quiz-open-explainer = פתח במסביר\r
quiz-snippet-url = קישור למסביר\r
quiz-snippet-tag = תגית פשוטה\r
quiz-copy = העתק\r
quiz-copied = הועתק!\r
quiz-back = חזרה\r
quiz-start-over = התחל מחדש\r
quiz-continue = המשך\r
quiz-finish = סיום\r
quiz-add-to-registry = הוסף למאגר\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) — תגית נגישות VAIL: { $vail }.\r
item-edit-entry = ערוך ב-GitHub\r
item-like-this-g = משחקים כאלה\r
item-like-this-s = תוכנות כאלה\r
item-like-this-w = אתרים כאלה\r
item-like-this-v = שירותים כאלה\r
item-like-this-e = חוויות כאלה\r
item-like-this-t = דברים כאלה\r
\r
trait-across-categories = בכל הקטגוריות ({ $count })\r
trait-no-vision = לא נדרשת ראייה\r
trait-optional-vision = ראייה אופציונלית\r
trait-low-vision = דרישת ראייה נמוכה\r
trait-assisted-vision = אפשרויות ראייה\r
trait-heavy-vision = דרישת ראייה גבוהה\r
trait-no-audio = לא נדרש שמע\r
trait-optional-audio = שמיעה אופציונלית\r
trait-low-audio = דרישת שמע נמוכה\r
trait-assisted-audio = אפשרויות שמע\r
trait-heavy-audio = דרישת שמע גבוהה\r
trait-low-input = דרישת שליטה נמוכה\r
trait-assisted-input = אפשרויות שליטה\r
trait-heavy-input = דרישת שליטה גבוהה\r
trait-no-language = ללא שפה\r
trait-optional-language = שפה אופציונלית\r
trait-low-language = שפה פשוטה\r
trait-assisted-language = אפשרויות שפה\r
trait-heavy-language = שפה כבדה\r
\r
# Submit page\r
submit-title = הוספה למאגר\r
submit-lead = הוסף שורה ל-registry.csv ב-GitHub ופתח pull request.\r
submit-open-github = ערוך את registry.csv ב-GitHub\r
`;export{e as default};