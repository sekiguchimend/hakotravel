<script>
  // 本番 hakotravel.com の記事右サイドバー（PRバナー → RECOMMEND → TAG）を再現する。
  import { prBanners, tagCloud, tagFontPt } from '$lib/blogSidebar.js';
  let { recommended = [] } = $props();
</script>

<aside class="sidebar" aria-label="サイドバー">
  <!-- PR / アフィリエイトバナー -->
  {#each prBanners as b}
    <section class="widget widget--banner">
      {#if b.href}
        <a href={b.href} target="_blank" rel="noopener sponsored">
          <img src={b.img} alt={b.alt} loading="lazy" />
        </a>
      {:else}
        <img src={b.img} alt={b.alt} loading="lazy" />
      {/if}
    </section>
  {/each}

  <!-- RECOMMEND -->
  {#if recommended.length}
    <section class="widget">
      <h3 class="widget-title">RECOMMEND</h3>
      <ul class="rec-list">
        {#each recommended as post}
          <li>
            <a href={`/blog/${post.slug}`} class="rec-item">
              <span class="rec-thumb"><img src={post.image} alt="" loading="lazy" /></span>
              <span class="rec-title">{post.title}</span>
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/if}

  <!-- TAG -->
  <section class="widget">
    <h3 class="widget-title">TAG</h3>
    <p class="tag-cloud">
      {#each tagCloud as [name, count]}
        <a href="/blog" class="tag" style={`font-size:${tagFontPt(count)}pt`}>{name}</a>
      {/each}
    </p>
  </section>
</aside>

<style>
  .sidebar {
    display: flex;
    flex-direction: column;
    gap: 36px;
  }
  .widget {
    margin: 0;
  }
  .widget--banner img {
    width: 100%;
    height: auto;
    border-radius: var(--radius);
    display: block;
  }
  .widget-title {
    font-family: var(--font-en);
    font-size: 1rem;
    letter-spacing: 0.14em;
    color: var(--heading);
    padding-bottom: 12px;
    margin-bottom: 18px;
    border-bottom: 2px solid var(--heading);
  }

  /* RECOMMEND */
  .rec-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .rec-item {
    display: grid;
    grid-template-columns: 96px 1fr;
    gap: 12px;
    align-items: center;
    color: var(--ink);
  }
  .rec-thumb {
    display: block;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 4px;
  }
  .rec-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .rec-title {
    font-size: 0.8rem;
    line-height: 1.6;
    font-weight: 500;
  }
  .rec-item:hover .rec-title {
    color: var(--heading);
  }

  /* TAG クラウド */
  .tag-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 10px;
    margin: 0;
    line-height: 1.6;
  }
  .tag {
    color: var(--ink-soft);
    white-space: nowrap;
  }
  .tag:hover {
    color: var(--heading);
    text-decoration: underline;
  }
</style>
