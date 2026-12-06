<script>
  import { enhance } from '$app/forms';
  import Seo from '$lib/components/Seo.svelte';

  let { form } = $props();

  let submitted = $derived(form?.success ?? false);
  let errors = $derived(form?.errors ?? {});
  let values = $derived(form?.values ?? {});
  let sending = $state(false);

  const interests = ['観光プロモーション', '広告・PR', 'Touch Gate', 'e-SIM事業', '媒体資料', 'その他'];
</script>

<Seo
  title="white paper"
  description="HAKO TRAVELのホワイトペーパー（媒体資料）ダウンロード。沖縄でのインバウンド集客・広告出稿をご検討の方へ、サービス資料をご用意しています。"
/>

<div class="page">
  <div class="wrap">
    <div class="intro">
      <h1 class="ptitle">white paper</h1>
      <p class="lead">ダウンロード</p>
      <p>
        以下のフォームに必要事項をご入力いただくと、ホワイトペーパーをダウンロードいただけます。
      </p>
      <p class="sample">
        サンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキスト。サンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキストサンプルテキスト。
      </p>
    </div>

    <div class="card">
      {#if submitted}
        <div class="done">
          <h3>お申し込みありがとうございます</h3>
          <p>ご入力のメールアドレス宛に、ホワイトペーパーのダウンロード案内をお送りします。</p>
        </div>
      {:else}
        <form
          method="POST"
          use:enhance={() => {
            sending = true;
            return async ({ update }) => {
              await update();
              sending = false;
            };
          }}
        >
          {#if form?.formError}<p class="form-error">{form.formError}</p>{/if}
          <div class="row">
            <label>姓<span>*</span>
              <input type="text" name="last_name" required value={values.last_name ?? ''} />
              {#if errors.last_name}<em class="err">{errors.last_name}</em>{/if}
            </label>
            <label>名<span>*</span>
              <input type="text" name="first_name" required value={values.first_name ?? ''} />
              {#if errors.first_name}<em class="err">{errors.first_name}</em>{/if}
            </label>
          </div>
          <label>会社名<span>*</span>
            <input type="text" name="company" required value={values.company ?? ''} />
            {#if errors.company}<em class="err">{errors.company}</em>{/if}
          </label>
          <label>メールアドレス<span>*</span>
            <input type="email" name="email" required value={values.email ?? ''} />
            {#if errors.email}<em class="err">{errors.email}</em>{/if}
          </label>
          <label>電話番号<span>*</span><input type="tel" name="phone" value={values.phone ?? ''} /></label>
          <label>関心のある内容<span>*</span>
            <select name="interest" value={values.interest ?? interests[0]}>
              {#each interests as it}<option>{it}</option>{/each}
            </select>
          </label>
          <label>その他ご要望<span>*</span>
            <textarea name="message" rows="5" placeholder="ご要望があればご記入ください">{values.message ?? ''}</textarea>
          </label>
          <button class="submit" type="submit" disabled={sending}>{sending ? '送信中…' : 'ダウンロードする'}</button>
          <p class="consent"><a href="/contact">個人情報保護方針</a>に同意したものとみなされます。</p>
        </form>
      {/if}
    </div>
  </div>
</div>

<style>
  .page {
    background: var(--sand);
    padding: 150px 0 120px;
  }
  .wrap {
    max-width: var(--maxw);
    margin: 0 auto;
    padding: 0 40px;
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 56px;
    align-items: start;
  }
  .ptitle {
    font-size: 2rem;
    font-weight: 700;
    color: var(--ink);
    margin-bottom: 44px;
  }
  .lead {
    color: var(--ink);
    font-size: 1.5rem;
    margin-bottom: 18px;
  }
  .intro p {
    color: var(--ink);
    line-height: 2.1;
    font-size: 0.95rem;
    margin-bottom: 18px;
  }
  .sample {
    color: var(--ink-soft) !important;
    font-size: 0.9rem !important;
  }
  .card {
    background: rgba(255, 255, 255, 0.25);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 40px 36px;
  }
  form {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  label {
    display: block;
    font-size: 0.9rem;
    color: var(--ink);
  }
  label span {
    color: #b2473f;
    margin-left: 4px;
  }
  input,
  select,
  textarea {
    display: block;
    width: 100%;
    margin-top: 10px;
    font-family: inherit;
    font-size: 0.95rem;
    padding: 14px 15px;
    border: 1px solid #d8d2bf;
    border-radius: 4px;
    background: #fff;
    color: var(--ink);
    resize: vertical;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: var(--heading);
  }
  .submit {
    width: 100%;
    padding: 18px;
    background: var(--heading);
    color: #fff;
    border: none;
    border-radius: 4px;
    font-family: inherit;
    font-size: 1rem;
    letter-spacing: 0.1em;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }
  .submit:hover {
    opacity: 0.88;
  }
  .submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .consent {
    text-align: center;
    font-size: 0.82rem;
    color: var(--ink-soft);
  }
  .consent a {
    color: var(--heading);
    text-decoration: underline;
  }
  .err {
    color: #b2473f;
    font-size: 0.78rem;
  }
  .form-error {
    background: #f6e3df;
    color: #a3392f;
    border-radius: 4px;
    padding: 12px 14px;
    font-size: 0.86rem;
  }
  .done {
    text-align: center;
    padding: 40px 20px;
  }
  .done h3 {
    color: var(--heading);
    font-size: 1.3rem;
    margin-bottom: 14px;
  }
  .done p {
    color: var(--ink-soft);
    line-height: 2;
  }
  @media (max-width: 820px) {
    .wrap {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .row {
      grid-template-columns: 1fr;
    }
  }
</style>
