#!/usr/bin/env node
/**
 * hakotravel ブログ投稿 MCP サーバー
 *
 * hakotravel サイトのブログ記事（Supabase の public.posts / public.categories）を
 * 作成・更新・公開・削除するためのツールを提供する MCP サーバー。
 *
 * トランスポート: Streamable HTTP（MCP 2025-03-26 仕様）。
 *   エンドポイント: POST/GET/DELETE /mcp
 *   セッションは mcp-session-id ヘッダで管理する（ステートフル）。
 *
 * 必要な環境変数:
 *   SUPABASE_URL              … プロジェクトの API URL
 * 必須の環境変数:
 *   SUPABASE_SERVICE_ROLE_KEY … service_role キー（RLS をバイパスして書き込むため）
 *
 * 任意（既定値で動作）:
 *   SUPABASE_URL      … プロジェクトAPI URL（既定: hakotravel の本番プロジェクト）
 *   PORT / MCP_HTTP_PORT … 待ち受けポート（既定 3000。ホスティングが注入する値を使用）
 *   HOST              … バインドアドレス（既定 0.0.0.0＝全インターフェース）
 *   MCP_ALLOWED_HOSTS … 指定時のみ DNSリバインディング保護を有効化し、許可ホストを
 *                       そのドメイン群に限定（カンマ区切り）。未指定なら保護オフ。
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { isInitializeRequest } from '@modelcontextprotocol/sdk/types.js';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import express from 'express';
import { z } from 'zod';

// API URL は既定値を同梱（環境変数で上書き可）。必須の環境変数は service_role キーのみ。
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://iufofhjujhlifdeyqdlk.supabase.co';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SERVICE_KEY) {
  console.error('エラー: 環境変数 SUPABASE_SERVICE_ROLE_KEY を設定してください。');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false }
});

// ---- ヘルパー ----

const POST_COLUMNS =
  'id, slug, title, excerpt, body, title_en, excerpt_en, body_en, category_label_en, cover_image, category_id, category_label, external_url, is_featured, is_published, published_at, updated_at, categories(name, slug)';

function ok(data) {
  return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
}
function fail(message) {
  return { content: [{ type: 'text', text: `エラー: ${message}` }], isError: true };
}

// タイトルからスラッグを生成（英数字はそのまま、それ以外は除去。日本語のみならランダム付与）
function slugify(title) {
  const base = String(title)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  if (base) return base;
  return 'post-' + Math.random().toString(36).slice(2, 8);
}

async function resolveCategoryId({ category_id, category_slug, category_name }) {
  if (category_id != null) return category_id;
  if (category_slug) {
    const { data } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', category_slug)
      .maybeSingle();
    if (data) return data.id;
  }
  if (category_name) {
    const { data } = await supabase
      .from('categories')
      .select('id')
      .eq('name', category_name)
      .maybeSingle();
    if (data) return data.id;
  }
  return null;
}

// ---- MCP サーバー（セッションごとに1インスタンス生成）----

function createServer() {
  const server = new McpServer({
    name: 'hakotravel-blog',
    version: '1.0.0'
  });

// 1. カテゴリ一覧
server.tool(
  'list_categories',
  'ブログのカテゴリ一覧を取得する。',
  {},
  async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('id, slug, name, sort_order')
      .order('sort_order');
    if (error) return fail(error.message);
    return ok(data);
  }
);

// 2. カテゴリ作成
server.tool(
  'create_category',
  'ブログのカテゴリを新規作成する。',
  {
    name: z.string().describe('表示名（例: 観光）'),
    slug: z.string().describe('URL用スラッグ（半角英数字・ハイフン。例: sightseeing）'),
    sort_order: z.number().int().optional().describe('並び順（小さいほど先頭）')
  },
  async ({ name, slug, sort_order }) => {
    const { data, error } = await supabase
      .from('categories')
      .insert({ name, slug, sort_order: sort_order ?? 0 })
      .select('id, slug, name, sort_order')
      .single();
    if (error) return fail(error.message);
    return ok(data);
  }
);

// 3. 記事一覧（下書き含む）
server.tool(
  'list_posts',
  '記事一覧を取得する（下書きも含む）。公開状態でフィルタ可能。',
  {
    only_published: z.boolean().optional().describe('true で公開記事のみ'),
    only_drafts: z.boolean().optional().describe('true で下書きのみ'),
    limit: z.number().int().optional().describe('最大件数（既定50）')
  },
  async ({ only_published, only_drafts, limit }) => {
    let q = supabase
      .from('posts')
      .select('slug, title, title_en, is_published, is_featured, published_at, category_label, updated_at')
      .order('published_at', { ascending: false })
      .limit(limit ?? 50);
    if (only_published) q = q.eq('is_published', true);
    if (only_drafts) q = q.eq('is_published', false);
    const { data, error } = await q;
    if (error) return fail(error.message);
    return ok(data);
  }
);

// 4. 記事取得（slug）
server.tool(
  'get_post',
  'スラッグを指定して記事を1件取得する（本文含む）。',
  { slug: z.string().describe('記事のスラッグ') },
  async ({ slug }) => {
    const { data, error } = await supabase
      .from('posts')
      .select(POST_COLUMNS)
      .eq('slug', slug)
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${slug}" の記事が見つかりません。`);
    return ok(data);
  }
);

// 5. 記事作成
server.tool(
  'create_post',
  'ブログ記事を新規作成する。body は HTML（<p>,<h2>,<ul>,<img> など）で指定する。【重要】このサイトは日本語/英語の2言語対応。記事は必ず日本語と英語の両方を書くこと。title/body（日本語）と title_en/body_en（英語）は必須。',
  {
    title: z.string().describe('記事タイトル（日本語・必須）'),
    body: z.string().describe('本文（日本語・HTML・必須）'),
    title_en: z.string().describe('記事タイトル（英語・必須）'),
    body_en: z.string().describe('本文（英語・HTML・必須）'),
    slug: z.string().optional().describe('スラッグ（未指定ならタイトルから自動生成）'),
    excerpt: z.string().optional().describe('抜粋（日本語・一覧/カードに表示。英語版と対で入れることを推奨）'),
    excerpt_en: z.string().optional().describe('抜粋（英語・excerptと対で入れることを推奨）'),
    category_label_en: z.string().optional().describe('カテゴリラベル（英語・category_labelと対で推奨）'),
    cover_image: z.string().optional().describe('カバー画像のURLまたはパス'),
    category_id: z.number().int().optional().describe('カテゴリID'),
    category_slug: z.string().optional().describe('カテゴリスラッグ（IDの代わりに指定可）'),
    category_name: z.string().optional().describe('カテゴリ名（IDの代わりに指定可）'),
    category_label: z.string().optional().describe('カード表示用のカテゴリラベル（日本語・任意文字列）'),
    is_featured: z.boolean().optional().describe('おすすめ記事フラグ'),
    is_published: z.boolean().optional().describe('公開するか（既定: 下書き=false）'),
    published_at: z.string().optional().describe('公開日 YYYY-MM-DD（未指定なら本日）')
  },
  async (args) => {
    const slug = args.slug?.trim() || slugify(args.title);
    const category_id = await resolveCategoryId(args);
    const row = {
      slug,
      title: args.title,
      body: args.body,
      excerpt: args.excerpt ?? '',
      title_en: args.title_en ?? null,
      excerpt_en: args.excerpt_en ?? null,
      body_en: args.body_en ?? null,
      category_label_en: args.category_label_en ?? null,
      cover_image: args.cover_image ?? '/mock/post-1.svg',
      category_id,
      category_label: args.category_label ?? null,
      is_featured: args.is_featured ?? false,
      is_published: args.is_published ?? false,
      published_at: args.published_at ?? undefined
    };
    const { data, error } = await supabase
      .from('posts')
      .insert(row)
      .select(POST_COLUMNS)
      .single();
    if (error) return fail(error.message);
    return ok({ message: '記事を作成しました。', post: data });
  }
);

// 6. 記事更新（slug で対象指定、渡したフィールドのみ更新）
server.tool(
  'update_post',
  'スラッグで記事を指定し、渡したフィールドのみ更新する。英語版(title_en/excerpt_en/body_en/category_label_en)も更新できる。日本語を変更したら、対応する英語も対で更新して両言語を揃えること。',
  {
    slug: z.string().describe('更新対象の記事スラッグ'),
    title: z.string().optional().describe('タイトル（日本語）'),
    body: z.string().optional().describe('本文（日本語・HTML）'),
    excerpt: z.string().optional().describe('抜粋（日本語）'),
    title_en: z.string().optional().describe('タイトル（英語）'),
    excerpt_en: z.string().optional().describe('抜粋（英語）'),
    body_en: z.string().optional().describe('本文（英語・HTML）'),
    category_label_en: z.string().optional().describe('カテゴリラベル（英語）'),
    cover_image: z.string().optional(),
    new_slug: z.string().optional().describe('スラッグ自体を変更する場合の新スラッグ'),
    category_id: z.number().int().optional(),
    category_slug: z.string().optional(),
    category_name: z.string().optional(),
    category_label: z.string().optional().describe('カテゴリラベル（日本語）'),
    is_featured: z.boolean().optional(),
    is_published: z.boolean().optional(),
    published_at: z.string().optional().describe('公開日 YYYY-MM-DD')
  },
  async (args) => {
    const patch = {};
    if (args.title !== undefined) patch.title = args.title;
    if (args.body !== undefined) patch.body = args.body;
    if (args.excerpt !== undefined) patch.excerpt = args.excerpt;
    if (args.title_en !== undefined) patch.title_en = args.title_en;
    if (args.excerpt_en !== undefined) patch.excerpt_en = args.excerpt_en;
    if (args.body_en !== undefined) patch.body_en = args.body_en;
    if (args.category_label_en !== undefined) patch.category_label_en = args.category_label_en;
    if (args.cover_image !== undefined) patch.cover_image = args.cover_image;
    if (args.new_slug !== undefined) patch.slug = args.new_slug;
    if (args.category_label !== undefined) patch.category_label = args.category_label;
    if (args.is_featured !== undefined) patch.is_featured = args.is_featured;
    if (args.is_published !== undefined) patch.is_published = args.is_published;
    if (args.published_at !== undefined) patch.published_at = args.published_at;
    if (args.category_id !== undefined || args.category_slug || args.category_name) {
      patch.category_id = await resolveCategoryId(args);
    }
    if (Object.keys(patch).length === 0) return fail('更新する項目がありません。');

    const { data, error } = await supabase
      .from('posts')
      .update(patch)
      .eq('slug', args.slug)
      .select(POST_COLUMNS)
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${args.slug}" の記事が見つかりません。`);
    return ok({ message: '記事を更新しました。', post: data });
  }
);

// 7. 公開 / 非公開
server.tool(
  'publish_post',
  '記事を公開する（is_published=true）。',
  { slug: z.string().describe('記事スラッグ') },
  async ({ slug }) => {
    const { data, error } = await supabase
      .from('posts')
      .update({ is_published: true })
      .eq('slug', slug)
      .select('slug, title, is_published, published_at')
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${slug}" の記事が見つかりません。`);
    return ok({ message: '記事を公開しました。', post: data });
  }
);

server.tool(
  'unpublish_post',
  '記事を非公開（下書き）に戻す（is_published=false）。',
  { slug: z.string().describe('記事スラッグ') },
  async ({ slug }) => {
    const { data, error } = await supabase
      .from('posts')
      .update({ is_published: false })
      .eq('slug', slug)
      .select('slug, title, is_published')
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${slug}" の記事が見つかりません。`);
    return ok({ message: '記事を下書きに戻しました。', post: data });
  }
);

// 8. 削除
server.tool(
  'delete_post',
  '記事を削除する。元に戻せないので注意。',
  { slug: z.string().describe('削除する記事スラッグ') },
  async ({ slug }) => {
    const { data, error } = await supabase
      .from('posts')
      .delete()
      .eq('slug', slug)
      .select('slug, title')
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${slug}" の記事が見つかりません。`);
    return ok({ message: '記事を削除しました。', post: data });
  }
);

// ============================================================
//  店舗（お店紹介） public.shops
// ============================================================

const SHOP_COLUMNS =
  'id, slug, name, genre, area, description, body, name_en, genre_en, area_en, description_en, body_en, image, hours, closed, budget, seats, address, is_published, sort_order, updated_at';

// 9. 店舗一覧
server.tool(
  'list_shops',
  '店舗（お店紹介）の一覧を取得する（非公開も含む）。',
  {
    only_published: z.boolean().optional().describe('true で公開中のみ'),
    only_hidden: z.boolean().optional().describe('true で非公開のみ'),
    limit: z.number().int().optional().describe('最大件数（既定50）')
  },
  async ({ only_published, only_hidden, limit }) => {
    let q = supabase
      .from('shops')
      .select('slug, name, name_en, genre, area, is_published, sort_order, updated_at')
      .order('sort_order', { ascending: true })
      .limit(limit ?? 50);
    if (only_published) q = q.eq('is_published', true);
    if (only_hidden) q = q.eq('is_published', false);
    const { data, error } = await q;
    if (error) return fail(error.message);
    return ok(data);
  }
);

// 10. 店舗取得
server.tool(
  'get_shop',
  'スラッグを指定して店舗を1件取得する。',
  { slug: z.string().describe('店舗のスラッグ') },
  async ({ slug }) => {
    const { data, error } = await supabase
      .from('shops')
      .select(SHOP_COLUMNS)
      .eq('slug', slug)
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${slug}" の店舗が見つかりません。`);
    return ok(data);
  }
);

// 11. 店舗作成
server.tool(
  'create_shop',
  '店舗（お店紹介）を新規作成する。body は任意でHTMLの詳細本文。【重要】このサイトは日本語/英語の2言語対応。店舗は必ず日本語と英語の両方を書くこと。name/name_en は必須、genre/area/description も日本語と英語を対で入れること。',
  {
    name: z.string().describe('店名（日本語・必須）'),
    name_en: z.string().describe('店名（英語・必須）'),
    slug: z.string().optional().describe('スラッグ（未指定ならタイトルから自動生成）'),
    genre: z.string().optional().describe('ジャンル（日本語・例: 沖縄そば。genre_enと対で）'),
    genre_en: z.string().optional().describe('ジャンル（英語・genreと対で）'),
    area: z.string().optional().describe('エリア（日本語・例: 那覇・牧志。area_enと対で）'),
    area_en: z.string().optional().describe('エリア（英語・areaと対で）'),
    description: z.string().optional().describe('短い紹介文（日本語・description_enと対で）'),
    description_en: z.string().optional().describe('短い紹介文（英語・descriptionと対で）'),
    body: z.string().optional().describe('詳細本文（日本語・HTML、任意）'),
    body_en: z.string().optional().describe('詳細本文（英語・HTML、任意）'),
    image: z.string().optional().describe('カバー画像のURL/パス'),
    hours: z.string().optional().describe('営業時間'),
    closed: z.string().optional().describe('定休日'),
    budget: z.string().optional().describe('予算'),
    seats: z.string().optional().describe('席数'),
    address: z.string().optional().describe('住所'),
    is_published: z.boolean().optional().describe('公開するか（既定: 公開=true）'),
    sort_order: z.number().int().optional().describe('並び順（小さいほど先頭）')
  },
  async (args) => {
    const slug = args.slug?.trim() || slugify(args.name);
    const row = {
      slug,
      name: args.name,
      genre: args.genre ?? '',
      area: args.area ?? '',
      description: args.description ?? '',
      body: args.body ?? '',
      name_en: args.name_en ?? null,
      genre_en: args.genre_en ?? null,
      area_en: args.area_en ?? null,
      description_en: args.description_en ?? null,
      body_en: args.body_en ?? null,
      image: args.image ?? '/mock/shop-1.svg',
      hours: args.hours ?? null,
      closed: args.closed ?? null,
      budget: args.budget ?? null,
      seats: args.seats ?? null,
      address: args.address ?? null,
      is_published: args.is_published ?? true,
      sort_order: args.sort_order ?? 0
    };
    const { data, error } = await supabase
      .from('shops')
      .insert(row)
      .select(SHOP_COLUMNS)
      .single();
    if (error) return fail(error.message);
    return ok({ message: '店舗を作成しました。', shop: data });
  }
);

// 12. 店舗更新
server.tool(
  'update_shop',
  'スラッグで店舗を指定し、渡したフィールドのみ更新する。英語版(name_en/genre_en/area_en/description_en/body_en)も更新できる。日本語を変更したら、対応する英語も対で更新して両言語を揃えること。',
  {
    slug: z.string().describe('更新対象の店舗スラッグ'),
    name: z.string().optional(),
    new_slug: z.string().optional().describe('スラッグ自体を変更する場合の新スラッグ'),
    genre: z.string().optional(),
    area: z.string().optional(),
    description: z.string().optional(),
    body: z.string().optional().describe('詳細本文（日本語・HTML）'),
    name_en: z.string().optional().describe('店名（英語）'),
    genre_en: z.string().optional().describe('ジャンル（英語）'),
    area_en: z.string().optional().describe('エリア（英語）'),
    description_en: z.string().optional().describe('短い紹介文（英語）'),
    body_en: z.string().optional().describe('詳細本文（英語・HTML）'),
    image: z.string().optional(),
    hours: z.string().optional(),
    closed: z.string().optional(),
    budget: z.string().optional(),
    seats: z.string().optional(),
    address: z.string().optional(),
    is_published: z.boolean().optional(),
    sort_order: z.number().int().optional()
  },
  async (args) => {
    const patch = {};
    for (const k of [
      'name', 'genre', 'area', 'description', 'body',
      'name_en', 'genre_en', 'area_en', 'description_en', 'body_en', 'image',
      'hours', 'closed', 'budget', 'seats', 'address', 'is_published', 'sort_order'
    ]) {
      if (args[k] !== undefined) patch[k] = args[k];
    }
    if (args.new_slug !== undefined) patch.slug = args.new_slug;
    if (Object.keys(patch).length === 0) return fail('更新する項目がありません。');

    const { data, error } = await supabase
      .from('shops')
      .update(patch)
      .eq('slug', args.slug)
      .select(SHOP_COLUMNS)
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${args.slug}" の店舗が見つかりません。`);
    return ok({ message: '店舗を更新しました。', shop: data });
  }
);

// 13. 店舗 公開 / 非公開
server.tool(
  'publish_shop',
  '店舗を公開する（is_published=true）。',
  { slug: z.string().describe('店舗スラッグ') },
  async ({ slug }) => {
    const { data, error } = await supabase
      .from('shops')
      .update({ is_published: true })
      .eq('slug', slug)
      .select('slug, name, is_published')
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${slug}" の店舗が見つかりません。`);
    return ok({ message: '店舗を公開しました。', shop: data });
  }
);

server.tool(
  'unpublish_shop',
  '店舗を非公開にする（is_published=false）。',
  { slug: z.string().describe('店舗スラッグ') },
  async ({ slug }) => {
    const { data, error } = await supabase
      .from('shops')
      .update({ is_published: false })
      .eq('slug', slug)
      .select('slug, name, is_published')
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${slug}" の店舗が見つかりません。`);
    return ok({ message: '店舗を非公開にしました。', shop: data });
  }
);

// 14. 店舗削除
server.tool(
  'delete_shop',
  '店舗を削除する。元に戻せないので注意。',
  { slug: z.string().describe('削除する店舗スラッグ') },
  async ({ slug }) => {
    const { data, error } = await supabase
      .from('shops')
      .delete()
      .eq('slug', slug)
      .select('slug, name')
      .maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail(`slug "${slug}" の店舗が見つかりません。`);
    return ok({ message: '店舗を削除しました。', shop: data });
  }
);

  return server;
}

// ---- Streamable HTTP で起動 ----

// ホスティング環境が注入するポートを使う（PORT / MCP_HTTP_PORT）。
const PORT = Number(process.env.PORT || process.env.MCP_HTTP_PORT) || 3000;
// 全インターフェースで待ち受ける。127.0.0.1 だとホスティングのルーターから到達できない。
const HOST = process.env.HOST || '0.0.0.0';
// DNSリバインディング保護は MCP_ALLOWED_HOSTS を指定したときだけ有効化する。
// 既定で localhost 限定にすると、ホスティング先ドメイン宛リクエストが 403 になり到達不能になるため。
const allowedHosts = (process.env.MCP_ALLOWED_HOSTS || '')
  .split(',')
  .map((h) => h.trim())
  .filter(Boolean);

// セッションID → トランスポート
const transports = {};

const app = express();
app.use(express.json());

// クライアント → サーバー（初期化・ツール呼び出し等）
app.post('/mcp', async (req, res) => {
  const sessionId = req.headers['mcp-session-id'];
  let transport;

  if (sessionId && transports[sessionId]) {
    // 既存セッション
    transport = transports[sessionId];
  } else if (!sessionId && isInitializeRequest(req.body)) {
    // 新規セッション（initialize リクエスト）
    transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: () => randomUUID(),
      enableDnsRebindingProtection: allowedHosts.length > 0,
      allowedHosts: allowedHosts.length > 0 ? allowedHosts : undefined,
      onsessioninitialized: (sid) => {
        transports[sid] = transport;
      }
    });

    transport.onclose = () => {
      if (transport.sessionId) delete transports[transport.sessionId];
    };

    const server = createServer();
    await server.connect(transport);
  } else {
    res.status(400).json({
      jsonrpc: '2.0',
      error: { code: -32000, message: 'Bad Request: 有効なセッションIDがありません。' },
      id: null
    });
    return;
  }

  await transport.handleRequest(req, res, req.body);
});

// サーバー → クライアント通知(SSE) / セッション終了 で共通
async function handleSessionRequest(req, res) {
  const sessionId = req.headers['mcp-session-id'];
  if (!sessionId || !transports[sessionId]) {
    res.status(400).send('無効または不明なセッションIDです。');
    return;
  }
  await transports[sessionId].handleRequest(req, res);
}

app.get('/mcp', handleSessionRequest); // SSE ストリーム
app.delete('/mcp', handleSessionRequest); // セッション終了

// 稼働確認用
app.get('/health', (_req, res) => res.json({ ok: true, transport: 'streamable-http' }));

app.listen(PORT, HOST, () => {
  console.error(`hakotravel-blog MCP サーバー(Streamable HTTP)を起動: http://${HOST}:${PORT}/mcp`);
});
