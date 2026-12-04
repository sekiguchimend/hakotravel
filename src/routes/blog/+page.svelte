<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import PostCard from '$lib/components/PostCard.svelte';

  let { data } = $props();
  const posts = data.posts;

  const cats = ['すべて', ...new Set(posts.map((p) => p.category))];
  let active = $state('すべて');
  const shown = $derived(active === 'すべて' ? posts : posts.filter((p) => p.category === active));
</script>

<svelte:head><title>Blog｜hakotravel</title></svelte:head>
<PageHeader en="Blog" jp="記事一覧" />

<section class="section">
  <div class="container">
    <div class="filter">
      {#each cats as c}
        <button class="chip" class:on={active === c} onclick={() => (active = c)}>{c}</button>
      {/each}
    </div>
    {#if shown.length}
      <div class="grid">
        {#each shown as post (post.slug)}
          <PostCard {post} />
        {/each}
      </div>
    {:else}
      <p class="empty">記事がまだありません。</p>
    {/if}
  </div>
</section>

<style>
  .filter {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    margin-bottom: 44px;
  }
  .chip {
    border: 1px solid var(--line);
    background: transparent;
    padding: 8px 20px;
    border-radius: 999px;
    cursor: pointer;
    font-family: inherit;
    font-size: 0.86rem;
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
    gap: 28px;
  }
  .empty {
    text-align: center;
    color: var(--ink-soft);
    padding: 40px 0;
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
