import { supabase, toPost, toShop } from '$lib/supabase.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着記事を反映する
export const config = { isr: { expiration: 60 } };

export async function load() {
  const [recent, feat, shopRows] = await Promise.all([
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
      .limit(3),
    supabase
      .from('shops')
      .select('slug, name, genre, area, description, image')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .limit(8)
  ]);

  const posts = (recent.data ?? []).map(toPost);
  const featured = (feat.data ?? []).map((row) => {
    const p = toPost(row);
    return { slug: p.slug, title: p.title, image: p.image, label: p.category };
  });
  const shops = (shopRows.data ?? []).map(toShop);

  return { posts, featured, shops };
}
