import { NextRequest, NextResponse } from 'next/server';
import { adminCookieName } from '@/lib/supabase-admin';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  try {
    if (req.headers.get('origin') && new URL(req.headers.get('origin')!).host !== req.nextUrl.host) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    const { email, password } = await req.json();
    if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length < 8 || password.length > 128) return NextResponse.json({ error: 'ایمیل یا رمز عبور معتبر نیست.' }, { status: 400 });
    const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return NextResponse.json({ error: 'اتصال احراز هویت تنظیم نشده است.' }, { status: 503 });
    const response = await fetch(`${url}/auth/v1/token?grant_type=password`, { method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }), cache: 'no-store' });
    const data = await response.json();
    if (!response.ok || !data.access_token) return NextResponse.json({ error: 'ورود انجام نشد؛ ایمیل و رمز عبور را بررسی کنید.' }, { status: 401 });
    const result = NextResponse.json({ success: true, isAdmin: false, setupRequired: true, email: data.user?.email });
    result.cookies.set(adminCookieName, data.access_token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: Math.min(Number(data.expires_in) || 3600, 3600) });
    const membership = await fetch(`${url}/rest/v1/store_admins?select=user_id&user_id=eq.${encodeURIComponent(data.user.id)}`, { headers: { apikey: key, Authorization: `Bearer ${data.access_token}` }, cache: 'no-store' });
    if (membership.ok && (await membership.json()).length === 1) return NextResponse.json({ success: true, isAdmin: true, email: data.user?.email }, { headers: result.headers });
    return result;
  } catch { return NextResponse.json({ error: 'خطای داخلی ورود.' }, { status: 500 }); }
}
