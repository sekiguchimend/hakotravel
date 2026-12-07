<script>
  import { page } from '$app/stores';
  import { localeOf, href as lhref } from '$lib/i18n.js';
  import Icon from './Icon.svelte';
  let { shop } = $props();
  const url = $derived(lhref(`/shop/${shop.slug}`, localeOf($page.url.pathname)));
</script>

<article class="shop">
  <a href={url} class="media">
    <img src={shop.image} alt={shop.name} loading="lazy" />
    <span class="ov">
      <h3 class="name">{shop.name}</h3>
      <span class="area"><Icon name="pin" size={13} /> {shop.area}</span>
    </span>
  </a>
  <div class="body">
    <p class="desc">{shop.description}</p>
    <span class="genre">{shop.genre}</span>
    <a href={url} class="more">Read More</a>
  </div>
</article>

<style>
  .shop {
    display: flex;
    flex-direction: column;
  }
  .media {
    position: relative;
    display: block;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: 4px;
  }
  .media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  .media::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 16, 41, 0.62), rgba(0, 16, 41, 0.05) 60%);
  }
  .shop:hover .media img {
    transform: scale(1.05);
  }
  .ov {
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 14px;
    z-index: 2;
    color: #fff;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .name {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.4;
    text-shadow: 0 2px 10px rgba(0, 16, 41, 0.5);
  }
  .area {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.76rem;
    opacity: 0.95;
  }
  .body {
    padding: 14px 2px 0;
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .desc {
    font-size: 0.82rem;
    color: var(--ink-soft);
    line-height: 1.9;
  }
  .genre {
    font-size: 0.74rem;
    color: var(--ink-soft);
    letter-spacing: 0.04em;
  }
  .more {
    font-family: var(--font-en);
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    color: var(--heading);
  }
  .more:hover {
    opacity: 0.7;
  }
</style>
