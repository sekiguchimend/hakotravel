import { supabase, toPost } from '$lib/supabase.js';

export async function load() {
  const [recent, feat] = await Promise.all([
    supabase
      .from('posts')
      .select('slug, title, excerpt, cover_image, published_at, categories(name)')
      .eq('is_published', true)
      .eq('is_featured', false)
      .order('published_at', { ascending: false })
      .limit(6),
    supabase
      .from('posts')
      .select('slug, title, cover_image, published_at, categories(name)')
      .eq('is_published', true)
      .eq('is_featured', true)
      .order('published_at', { ascending: false })
      .limit(3)
  ]);

  const posts = (recent.data ?? []).map(toPost);
  const featured = (feat.data ?? []).map((row) => {
    const p = toPost(row);
    return { slug: p.slug, title: p.title, image: p.image, label: p.category };
  });

  return { posts, featured };
}
