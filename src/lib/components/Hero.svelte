<script>
  // 実サイトと同一構成: 背景動画 ＋ タイトル画像(LOST IN RYUKYU CULTURE) ＋ スクロール
  // 日本語コピー・縦書き・右下キャプションは動画側に含まれているため重ねない。
  const video = '/hakotravel.com/wp-content/uploads/2025/04/hakotravel.mp4';
  // 動画の1フレーム目。読み込み中でも一瞬で絵が出るようにして体感ラグを消す。
  const poster = '/hakotravel.com/wp-content/uploads/2025/04/hakotravel-poster.jpg';
  const titleImg = '/hakotravel.com/wp-content/uploads/2025/06/FV画像_hakotravel様_20250501_PC用FV.png';
</script>

<section class="hero">
  <div class="background-video">
    <video src={video} {poster} autoplay muted loop playsinline preload="auto"></video>
  </div>

  <div class="mv-txt">
    <h1><img src={titleImg} alt="LOST IN RYUKYU CULTURE." /></h1>
  </div>

  <span class="scroll">SCROLL</span>
</section>

<style>
  .hero {
    position: relative;
    height: 100vh;
    min-height: 620px;
    overflow: hidden;
    background: #001029;
  }
  .background-video {
    position: absolute;
    inset: 0;
  }
  .background-video video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .mv-txt {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    z-index: 2;
  }
  .mv-txt h1 {
    margin: 0;
  }
  .mv-txt img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .mv-txt h1 {
    width: 100%;
    height: 100%;
  }

  .scroll {
    position: absolute;
    right: 42px;
    top: 50%;
    writing-mode: vertical-rl;
    font-family: var(--font-en);
    font-size: 0.7rem;
    letter-spacing: 0.3em;
    color: #fff;
    text-shadow: 0 1px 8px rgba(0, 16, 41, 0.7);
    z-index: 2;
  }

  @media (max-width: 720px) {
    .scroll {
      display: none;
    }
  }
</style>
