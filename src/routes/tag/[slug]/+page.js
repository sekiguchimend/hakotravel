import { supabase, toPost } from '$lib/supabase.js';
import { tagPosts } from '$lib/tags.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着記事を反映する
export const config = { isr: { expiration: 60 } };

export async function load({ params }) {
  const tag = params.slug; // SvelteKit が自動でデコード済み
  const slugs = tagPosts[tag] ?? [];

  let posts = [];
  if (slugs.length) {
    const { data } = await supabase
      .from('posts')
      .select('slug, title, excerpt, cover_image, published_at, categories(name)')
      .in('slug', slugs)
      .eq('is_published', true)
      .order('published_at', { ascending: false });
    posts = (data ?? []).map(toPost);
  }

  return { tag, posts };
}
