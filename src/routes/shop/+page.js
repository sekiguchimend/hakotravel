import { supabase, toShop } from '$lib/supabase.js';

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
