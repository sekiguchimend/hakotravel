// リクエストパスに応じて <html lang> を ja / en に切り替える。
export async function handle({ event, resolve }) {
  const p = event.url.pathname;
  const lang = p === '/en' || p.startsWith('/en/') ? 'en' : 'ja';
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('%lang%', lang)
  });
}
