import { NextRequest, NextResponse } from 'next/server';
import { getAdminContext, isSameOrigin } from '@/lib/supabase-admin';

export const runtime = 'nodejs';
const allowedTypes = new Set(['consultation', 'contact', 'quote', 'support']);

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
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

export async function GET(){
  const a=await getAdminContext();if(!a)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
  try{
    const r=await fetch(`${a.url}/rest/v1/form_submissions?select=*&order=created_at.desc&limit=300`,{headers:{apikey:a.key,Authorization:`Bearer ${a.token}`},cache:'no-store'});
    if(!r.ok)return NextResponse.json({error:'دریافت فرم‌ها انجام نشد.'},{status:503});
    const rows=await r.json();
    return NextResponse.json(rows.map((s:any)=>({...s,formType:s.form_type,createdAt:s.created_at})));
  }catch{return NextResponse.json({error:'خطا در دریافت فرم‌ها.'},{status:500});}
}
export async function PATCH(req:NextRequest){
  if(!isSameOrigin(req))return NextResponse.json({error:'درخواست نامعتبر است.'},{status:403});
  const a=await getAdminContext();if(!a)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
  try{
    const {id,status}=await req.json();
    if(typeof id!=='string'||!['new','read','replied'].includes(status))return NextResponse.json({error:'وضعیت فرم معتبر نیست.'},{status:400});
    const r=await fetch(`${a.url}/rest/v1/form_submissions?id=eq.${encodeURIComponent(id)}`,{method:'PATCH',headers:{apikey:a.key,Authorization:`Bearer ${a.token}`,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({status}),cache:'no-store'});
    if(!r.ok)return NextResponse.json({error:'بروزرسانی فرم انجام نشد.'},{status:400});
    const rows=await r.json();if(!rows.length)return NextResponse.json({error:'فرم یافت نشد.'},{status:404});
    const s=rows[0];return NextResponse.json({...s,formType:s.form_type,createdAt:s.created_at});
  }catch{return NextResponse.json({error:'خطا در بروزرسانی فرم.'},{status:500});}
}
