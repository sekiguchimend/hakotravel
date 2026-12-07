import { supabase, toPost } from '$lib/supabase.js';
import { tagPosts } from '$lib/tags.js';
import { localeOf } from '$lib/i18n.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着記事を反映する
export const config = { isr: { expiration: 60 } };

export async function load({ params, url }) {
  const locale = localeOf(url.pathname);
  const tag = params.slug; // SvelteKit が自動でデコード済み
  const slugs = tagPosts[tag] ?? [];

  let posts = [];
  if (slugs.length) {
    const { data } = await supabase
      .from('posts')
      .select('slug, title, excerpt, cover_image, published_at, category_label, title_en, excerpt_en, category_label_en, categories(name)')
      .in('slug', slugs)
      .eq('is_published', true)
      .order('published_at', { ascending: false });
    posts = (data ?? []).map((r) => toPost(r, locale));
  }

  return { tag, posts };
}
