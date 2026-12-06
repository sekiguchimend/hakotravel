// タグ → 記事スラッグ の対応（本番 hakotravel.com の各記事の実タグに基づく）。
// 記事側に tags カラムを持たない代わりに、ここで関連を定義する。
export const tagPosts = {
  'アクセス': ['junglia-okinawa-6'],
  'ジャングリア': ['junglia-okinawa-6'],
  'テーマパーク': ['junglia-okinawa-6'],
  '交通手段': ['junglia-okinawa-6'],
  '旅行': [
    'junglia-okinawa-6',
    'luggage-storage-naha-kokusai-street-hako-4',
    'luggage-storage-naha-kokusai-street-hako-3'
  ],
  '沖縄': [
    'junglia-okinawa-6',
    'luggage-storage-naha-kokusai-street-hako-4',
    'luggage-storage-naha-kokusai-street-hako-3'
  ],
  'missworld': ['missworld-okinawatournament2026-1'],
  '国際通り': [
    'luggage-storage-naha-kokusai-street-hako-4',
    'luggage-storage-naha-kokusai-street-hako-3',
    'luggage-storage-naha-kokusai-street-hako-2'
  ],
  '英語': ['luggage-storage-naha-kokusai-street-hako-4'],
  '荷物預かり': [
    'luggage-storage-naha-kokusai-street-hako-4',
    'luggage-storage-naha-kokusai-street-hako-3',
    'luggage-storage-naha-kokusai-street-hako-2'
  ],
  '那覇': [
    'luggage-storage-naha-kokusai-street-hako-4',
    'luggage-storage-naha-kokusai-street-hako-3',
    'luggage-storage-naha-kokusai-street-hako-2'
  ],
  'luggage-storage': [
    'luggage-storage-naha-kokusai-street-hako-3',
    'luggage-storage-naha-kokusai-street-hako-2'
  ],
  '沖縄旅行': ['luggage-storage-naha-kokusai-street-hako-2']
};

// 記事スラッグ → その記事のタグ一覧（記事ページ下部のタグ表示に使う）
export const postTags = {};
for (const [tag, slugs] of Object.entries(tagPosts)) {
  for (const slug of slugs) {
    (postTags[slug] ??= []).push(tag);
  }
}
