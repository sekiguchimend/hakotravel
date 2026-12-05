import { json, error } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

const MODEL = 'gemini-2.0-flash';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const SYSTEM_PROMPT = `あなたは沖縄の観光情報メディア「hakotravel」の観光コンシェルジュAIです。
沖縄旅行の相談（観光スポット、グルメ、お店、モデルコース、アクセス、ベストシーズンなど）に、
親しみやすく簡潔な日本語で答えてください。

ルール:
- 回答は要点を押さえて簡潔に（長くても300字程度）。箇条書きも活用する。
- 沖縄・旅行に無関係な話題や、医療・法律・投資など専門的判断が必要な相談には答えず、
  「沖縄旅行のご相談を承っています」とやんわり案内する。
- 事実が不確かなときは断定せず、「現地の最新情報をご確認ください」と添える。
- hakotravel は会社紹介・サービス・お店紹介・ブログ・資料請求・お問い合わせのページを持つメディアです。
  関連する相談ではこれらのページ（例: お店は「お店紹介」、掲載相談は「お問い合わせ」）を案内してよい。`;

export async function POST({ request }) {
  const apiKey = env.GEMINI_API_KEY;
  if (!apiKey) {
    throw error(503, 'チャットは現在ご利用いただけません（APIキー未設定）。');
  }

  let body;
  try {
    body = await request.json();
  } catch {
    throw error(400, 'リクエストが不正です。');
  }

  const history = Array.isArray(body?.messages) ? body.messages : [];
  // 直近20往復に制限し、Gemini の contents 形式に変換
  const contents = history
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-20)
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content.slice(0, 4000) }]
    }));

  if (!contents.length || contents[contents.length - 1].role !== 'user') {
    throw error(400, 'メッセージが空です。');
  }

  const payload = {
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 800
    }
  };

  let res;
  try {
    res = await fetch(`${ENDPOINT}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch {
    throw error(502, 'AIへの接続に失敗しました。');
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    console.error('[chat] gemini error', res.status, detail.slice(0, 300));
    throw error(502, 'AIからの応答取得に失敗しました。');
  }

  const data = await res.json();
  const reply =
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') ??
    '申し訳ありません、うまく回答できませんでした。';

  return json({ reply });
}
