<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import PostCard from '$lib/components/PostCard.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { page } from '$app/stores';
  import { localeOf, href as lhref, tr } from '$lib/i18n.js';

  let { data } = $props();
  const tag = $derived(data.tag);
  const posts = $derived(data.posts);
  const locale = $derived(localeOf($page.url.pathname));
</script>

<Seo
  title={`#${tag}`}
  description={`「${tag}」に関するHAKO TRAVELの記事一覧。沖縄の観光・グルメ・旅行の情報をお届けします。`}
/>
<PageHeader en="tag" jp={`#${tag}`} image="/hakotravel.com/wp-content/uploads/2024/12/okinawa-5-e1735232962497.jpg" />

<section class="section">
  <div class="container">
    <nav class="crumb" aria-label="breadcrumb">
      <a href={lhref('/', locale)}>{tr(locale, 'crumb.home')}</a> <span>›</span> <a href={lhref('/blog', locale)}>blog</a> <span>›</span> #{tag}
    </nav>
    <SectionHeading en="TAG" jp={`#${tag}`} align="left" />

    {#if posts.length}
      <div class="grid">
        {#each posts as post (post.slug)}
          <PostCard {post} />
        {/each}
      </div>
    {:else}
      <p class="empty">{locale === 'en' ? `#${tag}${tr(locale, 'tag.empty')}` : `「${tag}」${tr(locale, 'tag.empty')}`}</p>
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
