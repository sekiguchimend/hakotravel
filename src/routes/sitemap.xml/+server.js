import { supabase } from '$lib/supabase.js';
import { tagPosts } from '$lib/tags.js';

// 静的ページ（更新頻度・優先度の目安つき）
const STATIC_ROUTES = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/company', changefreq: 'monthly', priority: '0.7' },
  { path: '/service', changefreq: 'monthly', priority: '0.7' },
  { path: '/shop', changefreq: 'weekly', priority: '0.8' },
  { path: '/blog', changefreq: 'daily', priority: '0.9' },
  { path: '/white-paper', changefreq: 'monthly', priority: '0.5' },
  { path: '/contact', changefreq: 'yearly', priority: '0.5' }
];

function xmlEscape(s) {
  return String(s).replace(/[<>&'"]/g, (c) =>
    ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]
  );
}

function urlEntry(loc, { lastmod, changefreq, priority } = {}) {
  let s = `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n`;
  if (lastmod) s += `    <lastmod>${lastmod}</lastmod>\n`;
  if (changefreq) s += `    <changefreq>${changefreq}</changefreq>\n`;
  if (priority) s += `    <priority>${priority}</priority>\n`;
  s += `  </url>`;
  return s;
}

export async function GET({ url, setHeaders }) {
  const base = url.origin.replace(/\/$/, '');
  const entries = [];

  // 日本語(/path)と英語(/en/path)の両方を登録する
  const enPath = (p) => (p === '/' ? '/en' : '/en' + p);
  const pushBoth = (path, opts) => {
    entries.push(urlEntry(base + path, opts));
    entries.push(urlEntry(base + enPath(path), opts));
  };

  for (const r of STATIC_ROUTES) {
    pushBoth(r.path, { changefreq: r.changefreq, priority: r.priority });
  }

  // ブログ記事（公開のみ）
  const { data: posts } = await supabase
    .from('posts')
    .select('slug, updated_at, published_at')
    .eq('is_published', true)
    .order('published_at', { ascending: false });

  for (const p of posts ?? []) {
    const lastmod = String(p.updated_at ?? p.published_at ?? '').slice(0, 10) || undefined;
    pushBoth(`/blog/${p.slug}`, { lastmod, changefreq: 'weekly', priority: '0.7' });
  }

  // 店舗紹介ページ（公開のみ・DBから取得）
  const { data: shops } = await supabase
    .from('shops')
    .select('slug, updated_at')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  for (const s of shops ?? []) {
    const lastmod = String(s.updated_at ?? '').slice(0, 10) || undefined;
    pushBoth(`/shop/${s.slug}`, { lastmod, changefreq: 'monthly', priority: '0.6' });
  }

  // タグページ（記事が紐づくタグのみ）
  for (const tag of Object.keys(tagPosts)) {
    pushBoth(`/tag/${encodeURIComponent(tag)}`, { changefreq: 'weekly', priority: '0.4' });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`;

  setHeaders({
    'Content-Type': 'application/xml',
    'Cache-Control': 'max-age=0, s-maxage=3600'
  });

  return new Response(body);
}
