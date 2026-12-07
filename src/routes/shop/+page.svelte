<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import ShopCard from '$lib/components/ShopCard.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { page } from '$app/stores';
  import { localeOf, href as lhref, tr } from '$lib/i18n.js';

  let { data } = $props();
  const shops = $derived(data.shops);
  const locale = $derived(localeOf($page.url.pathname));
</script>

<Seo
  title="shop introduction"
  description="沖縄・那覇を中心としたおすすめ店舗紹介。沖縄そば・カフェ・焼肉・せんべろなど、現地編集部が実際に訪れた厳選グルメスポットをご案内します。"
/>
<PageHeader en="shop introduction" jp={locale === 'en' ? '' : 'お店紹介'} image="/hakotravel.com/wp-content/uploads/2024/05/IMG_9471.jpeg" />

<section class="section">
  <div class="container">
    <nav class="crumb" aria-label="breadcrumb"><a href={lhref('/', locale)}>{tr(locale, 'crumb.home')}</a> <span>›</span> shop introduction</nav>
    <SectionHeading en="RECOMMENDED STORES" jp={locale === 'en' ? '' : tr(locale, 'shop.jp')} align="left" />
    {#if shops.length}
      <div class="grid">
        {#each shops as shop (shop.slug)}
          <ShopCard {shop} />
        {/each}
      </div>
    {:else}
      <p class="empty">{tr(locale, 'shop.empty')}</p>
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
