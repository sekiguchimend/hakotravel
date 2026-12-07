import { error } from '@sveltejs/kit';
import { supabase, toPost } from '$lib/supabase.js';
import { localeOf } from '$lib/i18n.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着記事を反映する
export const config = { isr: { expiration: 60 } };

export async function load({ params, url }) {
  const locale = localeOf(url.pathname);

  const { data: row, error: err } = await supabase
    .from('posts')
    .select(
      'slug, title, excerpt, body, cover_image, published_at, category_id, category_label, title_en, excerpt_en, body_en, category_label_en, categories(name)'
    )
    .eq('slug', params.slug)
    .eq('is_published', true)
    .maybeSingle();

  if (err || !row) {
    throw error(404, locale === 'en' ? 'Article not found' : '記事が見つかりませんでした');
  }

  const article = toPost(row, locale);

  // 同じ記事を除いた最新記事を関連記事として取得
  const { data: rel } = await supabase
    .from('posts')
    .select(
      'slug, title, excerpt, cover_image, published_at, category_label, title_en, excerpt_en, category_label_en, categories(name)'
    )
    .eq('is_published', true)
    .neq('slug', params.slug)
    .order('published_at', { ascending: false })
    .limit(3);

  // サイドバー RECOMMEND 用の最新記事（本番同様に最大5件）
  const { data: rec } = await supabase
    .from('posts')
    .select('slug, title, cover_image, published_at, title_en, categories(name)')
    .eq('is_published', true)
    .order('published_at', { ascending: false })
    .limit(5);

  return {
    article,
    related: (rel ?? []).map((r) => toPost(r, locale)),
    recommended: (rec ?? []).map((r) => toPost(r, locale))
  };
}
