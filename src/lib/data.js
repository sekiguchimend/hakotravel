// サイト全体で使うモックデータ。画像は static/mock 以下のモックSVGを参照します。

export const site = {
  name: 'hakotravel',
  tagline: '沖縄を、もっと身近に。',
  description:
    '沖縄の観光・グルメ・くらしの情報をお届けするローカルメディア。旅のおすすめからお店紹介まで、現地目線でご案内します。',
  email: 'info@hakotravel.example',
  copyright: '© All Right Reserved by hakotravel'
};

export const nav = [
  { label: 'company', sub: '会社紹介', href: '/company' },
  { label: 'service', sub: 'サービス', href: '/service' },
  { label: 'shop introduction', sub: 'お店紹介', href: '/shop' },
  { label: 'blog', sub: 'ブログ', href: '/blog' },
  { label: 'white paper', sub: 'ホワイトペーパー', href: '/white-paper' },
  { label: 'contact', sub: 'お問い合わせ', href: '/contact' }
];

export const socials = [
  { label: 'LINE', href: '#', icon: 'line' },
  { label: 'X', href: '#', icon: 'x' },
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'Facebook', href: '#', icon: 'facebook' }
];

export const heroSlides = [
  { image: '/hakotravel.com/wp-content/uploads/2024/12/okinawa-1-e1735232169635.jpg' },
  { image: '/hakotravel.com/wp-content/uploads/2024/12/okinawa-5-e1735232962497.jpg' },
  { image: '/hakotravel.com/wp-content/uploads/2024/12/okinawa-6-e1735232945899.jpg' },
  { image: '/hakotravel.com/wp-content/uploads/2024/12/okinawa-7-e1735232925681.jpg' }
];

export const posts = [
  {
    slug: 'junglia-okinawa-access',
    title: '2026年版 ジャングリア沖縄の場所・アクセス完全ガイド',
    excerpt:
      '2025年に開業した大型テーマパーク「ジャングリア沖縄」。那覇空港からの行き方やおすすめの交通手段をまとめました。',
    category: '観光',
    date: '2026.11.28',
    image: '/mock/post-1.svg'
  },
  {
    slug: 'miss-world-japan-okinawa',
    title: 'ミス・ワールド・ジャパン2026 沖縄大会レポート',
    excerpt:
      '県内各地から集まったファイナリストたちが競演。会場の様子や見どころを現地取材でお届けします。',
    category: 'イベント',
    date: '2026.11.21',
    image: '/mock/post-2.svg'
  },
  {
    slug: 'naha-luggage-storage',
    title: '那覇で使える荷物預かりスポットまとめ【最新版】',
    excerpt:
      '国際通り周辺のコインロッカーや手荷物預かりサービスを厳選。身軽に那覇観光を楽しむコツを紹介します。',
    category: 'お役立ち',
    date: '2026.11.14',
    image: '/mock/post-3.svg'
  },
  {
    slug: 'okinawa-beach-guide',
    title: '夏だけじゃない！通年で楽しめる沖縄ビーチ10選',
    excerpt:
      '透き通る海と白い砂浜。アクセスのよい人気ビーチから穴場まで、目的別におすすめをピックアップ。',
    category: '観光',
    date: '2026.11.07',
    image: '/mock/post-4.svg'
  },
  {
    slug: 'okinawa-cafe-hopping',
    title: '海を眺める絶景カフェめぐり 南部エリア編',
    excerpt:
      'ドライブの途中に立ち寄りたい、オーシャンビューのカフェをエリア別にまとめました。',
    category: 'グルメ',
    date: '2026.10.30',
    image: '/mock/post-5.svg'
  },
  {
    slug: 'okinawa-souvenir',
    title: 'もらって嬉しい沖縄のお土産セレクション2026',
    excerpt:
      '定番の銘菓から話題のクラフトまで。贈る相手別におすすめのお土産を編集部が厳選しました。',
    category: 'お役立ち',
    date: '2026.10.23',
    image: '/mock/post-6.svg'
  }
];

export const shops = [
  {
    slug: 'megeta-to-megeo',
    name: 'めげたとめげお',
    genre: 'カレー',
    area: '那覇・松山',
    description: '"ゆるく深く"スパイスと酒を楽しむカレー酒場。香り立つスパイスと一杯を気軽に。',
    image: '/hakotravel.com/wp-content/uploads/2024/05/IMG_9471.jpeg'
  },
  {
    slug: 'vinile-paradiso-cafe',
    name: 'VINILE PARADISO CAFE',
    genre: 'カフェ',
    area: '那覇',
    description: 'レコードの楽園と港の景色を独占する隠れ家カフェ。音楽と珈琲に浸るひととき。',
    image: '/hakotravel.com/wp-content/uploads/2025/10/アイキャッチ-7.jpg'
  },
  {
    slug: 'yakiniku-orion-nouren',
    name: '焼肉 オリオン（のうれんプラザ店）',
    genre: '沖縄飲食店',
    area: '那覇・農連市場',
    description: '農連市場近くで味わう石垣牛。地元に根ざした上質な一皿を気取らずに。',
    image: '/hakotravel.com/wp-content/uploads/2025/09/アイキャッチ-5.jpg'
  },
  {
    slug: 'senbero-matchan',
    name: 'せんべろ まっちゃん',
    genre: 'せんべろ',
    area: '那覇・国際通り',
    description: '国際通りから路地裏へ。ディープな農連市場近くで楽しむ沖縄せんべろ。',
    image: '/hakotravel.com/wp-content/uploads/2025/09/アイキャッチ-6.jpg'
  },
  {
    slug: 'asatoya-suba',
    name: '安里屋すば',
    genre: '沖縄そば',
    area: '那覇・安里',
    description: '昔ながらの味に、心ほぐれる一杯。安里で愛され続ける沖縄そばの名店。',
    image: '/hakotravel.com/wp-content/uploads/2025/09/アイキャッチ-4.jpg'
  },
  {
    slug: 'shuri-soba',
    name: '首里そば',
    genre: '沖縄そば',
    area: '首里',
    description: '首里城近くの名店。素材と手仕事が光る、沖縄そばの王道をその一杯に。',
    image: '/hakotravel.com/wp-content/uploads/2025/06/アイキャッチ-4.png'
  },
  {
    slug: 'shimujo',
    name: 'しむじょう',
    genre: '沖縄そば',
    area: '那覇・首里',
    description: '古民家の風情と出汁の香りに包まれて味わう、沖縄そばの原風景。',
    image: '/hakotravel.com/wp-content/uploads/2025/06/19.png'
  },
  {
    slug: 'yona-salute',
    name: 'YONA salute（ヨナサルウテ）',
    genre: 'カフェ',
    area: '首里',
    description: '首里の丘で、沖縄を食べる。景色と地元食材が織りなす癒しのカフェ。',
    image: '/hakotravel.com/wp-content/uploads/2025/06/12-1.png'
  },
  {
    slug: 'coffee-potohoto',
    name: 'COFFEE potohoto',
    genre: 'カフェ',
    area: '那覇・栄町市場',
    description: '栄町市場の片隅で静かに香る一杯を。ローカルが愛する喫茶の名所。',
    image: '/hakotravel.com/wp-content/uploads/2025/06/12-1.png'
  },
  {
    slug: 'sandmoon-cafe',
    name: 'Sandmoon Café',
    genre: 'カフェ',
    area: '西原町',
    description: '絶景とカフェの融合。海を望む特等席で過ごす、贅沢なひととき。',
    image: '/hakotravel.com/wp-content/uploads/2025/06/12-1.png'
  },
  {
    slug: 'cc-breakfast-okinawa',
    name: 'C&C BREAKFAST OKINAWA',
    genre: 'カフェ',
    area: '那覇・松尾',
    description: 'ハワイ気分で味わう、沖縄の朝ごはん。一日の始まりを彩る一皿を。',
    image: '/hakotravel.com/wp-content/uploads/2025/06/12-1.png'
  },
  {
    slug: 'ukishima-garden',
    name: '浮島ガーデン',
    genre: 'ビーガン',
    area: '那覇・松尾',
    description: '身体が喜ぶ、島野菜と自然栽培米のベジごはん。やさしい島の恵みを。',
    image: '/hakotravel.com/wp-content/uploads/2025/06/12-1.png'
  }
];

export const featured = [
  {
    slug: 'junglia-okinawa-6',
    title: '【2026年版】ジャングリア沖縄の場所・アクセス｜那覇空港からの行き方',
    label: 'ジャングリア',
    image: '/hakotravel.com/wp-content/uploads/2024/05/ジャングリアサムネ-4-pdf.jpg'
  },
  {
    slug: 'missworld-okinawatournament2026-2',
    title: 'ミス・ワールド・ジャパン2026沖縄大会、グランプリは草間紀和さんに決定',
    label: 'missworld',
    image: '/hakotravel.com/wp-content/uploads/2026/07/ミス・ワールド・ジャパン-1280-x-670-px-1.jpg'
  },
  {
    slug: 'okinawa-yakinikuorion',
    title: '那覇・農連市場近くで味わう石垣牛｜焼肉 オリオン',
    label: '沖縄飲食店',
    image: '/hakotravel.com/wp-content/uploads/2025/09/アイキャッチ-5.jpg'
  }
];
