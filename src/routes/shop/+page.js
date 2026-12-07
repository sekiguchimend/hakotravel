import { supabase, toShop } from '$lib/supabase.js';

// ISR: ページをキャッシュし、最大60秒ごとに再生成して新着を反映する
export const config = { isr: { expiration: 60 } };

export async function load() {
  const { data, error } = await supabase
    .from('shops')
    .select('slug, name, genre, area, description, image')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    return { shops: [] };
  }
  return { shops: (data ?? []).map(toShop) };
}
