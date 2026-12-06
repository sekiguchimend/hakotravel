<script>
  import PostCard from '$lib/components/PostCard.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { page } from '$app/stores';
  import { resolveBase, absUrl } from '$lib/seo.js';
  let { data } = $props();
  const { article, related } = data;

  // 本文(HTML)の h2/h3 に id を付与し、目次(TOC)を生成する
  const processed = $derived(buildToc(article.body));

  function buildToc(html) {
    if (!html) return { html: '', toc: [] };
    const toc = [];
    let i = 0;
    const out = html.replace(/<(h2|h3)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (_m, tag, attrs, inner) => {
      i++;
      const existing = attrs.match(/\bid=["']([^"']+)["']/);
      const id = existing ? existing[1] : `toc-${i}`;
      const text = inner.replace(/<[^>]+>/g, '').trim();
      toc.push({ id, text, level: tag.toLowerCase() === 'h2' ? 2 : 3 });
      const newAttrs = existing ? attrs : `${attrs} id="${id}"`;
      return `<${tag}${newAttrs}>${inner}</${tag}>`;
    });
    return { html: out, toc };
  }

  const description = $derived(article.excerpt || `${article.title}｜沖縄の観光・グルメ情報メディア HAKO TRAVEL`);

  const jsonld = $derived.by(() => {
    const base = resolveBase($page.url.origin);
    const pageUrl = absUrl($page.url.pathname, base);
    const iso = String(article.date || '').replaceAll('.', '-');
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description,
        image: absUrl(article.image, base),
        datePublished: iso || undefined,
        dateModified: iso || undefined,
        author: { '@type': 'Organization', name: 'hakotravel' },
        publisher: {
          '@type': 'Organization',
          name: 'hakotravel',
          logo: {
            '@type': 'ImageObject',
            url: absUrl('/hakotravel.com/wp-content/uploads/2024/04/logo-1-1.png', base)
          }
        },
        mainEntityOfPage: pageUrl,
        articleSection: article.category || undefined
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/', base) },
          { '@type': 'ListItem', position: 2, name: 'blog', item: absUrl('/blog', base) },
          { '@type': 'ListItem', position: 3, name: article.title, item: pageUrl }
        ]
      }
    ];
  });
</script>

<Seo title={article.title} {description} image={article.image} type="article" {jsonld} />

<article class="post">
  <div class="hero">
    <img src={article.image} alt="" class="bg" />
    <div class="ov"></div>
    <div class="container head">
      <span class="tag">{article.category}</span>
      <h1>{article.title}</h1>
      <time>{article.date}</time>
    </div>
  </div>

  <div class="container body">
    <nav class="crumb" aria-label="パンくずリスト">
      <a href="/">Home</a><span class="sep">›</span><a href="/blog">blog</a><span class="sep">›</span><span class="cur">{article.category}</span>
    </nav>

    {#if processed.toc.length >= 2}
      <nav class="toc" aria-label="目次">
        <p class="toc-head">目次</p>
        <ul class="toc-list">
          {#each processed.toc as t}
            <li class={t.level === 2 ? 'top' : 'sub'}><a href={`#${t.id}`}>{t.text}</a></li>
          {/each}
        </ul>
      </nav>
    {/if}

    {#if article.body}
      <div class="content">{@html processed.html}</div>
    {:else}
      <p class="lead">{article.excerpt || '沖縄の魅力を現地編集部がお届けします。'}</p>
    {/if}

    <a class="back" href="/blog"><Icon name="arrow" size={18} /> 記事一覧へ戻る</a>
  </div>
</article>

<section class="section section--soft">
  <div class="container">
    <h2 class="rel-title">関連記事</h2>
    <div class="grid">
      {#each related as post}
        <PostCard {post} />
      {/each}
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    color: #fff;
    padding: 96px 0 72px;
    overflow: hidden;
  }
  .bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .ov {
    position: absolute;
    inset: 0;
    background: rgba(0, 16, 41, 0.55);
  }
  .head {
    position: relative;
    max-width: 820px;
  }
  .head h1 {
    margin: 16px 0 14px;
    font-size: clamp(1.6rem, 4.2vw, 2.4rem);
    line-height: 1.5;
  }
  .head time {
    font-family: var(--font-en);
    opacity: 0.9;
  }
  .body {
    max-width: 760px;
    padding-top: 56px;
    padding-bottom: 72px;
  }

  /* パンくず */
  .crumb {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    color: var(--ink-soft);
    margin-bottom: 30px;
  }
  .crumb a:hover {
    color: var(--heading);
  }
  .crumb .sep {
    color: var(--line);
  }
  .crumb .cur {
    color: var(--ink);
  }

  /* 目次 (TOC) */
  .toc {
    background: var(--bg-soft);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 22px 28px;
    margin: 0 0 44px;
  }
  .toc-head {
    margin: 0 0 12px;
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--dark);
    letter-spacing: 0.04em;
  }
  .toc-list {
    list-style: none;
    counter-reset: toc;
    margin: 0;
    padding: 0;
    line-height: 1.95;
    font-size: 0.92rem;
  }
  .toc-list a {
    color: var(--teal-dark);
  }
  .toc-list a:hover {
    text-decoration: underline;
  }
  .toc-list li.top {
    counter-increment: toc;
  }
  .toc-list li.top > a::before {
    content: counter(toc) '. ';
    font-family: var(--font-en);
    color: var(--teal);
  }
  .toc-list li.sub {
    padding-left: 1.6em;
    font-size: 0.88rem;
  }
  .toc-list li.sub > a::before {
    content: '−';
    margin-right: 8px;
    color: var(--ink-soft);
  }
  .lead,
  .content :global(.lead) {
    font-size: 1.1rem;
    line-height: 2;
    color: var(--ink);
    margin-bottom: 36px;
  }
  .content :global(h2) {
    font-size: 1.35rem;
    margin: 48px 0 16px;
    padding: 6px 0 6px 14px;
    border-left: 4px solid var(--teal);
    scroll-margin-top: 96px;
    line-height: 1.5;
  }
  .content :global(h3) {
    font-size: 1.12rem;
    font-weight: 700;
    color: var(--dark);
    margin: 32px 0 12px;
    padding-left: 12px;
    border-left: 3px solid var(--teal-dark);
    scroll-margin-top: 96px;
    line-height: 1.5;
  }
  .content :global(p) {
    line-height: 2;
    color: var(--ink-soft);
    margin-bottom: 16px;
  }
  .content :global(ul) {
    color: var(--ink-soft);
    line-height: 2;
    padding-left: 22px;
    margin-bottom: 16px;
  }
  .content :global(li) {
    margin-bottom: 6px;
  }
  .content :global(strong) {
    color: var(--ink);
  }
  .content :global(img) {
    width: 100%;
    border-radius: var(--radius);
    margin: 28px 0;
  }
  .back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 40px;
    color: var(--teal);
    font-weight: 700;
  }
  .back :global(svg) {
    transform: rotate(180deg);
  }
  .rel-title {
    font-size: 1.3rem;
    margin-bottom: 28px;
    text-align: center;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }
  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
