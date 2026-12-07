import { error } from '@sveltejs/kit';
import { supabase, toShop } from '$lib/supabase.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着を反映する
export const config = { isr: { expiration: 60 } };

export async function load({ params }) {
  const { data: row, error: err } = await supabase
    .from('shops')
    .select('slug, name, genre, area, description, body, image, hours, closed, budget, seats, address')
    .eq('slug', params.slug)
    .eq('is_published', true)
    .maybeSingle();

  if (err || !row) {
    throw error(404, 'お店が見つかりませんでした');
  }

  const shop = toShop(row);

  const { data: rel } = await supabase
    .from('shops')
    .select('slug, name, genre, area, description, image')
    .eq('is_published', true)
    .neq('slug', params.slug)
    .order('sort_order', { ascending: true })
    .limit(3);

  return { shop, others: (rel ?? []).map(toShop) };
}
