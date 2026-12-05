export function GET({ url, setHeaders }) {
  const base = url.origin.replace(/\/$/, '');
  const body = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${base}/sitemap.xml
`;
  setHeaders({
    'Content-Type': 'text/plain',
    'Cache-Control': 'max-age=0, s-maxage=86400'
  });
  return new Response(body);
}
