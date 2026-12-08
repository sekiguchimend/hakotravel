<script>
  import { page } from '$app/stores';
  import { nav } from '$lib/data.js';
  import { localeOf, href as lhref, switchPath, tr } from '$lib/i18n.js';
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

  const locale = $derived(localeOf($page.url.pathname));
  // 言語を除いた日本語基準パス（ヒーロー判定・アクティブ判定に使う）
  const barePath = $derived(switchPath($page.url.pathname, 'ja'));
  // 言語トグルの遷移先（反対言語の同じページ）
  // 言語スイッチャー（JA / EN）の遷移先
  const jaPath = $derived(switchPath($page.url.pathname, 'ja'));
  const enPath = $derived(switchPath($page.url.pathname, 'en'));

  // 写真ヒーローを持つページ（その上では白抜き＋下部ナビ、スクロールで砂色固定の上部ナビに）
  const PHOTO_HERO = ['/', '/company', '/service', '/shop'];
  let onHero = $derived(PHOTO_HERO.includes(barePath) && !scrolled);
</script>

<header class="header" class:solid={!onHero} class:at-bottom={onHero} class:open>
  <div class="bar">
    <a class="logo" href={lhref('/', locale)} aria-label="hakotravel home">
      <img src="/logo-wave.svg" alt="hakotravel" width="150" height="30" />
    </a>

    <nav class="nav" aria-label="main navigation">
      {#each nav as item}
        <a href={lhref(item.href, locale)} class="nav-link" class:active={barePath === item.href}>
          {item.label}
        </a>
      {/each}
      <span class="lang-switch" role="group" aria-label="language">
        <a href={jaPath} class="lang-opt" class:on={locale !== 'en'} data-sveltekit-reload>JA</a>
        <a href={enPath} class="lang-opt" class:on={locale === 'en'} data-sveltekit-reload>EN</a>
      </span>
    </nav>

    <button class="burger" aria-label="menu" onclick={() => (open = !open)}>
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div class="drawer" onclick={() => (open = false)}>
    <nav class="drawer-nav" aria-label="navigation">
      {#each nav as item}
        <a href={lhref(item.href, locale)} class="drawer-link">
          <span class="d-en">{item.label}</span>
          {#if locale !== 'en'}<span class="d-jp">{item.sub}</span>{/if}
        </a>
      {/each}
      <div class="drawer-lang">
        <a href={jaPath} class="lang-opt" class:on={locale !== 'en'} data-sveltekit-reload>日本語</a>
        <a href={enPath} class="lang-opt" class:on={locale === 'en'} data-sveltekit-reload>English</a>
      </div>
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
    gap: 26px;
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

  /* 言語スイッチャー（JA / EN） */
  .lang-switch {
    display: inline-flex;
    align-items: stretch;
    border: 1px solid currentColor;
    border-radius: 999px;
    overflow: hidden;
    font-family: var(--font-en);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    line-height: 1;
  }
  .lang-switch .lang-opt {
    padding: 6px 11px;
    color: currentColor;
    transition: background 0.2s ease, color 0.2s ease, opacity 0.2s ease;
  }
  /* 現在の言語だけ背景で強調 */
  .lang-switch .lang-opt.on {
    background: currentColor;
  }
  /* 切り替え先（非アクティブ）は「透明」ではなく少し薄く表示（hoverで戻る） */
  .lang-switch .lang-opt:not(.on) {
    opacity: 0.55;
  }
  .lang-switch .lang-opt:not(.on):hover {
    opacity: 1;
  }
  /* 現在言語はヘッダー背景色で文字を抜く */
  .header.solid .lang-switch .lang-opt.on {
    color: var(--sand);
  }
  .header.at-bottom .lang-switch .lang-opt.on {
    color: #001029;
  }

  /* モバイルドロワーの言語スイッチ */
  .drawer-lang {
    display: flex;
    gap: 10px;
    padding: 18px 32px 4px;
  }
  .drawer-lang .lang-opt {
    flex: 1;
    text-align: center;
    padding: 12px 0;
    border: 1px solid var(--line);
    border-radius: 6px;
    font-family: var(--font-en);
    font-size: 0.9rem;
    letter-spacing: 0.06em;
    color: var(--navy);
  }
  .drawer-lang .lang-opt.on {
    background: var(--navy);
    color: #fff;
    border-color: var(--navy);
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
