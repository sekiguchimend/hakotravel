// /en のみ言語プレフィックスとして許可する（それ以外は日本語＝プレフィックスなし）
export function match(param) {
  return param === 'en';
}
