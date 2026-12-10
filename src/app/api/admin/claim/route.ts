import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { adminCookieName } from '@/lib/supabase-admin';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  try {
    if (req.headers.get('origin') && new URL(req.headers.get('origin')!).host !== req.nextUrl.host) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    const { setupToken } = await req.json();
    if (typeof setupToken !== 'string' || setupToken.length < 30 || setupToken.length > 200) return NextResponse.json({ error: 'کد راه‌اندازی معتبر نیست.' }, { status: 400 });
    const token = (await cookies()).get(adminCookieName)?.value;
    const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_PUBLISHABLE_KEY;
    if (!token || !url || !key) return NextResponse.json({ error: 'ابتدا وارد حساب شوید.' }, { status: 401 });
    const response = await fetch(`${url}/rest/v1/rpc/claim_store_admin`, { method: 'POST', headers: { apikey: key, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_setup_token: setupToken }), cache: 'no-store' });
    if (!response.ok) return NextResponse.json({ error: 'کد نامعتبر است یا راه‌اندازی مدیر قبلاً انجام شده.' }, { status: 403 });
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: 'خطا در راه‌اندازی مدیر.' }, { status: 500 }); }
}
