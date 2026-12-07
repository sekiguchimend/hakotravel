import { supabase, toPost } from '$lib/supabase.js';

// ISR: ページごと(?page)にキャッシュし、最大60秒で再生成して新着記事を反映する
export const config = { isr: { expiration: 60, allowQuery: ['page'] } };

const PER_PAGE = 5;

export async function load({ url }) {
  const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10) || 1);
  const from = (page - 1) * PER_PAGE;
  const to = from + PER_PAGE - 1;

  const { data, count, error } = await supabase
    .from('posts')
    .select('slug, title, excerpt, cover_image, published_at, category_label, categories(name)', {
      count: 'exact'
    })
    .eq('is_published', true)
    .order('published_at', { ascending: false })
    .range(from, to);

  if (error) {
    return { posts: [], page: 1, totalPages: 1, total: 0 };
  }

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  return {
    posts: (data ?? []).map(toPost),
    page,
    totalPages,
    total
  };
}
