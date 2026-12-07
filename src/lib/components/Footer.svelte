<script>
  import { page } from '$app/stores';
  import { site, nav, socials } from '$lib/data.js';
  import { localeOf, href as lhref, tr } from '$lib/i18n.js';
  import Icon from './Icon.svelte';

  const footerNav = nav.filter((n) => n.href !== '/white-paper');
  const locale = $derived(localeOf($page.url.pathname));
</script>

<footer class="footer">
  <div class="inner">
    <div class="head">
      <h2 class="en">CONTACT US<span class="line"></span></h2>
      <p class="lead">{tr(locale, 'footer.lead')}</p>
    </div>

    <nav class="fnav" aria-label="footer navigation">
      {#each footerNav as item}
        <a href={lhref(item.href, locale)}>{item.label}</a>
      {/each}
    </nav>

    <div class="divider"></div>

    <div class="bottom">
      <div class="socials">
        {#each socials as s}
          <a href={s.href} aria-label={s.label} class="soc"><Icon name={s.icon} size={16} /></a>
        {/each}
      </div>
      <p class="copy">© All Right Reserved by <span>{site.name}</span></p>
    </div>
  </div>
</footer>

<style>
  .footer {
    background: var(--footer-bg);
    color: var(--footer-ink);
  }
  .inner {
    max-width: var(--maxw);
    margin: 0 auto;
    padding: 96px 40px 48px;
  }
  .head {
    text-align: left;
  }
  .en {
    display: inline-flex;
    align-items: center;
    gap: 22px;
    font-family: var(--font-en);
    font-weight: 300;
    font-size: clamp(1.9rem, 4vw, 2.6rem);
    letter-spacing: 0.14em;
    color: #fff;
  }
  .line {
    width: 60px;
    height: 1px;
    background: rgba(255, 255, 255, 0.7);
  }
  .lead {
    margin: 22px 0 0;
    max-width: 640px;
    font-size: 0.86rem;
    line-height: 2;
    color: var(--footer-ink);
  }

  .fnav {
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
    gap: 64px;
    margin-top: 64px;
  }
  .fnav a {
    font-family: var(--font-en);
    font-size: 0.86rem;
    letter-spacing: 0.12em;
    text-transform: lowercase;
    color: #fff;
    opacity: 0.9;
  }
  .fnav a:hover {
    opacity: 0.6;
  }

  .divider {
    height: 1px;
    background: rgba(255, 255, 255, 0.14);
    margin: 40px 0 26px;
  }
  .bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .socials {
    display: flex;
    gap: 12px;
  }
  .soc {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: #fff;
    color: var(--footer-bg);
  }
  .soc:hover {
    opacity: 0.7;
  }
  .copy {
    font-family: var(--font-en);
    font-size: 0.78rem;
    letter-spacing: 0.06em;
    color: var(--footer-ink);
  }
  .copy span {
    color: #fff;
  }

  @media (max-width: 720px) {
    .inner {
      padding: 64px 20px 36px;
    }
    .fnav {
      gap: 24px 32px;
      margin-top: 48px;
    }
    .bottom {
      flex-direction: column;
      gap: 18px;
    }
  }
</style>
