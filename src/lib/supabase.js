import { createClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/public';

// 環境変数（未設定でもビルドが通るよう dynamic を使用）。公開用キーなのでフォールバックを同梱。
const SUPABASE_URL = env.PUBLIC_SUPABASE_URL || 'https://iufofhjujhlifdeyqdlk.supabase.co';
const SUPABASE_ANON_KEY =
  env.PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_y4-by0zISP7K8ctz5p2cGQ_LKCAYbr7';

// 匿名キーで公開読み取り専用のクライアント（RLS で公開記事のみ閲覧可）
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// DBのレコードを画面側で使いやすい形に整形する。
// locale='en' のときは英語カラムを優先し、無ければ日本語にフォールバックする。
export function toPost(row, locale = 'ja') {
  const en = locale === 'en';
  return {
    slug: row.slug,
    title: (en && row.title_en) || row.title,
    excerpt: (en && row.excerpt_en) || row.excerpt || '',
    body: (en && row.body_en) || row.body || '',
    category:
      (en && (row.category_label_en || row.category_label)) ||
      row.categories?.name ||
      row.category_label ||
      (en ? 'News' : 'お知らせ'),
    image: row.cover_image ?? '/mock/post-1.svg',
    date: formatDate(row.published_at)
  };
}

// 店舗レコードを画面側で使いやすい形に整形する。
// locale='en' のときは英語カラムを優先し、無ければ日本語にフォールバックする。
export function toShop(row, locale = 'ja') {
  const en = locale === 'en';
  return {
    slug: row.slug,
    name: (en && row.name_en) || row.name,
    genre: (en && row.genre_en) || row.genre || '',
    area: (en && row.area_en) || row.area || '',
    description: (en && row.description_en) || row.description || '',
    body: (en && row.body_en) || row.body || '',
    image: row.image ?? '/mock/shop-1.svg',
    hours: row.hours ?? null,
    closed: row.closed ?? null,
    budget: row.budget ?? null,
    seats: row.seats ?? null,
    address: row.address ?? null
  };
}

// '2026-11-28' → '2026.11.28'
export function formatDate(value) {
  if (!value) return '';
  return String(value).slice(0, 10).replaceAll('-', '.');
}
