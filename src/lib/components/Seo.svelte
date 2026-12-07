<script>
  // ページ個別の title / description / canonical / OGP / 構造化データ を出力する。
  // サイト共通タグ（favicon・og:locale・og:site_name・twitter:card・Organization/WebSite）は app.html 側。
  import { page } from '$app/stores';
  import { SITE_NAME, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, resolveBase, absUrl } from '$lib/seo.js';
  import { localeOf, switchPath } from '$lib/i18n.js';

  let {
    title = '',
    description = DEFAULT_DESCRIPTION,
    path = null,
    image = DEFAULT_OG_IMAGE,
    type = 'website',
    jsonld = null
  } = $props();

  const base = $derived(resolveBase($page.url.origin));
  const curPath = $derived(path ?? $page.url.pathname);
  const url = $derived(absUrl(curPath, base));
  const ogImage = $derived(absUrl(image, base));
  const fullTitle = $derived(title ? `${title}｜${SITE_NAME}` : SITE_NAME);
  const blocks = $derived(jsonld ? (Array.isArray(jsonld) ? jsonld : [jsonld]) : []);

  // hreflang / og:locale 用
  const locale = $derived(localeOf(curPath));
  const jaUrl = $derived(absUrl(switchPath(curPath, 'ja'), base));
  const enUrl = $derived(absUrl(switchPath(curPath, 'en'), base));
  const ogLocale = $derived(locale === 'en' ? 'en_US' : 'ja_JP');
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <link rel="alternate" hreflang="ja" href={jaUrl} />
  <link rel="alternate" hreflang="en" href={enUrl} />
  <link rel="alternate" hreflang="x-default" href={jaUrl} />
  <meta property="og:locale" content={ogLocale} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:type" content={type} />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />
  {#each blocks as block}
    {@html `<script type="application/ld+json">${JSON.stringify(block)}<\/script>`}
  {/each}
</svelte:head>
