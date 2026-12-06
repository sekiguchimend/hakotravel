<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import Seo from '$lib/components/Seo.svelte';

  const U = '/hakotravel.com/wp-content/uploads/';

  const sidenav = [
    ['service', 'SERVICE'],
    ['voice', "USER'S VOISE"],
    ['menu', 'MENU'],
    ['qa', 'Q&A']
  ];

  const services = [
    { name: 'Touch Gate', text: 'LINE追加より手軽な、全く新しい集客支援サービスを提供します。' },
    { name: '広告・宣伝・PR', text: '完全インバウンド対応の、独自性・集客性の高い広告戦略を提供します。' },
    { name: 'e-SIM事業', text: '台湾のe-SIM事業と沖縄県観光のマッチングを果たし、集客をサポートします。' }
  ];

  const voices = [
    { name: '〇〇バーガー オーナー様', text: 'Touch Gateを導入後、新規来店が30%アップしました。手軽にできる対策なのでおすすめです。' },
    { name: '掲載準備中', text: '掲載準備中' },
    { name: '掲載準備中', text: '掲載準備中' },
    { name: '掲載準備中', text: '掲載準備中' },
    { name: '掲載準備中', text: '掲載準備中' },
    { name: '掲載準備中', text: '掲載準備中' }
  ];

  const menu = {
    'Tach Gate': [
      ['ライトプラン', '初期診断・基本アドバイス', '50,000円〜/月'],
      ['スタンダードプラン', '面談・実施支援付き', '100,000円〜/月'],
      ['プレミアムプラン', '面談・実施支援付き', '200,000円〜/月']
    ],
    '広告・宣伝・PR': [
      ['〇〇', '詳細説明', '300,000円〜/月'],
      ['〇〇', '詳細説明', '800,000円〜/月'],
      ['〇〇', '詳細説明', '2,000,000円〜']
    ]
  };

  const faqs = [
    { q: 'サービスの利用開始までどのくらいかかりますか？', a: '通常、初回のご相談から2週間程度でサービスの利用を開始していただけます。ただし、カスタマイズの内容によって期間は前後する場合がございます。' },
    { q: '料金の支払い方法について教えてください', a: '月額料金は、クレジットカード払いまたは銀行振込に対応しております。お支払いサイクルは月払い、半年払い、年払いからお選びいただけます。' },
    { q: '解約時の違約金はありますか？', a: '最低契約期間（6ヶ月）以降の解約については、違約金は発生いたしません。ただし、最低契約期間内の解約の場合は、残余期間分の基本料金が発生いたします。' },
    { q: '導入事例を見ることはできますか？', a: 'はい、業種別の導入事例をご用意しております。お打ち合わせの際に、ご要望に近い事例をご紹介させていただきます。' }
  ];
</script>

<Seo
  title="service"
  description="HAKO TRAVELのサービス紹介。集客支援「Touch Gate」、広告・宣伝・PR、台湾e-SIM事業など、沖縄のインバウンド集客を支援するサービスと料金プランをご案内します。"
/>
<PageHeader en="service" jp="サービス" image={U + '2024/12/okinawa-1-e1735232169635.jpg'} />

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
      <nav class="crumb"><a href="/">Home</a> <span>›</span> service</nav>

      <section id="service" class="block">
        <SectionHeading en="SERVICE" jp="サービス" align="left" />
        <div class="services">
          {#each services as s}
            <div class="svc">
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </div>
          {/each}
        </div>
      </section>

      <section id="voice" class="block">
        <SectionHeading en="USER'S VOISE" jp="お客様の声" align="left" />
        <div class="voices">
          {#each voices as v}
            <div class="voice" class:prep={v.name === '掲載準備中'}>
              <div class="avatar">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                  <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5Z" />
                </svg>
              </div>
              <h4>{v.name}</h4>
              <p>{v.text}</p>
            </div>
          {/each}
        </div>
      </section>

      <section id="menu" class="block">
        <SectionHeading en="MENU" jp="メニュー" align="left" />
        <div class="menu">
          {#each Object.entries(menu) as [cat, rows]}
            <h3 class="menu-cat">{cat}</h3>
            <ul class="plans">
              {#each rows as [plan, desc, price]}
                <li>
                  <div class="p-left"><span class="p-name">{plan}</span><span class="p-desc">{desc}</span></div>
                  <div class="p-right"><span class="p-price">{price}</span><span class="p-tax">（税別）</span></div>
                </li>
              {/each}
            </ul>
          {/each}
        </div>
      </section>

      <section id="qa" class="block">
        <SectionHeading en="Q&A" jp="よくある質問" align="left" />
        <div class="faqs">
          {#each faqs as f}
            <details class="faq">
              <summary><span class="q">Q</span>{f.q}</summary>
              <div class="a"><span class="a-mark">A</span><p>{f.a}</p></div>
            </details>
          {/each}
        </div>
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

  .services {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .svc {
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.28);
    border-radius: var(--radius);
    padding: 28px 26px;
  }
  .svc h3 {
    font-size: 1.1rem;
    color: var(--dark);
    margin-bottom: 12px;
  }
  .svc p {
    color: var(--ink-soft);
    font-size: 0.88rem;
    line-height: 1.9;
  }

  .voices {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .voice {
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.28);
    border-radius: var(--radius);
    padding: 26px 24px;
    text-align: center;
  }
  .avatar {
    width: 56px;
    height: 56px;
    margin: 0 auto 14px;
    border-radius: 50%;
    background: var(--sand-soft);
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
    color: var(--dark);
  }
  .voice h4 {
    color: var(--dark);
    font-size: 0.95rem;
    margin-bottom: 10px;
  }
  .voice p {
    color: var(--ink-soft);
    font-size: 0.84rem;
    line-height: 1.9;
    text-align: left;
  }
  .voice.prep {
    opacity: 0.55;
  }
  .voice.prep h4,
  .voice.prep p {
    text-align: center;
  }

  .menu {
    background: rgba(255, 255, 255, 0.28);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 16px 32px 28px;
  }
  .menu-cat {
    color: var(--dark);
    font-size: 1.1rem;
    letter-spacing: 0.06em;
    padding: 22px 0 14px;
    border-bottom: 1px solid var(--line);
  }
  .plans {
    list-style: none;
    margin: 0 0 10px;
    padding: 0;
  }
  .plans li {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 20px;
    padding: 18px 0;
    border-bottom: 1px solid var(--line);
  }
  .p-name {
    display: block;
    font-weight: 700;
    color: var(--ink);
  }
  .p-desc {
    display: block;
    font-size: 0.82rem;
    color: var(--ink-soft);
    margin-top: 4px;
  }
  .p-right {
    text-align: right;
    white-space: nowrap;
  }
  .p-price {
    font-weight: 700;
    color: var(--dark);
  }
  .p-tax {
    display: block;
    font-size: 0.78rem;
    color: var(--ink-soft);
    margin-top: 4px;
  }

  .faqs {
    display: grid;
    gap: 12px;
  }
  .faq {
    background: rgba(255, 255, 255, 0.28);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 2px 24px;
  }
  .faq summary {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 20px 0;
    cursor: pointer;
    font-weight: 700;
    color: var(--dark);
    list-style: none;
  }
  .faq summary::-webkit-details-marker {
    display: none;
  }
  .q,
  .a-mark {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    font-family: var(--font-en);
    font-size: 0.8rem;
    flex-shrink: 0;
    color: #fff;
  }
  .q {
    background: var(--heading);
  }
  .a {
    display: flex;
    gap: 14px;
    padding: 0 0 22px;
  }
  .a-mark {
    background: var(--dark);
  }
  .a p {
    color: var(--ink-soft);
    line-height: 2;
    font-size: 0.9rem;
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
    .services,
    .voices {
      grid-template-columns: 1fr 1fr;
    }
  }
  @media (max-width: 560px) {
    .services,
    .voices {
      grid-template-columns: 1fr;
    }
  }
</style>
