<script>
  import { enhance } from '$app/forms';
  import Seo from '$lib/components/Seo.svelte';
  import { page } from '$app/stores';
  import { localeOf, href as lhref } from '$lib/i18n.js';

  let { form } = $props();

  let submitted = $derived(form?.success ?? false);
  let errors = $derived(form?.errors ?? {});
  let values = $derived(form?.values ?? {});
  let sending = $state(false);

  const locale = $derived(localeOf($page.url.pathname));
  const L = $derived(
    locale === 'en'
      ? {
          intro1:
            'Fill in the required fields and press "Send." After we review your message, our team will get back to you within 2–3 business days.',
          intro2:
            'Frequently asked questions are collected on our FAQ page, so please take a look there too.',
          doneTitle: 'Your message has been sent',
          doneBody:
            'Thank you for your inquiry. Our team will get back to you within 2–3 business days.',
          lastName: 'Last name',
          firstName: 'First name',
          company: 'Company',
          email: 'Email',
          phone: 'Phone',
          inquiry: 'Subject',
          message: 'Message',
          messagePh: 'Please describe your inquiry in detail',
          send: 'Send',
          sending: 'Sending…',
          consentPre: 'By submitting, you are deemed to agree to our ',
          consentLink: 'Privacy Policy',
          consentPost: '.',
          types: ['Listing / interview request', 'Tie-up / advertising', 'Tourism promotion', 'Other']
        }
      : {
          intro1:
            'お問い合わせは、必要事項をご入力のうえ、「送信」ボタンを押してください。ご送信いただいた内容を確認後、担当者より2〜3営業日以内に折り返しご連絡いたします。',
          intro2:
            'よくお寄せいただく質問は、「よくあるご質問」ページにまとめておりますので、あわせてご覧ください。',
          doneTitle: '送信が完了しました',
          doneBody: 'お問い合わせありがとうございます。担当者より2〜3営業日以内に折り返しご連絡いたします。',
          lastName: '姓',
          firstName: '名',
          company: '会社名',
          email: 'メールアドレス',
          phone: '電話番号',
          inquiry: 'ご用件',
          message: '内容',
          messagePh: 'ご用件の詳細をお書きください',
          send: '送信する',
          sending: '送信中…',
          consentPre: '',
          consentLink: '個人情報保護方針',
          consentPost: 'に同意したものとみなされます。',
          types: ['掲載・取材のご依頼', 'タイアップ・広告のご相談', '観光プロモーションのご相談', 'その他']
        }
  );
</script>

<Seo
  title="contact"
  description={locale === 'en'
    ? 'Contact HAKO TRAVEL. For listing and interview requests, tie-ups and advertising, or tourism promotion, feel free to reach out via this form.'
    : 'HAKO TRAVELへのお問い合わせ。掲載・取材のご依頼、タイアップ・広告のご相談、観光プロモーションのご相談はこちらのフォームからお気軽にどうぞ。'}
/>

<div class="page">
  <div class="wrap">
    <div class="intro">
      <h1 class="ptitle">contact</h1>
      <p>{L.intro1}</p>
      <p>{L.intro2}</p>
    </div>

    <div class="card">
      {#if submitted}
        <div class="done">
          <h3>{L.doneTitle}</h3>
          <p>{L.doneBody}</p>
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
            <label>{L.lastName}<span>*</span>
              <input type="text" name="last_name" required value={values.last_name ?? ''} />
              {#if errors.last_name}<em class="err">{errors.last_name}</em>{/if}
            </label>
            <label>{L.firstName}<span>*</span>
              <input type="text" name="first_name" required value={values.first_name ?? ''} />
              {#if errors.first_name}<em class="err">{errors.first_name}</em>{/if}
            </label>
          </div>
          <label>{L.company}<input type="text" name="company" value={values.company ?? ''} /></label>
          <label>{L.email}<span>*</span>
            <input type="email" name="email" required value={values.email ?? ''} />
            {#if errors.email}<em class="err">{errors.email}</em>{/if}
          </label>
          <label>{L.phone}<span>*</span><input type="tel" name="phone" value={values.phone ?? ''} /></label>
          <label>{L.inquiry}<span>*</span>
            <select name="inquiry_type" value={values.inquiry_type ?? L.types[0]}>
              {#each L.types as t}<option>{t}</option>{/each}
            </select>
          </label>
          <label>{L.message}<span>*</span>
            <textarea name="message" rows="7" required placeholder={L.messagePh}>{values.message ?? ''}</textarea>
            {#if errors.message}<em class="err">{errors.message}</em>{/if}
          </label>
          <button class="submit" type="submit" disabled={sending}>{sending ? L.sending : L.send}</button>
          <p class="consent">{L.consentPre}<a href={lhref('/white-paper', locale)}>{L.consentLink}</a>{L.consentPost}</p>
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
    letter-spacing: 0.02em;
    margin-bottom: 36px;
  }
  .intro p {
    color: var(--ink);
    line-height: 2.1;
    margin-bottom: 20px;
    font-size: 0.95rem;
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
    margin-top: 4px;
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
