<script>
  let { en, jp, align = 'left' } = $props();
</script>

<h2 class="heading" class:center={align === 'center'}>
  <span class="en">{en}</span>
  {#if jp}<span class="jp">/ {jp}</span>{/if}
</h2>

<style>
  .heading {
    display: flex;
    align-items: baseline;
    gap: 14px;
    margin-bottom: 44px;
    font-weight: 400;
  }
  .center {
    justify-content: center;
  }
  .en {
    font-family: var(--font-en);
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--heading);
    font-size: clamp(1.6rem, 3.4vw, 1.9rem);
    line-height: 1.1;
  }
  .jp {
    font-size: 0.82rem;
    letter-spacing: 0.16em;
    color: var(--ink-soft);
  }
</style>
