// /en 配下のパスを、既存の日本語ルートにマッピングして解決する。
// 例: /en/blog → /blog ルートで処理（url.pathname は /en/blog のまま＝ロケール判定に使える）。
export function reroute({ url }) {
  if (url.pathname === '/en') return '/';
  if (url.pathname.startsWith('/en/')) return url.pathname.slice(3);
}
