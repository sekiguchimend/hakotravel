import { error } from '@sveltejs/kit';
import { supabase, toPost } from '$lib/supabase.js';

export async function load({ params }) {
  const { data: row, error: err } = await supabase
    .from('posts')
    .select('slug, title, excerpt, body, cover_image, published_at, category_id, categories(name)')
    .eq('slug', params.slug)
    .eq('is_published', true)
    .maybeSingle();

  if (err || !row) {
    throw error(404, '記事が見つかりませんでした');
  }

  const article = toPost(row);

  // 同じ記事を除いた最新記事を関連記事として取得
  const { data: rel } = await supabase
    .from('posts')
    .select('slug, title, excerpt, cover_image, published_at, categories(name)')
    .eq('is_published', true)
    .neq('slug', params.slug)
    .order('published_at', { ascending: false })
    .limit(3);

  return { article, related: (rel ?? []).map(toPost) };
}
