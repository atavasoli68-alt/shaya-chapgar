import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { getAdminContext, isSameOrigin } from '@/lib/supabase-admin';
export const runtime='nodejs';
const map=(c:any)=>({...c,parentId:c.parent_id,sortOrder:c.sort_order,isActive:c.is_active,createdAt:c.created_at});
export async function GET(req:NextRequest){
  try{
    const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY;
    if(!url||!key)return NextResponse.json({error:'Database is not configured'},{status:503});
    const adminView=req.nextUrl.searchParams.get('admin')==='1';
    const admin=adminView?await getAdminContext():null;
    if(adminView&&!admin)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
    const r=await fetch(`${url}/rest/v1/categories?select=*${adminView?'':'&is_active=eq.true'}&order=sort_order.asc,name.asc`,{headers:{apikey:key,Authorization:admin?.token?`Bearer ${admin.token}`:`Bearer ${key}`},cache:'no-store'});
    if(!r.ok)return NextResponse.json({error:'Could not load categories'},{status:503});
    return NextResponse.json((await r.json()).map(map));
  }catch{return NextResponse.json({error:'خطا در دریافت دسته‌بندی‌ها.'},{status:500});}
}
export async function POST(req:NextRequest){
  if(!isSameOrigin(req))return NextResponse.json({error:'درخواست نامعتبر است.'},{status:403});
  const a=await getAdminContext();if(!a)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
  try{
    const b=await req.json(),name=String(b.name||'').trim(),slug=String(b.slug||'').trim();
    if(name.length<2||!slug)return NextResponse.json({error:'نام و نشانی دسته‌بندی الزامی است.'},{status:400});
    const row={id:String(b.id||randomUUID()),name,slug,description:String(b.description||''),image:b.image||null,parent_id:b.parentId||null,sort_order:Number(b.sortOrder)||0,is_active:b.isActive!==false};
    const r=await fetch(`${a.url}/rest/v1/categories`,{method:'POST',headers:{apikey:a.key,Authorization:`Bearer ${a.token}`,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(row),cache:'no-store'});
    if(!r.ok)return NextResponse.json({error:'ذخیره دسته‌بندی انجام نشد.'},{status:400});
    return NextResponse.json(map((await r.json())[0]),{status:201});
  }catch{return NextResponse.json({error:'خطا در ذخیره دسته‌بندی.'},{status:500});}
}
