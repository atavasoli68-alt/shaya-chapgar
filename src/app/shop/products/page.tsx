'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, ArrowRight, SlidersHorizontal, Package, ArrowUpLeft, Eye } from 'lucide-react';
import { products, categories, money, type Product } from '@/lib/catalog';
import { useCartStore } from '@/store/cartStore';

type Category = { id: string; name: string };

export default function ProductsPage() {
  const [productList, setProductList] = useState<Product[]>(products);
  const [categoryList, setCategoryList] = useState<Category[]>(categories);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [added, setAdded] = useState('');
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/categories', { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject()),
      fetch('/api/products', { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject()),
    ]).then(([categoryData, productData]) => {
      if (!active) return;
      if (Array.isArray(categoryData)) {
        setCategoryList([{ id: 'all', name: 'همه محصولات' }, ...categoryData.map((c: any) => ({ id: String(c.id), name: String(c.name) }))]);
      }
      if (Array.isArray(productData?.products)) {
        setProductList(productData.products.map((p: any) => ({
          id: String(p.id),
          name: String(p.name || ''),
          category: String(p.category_id || p.categoryId || ''),
          price: Number(p.price) || 0,
          unit: Number(p.price) > 0 ? 'تومان' : 'استعلام قیمت',
          description: String(p.description || ''),
          sku: String(p.sku || ''),
          badge: p.is_featured ? 'پیشنهاد ویژه' : undefined,
        })));
      }
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  const visibleProducts = useMemo(() => {
    let list = productList.filter((p) =>
      (category === 'all' || p.category === category) &&
      (p.name + ' ' + p.description + ' ' + p.sku).toLowerCase().includes(query.trim().toLowerCase())
    );
    if (sort === 'low') list = [...list].sort((a, b) => (a.price || Infinity) - (b.price || Infinity));
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [productList, query, category, sort]);

  function addToCart(product: Product) {
    if (!product.price) return;
    addItem({ productId: product.id, name: product.name, price: product.price });
    setAdded(product.id);
    window.setTimeout(() => setAdded(''), 1600);
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#080d18] text-[#edf3fa]">
      <header className="border-b border-white/10 bg-[#0b1422]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-2xl font-black">ش<span className="text-orange-400">.</span></span>
            <span><b className="block text-base">شایا چاپگر</b><small className="text-xs text-slate-400">تجهیزات اداری و راهکارهای چاپ</small></span>
          </Link>
          <nav className="flex items-center gap-3 text-sm text-slate-300">
            <Link href="/" className="hover:text-sky-300">صفحه اصلی</Link>
            <Link href="/shop/cart" className="flex items-center gap-2 rounded-lg bg-orange-400 px-4 py-2 font-bold text-slate-950"><ShoppingCart size={16}/> سبد خرید</Link>
          </nav>
        </div>
      </header>

      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_0%,rgba(53,169,232,.17),transparent_55%)]">
        <div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
          <div className="mb-4 text-xs font-bold tracking-[.2em] text-sky-400">SHAYA / PRODUCT CATALOG</div>
          <h1 className="text-3xl font-black md:text-5xl">فروشگاه محصولات</h1>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-400">محصولات و ملزومات اداری شایا چاپگر؛ از کاغذ و مواد مصرفی تا تجهیزات چاپ و فروشگاهی.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3">
              <Search size={18} className="text-sky-400"/>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="نام محصول یا کد کالا را جستجو کنید..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"/>
            </label>
            <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-slate-300">
              <SlidersHorizontal size={16} className="text-orange-400"/>
              <select value={sort} onChange={e => setSort(e.target.value)} className="bg-transparent outline-none">
                <option value="featured" className="bg-[#101a2a]">پیشنهادی</option>
                <option value="low" className="bg-[#101a2a]">ارزان‌ترین</option>
                <option value="high" className="bg-[#101a2a]">گران‌ترین</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-7 flex flex-wrap gap-2">
          {categoryList.map(item => (
            <button key={item.id} onClick={() => setCategory(item.id)} className={`rounded-full border px-4 py-2 text-xs transition ${category === item.id ? 'border-sky-400 bg-sky-400/15 text-sky-300' : 'border-white/10 bg-white/[.03] text-slate-400 hover:border-white/30'}`}>
              {item.name}
            </button>
          ))}
        </div>
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-slate-400">{visibleProducts.length} محصول</p>
          <Link href="/forms/consultation" className="flex items-center gap-2 text-xs text-orange-400 hover:text-orange-300">استعلام و مشاوره خرید <ArrowUpLeft size={15}/></Link>
        </div>
        {visibleProducts.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map(product => (
              <article key={product.id} className="group flex flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-[#142238] to-[#0d1726] p-5 transition hover:-translate-y-1 hover:border-sky-400/40">
                <Link href={`/shop/products/${product.id}`} className="mb-5 flex h-36 items-center justify-center rounded-xl border border-white/5 bg-[#091321]" aria-label={`مشاهده ${product.name}`}>
                  <Package size={48} strokeWidth={1.2} className="text-sky-400/70 transition group-hover:scale-110 group-hover:text-sky-300"/>
                </Link>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-sky-400/10 px-2 py-1 text-[10px] text-sky-300">{categoryList.find(c => c.id === product.category)?.name || 'محصول'}</span>
                  {product.badge && <span className="text-[10px] text-orange-300">{product.badge}</span>}
                </div>
                <Link href={`/shop/products/${product.id}`} className="text-sm font-bold leading-7 hover:text-sky-300">{product.name}</Link>
                <p className="mt-2 min-h-12 text-xs leading-6 text-slate-400">{product.description}</p>
                <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/10 pt-4">
                  <div><small className="block text-[10px] text-slate-500">{product.unit}</small><b className="mt-1 block text-sm text-orange-300">{money(product.price)}</b></div>
                  {product.price > 0 ? (
                    <button onClick={() => addToCart(product)} className="rounded-lg bg-sky-500/15 px-3 py-2 text-xs font-bold text-sky-300 transition hover:bg-sky-500 hover:text-slate-950">{added === product.id ? 'اضافه شد ✓' : 'افزودن به سبد'}</button>
                  ) : (
                    <Link href="/forms/consultation" className="rounded-lg bg-orange-400/15 px-3 py-2 text-xs font-bold text-orange-300 hover:bg-orange-400 hover:text-slate-950">استعلام قیمت</Link>
                  )}
                </div>
                <small className="mt-3 text-[10px] text-slate-600">کد کالا: {product.sku}</small>
                <Link href={`/shop/products/${product.id}`} className="mt-3 flex items-center gap-1 text-xs text-sky-400"><Eye size={14}/> جزئیات محصول</Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[.03] py-20 text-center">
            <Search className="mx-auto mb-4 text-slate-500" size={34}/>
            <h2 className="font-bold">محصولی پیدا نشد</h2>
            <p className="mt-2 text-sm text-slate-500">عبارت جستجو یا دسته‌بندی را تغییر دهید.</p>
            <button onClick={() => {setQuery('');setCategory('all');}} className="mt-5 text-sm text-sky-400">پاک کردن فیلترها</button>
          </div>
        )}
      </section>
      <footer className="border-t border-white/10 bg-[#070c15]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-7 text-xs text-slate-500">
          <span>© شایا چاپگر آریا</span>
          <Link href="/" className="flex items-center gap-2 hover:text-sky-300"><ArrowRight size={14}/> بازگشت به صفحه اصلی</Link>
        </div>
      </footer>
    </main>
  );
}
