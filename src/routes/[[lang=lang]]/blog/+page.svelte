<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import PostCard from '$lib/components/PostCard.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { page as pageStore } from '$app/stores';
  import { localeOf, href as lhref, tr } from '$lib/i18n.js';

  let { data } = $props();
  const posts = $derived(data.posts);
  const page = $derived(data.page);
  const totalPages = $derived(data.totalPages);
  const locale = $derived(localeOf($pageStore.url.pathname));

  // 表示するページ番号（多すぎる場合は現在ページ周辺に省略）
  const pageNumbers = $derived(
    Array.from({ length: totalPages }, (_, i) => i + 1).filter(
      (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 2
    )
  );

  function href(n) {
    const base = lhref('/blog', locale);
    return n <= 1 ? base : `${base}?page=${n}`;
  }
</script>

<Seo
  title="blog"
  description={locale === 'en'
    ? 'HAKO TRAVEL blog — the latest sightseeing, gourmet and travel tips for Okinawa, curated by our local editorial team.'
    : '沖縄の観光・グルメ・イベント・お役立ち情報をお届けするHAKO TRAVELのブログ記事一覧。現地編集部が厳選した最新の沖縄旅行情報をチェックできます。'}
/>
<PageHeader en="blog" jp={locale === 'en' ? '' : 'ブログ'} image="/hakotravel.com/wp-content/uploads/2024/12/okinawa-5-e1735232962497.jpg" />

<section class="section">
  <div class="container">
    <nav class="crumb" aria-label="breadcrumb"><a href={lhref('/', locale)}>{tr(locale, 'crumb.home')}</a> <span>›</span> blog</nav>
    <SectionHeading en="BLOG" jp={locale === 'en' ? '' : tr(locale, 'blog.jp')} align="left" />

    {#if posts.length}
      <div class="grid">
        {#each posts as post (post.slug)}
          <PostCard {post} />
        {/each}
      </div>

      {#if totalPages > 1}
        <nav class="pager" aria-label="pagination">
          {#if page > 1}
            <a class="pbtn arrow" href={href(page - 1)} aria-label={tr(locale, 'pager.prev')} data-sveltekit-noscroll>‹</a>
          {:else}
            <span class="pbtn arrow disabled" aria-hidden="true">‹</span>
          {/if}

          {#each pageNumbers as n, i}
            {#if i > 0 && n - pageNumbers[i - 1] > 1}
              <span class="dots">…</span>
            {/if}
            {#if n === page}
              <span class="pbtn on" aria-current="page">{n}</span>
            {:else}
              <a class="pbtn" href={href(n)}>{n}</a>
            {/if}
          {/each}

          {#if page < totalPages}
            <a class="pbtn arrow" href={href(page + 1)} aria-label={tr(locale, 'pager.next')} data-sveltekit-noscroll>›</a>
          {:else}
            <span class="pbtn arrow disabled" aria-hidden="true">›</span>
          {/if}
        </nav>
      {/if}
    {:else}
      <p class="empty">{tr(locale, 'blog.empty')}</p>
    {/if}
  </div>
</section>

<style>
  .crumb {
    font-size: 0.76rem;
    color: var(--ink-soft);
    margin-bottom: 20px;
  }
  .crumb a:hover {
    color: var(--heading);
  }
  .crumb span {
    margin: 0 6px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 36px 28px;
  }
  .empty {
    text-align: center;
    color: var(--ink-soft);
    padding: 40px 0;
  }
  .pager {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-top: 56px;
    flex-wrap: wrap;
  }
  .pbtn {
    min-width: 40px;
    height: 40px;
    padding: 0 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--line);
    background: transparent;
    color: var(--ink-soft);
    border-radius: 6px;
    font-family: var(--font-en);
    font-size: 0.9rem;
    transition: all 0.2s ease;
  }
  a.pbtn:hover {
    border-color: var(--heading);
    color: var(--heading);
  }
  .pbtn.on {
    background: var(--heading);
    border-color: var(--heading);
    color: #fff;
  }
  .pbtn.arrow {
    font-size: 1.1rem;
  }
  .pbtn.disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .dots {
    color: var(--ink-soft);
    padding: 0 2px;
  }
  @media (max-width: 1000px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @media (max-width: 620px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
