<script>
  import Hero from '$lib/components/Hero.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import PostCard from '$lib/components/PostCard.svelte';
  import ShopCard from '$lib/components/ShopCard.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { featured } from '$lib/data.js';
  import { page } from '$app/stores';
  import { localeOf, href as lhref, tr } from '$lib/i18n.js';

  let { data } = $props();
  const { posts, shops } = data;
  const locale = $derived(localeOf($page.url.pathname));
  const jpSub = (key) => (locale === 'en' ? '' : tr(locale, key));
</script>

<Seo path={locale === 'en' ? '/en' : '/'} />

<Hero />

<!-- RECENT POSTS -->
<section class="section">
  <div class="container">
    <SectionHeading en="RECENT POSTS" jp={jpSub('home.recent')} />
    <div class="grid posts">
      {#each posts as post}
        <PostCard {post} />
      {/each}
    </div>
    <div class="more">
      <a class="btn btn--ghost" href={lhref('/blog', locale)}>{tr(locale, 'home.viewPosts')} <Icon name="arrow" size={18} /></a>
    </div>
  </div>
</section>

<!-- BANNER NAV GRID -->
<section class="banners">
  {#each [
    { href: '/company', jp: '会社紹介', en: 'COMPANY', img: '/hakotravel.com/wp-content/uploads/2024/12/okinawa-6-e1735232945899.jpg' },
    { href: '/service', jp: 'サービス', en: 'SERVICE', img: '/hakotravel.com/wp-content/uploads/2024/12/okinawa-5-e1735232962497.jpg' },
    { href: '/shop', jp: 'おすすめ店舗', en: 'SHOP', img: '/hakotravel.com/wp-content/uploads/2024/12/okinawa-1-e1735232169635.jpg' },
    { href: '/contact', jp: 'お問い合わせ', en: 'CONTACT', img: '/hakotravel.com/wp-content/uploads/2024/12/okinawa-7-e1735232925681.jpg' }
  ] as b}
    <a class="banner" href={lhref(b.href, locale)}>
      <img src={b.img} alt="" />
      <span class="banner-in">
        {#if locale !== 'en'}<span class="banner-jp">{b.jp}</span>{/if}
        <span class="banner-en">{b.en}</span>
      </span>
    </a>
  {/each}
</section>

<!-- SHOP INTRODUCTION -->
<section class="section section--soft">
  <div class="container">
    <SectionHeading en="SHOP INTRODUCTION" jp={jpSub('home.shops')} />
    <div class="grid shops">
      {#each shops as shop}
        <ShopCard {shop} />
      {/each}
    </div>
    <div class="more">
      <a class="btn btn--ghost" href={lhref('/shop', locale)}>{tr(locale, 'home.viewShops')} <Icon name="arrow" size={18} /></a>
    </div>
  </div>
</section>

<!-- FEATURED ARTICLES -->
<section class="section">
  <div class="container">
    <SectionHeading en="FEATURED ARTICLES" jp={jpSub('home.featured')} />
    <div class="grid featured">
      {#each featured as f}
        <a class="feature" href={lhref(`/blog/${f.slug}`, locale)}>
          <img src={f.image} alt={f.title} loading="lazy" />
          <div class="feature-overlay"></div>
          <div class="feature-body">
            <span class="tag">{f.label}</span>
            <h3>{f.title}</h3>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  .grid {
    display: grid;
    gap: 36px 28px;
  }
  .posts {
    grid-template-columns: repeat(2, 1fr);
  }
  .shops {
    grid-template-columns: repeat(4, 1fr);
  }
  .featured {
    grid-template-columns: repeat(3, 1fr);
  }
  .more {
    text-align: center;
    margin-top: 48px;
  }

  /* COMPANY/SERVICE/SHOP/CONTACT バナーグリッド */
  .banners {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
  }
  .banner {
    position: relative;
    display: block;
    aspect-ratio: 2.4 / 1;
    overflow: hidden;
  }
  .banner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }
  .banner::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 16, 41, 0.42);
    transition: background 0.3s ease;
  }
  .banner:hover img {
    transform: scale(1.05);
  }
  .banner:hover::after {
    background: rgba(0, 16, 41, 0.3);
  }
  .banner-in {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    color: #fff;
  }
  .banner-jp {
    font-size: 1.1rem;
    letter-spacing: 0.1em;
  }
  .banner-en {
    font-family: var(--font-en);
    font-size: 0.72rem;
    letter-spacing: 0.22em;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, 0.7);
  }

  .feature {
    position: relative;
    border-radius: var(--radius);
    overflow: hidden;
    aspect-ratio: 3 / 4;
    display: block;
  }
  .feature img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  .feature:hover img {
    transform: scale(1.07);
  }
  .feature-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 16, 41, 0.85) 0%, rgba(0, 16, 41, 0) 58%);
  }
  .feature-body {
    position: absolute;
    left: 0;
    bottom: 0;
    padding: 24px;
    color: #fff;
  }
  .feature-body h3 {
    margin-top: 12px;
    font-size: 1.15rem;
    line-height: 1.5;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  }

  @media (max-width: 1000px) {
    .posts,
    .featured {
      grid-template-columns: repeat(2, 1fr);
    }
    .shops {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @media (max-width: 620px) {
    .posts,
    .shops,
    .featured {
      grid-template-columns: 1fr;
    }
  }
</style>
