import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  try {
    if (req.headers.get('origin') && new URL(req.headers.get('origin')!).host !== req.nextUrl.host) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    const { email, password } = await req.json();
    if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length < 10 || password.length > 128) return NextResponse.json({ error: 'ایمیل معتبر و رمز حداقل ۱۰ کاراکتری لازم است.' }, { status: 400 });
    const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return NextResponse.json({ error: 'اتصال احراز هویت تنظیم نشده است.' }, { status: 503 });
    const response = await fetch(`${url}/auth/v1/signup`, { method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }), cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.msg || data.message || 'ساخت حساب انجام نشد؛ ممکن است ایمیل قبلاً ثبت شده باشد.' }, { status: 400 });
    return NextResponse.json({ success: true, confirmationRequired: !data.access_token, message: data.access_token ? 'حساب ساخته شد؛ اکنون وارد شوید.' : 'حساب ساخته شد. ایمیل تأیید را باز کنید، سپس وارد شوید.' }, { status: 201 });
  } catch { return NextResponse.json({ error: 'خطای داخلی ساخت حساب.' }, { status: 500 }); }
}
