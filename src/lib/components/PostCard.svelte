<script>
  import { page } from '$app/stores';
  import { localeOf, href as lhref } from '$lib/i18n.js';
  let { post } = $props();
  const url = $derived(lhref(`/blog/${post.slug}`, localeOf($page.url.pathname)));
</script>

<article class="card">
  <a href={url} class="media">
    <img src={post.image} alt={post.title} loading="lazy" />
  </a>
  <div class="body">
    <h3 class="title"><a href={url}>{post.title}</a></h3>
    <div class="meta">
      <time class="date">{post.date}</time>
      {#if post.category}<span class="cat">{post.category}</span>{/if}
    </div>
  </div>
</article>

<style>
  .card {
    display: flex;
    flex-direction: column;
  }
  .media {
    display: block;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: 4px;
  }
  .media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  .card:hover .media img {
    transform: scale(1.04);
  }
  .body {
    padding: 14px 2px 0;
  }
  .title {
    font-size: 0.95rem;
    line-height: 1.7;
    font-weight: 700;
    color: var(--ink);
  }
  .title a:hover {
    color: var(--heading);
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 10px;
  }
  .date {
    font-family: var(--font-en);
    font-size: 0.74rem;
    color: var(--ink-soft);
    letter-spacing: 0.04em;
  }
  .cat {
    font-size: 0.72rem;
    color: var(--heading);
    letter-spacing: 0.04em;
  }
</style>
