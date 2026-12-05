<script>
  let open = $state(false);
  let input = $state('');
  let sending = $state(false);
  let messages = $state([
    {
      role: 'assistant',
      content: 'こんにちは！沖縄観光コンシェルジュです🌺 観光スポットやグルメ、お店のことなど、お気軽にご相談ください。'
    }
  ]);
  let listEl = $state(null);

  function scrollToBottom() {
    queueMicrotask(() => {
      if (listEl) listEl.scrollTop = listEl.scrollHeight;
    });
  }

  async function send() {
    const text = input.trim();
    if (!text || sending) return;
    input = '';
    messages = [...messages, { role: 'user', content: text }];
    sending = true;
    scrollToBottom();

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.message || `HTTP ${res.status}`);
      }
      const data = await res.json();
      messages = [...messages, { role: 'assistant', content: data.reply }];
    } catch (e) {
      messages = [
        ...messages,
        { role: 'assistant', content: '申し訳ありません、ただ今応答できませんでした。少し時間をおいてお試しください。' }
      ];
    } finally {
      sending = false;
      scrollToBottom();
    }
  }

  function onKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  function toggle() {
    open = !open;
    if (open) scrollToBottom();
  }
</script>

<div class="chat">
  {#if open}
    <div class="panel" role="dialog" aria-label="沖縄観光コンシェルジュ">
      <header class="phead">
        <div class="pinfo">
          <span class="pdot"></span>
          <div>
            <strong>沖縄観光コンシェルジュ</strong>
            <span class="psub">hakotravel AI</span>
          </div>
        </div>
        <button class="pclose" aria-label="閉じる" onclick={toggle}>✕</button>
      </header>

      <div class="plist" bind:this={listEl}>
        {#each messages as m}
          <div class="msg {m.role}">
            <div class="bubble">{m.content}</div>
          </div>
        {/each}
        {#if sending}
          <div class="msg assistant">
            <div class="bubble typing"><span></span><span></span><span></span></div>
          </div>
        {/if}
      </div>

      <div class="pinput">
        <textarea
          rows="1"
          placeholder="沖縄旅行について相談する…"
          bind:value={input}
          onkeydown={onKey}
          disabled={sending}
        ></textarea>
        <button class="psend" onclick={send} disabled={sending || !input.trim()} aria-label="送信">➤</button>
      </div>
    </div>
  {/if}

  <button class="fab" class:on={open} onclick={toggle} aria-label="チャットを開く">
    {#if open}
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
      </svg>
    {:else}
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      </svg>
    {/if}
  </button>
</div>

<style>
  .chat {
    position: fixed;
    left: 24px;
    bottom: 24px;
    z-index: 100;
    font-family: var(--font-base);
  }
  .fab {
    width: 58px;
    height: 58px;
    border-radius: 50%;
    border: none;
    background: var(--heading, #5e8e86);
    color: #fff;
    display: grid;
    place-items: center;
    cursor: pointer;
    box-shadow: 0 10px 28px rgba(0, 16, 41, 0.28);
    transition: transform 0.2s ease, background 0.2s ease;
  }
  .fab:hover {
    transform: translateY(-2px);
  }
  .fab.on {
    background: var(--dark, #001029);
  }

  .panel {
    position: absolute;
    left: 0;
    bottom: 72px;
    width: min(380px, calc(100vw - 48px));
    height: min(560px, calc(100vh - 140px));
    background: #fff;
    border-radius: 14px;
    box-shadow: 0 20px 50px rgba(0, 16, 41, 0.28);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--line, #e4e2d8);
  }

  .phead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    background: var(--dark, #001029);
    color: #fff;
  }
  .pinfo {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .pdot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.25);
  }
  .pinfo strong {
    display: block;
    font-size: 0.9rem;
  }
  .psub {
    font-size: 0.68rem;
    opacity: 0.7;
    letter-spacing: 0.08em;
  }
  .pclose {
    background: none;
    border: none;
    color: #fff;
    cursor: pointer;
    font-size: 0.9rem;
    opacity: 0.8;
  }
  .pclose:hover {
    opacity: 1;
  }

  .plist {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    background: var(--sand-soft, #f3f1ea);
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .msg {
    display: flex;
  }
  .msg.user {
    justify-content: flex-end;
  }
  .bubble {
    max-width: 82%;
    padding: 11px 14px;
    border-radius: 14px;
    font-size: 0.86rem;
    line-height: 1.7;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .msg.assistant .bubble {
    background: #fff;
    color: var(--ink, #1a1a1a);
    border: 1px solid var(--line, #e4e2d8);
    border-bottom-left-radius: 4px;
  }
  .msg.user .bubble {
    background: var(--heading, #5e8e86);
    color: #fff;
    border-bottom-right-radius: 4px;
  }
  .typing {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  .typing span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--ink-soft, #5e708d);
    animation: blink 1.2s infinite;
  }
  .typing span:nth-child(2) {
    animation-delay: 0.2s;
  }
  .typing span:nth-child(3) {
    animation-delay: 0.4s;
  }
  @keyframes blink {
    0%, 60%, 100% {
      opacity: 0.25;
    }
    30% {
      opacity: 1;
    }
  }

  .pinput {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    padding: 10px 12px;
    border-top: 1px solid var(--line, #e4e2d8);
    background: #fff;
  }
  .pinput textarea {
    flex: 1;
    resize: none;
    border: 1px solid var(--line, #e4e2d8);
    border-radius: 10px;
    padding: 10px 12px;
    font-family: inherit;
    font-size: 0.86rem;
    line-height: 1.5;
    max-height: 120px;
    outline: none;
  }
  .pinput textarea:focus {
    border-color: var(--heading, #5e8e86);
  }
  .psend {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    border: none;
    background: var(--heading, #5e8e86);
    color: #fff;
    cursor: pointer;
    flex-shrink: 0;
    transition: opacity 0.2s ease;
  }
  .psend:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  @media (max-width: 520px) {
    .chat {
      left: 16px;
      bottom: 16px;
    }
  }
</style>
