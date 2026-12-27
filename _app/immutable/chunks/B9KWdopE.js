var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = 본문으로 건너뛰기\r
nav-primary = 기본 탐색\r
nav-create = 만들기\r
nav-create-aria = VAIL 태그 만들기\r
nav-search = 둘러보기\r
nav-search-aria = 목록 둘러보기\r
nav-search-placeholder = 제목 또는 VAIL 태그로 검색 (예: Celeste, L0, I!*)\r
nav-a11y-aria = 화면 및 읽기 옵션\r
nav-lang-aria = 언어: { $name }\r
opens-new-tab = (새 탭에서 열림)\r
\r
# Accessibility menu\r
a11y-menu-title = 화면 및 읽기\r
a11y-theme-label = 테마\r
a11y-theme-dark = 어둡게\r
a11y-theme-light = 밝게\r
a11y-theme-high-contrast = 고대비\r
a11y-scale-label = 글자 크기\r
a11y-font-label = 읽기 글꼴\r
a11y-font-default = 기본\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = 기본값으로 재설정\r
\r
# Language menu\r
lang-menu-title = 언어\r
lang-search-placeholder = 언어 검색...\r
lang-search-aria = 인터페이스 언어 검색\r
lang-empty = 일치하는 언어가 없습니다\r
\r
# Home page\r
site-description = VAIL은 게임, 소프트웨어 및 상호작용 콘텐츠를 위한 짧고 읽기 쉬운 접근성 태그입니다.\r
home-lead = 게임, 소프트웨어 및 상호작용 콘텐츠를 위한 짧은 접근성 태그입니다. VAIL 태그는 시각, 청각, 조작 입력, 언어 면에서 무엇이 필요한지 보여줍니다.\r
home-example = 예시:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = 클릭해서 뜻 보기 또는\r
home-example-aria = 예시 VAIL 태그 { $tag } 살펴보기\r
home-browse-tags = 태그 둘러보기\r
home-create-own = 직접 만들기\r
\r
home-demands = 요구 수준\r
pillar-vision = 시각\r
pillar-vision-desc = 시각이 얼마나 필요한지(보이지 않아도 즐길 수 있음부터 복잡한 화면까지).\r
pillar-audio = 청각\r
pillar-audio-desc = 청각이 얼마나 필요한지(소리 없이 가능함부터 필수 소리 단서까지).\r
pillar-input = 입력\r
pillar-input-desc = 조작이 얼마나 빠르거나 복잡한지, 그리고 지원하는 입력 장치.\r
pillar-language = 언어\r
pillar-language-desc = 언어가 얼마나 어려운지, 그리고 어떤 언어를 지원하는지.\r
\r
home-scale = 척도\r
tier-0-label = 필요 없음\r
tier-0-symbol-sr = 기호 0:\r
tier-0-desc = 전체 경험에 필요하지 않으며, 없어도 놓치는 것이 없습니다(예: \`A0\` 무음 또는 전체 자막, \`L0\` 말이나 글 없음).\r
tier-1-label = 선택 사항\r
tier-1-symbol-sr = 기호 1:\r
tier-1-desc = 의미나 분위기, 느낌을 더해주지만 없어도 완전히 작동합니다(예: \`A1\`의 음악, \`V1\`의 그래픽).\r
tier-low-label = 낮음\r
tier-low-symbol-sr = 기호 - (하이픈):\r
tier-low-desc = 부담이 매우 적음: 큰 UI, 여유로운 속도, 짧고 쉬운 말.\r
tier-std-label = 보통\r
tier-std-symbol-sr = 비어 있음 (기호 없음):\r
tier-std-desc = 일상적인 소프트웨어나 게임의 일반적인 수준.\r
tier-heavy-label = 높음\r
tier-heavy-symbol-sr = 기호 ! (느낌표):\r
tier-heavy-desc = 부담이 큼: 엄격한 시간 제한, 필수 소리 단서, 아주 작은 UI, 어려운 언어.\r
tier-assisted-label = 보조 있음\r
tier-assisted-symbol-sr = 기호 * (별표):\r
tier-assisted-desc = 내장 접근성 옵션이 포함된 경우 어느 단계에나 붙입니다.\r
\r
home-devices-title = 입력 장치 코드\r
home-devices-note = 붙여 쓰기 = 그리고(\`mk\`), 슬래시 = 또는(\`m/t\`).\r
home-lang-codes-title = 언어 코드\r
home-lang-codes-note = 두 글자 언어 코드는 \`L\` 단계 뒤에 붙습니다.\r
home-lang-code-0 = 말이나 글 없음 (코드 없음)\r
home-lang-code-1-3 = 코드를 \`/\`로 연결 (예: \`Len/de\`)\r
home-lang-code-4-plus = 전체 개수를 괄호 안에 표기 (예: \`L(12)\`)\r
\r
# Input devices\r
device-m = 마우스\r
device-k = 키보드\r
device-t = 터치\r
device-p = 펜\r
device-g = 게임패드\r
device-w = 핸들\r
device-w-full = 레이싱 휠\r
device-n = 모션\r
device-b = 신체\r
device-c = 카메라\r
device-v = 음성\r
device-s = 스위치\r
device-s-full = 보조 스위치\r
device-o = 기타\r
device-o-full = 기타 입력\r
\r
# Tag explainer & parser\r
explainer-no-tag = VAIL 태그가 지정되지 않았습니다\r
explainer-hint-default = URL의 \`#\` 뒤에 VAIL 태그를 입력하세요.\r
explainer-invalid-title = 잘못된 VAIL 태그\r
explainer-expected-format = 예상 형식: V[단계][*]:A[단계][*]:I[단계][*][장치]:L[단계][*][언어]\r
explainer-read-overview = VAIL 개요 읽기\r
tag-aria = VAIL 태그 { $tag }\r
\r
error-empty-tag = VAIL 태그가 비어 있습니다.\r
error-slot-count = 콜론으로 구분된 4개 부분(V:A:I:L)이 필요하지만 { $count }개가 있습니다.\r
error-invalid-input-tier = 입력(I)에는 0이나 1을 쓸 수 없습니다. 입력은 항상 필요합니다.\r
error-invalid-syntax = 하나 이상의 부분이 VAIL 형식과 맞지 않습니다.\r
\r
subject = { $categoryType ->\r
    [g] 이 게임\r
    [s] 이 소프트웨어\r
    [w] 이 웹사이트\r
    [v] 이 서비스\r
    [e] 이 경험\r
   *[t] 이것\r
}\r
subject-mid = { $categoryType ->\r
    [g] 이 게임\r
    [s] 이 소프트웨어\r
    [w] 이 웹사이트\r
    [v] 이 서비스\r
    [e] 이 경험\r
   *[t] 이것\r
}\r
\r
desc-v-0 = { $subject }은(는) 시각이 전혀 필요하지 않습니다. 시각 장애인도 모든 것을 이용하고 함께 이야기할 수 있습니다.\r
desc-v-1 = { $subject }에는 의미나 느낌을 더하는 시각 요소가 있지만, 보지 않고도 완전히 작동합니다.\r
desc-v-low = { $subject }은(는) 큰 도형, 고대비, 단순한 UI로 기본적인 시각만 필요합니다.\r
desc-v-std = { $subject }은(는) 일반적인 메뉴, 글자, 시각 단서를 위해 보통 수준의 시각을 사용합니다.\r
desc-v-heavy = { $subject }은(는) 아주 작은 UI, 색상만으로 된 단서, 복잡한 화면 등 높은 시각 부담이 있습니다.\r
\r
desc-a-0 = { $subject }은(는) 소리가 전혀 필요하지 않습니다. 청각 장애인도 모든 것을 이용하고 함께 이야기할 수 있습니다.\r
desc-a-1 = { $subject }에는 의미나 느낌을 더하는 소리가 있지만, 듣지 않고도 완전히 작동합니다.\r
desc-a-low = { $subject }은(는) 기본적인 소리 인지만 필요합니다.\r
desc-a-std = { $subject }은(는) 일반적인 말과 소리 단서를 위해 보통 수준의 청각을 사용합니다.\r
desc-a-heavy = { $subject }은(는) 리듬 타이밍이나 소리 방향 듣기 등 좋은 청각이 필요합니다.\r
\r
desc-i-low = { $subject }은(는) 차분하고 단순한 조작을 사용합니다.\r
desc-i-std = { $subject }은(는) 보통 속도와 일상적인 조작을 사용합니다.\r
desc-i-heavy = { $subject }은(는) 빠른 반응, 엄격한 시간 제한 또는 격렬한 조작이 필요합니다.\r
\r
desc-l-0 = { $subject }에는 어디에도 말이나 글이 없습니다.\r
desc-l-1 = { $subject }에는 말이나 글이 있지만, 아이콘과 그림만으로 이용할 수 있습니다.\r
desc-l-low = { $subject }은(는) 쉬운 낱말, 짧은 이름표, 명확한 안내만 사용합니다.\r
desc-l-std = { $subject }은(는) 일상적인 메뉴와 대화에 보통 수준의 언어를 사용합니다.\r
desc-l-heavy = { $subject }은(는) 긴 글, 말장난, 빠른 말하기 등 부담이 큰 언어를 사용합니다.\r
\r
assisted-v = 색각 이상 모드나 크기 조절 UI 같은 시각 옵션을 포함합니다.\r
assisted-a = 자막이나 개별 음량 조절 같은 소리 옵션을 포함합니다.\r
assisted-i = 키 사용자 지정이나 보조 모드 같은 입력 옵션을 포함합니다.\r
assisted-l = 난독증 친화 글꼴이나 쉬운 말 같은 언어 옵션을 포함합니다.\r
\r
extra-accepted-input = 지원 입력: { $methods }.\r
extra-or = 또는\r
extra-no-lang = 쓰이거나 말로 된 단어가 없습니다.\r
extra-lang-count = { $count }개 언어를 지원합니다.\r
extra-lang-list = { $count ->\r
    [one] 지원 언어\r
   *[other] 지원 언어\r
}: { $list }.\r
\r
# Browse page\r
search-title = 목록 둘러보기 - VAIL\r
search-empty-title = 일치하는 항목이 없습니다\r
search-empty-body = 원하는 항목을 찾을 수 없나요?\r
search-empty-cta = 직접 추가하기\r
search-inspect-tag = VAIL 태그 살펴보기\r
search-pagination = 페이지 매김\r
search-prev = 이전\r
search-next = 다음\r
search-page-of = { $current } / { $total } 페이지\r
search-status = 총 { $total }개 { $total ->\r
    [one] 항목\r
   *[other] 항목\r
} 중 { $shown }개 표시 ({ $current } / { $totalPages } 페이지).\r
search-status-empty = 일치하는 항목이 없습니다.\r
\r
# Quiz page\r
quiz-title = VAIL 태그 만들기 - VAIL\r
quiz-step-status = { $total }단계 중 { $current }단계\r
quiz-cat-heading = 무엇에 대한 것인가요?\r
quiz-cat-game = 게임\r
quiz-cat-game-desc = 비디오 게임 또는 상호작용 게임\r
quiz-cat-software = 소프트웨어\r
quiz-cat-software-desc = 앱, 도구 또는 프로그램\r
quiz-cat-website = 웹사이트\r
quiz-cat-website-desc = 웹 페이지 또는 온라인 상점\r
quiz-cat-service = 서비스\r
quiz-cat-service-desc = 금융, 예약, 교통 또는 고객 지원\r
quiz-cat-experience = 경험\r
quiz-cat-experience-desc = VR/AR, 방 탈출 또는 박물관\r
quiz-cat-thing = 사물\r
quiz-cat-thing-desc = 기기, 발권기 또는 기타 사물\r
\r
quiz-v-tier-heading = { $subject-mid }에는 시각이 얼마나 필요한가요?\r
quiz-v-assisted-heading = { $subject-mid }에 시각 옵션이 포함되어 있나요?\r
quiz-v-assisted-yes-desc = 색각 이상 모드, UI 크기 조절, 고대비 또는 화면 낭독\r
quiz-v-assisted-no-desc = 내장 시각 옵션 없음\r
\r
quiz-a-tier-heading = { $subject-mid }에는 청각이 얼마나 필요한가요?\r
quiz-a-assisted-heading = { $subject-mid }에 소리 옵션이 포함되어 있나요?\r
quiz-a-assisted-yes-desc = 자막, 소리의 시각적 표시 또는 개별 음량 조절\r
quiz-a-assisted-no-desc = 내장 소리 옵션 없음\r
\r
quiz-i-tier-heading = { $subject-mid }의 조작과 타이밍은 얼마나 까다로운가요?\r
quiz-i-tier-note = 입력은 항상 필요하므로 \`0\`과 \`1\`은 적용되지 않습니다.\r
quiz-i-assisted-heading = { $subject-mid }에 입력 옵션이 포함되어 있나요?\r
quiz-i-assisted-yes-desc = 키 지정 변경, 누르고 있기 대신 전환, 속도 조절 또는 보조 모드\r
quiz-i-assisted-no-desc = 내장 입력 옵션 없음\r
quiz-i-methods-heading = 어떤 입력 장치가 작동하나요?\r
quiz-i-methods-placeholder = 예: 마우스 + 키보드, 터치\r
quiz-i-methods-group = 입력 옵션 { $index }\r
quiz-i-methods-remove = 입력 옵션 제거\r
quiz-i-methods-add = + 다른 입력 옵션 추가\r
\r
quiz-l-tier-heading = { $subject-mid }의 언어는 얼마나 복잡한가요?\r
quiz-l-assisted-heading = { $subject-mid }에 언어 옵션이 포함되어 있나요?\r
quiz-l-assisted-yes-desc = 난독증 친화 글꼴, 쉬운 말 또는 낱말 안내\r
quiz-l-assisted-no-desc = 내장 언어 옵션 없음\r
quiz-l-count-heading = { $subject-mid }은(는) 몇 개 언어를 지원하나요?\r
quiz-l-count-aria = 지원 언어 수\r
quiz-l-count-error = 1 이상의 정수를 입력하세요.\r
quiz-l-count-note = \`({ $count })\`(으)로 표기됩니다.\r
quiz-l-codes-heading = { $subject-mid }에서 지원하는 { $count ->\r
    [one] 언어는 무엇인가요\r
   *[other] 언어들은 무엇인가요\r
}?\r
quiz-l-search-placeholder = 언어 검색 (예: 한국어, ja, 스페인어)\r
quiz-l-search-aria = 언어 검색\r
quiz-l-selected-count = { $selected } / { $total } 선택됨\r
quiz-l-empty = "{ $query }"와 일치하는 언어가 없습니다.\r
\r
quiz-yes = 예\r
quiz-no = 아니요\r
quiz-result-heading = VAIL 태그가 준비되었습니다\r
quiz-open-explainer = 해석기에서 열기\r
quiz-snippet-url = 해석기 링크\r
quiz-snippet-tag = 일반 태그\r
quiz-copy = 복사\r
quiz-copied = 복사됨!\r
quiz-back = 뒤로\r
quiz-start-over = 처음부터\r
quiz-continue = 계속\r
quiz-finish = 완료\r
quiz-add-to-registry = 목록에 추가\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL 접근성 태그: { $vail }.\r
item-edit-entry = GitHub에서 수정하기\r
item-like-this-g = 비슷한 게임\r
item-like-this-s = 비슷한 소프트웨어\r
item-like-this-w = 비슷한 웹사이트\r
item-like-this-v = 비슷한 서비스\r
item-like-this-e = 비슷한 경험\r
item-like-this-t = 비슷한 사물\r
\r
trait-across-categories = 전체 분류 ({ $count })\r
trait-no-vision = 시각 필요 없음\r
trait-optional-vision = 선택적 시각\r
trait-low-vision = 낮은 시각 부담\r
trait-assisted-vision = 시각 옵션\r
trait-heavy-vision = 높은 시각 부담\r
trait-no-audio = 청각 필요 없음\r
trait-optional-audio = 선택적 청각\r
trait-low-audio = 낮은 청각 부담\r
trait-assisted-audio = 소리 옵션\r
trait-heavy-audio = 높은 청각 부담\r
trait-low-input = 낮은 조작 부담\r
trait-assisted-input = 입력 옵션\r
trait-heavy-input = 높은 조작 부담\r
trait-no-language = 언어 필요 없음\r
trait-optional-language = 선택적 언어\r
trait-low-language = 기본 언어\r
trait-assisted-language = 언어 옵션\r
trait-heavy-language = 높은 언어 부담\r
\r
# Submit page\r
submit-title = 목록에 추가\r
submit-lead = GitHub의 registry.csv에 한 줄을 추가하고 pull request를 여세요.\r
submit-open-github = GitHub에서 registry.csv 수정하기\r
`;export{e as default};