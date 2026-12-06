<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import ShopCard from '$lib/components/ShopCard.svelte';

  let { data } = $props();
  const shops = $derived(data.shops);
</script>

<svelte:head><title>shop introduction｜hakotravel</title></svelte:head>
<PageHeader en="shop introduction" jp="お店紹介" image="/hakotravel.com/wp-content/uploads/2024/05/IMG_9471.jpeg" />

<section class="section">
  <div class="container">
    <nav class="crumb"><a href="/">Home</a> <span>›</span> shop introduction</nav>
    <SectionHeading en="RECOMMENDED STORES" jp="おすすめ店舗" align="left" />
    {#if shops.length}
      <div class="grid">
        {#each shops as shop (shop.slug)}
          <ShopCard {shop} />
        {/each}
      </div>
    {:else}
      <p class="empty">お店がまだ登録されていません。</p>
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
    grid-template-columns: repeat(4, 1fr);
    gap: 32px 26px;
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
  @media (max-width: 560px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
