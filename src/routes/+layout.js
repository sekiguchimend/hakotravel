import { localeOf } from '$lib/i18n.js';

// URL から判定したロケールを全ページ・レイアウトに供給する。
export function load({ url }) {
  return { locale: localeOf(url.pathname) };
}
