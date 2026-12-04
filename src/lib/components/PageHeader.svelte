<script>
  let { en, jp, image = '/mock/about.svg' } = $props();
</script>

<header class="ph">
  <img src={image} alt="" class="bg" />
  <div class="ov"></div>
  <div class="inner">
    <h1>{en}</h1>
    {#if jp}<span class="jp">{jp}</span>{/if}
  </div>
</header>

<style>
  .ph {
    position: relative;
    color: #fff;
    height: 72vh;
    min-height: 460px;
    display: grid;
    place-items: center;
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
    background: rgba(0, 16, 41, 0.26);
  }
  .inner {
    position: relative;
    text-align: center;
  }
  h1 {
    font-weight: 500;
    text-transform: lowercase;
    font-size: clamp(1.9rem, 4.4vw, 2.8rem);
    letter-spacing: 0.14em;
    text-indent: 0.14em;
  }
  .jp {
    display: none;
  }
</style>
