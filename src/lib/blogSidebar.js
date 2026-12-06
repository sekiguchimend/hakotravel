// ブログ詳細ページ右サイドバーの固定データ（本番 hakotravel.com と同一構成）。

// PR / アフィリエイトバナー
export const prBanners = [
  {
    href: 'https://matchmo.site/?utm_source=google&utm_medium=cpc&utm_campaign=esim_coupon5',
    img: 'https://hakotravel.com/wp-content/uploads/2025/08/IMG_2484.jpg',
    alt: '沖縄eSIM クーポン',
    external: true
  },
  {
    href: null,
    img: 'https://hakotravel.com/wp-content/uploads/2024/04/グループ-313.png',
    alt: 'HAKO TRAVEL'
  }
];

// タグクラウド（名前と記事件数。件数で文字サイズを重み付けする）
export const tagCloud = [
  ['luggage-storage', 3], ['missworld', 8], ['アクセス', 5], ['アトラクション', 4],
  ['カップル', 3], ['カフェ', 3], ['グルテンフリー', 3], ['コストコ', 3],
  ['ジャングリア', 17], ['スーパー', 3], ['ソーキそば', 6], ['テーマパーク', 8],
  ['ホテル', 2], ['ミスワールド2025', 5], ['ミス・ワールド沖縄大会', 2], ['ロピア', 3],
  ['ローカルグルメ', 4], ['ローカル沖縄', 2], ['写真映え', 3], ['冨田キアナ', 4],
  ['国際通り', 7], ['地元に愛される店', 5], ['地元民に人気の店', 2], ['場所', 7],
  ['大きさ', 2], ['島野菜ランチ', 2], ['旅行', 21], ['日本代表', 2],
  ['木灰そば', 2], ['沖縄', 32], ['沖縄そば', 10], ['沖縄そばランチ', 2],
  ['沖縄イベント', 3], ['沖縄モデル', 2], ['沖縄モーニング', 2], ['社会貢献', 5],
  ['自家製麺', 2], ['荷物預かり', 4], ['観光', 4], ['観光カフェ', 4],
  ['那覇', 8], ['那覇イベント', 2], ['那覇カフェ', 6], ['那覇グルメ', 3],
  ['隠れ家カフェ', 2]
];

// WordPressのタグクラウド同様、件数を 8pt〜22pt に線形マッピングする
export function tagFontPt(count) {
  const min = 2;
  const max = 32;
  const lo = 8;
  const hi = 22;
  const t = Math.max(0, Math.min(1, (count - min) / (max - min)));
  return (lo + t * (hi - lo)).toFixed(1);
}
