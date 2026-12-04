<script>
  import { page } from '$app/stores';
  import { nav } from '$lib/data.js';
  import Icon from './Icon.svelte';

  let open = $state(false);
  let scrolled = $state(false);

  function onScroll() {
    scrolled = window.scrollY > 40;
  }

  $effect(() => {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  // 写真ヒーローを持つページ（その上では白抜き＋下部ナビ、スクロールで砂色固定の上部ナビに）
  const PHOTO_HERO = ['/', '/company', '/service', '/shop'];
  let onHero = $derived(PHOTO_HERO.includes($page.url.pathname) && !scrolled);
</script>

<svelte:head>
  <title>hakotravel｜沖縄の観光・グルメ・くらし情報メディア</title>
</svelte:head>

<header class="header" class:solid={!onHero} class:at-bottom={onHero} class:open>
  <div class="bar">
    <a class="logo" href="/" aria-label="hakotravel ホーム">
      <img src="/logo-wave.svg" alt="hakotravel" width="150" height="30" />
    </a>

    <nav class="nav" aria-label="メインナビゲーション">
      {#each nav as item}
        <a href={item.href} class="nav-link" class:active={$page.url.pathname === item.href}>
          {item.label}
        </a>
      {/each}
    </nav>

    <button class="burger" aria-label="メニュー" onclick={() => (open = !open)}>
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div class="drawer" onclick={() => (open = false)}>
    <nav class="drawer-nav" aria-label="モバイルナビゲーション">
      {#each nav as item}
        <a href={item.href} class="drawer-link">
          <span class="d-en">{item.label}</span>
          <span class="d-jp">{item.sub}</span>
        </a>
      {/each}
    </nav>
  </div>
{/if}

<style>
  .header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    transition: background 0.3s ease, box-shadow 0.3s ease;
    color: #fff;
  }
  /* 写真ヘッダー上では下部に配置（スクロールで上部の砂色バーに切り替え） */
  .header.at-bottom {
    top: auto;
    bottom: 0;
  }
  .header.solid {
    background: var(--sand);
    box-shadow: 0 1px 0 rgba(0, 16, 41, 0.08);
    color: var(--dark);
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 24px;
    height: 74px;
    padding: 0 40px;
  }
  .logo img {
    display: block;
    height: 26px;
    width: auto;
  }
  .nav {
    display: flex;
    gap: 34px;
    margin-left: auto;
    align-items: center;
  }
  .nav-link {
    font-family: var(--font-en);
    font-weight: 400;
    font-size: 0.82rem;
    letter-spacing: 0.14em;
    text-transform: lowercase;
    position: relative;
    padding: 4px 0;
    opacity: 0.92;
  }
  .nav-link::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -2px;
    width: 0;
    height: 1px;
    background: currentColor;
    transition: width 0.3s ease;
  }
  .nav-link:hover,
  .nav-link.active {
    opacity: 1;
  }
  .nav-link:hover::after,
  .nav-link.active::after {
    width: 100%;
  }

  .burger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    margin-left: auto;
    padding: 6px;
  }
  .burger span {
    width: 26px;
    height: 2px;
    background: currentColor;
    display: block;
  }

  .drawer {
    position: fixed;
    inset: 74px 0 0;
    z-index: 49;
    background: rgba(0, 16, 41, 0.4);
    backdrop-filter: blur(2px);
  }
  .drawer-nav {
    background: #fff;
    padding: 8px 0 24px;
    display: flex;
    flex-direction: column;
    box-shadow: var(--shadow);
  }
  .drawer-link {
    padding: 16px 32px;
    border-bottom: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 3px;
    color: var(--navy);
  }
  .d-en {
    font-family: var(--font-en);
    font-size: 1rem;
    letter-spacing: 0.1em;
    text-transform: lowercase;
  }
  .d-jp {
    font-size: 0.72rem;
    color: var(--ink-soft);
  }

  @media (max-width: 920px) {
    .bar {
      padding: 0 20px;
    }
    .nav {
      display: none;
    }
    .burger {
      display: flex;
    }
  }
</style>
