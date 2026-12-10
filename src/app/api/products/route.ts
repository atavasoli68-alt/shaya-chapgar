import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { getAdminContext, isSameOrigin } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

function mapProduct(p: any) {
  return { ...p, categoryId: p.category_id, comparePrice: p.compare_price, isActive: p.is_active, isFeatured: p.is_featured, createdAt: p.created_at, updatedAt: p.updated_at };
}

export async function GET(req: NextRequest) {
  try {
    const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return NextResponse.json({ error: 'Database is not configured' }, { status: 503 });
    const adminView = req.nextUrl.searchParams.get('admin') === '1';
    const admin = adminView ? await getAdminContext() : null;
    if (adminView && !admin) return NextResponse.json({ error: 'دسترسی مدیر لازم است.' }, { status: 401 });
    const filter = adminView ? '' : '&is_active=eq.true';
    const response = await fetch(`${url}/rest/v1/products?select=id,name,slug,description,price,compare_price,sku,stock,images,category_id,brand,is_active,is_featured,created_at,updated_at${filter}&order=is_featured.desc,name.asc`, { headers: { apikey: key, Authorization: admin?.token ? `Bearer ${admin.token}` : `Bearer ${key}` }, cache: 'no-store' });
    if (!response.ok) return NextResponse.json({ error: 'Could not load products' }, { status: 503 });
    const products = (await response.json()).map(mapProduct);
    return NextResponse.json({ products });
  } catch { return NextResponse.json({ error: 'Could not load products' }, { status: 500 }); }
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
  const admin = await getAdminContext();
  if (!admin) return NextResponse.json({ error: 'دسترسی مدیر لازم است.' }, { status: 401 });
  try {
    const b = await req.json();
    const name = String(b.name ?? '').trim(), slug = String(b.slug ?? '').trim();
    const price = Number(b.price), stock = Number(b.stock ?? 0);
    if (name.length < 2 || !slug || !Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0) return NextResponse.json({ error: 'اطلاعات محصول معتبر نیست.' }, { status: 400 });
    const row = { id: String(b.id || randomUUID()), name, slug, description: String(b.description || ''), price, compare_price: b.comparePrice === '' || b.comparePrice == null ? null : Number(b.comparePrice), sku: String(b.sku || ''), stock, images: Array.isArray(b.images) ? b.images : [], category_id: b.categoryId || null, brand: b.brand || null, is_active: b.isActive !== false, is_featured: Boolean(b.isFeatured) };
    const response = await fetch(`${admin.url}/rest/v1/products`, { method: 'POST', headers: { apikey: admin.key, Authorization: `Bearer ${admin.token}`, 'Content-Type': 'application/json', Prefer: 'return=representation' }, body: JSON.stringify(row), cache: 'no-store' });
    if (!response.ok) return NextResponse.json({ error: 'ذخیره محصول انجام نشد؛ شناسه یا نشانی محصول تکراری است.' }, { status: 400 });
    return NextResponse.json(mapProduct((await response.json())[0]), { status: 201 });
  } catch { return NextResponse.json({ error: 'خطا در ذخیره محصول.' }, { status: 500 }); }
}
