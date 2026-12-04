import { supabase, toPost } from '$lib/supabase.js';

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
