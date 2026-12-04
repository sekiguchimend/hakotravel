import { fail } from '@sveltejs/kit';
import { supabase } from '$lib/supabase.js';

const INTERESTS = ['観光プロモーション', '広告・PR', 'Touch Gate', 'e-SIM事業', '媒体資料', 'その他'];

export const actions = {
  default: async ({ request }) => {
    const form = await request.formData();
    const last_name = String(form.get('last_name') ?? '').trim();
    const first_name = String(form.get('first_name') ?? '').trim();
    const company = String(form.get('company') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const phone = String(form.get('phone') ?? '').trim();
    const interest = String(form.get('interest') ?? 'その他');
    const message = String(form.get('message') ?? '').trim();
    // 送信をもって個人情報保護方針に同意したものとみなす
    const agreed = true;

    const values = { last_name, first_name, company, email, phone, interest, message };
    const errors = {};
    if (!last_name) errors.last_name = '姓を入力してください。';
    if (!first_name) errors.first_name = '名を入力してください。';
    if (!company) errors.company = '会社名を入力してください。';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = '正しいメールアドレスを入力してください。';

    if (Object.keys(errors).length) return fail(400, { errors, values });

    const { error } = await supabase.from('whitepaper_submissions').insert({
      last_name,
      first_name,
      company,
      email,
      phone: phone || null,
      interest: INTERESTS.includes(interest) ? interest : 'その他',
      message: message || null,
      agreed
    });

    if (error) {
      return fail(500, { values, formError: '送信に失敗しました。時間をおいて再度お試しください。' });
    }
    return { success: true };
  }
};
