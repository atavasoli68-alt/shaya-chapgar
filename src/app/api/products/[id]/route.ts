import { NextRequest, NextResponse } from 'next/server';
import { getAdminContext, isSameOrigin } from '@/lib/supabase-admin';
export const runtime = 'nodejs';

export async function GET(_req: NextRequest, { params }: { params: Promise<{id:string}> }) {
  try {
    const {id}=await params, url=process.env.SUPABASE_URL, key=process.env.SUPABASE_PUBLISHABLE_KEY;
    if(!url||!key) return NextResponse.json({error:'Database is not configured'},{status:503});
    const response=await fetch(`${url}/rest/v1/products?select=*&or=(id.eq.${encodeURIComponent(id)},slug.eq.${encodeURIComponent(id)})&is_active=eq.true`,{headers:{apikey:key,Authorization:`Bearer ${key}`},cache:'no-store'});
    if(!response.ok) return NextResponse.json({error:'Could not load product'},{status:503});
    const rows=await response.json(); if(!rows.length) return NextResponse.json({error:'محصول یافت نشد.'},{status:404});
    const p=rows[0]; return NextResponse.json({...p,categoryId:p.category_id,comparePrice:p.compare_price,isActive:p.is_active,isFeatured:p.is_featured,createdAt:p.created_at});
  }catch{return NextResponse.json({error:'خطا در دریافت محصول.'},{status:500});}
}

export async function PUT(req:NextRequest,{params}:{params:Promise<{id:string}>}) {
  if(!isSameOrigin(req)) return NextResponse.json({error:'درخواست نامعتبر است.'},{status:403});
  const admin=await getAdminContext(); if(!admin) return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
  try {
    const {id}=await params,b=await req.json();
    const patch:any={};
    if(b.name!==undefined) patch.name=String(b.name).trim();
    if(b.slug!==undefined) patch.slug=String(b.slug).trim();
    if(b.description!==undefined) patch.description=String(b.description);
    if(b.price!==undefined) patch.price=Number(b.price);
    if(b.comparePrice!==undefined) patch.compare_price=b.comparePrice===''?null:Number(b.comparePrice);
    if(b.sku!==undefined) patch.sku=String(b.sku);
    if(b.stock!==undefined) patch.stock=Number(b.stock);
    if(b.images!==undefined) patch.images=Array.isArray(b.images)?b.images:[];
    if(b.categoryId!==undefined) patch.category_id=b.categoryId||null;
    if(b.brand!==undefined) patch.brand=b.brand||null;
    if(b.isActive!==undefined) patch.is_active=Boolean(b.isActive);
    if(b.isFeatured!==undefined) patch.is_featured=Boolean(b.isFeatured);
    if(patch.price!==undefined&&(!Number.isFinite(patch.price)||patch.price<0)) return NextResponse.json({error:'قیمت معتبر نیست.'},{status:400});
    const response=await fetch(`${admin.url}/rest/v1/products?id=eq.${encodeURIComponent(id)}`,{method:'PATCH',headers:{apikey:admin.key,Authorization:`Bearer ${admin.token}`,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(patch),cache:'no-store'});
    if(!response.ok) return NextResponse.json({error:'ویرایش محصول انجام نشد.'},{status:400});
    const rows=await response.json(); if(!rows.length) return NextResponse.json({error:'محصول یافت نشد.'},{status:404});
    const p=rows[0]; return NextResponse.json({...p,categoryId:p.category_id,comparePrice:p.compare_price,isActive:p.is_active,isFeatured:p.is_featured,createdAt:p.created_at});
  }catch{return NextResponse.json({error:'خطا در ویرایش محصول.'},{status:500});}
}

export async function DELETE(req:NextRequest,{params}:{params:Promise<{id:string}>}) {
  if(!isSameOrigin(req)) return NextResponse.json({error:'درخواست نامعتبر است.'},{status:403});
  const admin=await getAdminContext(); if(!admin) return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
  try {
    const {id}=await params;
    const response=await fetch(`${admin.url}/rest/v1/products?id=eq.${encodeURIComponent(id)}`,{method:'PATCH',headers:{apikey:admin.key,Authorization:`Bearer ${admin.token}`,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({is_active:false}),cache:'no-store'});
    if(!response.ok) return NextResponse.json({error:'غیرفعال‌سازی محصول انجام نشد.'},{status:400});
    return NextResponse.json({success:true});
  }catch{return NextResponse.json({error:'خطا در حذف محصول.'},{status:500});}
}
