<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { page } from '$app/stores';
  import { localeOf, href as lhref, tr } from '$lib/i18n.js';

  const U = '/hakotravel.com/wp-content/uploads/';
  const locale = $derived(localeOf($page.url.pathname));
  const en = $derived(locale === 'en');

  const sidenav = [
    ['vision', 'VISION'],
    ['mission', 'MISSION'],
    ['value', 'VALUE'],
    ['company', 'COMPANY'],
    ['member', 'MEMBER'],
    ['history', 'HISTORY'],
    ['access', 'ACCESS']
  ];

  const valuesJa = [
    { no: '01', title: '伝統', text: '沖縄に息づく悠久の伝統と文化を、現代の感性で磨き上げ、観光客の心に深く響く体験として発信します。' },
    { no: '02', title: '文化', text: '「本物」との出会いを通じて地域への深い共感を育み、文化を未来へ繋ぐ観光を創造します。' },
    { no: '03', title: '自然', text: '自然との共生を学び、深い癒しを得ることで、未来へ繋ぐ観光を創造します。' },
    { no: '04', title: '調和', text: '沖縄の土地と人々、そして文化が紡ぎ出す「調和の美学」に光を当て、その真髄を伝える架け橋となります。' },
    { no: '05', title: '交流', text: '地域の人々との直接的な交流を通じて、沖縄の真の魅力を感じてもらい、持続可能な未来を創造します。' },
    { no: '06', title: '還元', text: '皆様の温かい想いと行動が、沖縄の自然保護や文化財の保全、地域住民の生活向上へと「還元」されるよう、透明性の高い仕組みを提供。' }
  ];
  const valuesEn = [
    { no: '01', title: 'Tradition', text: "We refine Okinawa's timeless traditions and culture with a modern sensibility and share them as experiences that resonate deeply with travelers." },
    { no: '02', title: 'Culture', text: "Through encounters with the real thing, we nurture deep empathy for the region and create tourism that carries culture into the future." },
    { no: '03', title: 'Nature', text: 'By learning to live in harmony with nature and finding deep healing, we create tourism that connects to the future.' },
    { no: '04', title: 'Harmony', text: "We shine a light on the aesthetics of harmony woven by Okinawa's land, people and culture, and become a bridge that conveys its essence." },
    { no: '05', title: 'Exchange', text: "Through direct exchange with local people, we help visitors feel Okinawa's true appeal and create a sustainable future." },
    { no: '06', title: 'Giving back', text: "We provide a highly transparent system so your warm feelings and actions are given back to Okinawa's nature conservation, cultural preservation and residents' quality of life." }
  ];

  const pillarsJa = [
    { title: '絆をつむぐ旅', text: '「イチャリバチョーデー（一度会えば皆兄弟）」の精神を大切に、人と人、人と地域をつなぐ旅を提案します。' },
    { title: '自然と共に生きる', text: '沖縄の美しい自然を未来に残すため、エコツーリズムやサステナブルな取り組みを重視します。' },
    { title: '感動と学びの体験', text: '訪れるすべての人が感動し、学びを得られるような深い旅を追求します。' }
  ];
  const pillarsEn = [
    { title: 'Journeys that weave bonds', text: 'Valuing the spirit of "Ichariba Choode" (once we meet, we are all family), we propose journeys that connect people with people and people with places.' },
    { title: 'Living with nature', text: "To preserve Okinawa's beautiful nature for the future, we emphasize ecotourism and sustainable initiatives." },
    { title: 'Experiences of emotion and learning', text: 'We pursue deep journeys where everyone who visits is moved and comes away having learned something.' }
  ];

  const companyJa = [
    ['会社名', '合同会社HAKO TRAVEL'],
    ['所在地', '〒900-0013 沖縄県那覇市牧志２丁目１７−２７'],
    ['設立', '2025年7月'],
    ['事業内容', '観光情報メディア運営／集客支援／広告・PR／e-SIM事業']
  ];
  const companyEn = [
    ['Company', 'HAKO TRAVEL LLC'],
    ['Location', '2-17-27 Makishi, Naha, Okinawa 900-0013'],
    ['Founded', 'July 2025'],
    ['Business', 'Tourism media / marketing support / advertising & PR / e-SIM business']
  ];

  const historyJa = [
    ['2025', '7月', '合同会社HAKO TRAVEL設立（沖縄県那覇市）'],
    ['2025', '5月', '観光情報サイト「HAKO TRAVEL」公開'],
    ['2025', '6月', 'ミス・ワールド・ジャパン沖縄大会 実行委員として活動開始'],
    ['2025', '6月', '「ミス・ワールド・ジャパン2025 沖縄代表選考会」開催']
  ];
  const historyEn = [
    ['2025', 'Jul.', 'Founded HAKO TRAVEL LLC (Naha, Okinawa)'],
    ['2025', 'May', 'Launched the tourism information site "HAKO TRAVEL"'],
    ['2025', 'Jun.', 'Began activities as an executive committee member of the Miss World Japan Okinawa competition'],
    ['2025', 'Jun.', 'Held the "Miss World Japan 2025 Okinawa representative selection"']
  ];

  const values = $derived(en ? valuesEn : valuesJa);
  const pillars = $derived(en ? pillarsEn : pillarsJa);
  const company = $derived(en ? companyEn : companyJa);
  const history = $derived(en ? historyEn : historyJa);

  // 本文中の固定テキスト
  const C = $derived(
    en
      ? {
          visionCatch: '"Creating a new value of travel where people and nature are in harmony"',
          visionBody:
            "Okinawa's rich nature, unique culture, and the warm hearts of its people — through these wonderful elements, we offer not just sightseeing, but journeys where people can truly refresh and feel connected.",
          missionCatch: '"Connecting Okinawa\'s appeal to the world, and to the future"',
          mission: [
            ['Realizing sustainable tourism', "Without forgetting care for nature and local communities, we share Okinawa's appeal in a way we can be proud of for the next generation."],
            ['Revitalizing the local economy', 'Partnering with local businesses and producers, we support the growth of all Okinawa through tourism.'],
            ['Experiences that resonate with visitors', "We plan and run moving journeys that make the most of Okinawa's history, culture and natural beauty."]
          ],
          memberRole: 'Founder / Representative of hakotravel',
          memberName: 'Mitsuaki Tsuhako',
          memberBio1:
            'From traveling abroad with just a backpack, I came to feel how wonderful it is to meet people and experience local culture. With that in mind, I started this business, wanting to be a bridge connecting visitors to Okinawa with the region.',
          memberBio2:
            'Our journeys are not just visits to tourist spots — they offer moments that enrich your life. We deliver journeys where Okinawa gives new inspiration to your life.',
          access: '2-17-27 Makishi, Naha, Okinawa 900-0013'
        }
      : {
          visionCatch: '「人と自然が調和する、新しい旅の価値を創造する」',
          visionBody:
            '沖縄の豊かな自然、独自の文化、そして人々の温かい心。私たちはこれらの素晴らしい要素を通じて、ただの観光ではなく、人々が心からリフレッシュし、つながりを感じられる旅を提供します。',
          missionCatch: '「沖縄の魅力を世界へ、そして未来へつなぐ」',
          mission: [
            ['持続可能な観光の実現', '自然や地域社会への配慮を忘れず、次世代にも誇れる形で沖縄の魅力を発信します。'],
            ['地域経済の活性化', '地元の事業者や生産者と連携し、観光を通じて沖縄全体の成長を支援します。'],
            ['訪れる人々の心に響く体験の提供', '沖縄の歴史や文化、自然の魅力を最大限に生かした感動的な旅を企画・運営します。']
          ],
          memberRole: '創業者 / hakotravel代表',
          memberName: '津波古 充旭',
          memberBio1:
            'バックパック一つで海外を旅した経験から、人との出会いや現地の文化に触れることの素晴らしさを実感しました。その思いを胸に、沖縄を訪れる人々と地域をつなぐ架け橋になりたいという想いで事業を始めました。',
          memberBio2:
            '私たちの旅は、ただの観光地巡りではなく、人生を豊かにするひとときを提供します。沖縄があなたの人生に新しいインスピレーションを与える旅をお届けします。',
          access: '〒900-0013 沖縄県那覇市牧志２丁目１７−２７'
        }
  );

  const jpSub = (s) => (en ? '' : s);
</script>

<Seo
  title="company"
  description={en
    ? "About HAKO TRAVEL LLC. See our vision, mission, values, company profile and history as we connect Okinawa's tourism, culture and nature to the future."
    : '合同会社HAKO TRAVELの会社紹介。沖縄の観光・文化・自然を未来へつなぐ私たちのビジョン・ミッション・バリュー・会社概要・沿革をご覧いただけます。'}
/>
<PageHeader en="company" jp={jpSub('会社紹介')} image={U + '2024/12/okinawa-3-e1735232032498.jpg'} />

<div class="page">
  <div class="layout">
    <aside class="sidenav">
      <ul>
        {#each sidenav as [id, label]}
          <li><a href={`#${id}`}>{label}</a></li>
        {/each}
      </ul>
    </aside>

    <div class="content">
      <nav class="crumb" aria-label="breadcrumb"><a href={lhref('/', locale)}>{tr(locale, 'crumb.home')}</a> <span>›</span> company</nav>

      <!-- VISION : テキストボックス左 / 画像右 -->
      <section id="vision" class="block">
        <SectionHeading en="VISION" jp={jpSub('ビジョン')} align="left" />
        <div class="row">
          <div class="box">
            <p class="catch">{C.visionCatch}</p>
            <p>{C.visionBody}</p>
          </div>
          <img class="ph" src={U + '2024/12/okinawa-7-e1735232925681.jpg'} alt="" />
        </div>
      </section>

      <!-- MISSION : 画像左 / テキストボックス右 -->
      <section id="mission" class="block">
        <SectionHeading en="MISSION" jp={jpSub('ミッション')} align="left" />
        <div class="row">
          <img class="ph" src={U + '2024/12/okinawa-5-e1735232962497.jpg'} alt="" />
          <div class="box">
            <p class="catch">{C.missionCatch}</p>
            <ol class="mission">
              {#each C.mission as [t, d]}
                <li><b>{t}</b><br />{d}</li>
              {/each}
            </ol>
          </div>
        </div>
      </section>

      <!-- VALUE -->
      <section id="value" class="block">
        <SectionHeading en="VALUE" jp={jpSub('バリュー')} align="left" />
        <div class="values">
          {#each values as v}
            <div class="v-card"><span class="v-no">{v.no}</span><h3>{v.title}</h3><p>{v.text}</p></div>
          {/each}
        </div>
        <div class="pillars">
          {#each pillars as p}
            <div class="pillar"><h3>{p.title}</h3><p>{p.text}</p></div>
          {/each}
        </div>
      </section>

      <!-- COMPANY -->
      <section id="company" class="block">
        <SectionHeading en="COMPANY" jp={jpSub('会社概要')} align="left" />
        <dl class="table">
          {#each company as [k, v]}
            <div class="trow"><dt>{k}</dt><dd>{v}</dd></div>
          {/each}
        </dl>
      </section>

      <!-- MEMBER -->
      <section id="member" class="block">
        <SectionHeading en="MEMBER" jp={jpSub('メンバー')} align="left" />
        <div class="member">
          <img src={U + '2025/07/IMG_6600-1-1024x683.jpg'} alt={C.memberName} class="m-photo" />
          <span class="m-role">{C.memberRole}</span>
          <h3 class="m-name">{C.memberName}</h3>
          <p>{C.memberBio1}</p>
          <p>{C.memberBio2}</p>
        </div>
      </section>

      <!-- HISTORY -->
      <section id="history" class="block">
        <SectionHeading en="HISTORY" jp={jpSub('沿革')} align="left" />
        <ul class="history">
          {#each history as [y, m, t]}
            <li><span class="h-year">{y}</span><span class="h-month">{m}</span><span class="h-text">{t}</span></li>
          {/each}
        </ul>
      </section>

      <!-- ACCESS -->
      <section id="access" class="block">
        <SectionHeading en="ACCESS" jp={jpSub('アクセス')} align="left" />
        <p class="access-addr">{C.access}</p>
        <div class="map">MAP</div>
      </section>
    </div>
  </div>
</div>

<style>
  .page {
    background: var(--sand);
    padding: 70px 0 110px;
  }
  .layout {
    max-width: var(--maxw);
    margin: 0 auto;
    padding: 0 40px;
    display: grid;
    grid-template-columns: 150px 1fr;
    gap: 56px;
    align-items: start;
  }
  .sidenav {
    position: sticky;
    top: 110px;
  }
  .sidenav ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .sidenav a {
    font-family: var(--font-en);
    font-size: 0.82rem;
    letter-spacing: 0.1em;
    color: var(--ink-soft);
  }
  .sidenav a:hover {
    color: var(--heading);
  }

  .crumb {
    font-size: 0.76rem;
    color: var(--ink-soft);
    margin-bottom: 30px;
  }
  .crumb a:hover {
    color: var(--heading);
  }
  .crumb span {
    margin: 0 6px;
  }

  .block {
    padding-bottom: 80px;
    scroll-margin-top: 100px;
  }

  .row {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 36px;
    align-items: center;
  }
  .box {
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.28);
    border-radius: var(--radius);
    padding: 34px 34px;
  }
  .catch {
    font-weight: 700;
    color: var(--dark);
    font-size: 1.05rem;
    line-height: 1.8;
    margin-bottom: 16px;
  }
  .box p {
    color: var(--ink-soft);
    line-height: 2.05;
    font-size: 0.92rem;
  }
  .ph {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: var(--radius);
  }
  .mission {
    margin: 10px 0 0;
    padding-left: 20px;
    color: var(--ink-soft);
    line-height: 1.9;
    font-size: 0.9rem;
  }
  .mission li {
    margin-bottom: 12px;
  }
  .mission b {
    color: var(--dark);
  }

  .values {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--line);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
    margin-bottom: 36px;
  }
  .v-card {
    background: var(--sand);
    padding: 26px 24px;
  }
  .v-no {
    font-family: var(--font-en);
    letter-spacing: 0.16em;
    color: var(--heading);
    font-size: 0.95rem;
  }
  .v-card h3 {
    font-size: 1.1rem;
    color: var(--heading);
    margin: 6px 0 12px;
    letter-spacing: 0.1em;
  }
  .v-card p {
    font-size: 0.82rem;
    color: var(--ink-soft);
    line-height: 1.9;
  }

  .pillars {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .pillar {
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.28);
    border-radius: var(--radius);
    padding: 24px 22px;
  }
  .pillar h3 {
    color: var(--heading);
    font-size: 1.02rem;
    margin-bottom: 10px;
    letter-spacing: 0.06em;
  }
  .pillar p {
    font-size: 0.84rem;
    color: var(--ink-soft);
    line-height: 1.9;
  }

  .table {
    margin: 0;
    border-top: 1px solid var(--line);
  }
  .trow {
    display: grid;
    grid-template-columns: 180px 1fr;
    border-bottom: 1px solid var(--line);
    padding: 20px 4px;
  }
  .trow dt {
    font-weight: 700;
    color: var(--dark);
  }
  .trow dd {
    margin: 0;
    color: var(--ink-soft);
  }

  .member {
    display: block;
  }
  .m-photo {
    width: 100%;
    border-radius: var(--radius);
    aspect-ratio: 3 / 2;
    object-fit: cover;
    margin-bottom: 24px;
  }
  .m-role {
    font-family: var(--font-en);
    font-size: 0.78rem;
    letter-spacing: 0.1em;
    color: var(--heading);
  }
  .m-name {
    font-size: 1.4rem;
    color: var(--dark);
    margin: 8px 0 18px;
    letter-spacing: 0.06em;
  }
  .member p {
    color: var(--ink-soft);
    line-height: 2.1;
    margin-bottom: 14px;
  }

  .history {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--line);
  }
  .history li {
    display: flex;
    align-items: baseline;
    gap: 20px;
    padding: 20px 4px;
    border-bottom: 1px solid var(--line);
  }
  .h-year {
    font-family: var(--font-en);
    color: var(--heading);
    letter-spacing: 0.08em;
    min-width: 54px;
    font-size: 1.05rem;
  }
  .h-month {
    color: var(--ink-soft);
    min-width: 42px;
    font-size: 0.9rem;
  }
  .h-text {
    color: var(--ink-soft);
  }
  .access-addr {
    color: var(--ink-soft);
    margin-bottom: 18px;
  }
  .map {
    height: 300px;
    background: rgba(0, 16, 41, 0.06);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    display: grid;
    place-items: center;
    color: var(--ink-soft);
    font-family: var(--font-en);
    letter-spacing: 0.3em;
  }

  @media (max-width: 860px) {
    .layout {
      grid-template-columns: 1fr;
      gap: 28px;
    }
    .sidenav {
      position: static;
    }
    .sidenav ul {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 12px 20px;
    }
    .row {
      grid-template-columns: 1fr;
      gap: 20px;
    }
    .values,
    .pillars {
      grid-template-columns: 1fr;
    }
    .member {
      grid-template-columns: 1fr;
    }
    .m-photo {
      max-width: 240px;
    }
  }
</style>
