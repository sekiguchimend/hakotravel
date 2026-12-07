<script>
  // 本番 hakotravel.com の記事右サイドバー（PRバナー → RECOMMEND → TAG）を再現する。
  import { prBanners, tagCloud } from '$lib/blogSidebar.js';
  import { page } from '$app/stores';
  import { localeOf, href as lhref } from '$lib/i18n.js';
  let { recommended = [] } = $props();
  const locale = $derived(localeOf($page.url.pathname));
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
            <a href={lhref(`/blog/${post.slug}`, locale)} class="rec-item">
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
      {#each tagCloud as name}
        <a href={lhref(`/tag/${encodeURIComponent(name)}`, locale)} class="tag-link">{name}</a>
      {/each}
    </p>
  </section>
</aside>

<style>
  /* 本番 xtn2 テーマのサイドバー配色 */
  .sidebar {
    display: flex;
    flex-direction: column;
    gap: 44px;
    position: sticky;
    top: 90px;
  }
  .widget {
    margin: 0;
  }
  .widget--banner {
    overflow: hidden;
    border-radius: var(--radius);
  }
  .widget--banner img {
    width: 100%;
    height: auto;
    display: block;
    transition: transform 0.5s ease;
  }
  .widget--banner a:hover img {
    transform: scale(1.12);
  }

  .widget-title {
    font-family: var(--font-en);
    font-size: 1.05rem;
    letter-spacing: 0.1em;
    color: #214783;
    padding-bottom: 12px;
    margin: 0 0 20px;
    border-bottom: 1px solid #999;
  }

  /* RECOMMEND */
  .rec-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .rec-item {
    display: grid;
    grid-template-columns: 100px 1fr;
    gap: 12px;
    align-items: center;
    color: #1a1a1a;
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
    transition: transform 0.5s ease;
  }
  .rec-item:hover .rec-thumb img {
    transform: scale(1.12);
  }
  .rec-title {
    font-size: 0.82rem;
    line-height: 1.6;
    font-weight: 500;
  }
  .rec-item:hover .rec-title {
    color: #00245c;
  }

  /* TAG クラウド（本番は全タグ 16px 均一・色 #1a1a1a） */
  .tag-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 10px;
    margin: 0;
    line-height: 1.7;
  }
  /* グローバルの .tag（紺ピル）と衝突しないよう別名にする */
  .tag-link {
    font-size: 16px;
    color: #1a1a1a;
    white-space: nowrap;
  }
  .tag-link:hover {
    text-decoration: underline;
  }

  @media (max-width: 900px) {
    .sidebar {
      position: static;
    }
  }
</style>
