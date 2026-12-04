import { fail } from '@sveltejs/kit';
import { supabase } from '$lib/supabase.js';

const TYPES = [
  '掲載・取材のご依頼',
  'タイアップ・広告のご相談',
  '観光プロモーションのご相談',
  'その他'
];

export const actions = {
  default: async ({ request }) => {
    const form = await request.formData();
    const last_name = String(form.get('last_name') ?? '').trim();
    const first_name = String(form.get('first_name') ?? '').trim();
    const company = String(form.get('company') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const phone = String(form.get('phone') ?? '').trim();
    const inquiry_type = String(form.get('inquiry_type') ?? 'その他');
    const message = String(form.get('message') ?? '').trim();
    // 実サイト同様、送信をもって個人情報保護方針に同意したものとみなす
    const agreed = true;

    const name = [last_name, first_name].filter(Boolean).join(' ');

    // 入力し直せるよう、返すエラーには元の値も添える
    const values = { last_name, first_name, company, email, phone, inquiry_type, message };

    const errors = {};
    if (!last_name) errors.last_name = '姓を入力してください。';
    if (!first_name) errors.first_name = '名を入力してください。';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = '正しいメールアドレスを入力してください。';
    if (!message) errors.message = 'お問い合わせ内容を入力してください。';

    if (Object.keys(errors).length) {
      return fail(400, { errors, values });
    }

    const { error } = await supabase.from('contact_submissions').insert({
      name,
      company: company || null,
      email,
      phone: phone || null,
      inquiry_type: TYPES.includes(inquiry_type) ? inquiry_type : 'その他',
      message,
      agreed
    });

    if (error) {
      return fail(500, {
        values,
        formError: '送信に失敗しました。時間をおいて再度お試しください。'
      });
    }

    return { success: true };
  }
};
