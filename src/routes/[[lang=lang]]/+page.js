import { supabase, toPost, toShop } from '$lib/supabase.js';
import { localeOf } from '$lib/i18n.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着記事を反映する
export const config = { isr: { expiration: 60 } };

export async function load({ url }) {
  const locale = localeOf(url.pathname);
  const [recent, feat, shopRows] = await Promise.all([
    supabase
      .from('posts')
      .select('slug, title, excerpt, cover_image, published_at, category_label, title_en, excerpt_en, category_label_en, categories(name)')
      .eq('is_published', true)
      .eq('is_featured', false)
      .order('published_at', { ascending: false })
      .limit(6),
    supabase
      .from('posts')
      .select('slug, title, cover_image, published_at, category_label, title_en, category_label_en, categories(name)')
      .eq('is_published', true)
      .eq('is_featured', true)
      .order('published_at', { ascending: false })
      .limit(3),
    supabase
      .from('shops')
      .select('slug, name, genre, area, description, image, name_en, genre_en, area_en, description_en')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .limit(8)
  ]);

  const posts = (recent.data ?? []).map((r) => toPost(r, locale));
  const featured = (feat.data ?? []).map((row) => {
    const p = toPost(row, locale);
    return { slug: p.slug, title: p.title, image: p.image, label: p.category };
  });
  const shops = (shopRows.data ?? []).map((r) => toShop(r, locale));

  return { posts, featured, shops };
}
