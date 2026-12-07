import { error } from '@sveltejs/kit';
import { supabase, toShop } from '$lib/supabase.js';
import { localeOf } from '$lib/i18n.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着を反映する
export const config = { isr: { expiration: 60 } };

export async function load({ params, url }) {
  const locale = localeOf(url.pathname);
  const { data: row, error: err } = await supabase
    .from('shops')
    .select(
      'slug, name, genre, area, description, body, image, hours, closed, budget, seats, address, name_en, genre_en, area_en, description_en, body_en'
    )
    .eq('slug', params.slug)
    .eq('is_published', true)
    .maybeSingle();

  if (err || !row) {
    throw error(404, locale === 'en' ? 'Shop not found' : 'お店が見つかりませんでした');
  }

  const shop = toShop(row, locale);

  const { data: rel } = await supabase
    .from('shops')
    .select('slug, name, genre, area, description, image, name_en, genre_en, area_en, description_en')
    .eq('is_published', true)
    .neq('slug', params.slug)
    .order('sort_order', { ascending: true })
    .limit(3);

  return { shop, others: (rel ?? []).map((r) => toShop(r, locale)) };
}
