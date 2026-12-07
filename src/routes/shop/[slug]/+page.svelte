<script>
  import ShopCard from '$lib/components/ShopCard.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { page } from '$app/stores';
  import { resolveBase, absUrl } from '$lib/seo.js';
  import { localeOf, href as lhref, tr } from '$lib/i18n.js';
  let { data } = $props();
  const { shop, others } = data;
  const locale = $derived(localeOf($page.url.pathname));

  const infoLabels =
    locale === 'en'
      ? ['Genre', 'Area', 'Hours', 'Closed', 'Budget', 'Seats', 'Address']
      : ['ジャンル', 'エリア', '営業時間', '定休日', '予算', '席数', '住所'];

  const description = $derived(
    shop.description || `${shop.name}（${shop.area}）｜沖縄のおすすめ店舗情報 HAKO TRAVEL`
  );

  const jsonld = $derived.by(() => {
    const base = resolveBase($page.url.origin);
    const pageUrl = absUrl($page.url.pathname, base);
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: shop.name,
        description,
        image: absUrl(shop.image, base),
        url: pageUrl,
        servesCuisine: shop.genre || undefined,
        priceRange: shop.budget || undefined,
        openingHours: shop.hours || undefined,
        address: shop.address
          ? {
              '@type': 'PostalAddress',
              streetAddress: shop.address,
              addressLocality: shop.area || undefined,
              addressRegion: '沖縄県',
              addressCountry: 'JP'
            }
          : undefined
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/', base) },
          { '@type': 'ListItem', position: 2, name: 'shop introduction', item: absUrl('/shop', base) },
          { '@type': 'ListItem', position: 3, name: shop.name, item: pageUrl }
        ]
      }
    ];
  });

  // DBにある項目だけを店舗情報として表示（未設定の行は出さない）
  const info = $derived(
    [
      [infoLabels[0], shop.genre],
      [infoLabels[1], shop.area],
      [infoLabels[2], shop.hours],
      [infoLabels[3], shop.closed],
      [infoLabels[4], shop.budget],
      [infoLabels[5], shop.seats],
      [infoLabels[6], shop.address]
    ].filter(([, v]) => v)
  );
</script>

<Seo title={shop.name} {description} image={shop.image} type="article" {jsonld} />

<div class="hero">
  <img src={shop.image} alt="" class="bg" />
  <div class="ov"></div>
  <div class="container head">
    <span class="tag">{shop.genre}</span>
    <h1>{shop.name}</h1>
    <p class="area"><Icon name="pin" size={16} /> {shop.area}</p>
  </div>
</div>

<section class="section">
  <div class="container wrap">
    <div class="main">
      <h2 class="label">{tr(locale, 'shop.about')}</h2>
      <p class="desc">{shop.description}</p>
      {#if shop.body}
        <div class="content">{@html shop.body}</div>
      {:else}
        <p>
          {locale === 'en'
            ? 'Made with care using local ingredients, one dish at a time. A relaxed spot to drop by on your trip — come and taste the flavors of Okinawa in person.'
            : '地元の食材にこだわり、一品一品ていねいに仕上げています。旅の途中にふらりと立ち寄っても、ゆっくり過ごせる落ち着いた雰囲気。沖縄ならではの味を、ぜひ現地で味わってみてください。'}
        </p>
        <img src={shop.image} alt="" class="photo" />
      {/if}
      <a class="back" href={lhref('/shop', locale)}><Icon name="arrow" size={18} /> {tr(locale, 'shop.back')}</a>
    </div>

    <aside class="side">
      <h3>{tr(locale, 'shop.info')}</h3>
      <table>
        <tbody>
          {#each info as [k, v]}
            <tr><th>{k}</th><td>{v}</td></tr>
          {/each}
        </tbody>
      </table>
      <a class="btn" href={lhref('/contact', locale)} style="width:100%;justify-content:center;margin-top:18px">
        {tr(locale, 'shop.consult')}
      </a>
    </aside>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <h2 class="rel">{tr(locale, 'shop.others')}</h2>
    <div class="grid">
      {#each others as s}
        <ShopCard shop={s} />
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
  }
  .head h1 {
    margin: 14px 0 10px;
    font-size: clamp(1.7rem, 4.4vw, 2.5rem);
  }
  .area {
    display: flex;
    align-items: center;
    gap: 6px;
    opacity: 0.95;
  }
  .wrap {
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    gap: 44px;
    align-items: start;
  }
  .label {
    font-size: 1.3rem;
    margin-bottom: 18px;
    padding-left: 14px;
    border-left: 4px solid var(--teal);
  }
  .desc {
    font-size: 1.05rem;
    line-height: 2;
    margin-bottom: 18px;
  }
  .main p {
    line-height: 2;
    color: var(--ink-soft);
  }
  .photo {
    width: 100%;
    border-radius: var(--radius);
    margin: 28px 0;
  }
  .content :global(h2) {
    font-size: 1.2rem;
    color: var(--dark);
    margin: 32px 0 14px;
    padding-left: 12px;
    border-left: 3px solid var(--heading);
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
  .content :global(img) {
    width: 100%;
    border-radius: var(--radius);
    margin: 24px 0;
  }
  .back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--teal);
    font-weight: 700;
  }
  .back :global(svg) {
    transform: rotate(180deg);
  }
  .side {
    background: var(--bg-soft);
    border-radius: var(--radius);
    padding: 26px 24px;
  }
  .side h3 {
    margin-bottom: 14px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  th,
  td {
    text-align: left;
    padding: 11px 4px;
    border-bottom: 1px solid var(--line);
    font-size: 0.86rem;
    vertical-align: top;
  }
  th {
    width: 92px;
    color: var(--teal-dark);
    font-weight: 700;
  }
  .rel {
    text-align: center;
    font-size: 1.3rem;
    margin-bottom: 28px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 26px;
  }
  @media (max-width: 900px) {
    .wrap {
      grid-template-columns: 1fr;
    }
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
