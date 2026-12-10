import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return NextResponse.json({ error: 'Database is not configured' }, { status: 503 });
    const response = await fetch(`${url}/rest/v1/products?select=id,name,slug,description,price,sku,stock,images,category_id,brand,is_featured&is_active=eq.true&order=is_featured.desc,name.asc`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: 'no-store',
    });
    if (!response.ok) return NextResponse.json({ error: 'Could not load products' }, { status: 503 });
    const products = await response.json();
    return NextResponse.json({ products });
  } catch {
    return NextResponse.json({ error: 'Could not load products' }, { status: 500 });
  }
}
