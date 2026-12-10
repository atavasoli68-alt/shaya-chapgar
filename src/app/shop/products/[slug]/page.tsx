'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowRight, Package, ShoppingCart, Phone, ShieldCheck, Truck } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { products as fallbackProducts, categories, money, type Product } from '@/lib/catalog';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = String(params.slug || '');
  const [product, setProduct] = useState<Product | undefined>(() => fallbackProducts.find(item => item.id === productId));
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/products', { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject()),
      fetch('/api/categories', { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject()),
    ]).then(([productData, categoryData]) => {
      if (!active) return;
      const rows = Array.isArray(productData?.products) ? productData.products : [];
      const found = rows.find((p: any) => String(p.id) === productId || String(p.slug) === productId);
      if (found) {
        const mapped: Product = {
          id: String(found.id),
          name: String(found.name || ''),
          category: String(found.category_id || found.categoryId || ''),
          price: Number(found.price) || 0,
          unit: Number(found.price) > 0 ? 'تومان' : 'استعلام قیمت',
          description: String(found.description || ''),
          sku: String(found.sku || ''),
          badge: found.is_featured ? 'پیشنهاد ویژه' : undefined,
        };
        setProduct(mapped);
        const cats = Array.isArray(categoryData) ? categoryData : [];
        const matchedCategory = cats.find((c: any) => String(c.id) === mapped.category);
        setCategoryName(matchedCategory?.name || categories.find(c => c.id === mapped.category)?.name || 'محصول');
      } else {
        const fallback = fallbackProducts.find(item => item.id === productId);
        setProduct(fallback);
        setCategoryName(categories.find(c => c.id === fallback?.category)?.name || 'محصول');
      }
    }).catch(() => {
      if (!active) return;
      const fallback = fallbackProducts.find(item => item.id === productId);
      setProduct(fallback);
      setCategoryName(categories.find(c => c.id === fallback?.category)?.name || 'محصول');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [productId]);

  if (loading && !product) {
    return <main dir="rtl" className="min-h-[60vh] bg-[#080d18] px-5 py-24 text-center text-white">در حال بارگذاری محصول...</main>;
  }

  if (!product) {
    return (
      <>
        <Header />
        <main dir="rtl" className="min-h-[60vh] bg-[#080d18] px-5 py-24 text-center text-white">
          <h1 className="text-2xl font-black">محصول پیدا نشد</h1>
          <Link href="/shop/products" className="mt-6 inline-flex items-center gap-2 text-sky-400">بازگشت به محصولات <ArrowRight size={16}/></Link>
        </main>
        <Footer />
      </>
    );
  }

  function handleAdd() {
    if (!product?.price) return;
    addItem({ productId: product.id, name: product.name, price: product.price });
    toast.success('به سبد خرید اضافه شد');
  }

  return (
    <>
      <Header />
      <main dir="rtl" className="min-h-screen bg-[#080d18] px-5 py-10 text-[#edf3fa]">
        <div className="mx-auto max-w-6xl">
          <nav className="mb-8 flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-sky-300">خانه</Link><span>/</span>
            <Link href="/shop/products" className="hover:text-sky-300">محصولات</Link><span>/</span>
            <span className="text-slate-300">{product.name}</span>
          </nav>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex min-h-80 items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-[#142238] to-[#091321]">
              <Package size={104} strokeWidth={1} className="text-sky-400/70"/>
            </div>
            <section className="rounded-3xl border border-white/10 bg-[#101b2c] p-7 md:p-9">
              <span className="rounded-lg bg-sky-400/10 px-3 py-1.5 text-xs text-sky-300">{categoryName || 'محصول'}</span>
              {product.badge && <span className="mr-2 text-xs text-orange-300">{product.badge}</span>}
              <h1 className="mt-5 text-3xl font-black leading-relaxed">{product.name}</h1>
              <p className="mt-4 text-sm leading-8 text-slate-400">{product.description}</p>
              <div className="mt-7 border-y border-white/10 py-5">
                <small className="text-slate-500">{product.unit}</small>
                <div className="mt-2 text-2xl font-black text-orange-300">{money(product.price)}</div>
                <div className="mt-2 text-xs text-slate-500">کد کالا: {product.sku}</div>
              </div>
              {product.price > 0 ? (
                <button onClick={handleAdd} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-4 font-bold text-slate-950 transition hover:bg-sky-400">
                  <ShoppingCart size={18}/> افزودن به سبد خرید
                </button>
              ) : (
                <Link href="/forms/consultation" className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-400 px-5 py-4 font-bold text-slate-950 transition hover:bg-orange-300">درخواست استعلام قیمت</Link>
              )}
              <div className="mt-7 grid grid-cols-3 gap-3 text-center text-xs text-slate-400">
                <div className="rounded-xl bg-white/[.04] p-3"><ShieldCheck className="mx-auto mb-2 text-sky-400" size={20}/>تضمین اصالت</div>
                <div className="rounded-xl bg-white/[.04] p-3"><Truck className="mx-auto mb-2 text-sky-400" size={20}/>هماهنگی ارسال</div>
                <div className="rounded-xl bg-white/[.04] p-3"><Phone className="mx-auto mb-2 text-sky-400" size={20}/>مشاوره خرید</div>
              </div>
            </section>
          </div>
          <div className="mt-8 rounded-3xl border border-white/10 bg-[#101b2c] p-7">
            <h2 className="text-xl font-bold">درباره این محصول</h2>
            <p className="mt-3 text-sm leading-8 text-slate-400">{product.description}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
