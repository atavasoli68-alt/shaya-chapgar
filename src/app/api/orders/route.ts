import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { getAdminContext, isSameOrigin } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

function headers() {
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!key || !process.env.SUPABASE_URL) throw new Error('Database is not configured');
  return { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
  try {
    const body = await req.json();
    const customerName = String(body.customerName ?? '').trim();
    const customerPhone = String(body.customerPhone ?? '').trim();
    const customerEmail = String(body.customerEmail ?? '').trim();
    const city = String(body.city ?? '').trim();
    const address = String(body.address ?? '').trim();
    const notes = String(body.notes ?? '').trim();
    const incoming = Array.isArray(body.items) ? body.items : [];
    if (customerName.length < 2 || customerName.length > 120 ||
        customerPhone.length < 7 || customerPhone.length > 30 ||
        !/^[+()0-9.\s-]+$/.test(customerPhone) ||
        (customerEmail && (customerEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail))) ||
        incoming.length < 1 || incoming.length > 50) {
      return NextResponse.json({ error: 'اطلاعات سفارش کامل یا معتبر نیست.' }, { status: 400 });
    }
    const ids: string[] = Array.from(new Set<string>(incoming.map((item: any): string => String(item.productId ?? '')).filter((id: string) => Boolean(id))));
    if (!ids.length || ids.length !== incoming.length || ids.some(id => !/^[a-zA-Z0-9_-]{1,100}$/.test(id))) return NextResponse.json({ error: 'فهرست محصولات معتبر نیست.' }, { status: 400 });

    const url = process.env.SUPABASE_URL!;
    const params = new URLSearchParams({ select: 'id,name,price,is_active', id: `in.(${ids.join(',')})`, is_active: 'eq.true' });
    const productResponse = await fetch(`${url}/rest/v1/products?${params}`, { headers: headers(), cache: 'no-store' });
    if (!productResponse.ok) return NextResponse.json({ error: 'دریافت اطلاعات محصولات ناموفق بود.' }, { status: 503 });
    const products = await productResponse.json() as Array<{id:string;name:string;price:number}>;
    if (products.length !== ids.length) return NextResponse.json({ error: 'یک یا چند محصول دیگر در دسترس نیست.' }, { status: 400 });

    const items: Array<{productId:string;productName:string;quantity:number;price:number} | null> = incoming.map((item: any) => {
      const product = products.find(p => p.id === String(item.productId));
      const quantity = Number(item.quantity);
      const price = Number(product?.price);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 100 || !Number.isFinite(price) || price < 0) return null;
      return { productId: product.id, productName: product.name, quantity, price };
    });
    if (items.some(item => item === null)) return NextResponse.json({ error: 'قیمت یک یا چند کالا هنوز تأیید نشده است؛ لطفاً استعلام قیمت ثبت کنید.' }, { status: 409 });

    const validItems = items as Array<{productId:string;productName:string;quantity:number;price:number}>;
    const totalAmount = validItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderNumber = `SH-${Date.now().toString(36).toUpperCase()}-${randomUUID().slice(0, 6).toUpperCase()}`;
    const saved = await fetch(`${url}/rest/v1/store_orders`, {
      method: 'POST', headers: headers(), cache: 'no-store',
      body: JSON.stringify({
        order_number: orderNumber, customer_name: customerName,
        customer_email: customerEmail || null, customer_phone: customerPhone,
        address: address || null, city: city || null, notes: [notes, validItems.some(item => item.price === 0) ? 'درخواست استعلام قیمت؛ سفارش تا تأیید قیمت قطعی نیست.' : ''].filter(Boolean).join('\n') || null,
        items: validItems, total_amount: totalAmount, status: 'pending',
      }),
    });
    if (!saved.ok) return NextResponse.json({ error: 'ثبت سفارش در حال حاضر ممکن نیست.' }, { status: 503 });
    return NextResponse.json({ orderNumber, totalAmount }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'خطای داخلی در ثبت سفارش.' }, { status: 500 });
  }
}

function mapOrder(o:any){return {...o,orderNumber:o.order_number,customerName:o.customer_name,customerEmail:o.customer_email,customerPhone:o.customer_phone,totalAmount:Number(o.total_amount),createdAt:o.created_at};}

export async function GET(){
  const a=await getAdminContext();if(!a)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
  try{
    const r=await fetch(`${a.url}/rest/v1/store_orders?select=*&order=created_at.desc&limit=300`,{headers:{apikey:a.key,Authorization:`Bearer ${a.token}`},cache:'no-store'});
    if(!r.ok)return NextResponse.json({error:'دریافت سفارش‌ها انجام نشد.'},{status:503});
    return NextResponse.json((await r.json()).map(mapOrder));
  }catch{return NextResponse.json({error:'خطا در دریافت سفارش‌ها.'},{status:500});}
}

export async function PATCH(req:NextRequest){
  if(!isSameOrigin(req))return NextResponse.json({error:'درخواست نامعتبر است.'},{status:403});
  const a=await getAdminContext();if(!a)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
  try{
    const {id,status}=await req.json();
    const allowed=['pending','confirmed','processing','shipped','delivered','completed','cancelled'];
    if(typeof id!=='string'||!allowed.includes(status))return NextResponse.json({error:'وضعیت سفارش معتبر نیست.'},{status:400});
    const r=await fetch(`${a.url}/rest/v1/store_orders?id=eq.${encodeURIComponent(id)}`,{method:'PATCH',headers:{apikey:a.key,Authorization:`Bearer ${a.token}`,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({status,updated_at:new Date().toISOString()}),cache:'no-store'});
    if(!r.ok)return NextResponse.json({error:'بروزرسانی سفارش انجام نشد.'},{status:400});
    const rows=await r.json();if(!rows.length)return NextResponse.json({error:'سفارش پیدا نشد.'},{status:404});
    return NextResponse.json(mapOrder(rows[0]));
  }catch{return NextResponse.json({error:'خطا در بروزرسانی سفارش.'},{status:500});}
}
