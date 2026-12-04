import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$env/static/public';

// 匿名キーで公開読み取り専用のクライアント（RLS で公開記事のみ閲覧可）
export const supabase = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY);

// DBのレコードを画面側で使いやすい形に整形する
export function toPost(row) {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? '',
    body: row.body ?? '',
    category: row.categories?.name ?? 'お知らせ',
    image: row.cover_image ?? '/mock/post-1.svg',
    date: formatDate(row.published_at)
  };
}

// '2026-11-28' → '2026.11.28'
export function formatDate(value) {
  if (!value) return '';
  return String(value).slice(0, 10).replaceAll('-', '.');
}
