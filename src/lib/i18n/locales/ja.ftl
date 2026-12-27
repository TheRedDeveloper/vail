# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = メインコンテンツへ移動
nav-primary = メインナビゲーション
nav-create = 作成
nav-create-aria = VAILタグを作成
nav-search = 一覧
nav-search-aria = レジストリを一覧表示
nav-search-placeholder = タイトルやVAILタグで検索（例: Celeste, L0, I!*）
nav-a11y-aria = 表示と読みやすさのオプション
nav-lang-aria = 言語: { $name }
opens-new-tab = （新しいタブで開きます）

# Accessibility menu
a11y-menu-title = 表示と読みやすさ
a11y-theme-label = テーマ
a11y-theme-dark = ダーク
a11y-theme-light = ライト
a11y-theme-high-contrast = ハイコントラスト
a11y-scale-label = 文字サイズ
a11y-font-label = フォント
a11y-font-default = 標準
a11y-font-hyperlegible = Hyperlegible
a11y-reset = 初期設定に戻す

# Language menu
lang-menu-title = 言語
lang-search-placeholder = 言語を検索...
lang-search-aria = 表示言語を検索
lang-empty = 一致する言語がありません

# Home page
site-description = VAILは、ゲームやソフトウェア、インタラクティブなもの向けの短くて読みやすいアクセシビリティタグです。
home-lead = ゲームやソフトウェア、インタラクティブなもの向けの短いアクセシビリティタグです。VAILタグは、視覚・聴覚・操作・言語の面で何が必要かを示します。
home-example = 例:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = クリックして意味を確認、または
home-example-aria = 例のVAILタグ { $tag } を確認
home-browse-tags = タグ一覧を見る
home-create-own = 自分で作成

home-demands = 必要な要素
pillar-vision = 視覚
pillar-vision-desc = どれだけ視覚が必要か（目が見えなくても遊べるものから、情報量の多い画面まで）。
pillar-audio = 聴覚
pillar-audio-desc = どれだけ聴覚が必要か（無音で使えるものから、音の手がかりが必須なものまで）。
pillar-input = 操作
pillar-input-desc = 操作の速さや複雑さ、および対応デバイス。
pillar-language = 言語
pillar-language-desc = 言葉の難しさと、対応している言語。

home-scale = 段階
tier-0-label = 不要
tier-0-symbol-sr = 記号 0:
tier-0-desc = 全体を体験するのに不要で、なくても何も失われません（例: `A0` 無音または完全字幕対応、`L0` 言葉なし）。
tier-1-label = 任意
tier-1-symbol-sr = 記号 1:
tier-1-desc = 意味や雰囲気、手触りを加えますが、なくても完全に動作します（例: `A1` の音楽、`V1` の映像）。
tier-low-label = 低
tier-low-symbol-sr = 記号 - (ハイフン):
tier-low-desc = 負担がとても軽い: 大きなUI、落ち着いたペース、短く簡単な言葉。
tier-std-label = 標準
tier-std-symbol-sr = なし (記号なし):
tier-std-desc = 日常的なソフトウェアやゲームで一般的な水準。
tier-heavy-label = 高
tier-heavy-symbol-sr = 記号 ! (感嘆符):
tier-heavy-desc = 負担が大きい: 厳しい制限時間、必須の音の手がかり、極小UI、難しい言葉。
tier-assisted-label = 支援あり
tier-assisted-symbol-sr = 記号 * (アスタリスク):
tier-assisted-desc = 内蔵のアクセシビリティ機能がある場合に、どの段階にも付けられます。

home-devices-title = 入力デバイスコード
home-devices-note = 併記 = AND（`mk`）、スラッシュ = OR（`m/t`）。
home-lang-codes-title = 言語コード
home-lang-codes-note = 2文字の言語コードを `L` の段階の後ろに付けます。
home-lang-code-0 = 言葉なし（コードなし）
home-lang-code-1-3 = `/` でつなぐ（例: `Len/de`）
home-lang-code-4-plus = 合計数を括弧に入れる（例: `L(12)`）

# Input devices
device-m = マウス
device-k = キーボード
device-t = タッチ
device-p = ペン
device-g = ゲームパッド
device-w = ハンドル
device-w-full = ハンドルコントローラー
device-n = モーション
device-b = 体
device-c = カメラ
device-v = 音声
device-s = スイッチ
device-s-full = アクセシビリティスイッチ
device-o = その他
device-o-full = その他の入力

# Tag explainer & parser
explainer-no-tag = VAILタグが指定されていません
explainer-hint-default = URLの `#` の後ろにVAILタグを入力してください。
explainer-invalid-title = 無効なVAILタグ
explainer-expected-format = 形式: V[段階][*]:A[段階][*]:I[段階][*][デバイス]:L[段階][*][言語]
explainer-read-overview = VAILの概要を読む
tag-aria = VAILタグ { $tag }

error-empty-tag = VAILタグが空です。
error-slot-count = コロンで区切った4つの部分（V:A:I:L）が必要ですが、{ $count }個見つかりました。
error-invalid-input-tier = 操作（I）では 0 や 1 は使えません。操作は常に必要です。
error-invalid-syntax = 1つ以上の部分がVAILの形式に合っていません。

subject = { $categoryType ->
    [g] このゲーム
    [s] このソフトウェア
    [w] このWebサイト
    [v] このサービス
    [e] この体験
   *[t] これ
}
subject-mid = { $categoryType ->
    [g] このゲーム
    [s] このソフトウェア
    [w] このWebサイト
    [v] このサービス
    [e] この体験
   *[t] これ
}

desc-v-0 = { $subject }は視覚をまったく必要としません。目の見えない人もすべて利用でき、話題を共有できます。
desc-v-1 = { $subject }には意味や雰囲気を伝える映像がありますが、視覚なしでも完全に動作します。
desc-v-low = { $subject }は大きな図形、高コントラスト、シンプルなUIにより、基本的な視覚だけで使えます。
desc-v-std = { $subject }は一般的なメニューや文字、視覚的な手がかりに通常の視覚を使います。
desc-v-heavy = { $subject }は極小UI、色だけの手がかり、情報量の多い画面など、高い視覚負担があります。

desc-a-0 = { $subject }は音をまったく必要としません。耳の聞こえない人もすべて利用でき、話題を共有できます。
desc-a-1 = { $subject }には意味や雰囲気を伝える音がありますが、聴覚なしでも完全に動作します。
desc-a-low = { $subject }は基本的な音の認識だけを必要とします。
desc-a-std = { $subject }は一般的な音声や効果音の手がかりに通常の聴覚を使います。
desc-a-heavy = { $subject }はリズムのタイミングや音の方向の聞き分けなど、確かな聴覚が必要です。

desc-i-low = { $subject }は落ち着いたシンプルな操作です。
desc-i-std = { $subject }は通常のスピードと一般的な操作です。
desc-i-heavy = { $subject }は素早い反応、厳しい制限時間、または激しい操作が必要です。

desc-l-0 = { $subject }には言葉が一切ありません。
desc-l-1 = { $subject }には言葉がありますが、アイコンや映像だけで使えます。
desc-l-low = { $subject }は簡単な言葉、短いラベル、わかりやすい案内だけを使います。
desc-l-std = { $subject }は日常的なメニューや会話に通常の言葉を使います。
desc-l-heavy = { $subject }は長い文章、言葉遊び、速い話し言葉など、負荷の高い言葉を使います。

assisted-v = 色覚サポートモードやUIのサイズ変更などの視覚オプションがあります。
assisted-a = 字幕や個別の音量スライダーなどの音声オプションがあります。
assisted-i = キー割り当て変更やアシストモードなどの操作オプションがあります。
assisted-l = ディスレクシア向けフォントやわかりやすい言葉などの言語オプションがあります。

extra-accepted-input = 対応入力: { $methods }。
extra-or = または
extra-no-lang = 文字や話し言葉はありません。
extra-lang-count = { $count }言語に対応。
extra-lang-list = { $count ->
    [one] 対応言語
   *[other] 対応言語
}: { $list }。

# Browse page
search-title = レジストリを一覧表示 - VAIL
search-empty-title = 一致する項目が見つかりません
search-empty-body = お探しのものが見つかりませんか？
search-empty-cta = 自分で追加する
search-inspect-tag = VAILタグを確認
search-pagination = ページ送り
search-prev = 前へ
search-next = 次へ
search-page-of = { $current } / { $total } ページ
search-status = { $total } { $total ->
    [one] 件
   *[other] 件
}中 { $shown } 件を表示（{ $current } / { $totalPages } ページ）。
search-status-empty = 一致する項目が見つかりません。

# Quiz page
quiz-title = VAILタグを作成 - VAIL
quiz-step-status = ステップ { $current } / { $total }
quiz-cat-heading = 何についてのタグですか？
quiz-cat-game = ゲーム
quiz-cat-game-desc = ビデオゲームやインタラクティブゲーム
quiz-cat-software = ソフトウェア
quiz-cat-software-desc = アプリ、ツール、プログラム
quiz-cat-website = Webサイト
quiz-cat-website-desc = Webページやオンラインストア
quiz-cat-service = サービス
quiz-cat-service-desc = 銀行、予約、交通、サポート
quiz-cat-experience = 体験
quiz-cat-experience-desc = VR/AR、脱出ゲーム、博物館
quiz-cat-thing = その他（もの）
quiz-cat-thing-desc = 機器、券売機など

quiz-v-tier-heading = { $subject-mid }はどのくらい視覚が必要ですか？
quiz-v-assisted-heading = { $subject-mid }には視覚オプションがありますか？
quiz-v-assisted-yes-desc = 色覚サポート、UIサイズ変更、ハイコントラスト、音声読み上げ
quiz-v-assisted-no-desc = 内蔵の視覚オプションなし

quiz-a-tier-heading = { $subject-mid }はどのくらい聴覚が必要ですか？
quiz-a-assisted-heading = { $subject-mid }には音声オプションがありますか？
quiz-a-assisted-yes-desc = 字幕、音の視覚表示、個別の音量スライダー
quiz-a-assisted-no-desc = 内蔵の音声オプションなし

quiz-i-tier-heading = { $subject-mid }の操作とタイミングはどのくらい厳しいですか？
quiz-i-tier-note = 操作は常に必要なため、`0` と `1` は使いません。
quiz-i-assisted-heading = { $subject-mid }には操作オプションがありますか？
quiz-i-assisted-yes-desc = キー割り当て変更、長押しの切り替え、速度調整、アシストモード
quiz-i-assisted-no-desc = 内蔵の操作オプションなし
quiz-i-methods-heading = どの入力デバイスが使えますか？
quiz-i-methods-placeholder = 例: マウス + キーボード、タッチ
quiz-i-methods-group = 入力オプション { $index }
quiz-i-methods-remove = 入力オプションを削除
quiz-i-methods-add = + 別の入力オプションを追加

quiz-l-tier-heading = { $subject-mid }の言葉はどのくらい複雑ですか？
quiz-l-assisted-heading = { $subject-mid }には言語オプションがありますか？
quiz-l-assisted-yes-desc = ディスレクシア向けフォント、やさしい言葉、用語ガイド
quiz-l-assisted-no-desc = 内蔵の言語オプションなし
quiz-l-count-heading = { $subject-mid }は何言語に対応していますか？
quiz-l-count-aria = 対応言語数
quiz-l-count-error = 1以上の整数を入力してください。
quiz-l-count-note = `({ $count })` と表記されます。
quiz-l-codes-heading = { $subject-mid }はどの{ $count ->
    [one] 言語
   *[other] 言語
}に対応していますか？
quiz-l-search-placeholder = 言語を検索（例: 日本語, en, スペイン語）
quiz-l-search-aria = 言語を検索
quiz-l-selected-count = { $selected } / { $total } 選択済み
quiz-l-empty = 「{ $query }」に一致する言語はありません。

quiz-yes = はい
quiz-no = いいえ
quiz-result-heading = VAILタグの準備ができました
quiz-open-explainer = 解析ツールで開く
quiz-snippet-url = 解析ツールリンク
quiz-snippet-tag = タグのみ
quiz-copy = コピー
quiz-copied = コピーしました！
quiz-back = 戻る
quiz-start-over = 最初から
quiz-continue = 次へ
quiz-finish = 完了
quiz-add-to-registry = レジストリに追加

# Registry item & trait pages
item-meta-desc = { $title }（{ $category }）のVAILアクセシビリティタグ: { $vail }。
item-edit-entry = GitHubで編集
item-like-this-g = これに似たゲーム
item-like-this-s = これに似たソフトウェア
item-like-this-w = これに似たWebサイト
item-like-this-v = これに似たサービス
item-like-this-e = これに似た体験
item-like-this-t = これに似たもの

trait-across-categories = すべてのカテゴリ（{ $count }）
trait-no-vision = 視覚は不要
trait-optional-vision = 視覚は任意
trait-low-vision = 視覚の負荷は低い
trait-assisted-vision = 視覚オプションあり
trait-heavy-vision = 視覚の負荷が高い
trait-no-audio = 音は不要
trait-optional-audio = 聴覚は任意
trait-low-audio = 音声の負荷は低い
trait-assisted-audio = 音声オプションあり
trait-heavy-audio = 聴覚の負荷が高い
trait-low-input = 操作の負荷が低い
trait-assisted-input = 操作オプションあり
trait-heavy-input = 操作の負荷が高い
trait-no-language = 言語不要
trait-optional-language = 言語は任意
trait-low-language = 簡単な言葉
trait-assisted-language = 言語オプションあり
trait-heavy-language = 言語の負荷が高い

# Submit page
submit-title = レジストリに追加
submit-lead = GitHubで registry.csv に1行追加して、プルリクエストを開いてください。
submit-open-github = GitHubで registry.csv を編集
