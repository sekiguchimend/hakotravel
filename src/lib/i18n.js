// 多言語（日本語=既定 / 英語=/en 配下）のためのヘルパーと UI 文字列辞書。

export const DEFAULT_LOCALE = 'ja';

/** url.pathname からロケールを判定する */
export function localeOf(pathname) {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ja';
}

/** 日本語基準のパス('/'始まり)を、ロケール付きの内部リンクに変換 */
export function href(path, locale) {
  if (locale !== 'en') return path;
  return path === '/' ? '/en' : '/en' + path;
}

/** 現在のパスを反対言語（または指定言語）のパスに変換（言語トグル用） */
export function switchPath(pathname, toLocale) {
  const bare = pathname === '/en' ? '/' : pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
  if (toLocale === 'en') return bare === '/' ? '/en' : '/en' + bare;
  return bare;
}

/** 記事行をロケールに応じた表示用に整形（英語が無ければ日本語にフォールバック） */
export function pickPost(p, locale) {
  if (locale !== 'en') return p;
  return {
    ...p,
    title: p.title_en || p.title,
    excerpt: p.excerpt_en || p.excerpt,
    body: p.body_en || p.body,
    category: p.category_en || p.category
  };
}

// UI 文字列
const dict = {
  ja: {
    'nav.company': '会社紹介',
    'nav.service': 'サービス',
    'nav.shop': 'お店紹介',
    'nav.blog': 'ブログ',
    'nav.whitepaper': 'ホワイトペーパー',
    'nav.contact': 'お問い合わせ',
    'home.recent': '最新記事',
    'home.shops': 'お店紹介',
    'home.featured': 'おすすめ記事',
    'home.viewPosts': '記事一覧を見る',
    'home.viewShops': 'お店一覧を見る',
    'blog.jp': '記事一覧',
    'blog.empty': '記事がまだありません。',
    'blog.toc': '目次',
    'blog.back': '記事一覧へ戻る',
    'blog.related': '関連記事',
    'shop.jp': 'おすすめ店舗',
    'shop.empty': 'お店がまだ登録されていません。',
    'shop.back': 'お店一覧へ戻る',
    'shop.about': 'お店について',
    'shop.info': '店舗情報',
    'shop.others': 'ほかのお店',
    'shop.consult': '掲載について相談する',
    'tag.empty': 'の記事はまだありません。',
    'crumb.home': 'Home',
    'pager.prev': '前のページ',
    'pager.next': '次のページ',
    'lang.toggle': 'English',
    'footer.lead': '新規プロジェクトのご相談、お見積りのご依頼など、まずはお気軽にお問い合わせください。'
  },
  en: {
    'nav.company': 'Company',
    'nav.service': 'Service',
    'nav.shop': 'Shops',
    'nav.blog': 'Blog',
    'nav.whitepaper': 'White Paper',
    'nav.contact': 'Contact',
    'home.recent': 'Recent Posts',
    'home.shops': 'Shop Introduction',
    'home.featured': 'Featured Articles',
    'home.viewPosts': 'View all articles',
    'home.viewShops': 'View all shops',
    'blog.jp': 'Articles',
    'blog.empty': 'No articles yet.',
    'blog.toc': 'Contents',
    'blog.back': 'Back to all articles',
    'blog.related': 'Related articles',
    'shop.jp': 'Recommended shops',
    'shop.empty': 'No shops registered yet.',
    'shop.back': 'Back to all shops',
    'shop.about': 'About this shop',
    'shop.info': 'Shop information',
    'shop.others': 'Other shops',
    'shop.consult': 'Ask about listing',
    'tag.empty': ' — no articles yet.',
    'crumb.home': 'Home',
    'pager.prev': 'Previous page',
    'pager.next': 'Next page',
    'lang.toggle': '日本語',
    'footer.lead':
      'For new project inquiries, estimates and more, please feel free to get in touch.'
  }
};

/** 翻訳取得 */
export function tr(locale, key) {
  const l = locale === 'en' ? 'en' : 'ja';
  return dict[l][key] ?? dict.ja[key] ?? key;
}
