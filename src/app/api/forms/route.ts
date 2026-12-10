import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const allowedTypes = new Set(['consultation', 'contact', 'quote', 'support']);

export async function POST(req: NextRequest) {
  try {
    const { formType, data } = await req.json();
    if (typeof formType !== 'string' || !allowedTypes.has(formType) || !data || typeof data !== 'object' || Array.isArray(data)) {
      return NextResponse.json({ error: 'درخواست معتبر نیست.' }, { status: 400 });
    }
    const cleanData: Record<string, string> = {};
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      if (typeof value === 'string') cleanData[key.slice(0, 60)] = value.trim().slice(0, 3000);
    }
    if (!cleanData.name || cleanData.name.length < 2 || !cleanData.phone || cleanData.phone.length < 7) {
      return NextResponse.json({ error: 'نام و شماره تماس معتبر الزامی است.' }, { status: 400 });
    }
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return NextResponse.json({ error: 'اتصال پایگاه داده تنظیم نشده است.' }, { status: 503 });
    const response = await fetch(`${url}/rest/v1/form_submissions`, {
      method: 'POST', cache: 'no-store',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ form_type: formType, data: cleanData, status: 'new' }),
    });
    if (!response.ok) return NextResponse.json({ error: 'ثبت درخواست انجام نشد.' }, { status: 503 });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'خطای داخلی در ثبت درخواست.' }, { status: 500 });
  }
}
