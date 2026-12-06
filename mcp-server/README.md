# hakotravel ブログ投稿 MCP サーバー

hakotravel サイトのブログ記事（Supabase の `public.posts` / `public.categories`）を
作成・更新・公開・削除するための MCP サーバーです。Claude Desktop や Claude Code などの
MCP クライアントに登録すると、会話から記事を投稿・管理できます。

## 提供ツール

| ツール | 説明 |
|--------|------|
| `list_categories` | カテゴリ一覧を取得 |
| `create_category` | カテゴリを新規作成（name / slug / sort_order） |
| `list_posts` | 記事一覧（下書き含む。公開/下書きで絞り込み可） |
| `get_post` | スラッグ指定で記事を1件取得（本文含む） |
| `create_post` | 記事を新規作成（title / body(HTML) ほか。既定は下書き） |
| `update_post` | スラッグ指定で記事を部分更新 |
| `publish_post` | 記事を公開（`is_published=true`） |
| `unpublish_post` | 記事を下書きに戻す |
| `delete_post` | 記事を削除（取り消し不可） |

### 店舗（お店紹介）ツール

| ツール | 説明 |
|--------|------|
| `list_shops` | 店舗一覧（非公開含む。公開/非公開で絞り込み可） |
| `get_shop` | スラッグ指定で店舗を1件取得 |
| `create_shop` | 店舗を新規作成（name ほか。body(HTML)で詳細も可。既定は公開） |
| `update_shop` | スラッグ指定で店舗を部分更新 |
| `publish_shop` | 店舗を公開 |
| `unpublish_shop` | 店舗を非公開 |
| `delete_shop` | 店舗を削除（取り消し不可） |

`body` は HTML で指定します（`<p>` `<h2>` `<ul>` `<img>` など。サイト側で `{@html}` 描画）。
店舗は `genre`（ジャンル）/ `area`（エリア）/ `hours`（営業時間）/ `closed`（定休日）/
`budget`（予算）/ `seats`（席数）/ `address`（住所）も設定でき、詳細ページの店舗情報に反映されます。

## セットアップ

### 1. 依存をインストール

```bash
cd mcp-server
npm install
```

### 2. service_role キーを用意

書き込みのため RLS をバイパスできる **service_role** キーが必要です。
Supabase ダッシュボード → Project Settings → API → `service_role` secret からコピーします。

> ⚠️ service_role キーは管理者権限です。クライアント側に絶対に埋め込まず、
> この MCP サーバー（ローカル/信頼環境）でのみ使用してください。

### 3. MCP クライアントに登録

**Claude Code（`.mcp.json` もしくは `claude mcp add`）:**

```json
{
  "mcpServers": {
    "hakotravel-blog": {
      "command": "node",
      "args": ["/mnt/c/Users/sekig/Downloads/mcphome/mcp-server/index.js"],
      "env": {
        "SUPABASE_URL": "https://iufofhjujhlifdeyqdlk.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "＜あなたの service_role キー＞"
      }
    }
  }
}
```

**Claude Desktop（`claude_desktop_config.json`）** も同じ `mcpServers` 形式で登録できます。

登録後、クライアントを再起動すると `hakotravel-blog` のツールが使えます。

## 使い方の例（会話）

- 「`list_categories` で今あるカテゴリを見せて」
- 「観光カテゴリで『那覇の朝さんぽ特集』という記事を下書きで作って。本文はHTMLで3見出しくらい」
- 「`blog-slug` の記事を公開して」
- 「おすすめ記事（is_featured）に設定して、カバー画像を差し替えて」

## 注意

- `create_post` は既定で **下書き（`is_published=false`）**。公開するには `is_published: true` を
  指定するか、作成後に `publish_post` を使う。
- `slug` 未指定時はタイトルから自動生成（日本語のみの場合はランダム付与）。URL になるため
  英数字スラッグを明示するのが推奨。
- 画像は Supabase Storage の `blog-images` バケットや `/hakotravel.com/...` の同梱アセットの
  URL/パスを `cover_image` に指定できる。
