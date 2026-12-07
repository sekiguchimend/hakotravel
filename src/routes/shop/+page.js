import { supabase, toShop } from '$lib/supabase.js';
import { localeOf } from '$lib/i18n.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着を反映する
export const config = { isr: { expiration: 60 } };

export async function load({ url }) {
  const locale = localeOf(url.pathname);
  const { data, error } = await supabase
    .from('shops')
    .select('slug, name, genre, area, description, image, name_en, genre_en, area_en, description_en')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    return { shops: [] };
  }
  return { shops: (data ?? []).map((r) => toShop(r, locale)) };
}
