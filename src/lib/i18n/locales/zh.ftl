# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = 跳到主要内容
nav-primary = 主导航
nav-create = 创建
nav-create-aria = 创建 VAIL 标签
nav-search = 浏览
nav-search-aria = 浏览目录
nav-search-placeholder = 按名称或 VAIL 标签搜索（例如 Celeste、L0、I!*）
nav-a11y-aria = 显示与阅读选项
nav-lang-aria = 语言：{ $name }
opens-new-tab = （在新标签页中打开）

# Accessibility menu
a11y-menu-title = 显示与阅读
a11y-theme-label = 主题
a11y-theme-dark = 深色
a11y-theme-light = 浅色
a11y-theme-high-contrast = 高对比度
a11y-scale-label = 文字大小
a11y-font-label = 阅读字体
a11y-font-default = 默认
a11y-font-hyperlegible = Hyperlegible
a11y-reset = 恢复默认

# Language menu
lang-menu-title = 语言
lang-search-placeholder = 搜索语言...
lang-search-aria = 搜索界面语言
lang-empty = 没有匹配的语言

# Home page
site-description = VAIL 是用于游戏、软件和互动事物的简短易读无障碍标签。
home-lead = 用于游戏、软件和互动事物的简短无障碍标签。VAIL 标签可以显示某项内容对你的视觉、听觉、操作输入和语言的要求。
home-example = 示例：
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = 点击查看含义，或
home-example-aria = 查看示例 VAIL 标签 { $tag }
home-browse-tags = 浏览标签
home-create-own = 创建自己的标签

home-demands = 要求维度
pillar-vision = 视觉
pillar-vision-desc = 需要多少视力，从盲人可玩到画面元素繁多。
pillar-audio = 听觉
pillar-audio-desc = 需要多少听力，从全程静音可玩到依赖声音提示。
pillar-input = 操作
pillar-input-desc = 操作有多快或多复杂，以及支持的输入设备。
pillar-language = 语言
pillar-language-desc = 语言有多复杂，以及包含哪些语言。

home-scale = 等级刻度
tier-0-label = 无需
tier-0-symbol-sr = 符号 0：
tier-0-desc = 完整体验不需要；没有它也不会损失任何内容（例如 `A0` 无声或全程字幕，`L0` 无文字或语音）。
tier-1-label = 可选
tier-1-symbol-sr = 符号 1：
tier-1-desc = 能增添意义、氛围或感受，但没有它也能完整使用（例如 `A1` 中的音乐，`V1` 中的画面）。
tier-low-label = 低
tier-low-symbol-sr = 符号 -（连字符）：
tier-low-desc = 要求很低：大界面、舒缓节奏或简短简单的词语。
tier-std-label = 标准
tier-std-symbol-sr = 空（无符号）：
tier-std-desc = 日常软件或游戏的常见要求。
tier-heavy-label = 高
tier-heavy-symbol-sr = 符号 !（感叹号）：
tier-heavy-desc = 要求较高：严格计时、必需声音提示、极小界面或复杂语言。
tier-assisted-label = 辅助
tier-assisted-symbol-sr = 符号 *（星号）：
tier-assisted-desc = 当包含内置无障碍选项时，可附加到任意等级后。

home-devices-title = 输入设备代码
home-devices-note = 连写 = 且（`mk`），斜杠 = 或（`m/t`）。
home-lang-codes-title = 语言代码
home-lang-codes-note = 两位字母的语言代码紧跟在 `L` 等级之后。
home-lang-code-0 = 无文字或语音（无代码）
home-lang-code-1-3 = 代码用 `/` 连接（例如 `Len/de`）
home-lang-code-4-plus = 总数放在括号中（例如 `L(12)`）

# Input devices
device-m = 鼠标
device-k = 键盘
device-t = 触控
device-p = 触控笔
device-g = 手柄
device-w = 方向盘
device-w-full = 赛车方向盘
device-n = 体感
device-b = 肢体
device-c = 摄像头
device-v = 语音
device-s = 开关
device-s-full = 无障碍开关
device-o = 其他
device-o-full = 其他输入

# Tag explainer & parser
explainer-no-tag = 未提供 VAIL 标签
explainer-hint-default = 请在网址 `#` 后面填入 VAIL 标签。
explainer-invalid-title = 无效的 VAIL 标签
explainer-expected-format = 预期格式：V[等级][*]:A[等级][*]:I[等级][*][设备]:L[等级][*][语言]
explainer-read-overview = 阅读 VAIL 概览
tag-aria = VAIL 标签 { $tag }

error-empty-tag = VAIL 标签为空。
error-slot-count = 应有 4 个由冒号分隔的部分（V:A:I:L），实际找到 { $count } 个。
error-invalid-input-tier = 操作（I）不能使用 0 或 1；始终需要输入操作。
error-invalid-syntax = 至少有一个部分不符合 VAIL 格式。

subject = { $categoryType ->
    [g] 这款游戏
    [s] 这款软件
    [w] 这个网站
    [v] 这项服务
    [e] 这项体验
   *[t] 这个项目
}
subject-mid = { $categoryType ->
    [g] 这款游戏
    [s] 这款软件
    [w] 这个网站
    [v] 这项服务
    [e] 这项体验
   *[t] 这个项目
}

desc-v-0 = { $subject }完全不需要视觉。盲人用户可以使用并讨论其中的全部内容。
desc-v-1 = { $subject }包含增添意义或感受的画面，但完全不看也能正常使用。
desc-v-low = { $subject }只需要基础视力，具有大图形、高对比度和简洁界面。
desc-v-std = { $subject }需要正常视力来查看常见菜单、文字和视觉提示。
desc-v-heavy = { $subject }对视觉要求很高，例如极小界面、仅靠颜色区分的提示或繁杂画面。

desc-a-0 = { $subject }完全不需要声音。聋人用户可以使用并讨论其中的全部内容。
desc-a-1 = { $subject }包含增添意义或感受的声音，但完全不听也能正常使用。
desc-a-low = { $subject }只需要基础的声音感知。
desc-a-std = { $subject }需要正常听力来听取常见语音和声音提示。
desc-a-heavy = { $subject }需要较好的听力，例如把握节奏时机或听声辨位。

desc-i-low = { $subject }采用舒缓、简单的操作。
desc-i-std = { $subject }采用正常速度和常见操作。
desc-i-heavy = { $subject }需要快速反应、严格计时或高强度操作。

desc-l-0 = { $subject }没有任何词语。
desc-l-1 = { $subject }包含词语，但仅靠图标和画面就能使用。
desc-l-low = { $subject }只使用简单词语、简短标签和清晰提示。
desc-l-std = { $subject }使用日常菜单和对话中的常见语言。
desc-l-heavy = { $subject }使用较复杂的语言，例如长文本、双关语或较快语速。

assisted-v = 包含视觉选项，如色盲模式或可调整大小的界面。
assisted-a = 包含声音选项，如字幕或独立音量滑块。
assisted-i = 包含操作选项，如自定义按键或辅助模式。
assisted-l = 包含语言选项，如阅读障碍友好字体或通俗语言。

extra-accepted-input = 支持的输入方式：{ $methods }。
extra-or = 或
extra-no-lang = 无文字或语音。
extra-lang-count = 支持 { $count } 种语言。
extra-lang-list = { $count ->
    [one] 支持的语言
   *[other] 支持的语言
}：{ $list }。

# Browse page
search-title = 浏览目录 - VAIL
search-empty-title = 未找到匹配条目
search-empty-body = 找不到需要的内容？
search-empty-cta = 自己添加
search-inspect-tag = 查看 VAIL 标签
search-pagination = 分页
search-prev = 上一页
search-next = 下一页
search-page-of = 第 { $current } / { $total } 页
search-status = 显示 { $shown } / { $total } { $total ->
    [one] 条结果
   *[other] 条结果
}，第 { $current } / { $totalPages } 页。
search-status-empty = 未找到匹配条目。

# Quiz page
quiz-title = 创建 VAIL 标签 - VAIL
quiz-step-status = 第 { $current } 步，共 { $total } 步
quiz-cat-heading = 这是什么类型？
quiz-cat-game = 游戏
quiz-cat-game-desc = 电子游戏或互动游戏
quiz-cat-software = 软件
quiz-cat-software-desc = 应用、工具或程序
quiz-cat-website = 网站
quiz-cat-website-desc = 网页或网店
quiz-cat-service = 服务
quiz-cat-service-desc = 银行、预订、出行或客服
quiz-cat-experience = 体验
quiz-cat-experience-desc = VR/AR、密室逃脱或博物馆
quiz-cat-thing = 事物
quiz-cat-thing-desc = 设备、售票机或其他事物

quiz-v-tier-heading = { $subject-mid }需要多少视觉？
quiz-v-assisted-heading = { $subject-mid }是否包含视觉选项？
quiz-v-assisted-yes-desc = 色盲模式、可调整界面、高对比度或屏幕朗读
quiz-v-assisted-no-desc = 无内置视觉选项

quiz-a-tier-heading = { $subject-mid }需要多少听觉？
quiz-a-assisted-heading = { $subject-mid }是否包含声音选项？
quiz-a-assisted-yes-desc = 字幕、视觉声音提示或独立音量滑块
quiz-a-assisted-no-desc = 无内置声音选项

quiz-i-tier-heading = { $subject-mid }的操作和节奏要求有多高？
quiz-i-tier-note = 操作始终是必需的，因此不使用 `0` 和 `1`。
quiz-i-assisted-heading = { $subject-mid }是否包含操作选项？
quiz-i-assisted-yes-desc = 自定义按键、切换代替长按、速度滑块或辅助模式
quiz-i-assisted-no-desc = 无内置操作选项
quiz-i-methods-heading = 支持哪些输入设备？
quiz-i-methods-placeholder = 例如：鼠标 + 键盘，触控
quiz-i-methods-group = 输入选项 { $index }
quiz-i-methods-remove = 移除输入选项
quiz-i-methods-add = + 添加另一个输入选项

quiz-l-tier-heading = { $subject-mid }中的语言有多复杂？
quiz-l-assisted-heading = { $subject-mid }是否包含语言选项？
quiz-l-assisted-yes-desc = 阅读障碍友好字体、通俗语言或词语指南
quiz-l-assisted-no-desc = 无内置语言选项
quiz-l-count-heading = { $subject-mid }支持多少种语言？
quiz-l-count-aria = 支持的语言数量
quiz-l-count-error = 请输入 1 或更大的整数。
quiz-l-count-note = 写作 `({ $count })`。
quiz-l-codes-heading = { $subject-mid }支持{ $count ->
    [one] 哪种语言
   *[other] 哪些语言
}？
quiz-l-search-placeholder = 搜索语言（例如：中文、ja、西班牙语）
quiz-l-search-aria = 搜索语言
quiz-l-selected-count = 已选 { $selected } / { $total }
quiz-l-empty = 没有与“{ $query }”匹配的语言。

quiz-yes = 是
quiz-no = 否
quiz-result-heading = 你的 VAIL 标签已生成
quiz-open-explainer = 在解析器中打开
quiz-snippet-url = 解析器链接
quiz-snippet-tag = 纯标签
quiz-copy = 复制
quiz-copied = 已复制！
quiz-back = 返回
quiz-start-over = 重新开始
quiz-continue = 继续
quiz-finish = 完成
quiz-add-to-registry = 添加到目录

# Registry item & trait pages
item-meta-desc = { $title }（{ $category }）的 VAIL 无障碍标签：{ $vail }。
item-edit-entry = 在 GitHub 上编辑
item-like-this-g = 类似游戏
item-like-this-s = 类似软件
item-like-this-w = 类似网站
item-like-this-v = 类似服务
item-like-this-e = 类似体验
item-like-this-t = 类似事物

trait-across-categories = 跨类别（{ $count }）
trait-no-vision = 无需视觉
trait-optional-vision = 可选视觉
trait-low-vision = 低视觉需求
trait-assisted-vision = 视觉选项
trait-heavy-vision = 高视觉需求
trait-no-audio = 无需声音
trait-optional-audio = 可选听觉
trait-low-audio = 低听觉需求
trait-assisted-audio = 声音选项
trait-heavy-audio = 高听觉需求
trait-low-input = 低操作需求
trait-assisted-input = 操作选项
trait-heavy-input = 高操作需求
trait-no-language = 无语言
trait-optional-language = 可选语言
trait-low-language = 基础语言
trait-assisted-language = 语言选项
trait-heavy-language = 高语言需求

# Submit page
submit-title = 添加到目录
submit-lead = 在 GitHub 上向 registry.csv 添加一行并发起 pull request。
submit-open-github = 在 GitHub 上编辑 registry.csv
