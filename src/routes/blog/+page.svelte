<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import PostCard from '$lib/components/PostCard.svelte';
  import Seo from '$lib/components/Seo.svelte';

  let { data } = $props();
  const posts = $derived(data.posts);

  const cats = $derived(['すべて', ...new Set(posts.map((p) => p.category))]);
  let active = $state('すべて');
  const shown = $derived(active === 'すべて' ? posts : posts.filter((p) => p.category === active));

  // ページネーション
  const perPage = 9;
  let page = $state(1);
  const totalPages = $derived(Math.max(1, Math.ceil(shown.length / perPage)));
  const paged = $derived(shown.slice((page - 1) * perPage, page * perPage));
  const pageNumbers = $derived(Array.from({ length: totalPages }, (_, i) => i + 1));

  function selectCat(c) {
    active = c;
    page = 1;
  }

  function goto(p) {
    page = Math.min(Math.max(1, p), totalPages);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
</script>

<Seo
  title="blog"
  description="沖縄の観光・グルメ・イベント・お役立ち情報をお届けするHAKO TRAVELのブログ記事一覧。現地編集部が厳選した最新の沖縄旅行情報をチェックできます。"
/>
<PageHeader en="blog" jp="ブログ" image="/hakotravel.com/wp-content/uploads/2024/12/okinawa-5-e1735232962497.jpg" />

<section class="section">
  <div class="container">
    <nav class="crumb" aria-label="パンくずリスト"><a href="/">Home</a> <span>›</span> blog</nav>
    <SectionHeading en="BLOG" jp="記事一覧" align="left" />
    <div class="filter">
      {#each cats as c}
        <button class="chip" class:on={active === c} onclick={() => selectCat(c)}>{c}</button>
      {/each}
    </div>
    {#if shown.length}
      <div class="grid">
        {#each paged as post (post.slug)}
          <PostCard {post} />
        {/each}
      </div>

      {#if totalPages > 1}
        <nav class="pager" aria-label="ページ送り">
          <button class="pbtn arrow" onclick={() => goto(page - 1)} disabled={page === 1} aria-label="前のページ">‹</button>
          {#each pageNumbers as n}
            <button class="pbtn" class:on={n === page} onclick={() => goto(n)} aria-current={n === page ? 'page' : undefined}>{n}</button>
          {/each}
          <button class="pbtn arrow" onclick={() => goto(page + 1)} disabled={page === totalPages} aria-label="次のページ">›</button>
        </nav>
      {/if}
    {:else}
      <p class="empty">記事がまだありません。</p>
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
  .filter {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 40px;
  }
  .chip {
    border: 1px solid var(--line);
    background: transparent;
    padding: 8px 20px;
    border-radius: 999px;
    cursor: pointer;
    font-family: inherit;
    font-size: 0.84rem;
    color: var(--ink-soft);
    transition: all 0.2s ease;
  }
  .chip.on,
  .chip:hover {
    background: var(--heading);
    color: #fff;
    border-color: var(--heading);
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
  }
  .pbtn {
    min-width: 40px;
    height: 40px;
    padding: 0 12px;
    border: 1px solid var(--line);
    background: transparent;
    color: var(--ink-soft);
    border-radius: 6px;
    cursor: pointer;
    font-family: var(--font-en);
    font-size: 0.9rem;
    transition: all 0.2s ease;
  }
  .pbtn:hover:not(:disabled) {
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
  .pbtn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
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
