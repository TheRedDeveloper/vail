var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = メインコンテンツへ移動\r
nav-primary = メインナビゲーション\r
nav-create = 作成\r
nav-create-aria = VAILタグを作成\r
nav-search = 一覧\r
nav-search-aria = レジストリを一覧表示\r
nav-search-placeholder = タイトルやVAILタグで検索（例: Celeste, L0, I!*）\r
nav-a11y-aria = 表示と読みやすさのオプション\r
nav-lang-aria = 言語: { $name }\r
opens-new-tab = （新しいタブで開きます）\r
\r
# Accessibility menu\r
a11y-menu-title = 表示と読みやすさ\r
a11y-theme-label = テーマ\r
a11y-theme-dark = ダーク\r
a11y-theme-light = ライト\r
a11y-theme-high-contrast = ハイコントラスト\r
a11y-scale-label = 文字サイズ\r
a11y-font-label = フォント\r
a11y-font-default = 標準\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = 初期設定に戻す\r
\r
# Language menu\r
lang-menu-title = 言語\r
lang-search-placeholder = 言語を検索...\r
lang-search-aria = 表示言語を検索\r
lang-empty = 一致する言語がありません\r
\r
# Home page\r
site-description = VAILは、ゲームやソフトウェア、インタラクティブなもの向けの短くて読みやすいアクセシビリティタグです。\r
home-lead = ゲームやソフトウェア、インタラクティブなもの向けの短いアクセシビリティタグです。VAILタグは、視覚・聴覚・操作・言語の面で何が必要かを示します。\r
home-example = 例:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = クリックして意味を確認、または\r
home-example-aria = 例のVAILタグ { $tag } を確認\r
home-browse-tags = タグ一覧を見る\r
home-create-own = 自分で作成\r
\r
home-demands = 必要な要素\r
pillar-vision = 視覚\r
pillar-vision-desc = どれだけ視覚が必要か（目が見えなくても遊べるものから、情報量の多い画面まで）。\r
pillar-audio = 聴覚\r
pillar-audio-desc = どれだけ聴覚が必要か（無音で使えるものから、音の手がかりが必須なものまで）。\r
pillar-input = 操作\r
pillar-input-desc = 操作の速さや複雑さ、および対応デバイス。\r
pillar-language = 言語\r
pillar-language-desc = 言葉の難しさと、対応している言語。\r
\r
home-scale = 段階\r
tier-0-label = 不要\r
tier-0-symbol-sr = 記号 0:\r
tier-0-desc = 全体を体験するのに不要で、なくても何も失われません（例: \`A0\` 無音または完全字幕対応、\`L0\` 言葉なし）。\r
tier-1-label = 任意\r
tier-1-symbol-sr = 記号 1:\r
tier-1-desc = 意味や雰囲気、手触りを加えますが、なくても完全に動作します（例: \`A1\` の音楽、\`V1\` の映像）。\r
tier-low-label = 低\r
tier-low-symbol-sr = 記号 - (ハイフン):\r
tier-low-desc = 負担がとても軽い: 大きなUI、落ち着いたペース、短く簡単な言葉。\r
tier-std-label = 標準\r
tier-std-symbol-sr = なし (記号なし):\r
tier-std-desc = 日常的なソフトウェアやゲームで一般的な水準。\r
tier-heavy-label = 高\r
tier-heavy-symbol-sr = 記号 ! (感嘆符):\r
tier-heavy-desc = 負担が大きい: 厳しい制限時間、必須の音の手がかり、極小UI、難しい言葉。\r
tier-assisted-label = 支援あり\r
tier-assisted-symbol-sr = 記号 * (アスタリスク):\r
tier-assisted-desc = 内蔵のアクセシビリティ機能がある場合に、どの段階にも付けられます。\r
\r
home-devices-title = 入力デバイスコード\r
home-devices-note = 併記 = AND（\`mk\`）、スラッシュ = OR（\`m/t\`）。\r
home-lang-codes-title = 言語コード\r
home-lang-codes-note = 2文字の言語コードを \`L\` の段階の後ろに付けます。\r
home-lang-code-0 = 言葉なし（コードなし）\r
home-lang-code-1-3 = \`/\` でつなぐ（例: \`Len/de\`）\r
home-lang-code-4-plus = 合計数を括弧に入れる（例: \`L(12)\`）\r
\r
# Input devices\r
device-m = マウス\r
device-k = キーボード\r
device-t = タッチ\r
device-p = ペン\r
device-g = ゲームパッド\r
device-w = ハンドル\r
device-w-full = ハンドルコントローラー\r
device-n = モーション\r
device-b = 体\r
device-c = カメラ\r
device-v = 音声\r
device-s = スイッチ\r
device-s-full = アクセシビリティスイッチ\r
device-o = その他\r
device-o-full = その他の入力\r
\r
# Tag explainer & parser\r
explainer-no-tag = VAILタグが指定されていません\r
explainer-hint-default = URLの \`#\` の後ろにVAILタグを入力してください。\r
explainer-invalid-title = 無効なVAILタグ\r
explainer-expected-format = 形式: V[段階][*]:A[段階][*]:I[段階][*][デバイス]:L[段階][*][言語]\r
explainer-read-overview = VAILの概要を読む\r
tag-aria = VAILタグ { $tag }\r
\r
error-empty-tag = VAILタグが空です。\r
error-slot-count = コロンで区切った4つの部分（V:A:I:L）が必要ですが、{ $count }個見つかりました。\r
error-invalid-input-tier = 操作（I）では 0 や 1 は使えません。操作は常に必要です。\r
error-invalid-syntax = 1つ以上の部分がVAILの形式に合っていません。\r
\r
subject = { $categoryType ->\r
    [g] このゲーム\r
    [s] このソフトウェア\r
    [w] このWebサイト\r
    [v] このサービス\r
    [e] この体験\r
   *[t] これ\r
}\r
subject-mid = { $categoryType ->\r
    [g] このゲーム\r
    [s] このソフトウェア\r
    [w] このWebサイト\r
    [v] このサービス\r
    [e] この体験\r
   *[t] これ\r
}\r
\r
desc-v-0 = { $subject }は視覚をまったく必要としません。目の見えない人もすべて利用でき、話題を共有できます。\r
desc-v-1 = { $subject }には意味や雰囲気を伝える映像がありますが、視覚なしでも完全に動作します。\r
desc-v-low = { $subject }は大きな図形、高コントラスト、シンプルなUIにより、基本的な視覚だけで使えます。\r
desc-v-std = { $subject }は一般的なメニューや文字、視覚的な手がかりに通常の視覚を使います。\r
desc-v-heavy = { $subject }は極小UI、色だけの手がかり、情報量の多い画面など、高い視覚負担があります。\r
\r
desc-a-0 = { $subject }は音をまったく必要としません。耳の聞こえない人もすべて利用でき、話題を共有できます。\r
desc-a-1 = { $subject }には意味や雰囲気を伝える音がありますが、聴覚なしでも完全に動作します。\r
desc-a-low = { $subject }は基本的な音の認識だけを必要とします。\r
desc-a-std = { $subject }は一般的な音声や効果音の手がかりに通常の聴覚を使います。\r
desc-a-heavy = { $subject }はリズムのタイミングや音の方向の聞き分けなど、確かな聴覚が必要です。\r
\r
desc-i-low = { $subject }は落ち着いたシンプルな操作です。\r
desc-i-std = { $subject }は通常のスピードと一般的な操作です。\r
desc-i-heavy = { $subject }は素早い反応、厳しい制限時間、または激しい操作が必要です。\r
\r
desc-l-0 = { $subject }には言葉が一切ありません。\r
desc-l-1 = { $subject }には言葉がありますが、アイコンや映像だけで使えます。\r
desc-l-low = { $subject }は簡単な言葉、短いラベル、わかりやすい案内だけを使います。\r
desc-l-std = { $subject }は日常的なメニューや会話に通常の言葉を使います。\r
desc-l-heavy = { $subject }は長い文章、言葉遊び、速い話し言葉など、負荷の高い言葉を使います。\r
\r
assisted-v = 色覚サポートモードやUIのサイズ変更などの視覚オプションがあります。\r
assisted-a = 字幕や個別の音量スライダーなどの音声オプションがあります。\r
assisted-i = キー割り当て変更やアシストモードなどの操作オプションがあります。\r
assisted-l = ディスレクシア向けフォントやわかりやすい言葉などの言語オプションがあります。\r
\r
extra-accepted-input = 対応入力: { $methods }。\r
extra-or = または\r
extra-no-lang = 文字や話し言葉はありません。\r
extra-lang-count = { $count }言語に対応。\r
extra-lang-list = { $count ->\r
    [one] 対応言語\r
   *[other] 対応言語\r
}: { $list }。\r
\r
# Browse page\r
search-title = レジストリを一覧表示 - VAIL\r
search-empty-title = 一致する項目が見つかりません\r
search-empty-body = お探しのものが見つかりませんか？\r
search-empty-cta = 自分で追加する\r
search-inspect-tag = VAILタグを確認\r
search-pagination = ページ送り\r
search-prev = 前へ\r
search-next = 次へ\r
search-page-of = { $current } / { $total } ページ\r
search-status = { $total } { $total ->\r
    [one] 件\r
   *[other] 件\r
}中 { $shown } 件を表示（{ $current } / { $totalPages } ページ）。\r
search-status-empty = 一致する項目が見つかりません。\r
\r
# Quiz page\r
quiz-title = VAILタグを作成 - VAIL\r
quiz-step-status = ステップ { $current } / { $total }\r
quiz-cat-heading = 何についてのタグですか？\r
quiz-cat-game = ゲーム\r
quiz-cat-game-desc = ビデオゲームやインタラクティブゲーム\r
quiz-cat-software = ソフトウェア\r
quiz-cat-software-desc = アプリ、ツール、プログラム\r
quiz-cat-website = Webサイト\r
quiz-cat-website-desc = Webページやオンラインストア\r
quiz-cat-service = サービス\r
quiz-cat-service-desc = 銀行、予約、交通、サポート\r
quiz-cat-experience = 体験\r
quiz-cat-experience-desc = VR/AR、脱出ゲーム、博物館\r
quiz-cat-thing = その他（もの）\r
quiz-cat-thing-desc = 機器、券売機など\r
\r
quiz-v-tier-heading = { $subject-mid }はどのくらい視覚が必要ですか？\r
quiz-v-assisted-heading = { $subject-mid }には視覚オプションがありますか？\r
quiz-v-assisted-yes-desc = 色覚サポート、UIサイズ変更、ハイコントラスト、音声読み上げ\r
quiz-v-assisted-no-desc = 内蔵の視覚オプションなし\r
\r
quiz-a-tier-heading = { $subject-mid }はどのくらい聴覚が必要ですか？\r
quiz-a-assisted-heading = { $subject-mid }には音声オプションがありますか？\r
quiz-a-assisted-yes-desc = 字幕、音の視覚表示、個別の音量スライダー\r
quiz-a-assisted-no-desc = 内蔵の音声オプションなし\r
\r
quiz-i-tier-heading = { $subject-mid }の操作とタイミングはどのくらい厳しいですか？\r
quiz-i-tier-note = 操作は常に必要なため、\`0\` と \`1\` は使いません。\r
quiz-i-assisted-heading = { $subject-mid }には操作オプションがありますか？\r
quiz-i-assisted-yes-desc = キー割り当て変更、長押しの切り替え、速度調整、アシストモード\r
quiz-i-assisted-no-desc = 内蔵の操作オプションなし\r
quiz-i-methods-heading = どの入力デバイスが使えますか？\r
quiz-i-methods-placeholder = 例: マウス + キーボード、タッチ\r
quiz-i-methods-group = 入力オプション { $index }\r
quiz-i-methods-remove = 入力オプションを削除\r
quiz-i-methods-add = + 別の入力オプションを追加\r
\r
quiz-l-tier-heading = { $subject-mid }の言葉はどのくらい複雑ですか？\r
quiz-l-assisted-heading = { $subject-mid }には言語オプションがありますか？\r
quiz-l-assisted-yes-desc = ディスレクシア向けフォント、やさしい言葉、用語ガイド\r
quiz-l-assisted-no-desc = 内蔵の言語オプションなし\r
quiz-l-count-heading = { $subject-mid }は何言語に対応していますか？\r
quiz-l-count-aria = 対応言語数\r
quiz-l-count-error = 1以上の整数を入力してください。\r
quiz-l-count-note = \`({ $count })\` と表記されます。\r
quiz-l-codes-heading = { $subject-mid }はどの{ $count ->\r
    [one] 言語\r
   *[other] 言語\r
}に対応していますか？\r
quiz-l-search-placeholder = 言語を検索（例: 日本語, en, スペイン語）\r
quiz-l-search-aria = 言語を検索\r
quiz-l-selected-count = { $selected } / { $total } 選択済み\r
quiz-l-empty = 「{ $query }」に一致する言語はありません。\r
\r
quiz-yes = はい\r
quiz-no = いいえ\r
quiz-result-heading = VAILタグの準備ができました\r
quiz-open-explainer = 解析ツールで開く\r
quiz-snippet-url = 解析ツールリンク\r
quiz-snippet-tag = タグのみ\r
quiz-copy = コピー\r
quiz-copied = コピーしました！\r
quiz-back = 戻る\r
quiz-start-over = 最初から\r
quiz-continue = 次へ\r
quiz-finish = 完了\r
quiz-add-to-registry = レジストリに追加\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title }（{ $category }）のVAILアクセシビリティタグ: { $vail }。\r
item-edit-entry = GitHubで編集\r
item-like-this-g = これに似たゲーム\r
item-like-this-s = これに似たソフトウェア\r
item-like-this-w = これに似たWebサイト\r
item-like-this-v = これに似たサービス\r
item-like-this-e = これに似た体験\r
item-like-this-t = これに似たもの\r
\r
trait-across-categories = すべてのカテゴリ（{ $count }）\r
trait-no-vision = 視覚は不要\r
trait-optional-vision = 視覚は任意\r
trait-low-vision = 視覚の負荷は低い\r
trait-assisted-vision = 視覚オプションあり\r
trait-heavy-vision = 視覚の負荷が高い\r
trait-no-audio = 音は不要\r
trait-optional-audio = 聴覚は任意\r
trait-low-audio = 音声の負荷は低い\r
trait-assisted-audio = 音声オプションあり\r
trait-heavy-audio = 聴覚の負荷が高い\r
trait-low-input = 操作の負荷が低い\r
trait-assisted-input = 操作オプションあり\r
trait-heavy-input = 操作の負荷が高い\r
trait-no-language = 言語不要\r
trait-optional-language = 言語は任意\r
trait-low-language = 簡単な言葉\r
trait-assisted-language = 言語オプションあり\r
trait-heavy-language = 言語の負荷が高い\r
\r
# Submit page\r
submit-title = レジストリに追加\r
submit-lead = GitHubで registry.csv に1行追加して、プルリクエストを開いてください。\r
submit-open-github = GitHubで registry.csv を編集\r
`;export{e as default};