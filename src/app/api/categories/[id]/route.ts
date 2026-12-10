import { NextRequest,NextResponse } from 'next/server';
import { getAdminContext,isSameOrigin } from '@/lib/supabase-admin';
export const runtime='nodejs';
export async function PUT(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 if(!isSameOrigin(req))return NextResponse.json({error:'درخواست نامعتبر است.'},{status:403});
 const a=await getAdminContext();if(!a)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
 try{
  const {id}=await params,b=await req.json(),patch:any={};
  if(b.name!==undefined)patch.name=String(b.name).trim();
  if(b.slug!==undefined)patch.slug=String(b.slug).trim();
  if(b.description!==undefined)patch.description=String(b.description);
  if(b.parentId!==undefined)patch.parent_id=b.parentId||null;
  if(b.sortOrder!==undefined)patch.sort_order=Number(b.sortOrder)||0;
  if(b.isActive!==undefined)patch.is_active=Boolean(b.isActive);
  const r=await fetch(`${a.url}/rest/v1/categories?id=eq.${encodeURIComponent(id)}`,{method:'PATCH',headers:{apikey:a.key,Authorization:`Bearer ${a.token}`,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(patch),cache:'no-store'});
  if(!r.ok)return NextResponse.json({error:'ویرایش دسته‌بندی انجام نشد.'},{status:400});
  const rows=await r.json();if(!rows.length)return NextResponse.json({error:'دسته‌بندی یافت نشد.'},{status:404});
  const c=rows[0];return NextResponse.json({...c,parentId:c.parent_id,sortOrder:c.sort_order,isActive:c.is_active,createdAt:c.created_at});
 }catch{return NextResponse.json({error:'خطا در ویرایش دسته‌بندی.'},{status:500});}
}
export async function DELETE(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 if(!isSameOrigin(req))return NextResponse.json({error:'درخواست نامعتبر است.'},{status:403});
 const a=await getAdminContext();if(!a)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
 try{
  const {id}=await params;
  const r=await fetch(`${a.url}/rest/v1/categories?id=eq.${encodeURIComponent(id)}`,{method:'PATCH',headers:{apikey:a.key,Authorization:`Bearer ${a.token}`,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({is_active:false}),cache:'no-store'});
  if(!r.ok)return NextResponse.json({error:'غیرفعال‌سازی دسته‌بندی انجام نشد.'},{status:400});
  return NextResponse.json({success:true});
 }catch{return NextResponse.json({error:'خطا در حذف دسته‌بندی.'},{status:500});}
}
