import { env } from '$env/dynamic/public';

// サイト共通のSEO定数
/** @type {string} */
export const SITE_NAME = 'hakotravel';
/** @type {string} */
export const DEFAULT_DESCRIPTION =
  '沖縄旅行を満喫するための最新観光・グルメガイド「HAKO TRAVEL」。おすすめの観光スポットや失敗しない旅のコツなど、沖縄での滞在がもっと楽しくなる現地耳寄り情報をお届けします。';
/** @type {string} */
export const DEFAULT_OG_IMAGE = '/hakotravel.com/wp-content/uploads/2024/04/logo-1-1.png';

// 公開URLのベース。PUBLIC_SITE_URL があれば優先、なければ実際の配信オリジンを使う
// （= 常に自己参照canonicalになり、どのドメインに載せても正しくなる）。
/**
 * @param {string | undefined | null} origin
 * @returns {string}
 */
export function resolveBase(origin) {
  const b = env.PUBLIC_SITE_URL || origin || 'https://hakotravel.com';
  return b.replace(/\/$/, '');
}

// 相対パスを絶対URLに整える（既に絶対URLならそのまま）
/**
 * @param {string | undefined | null} path
 * @param {string} base
 * @returns {string}
 */
export function absUrl(path, base) {
  if (!path) return base + '/';
  if (/^https?:\/\//.test(path)) return path;
  return base + (path.startsWith('/') ? path : '/' + path);
}
