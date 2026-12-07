import { supabase, toPost } from '$lib/supabase.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着記事を反映する
export const config = { isr: { expiration: 60 } };

export async function load() {
  const { data, error } = await supabase
    .from('posts')
    .select('slug, title, excerpt, cover_image, published_at, categories(name)')
    .eq('is_published', true)
    .order('published_at', { ascending: false });

  if (error) {
    return { posts: [] };
  }

  return { posts: (data ?? []).map(toPost) };
}
