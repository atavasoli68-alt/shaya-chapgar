import Link from 'next/link';
import { ArrowLeft, ArrowUpLeft, BadgeCheck, Boxes, ChevronLeft, Cpu, Headphones, PackageCheck, Printer, Search, ShieldCheck, Truck, Zap } from 'lucide-react';

const categories = [
  { icon: Printer, title: 'پرینتر و دستگاه چاپ', desc: 'لیزری، جوهرافشان و چندکاره', href: '/shop/products?category=printers', number: '01' },
  { icon: Boxes, title: 'مواد مصرفی و کارتریج', desc: 'تونر، درام و قطعات مصرفی', href: '/shop/products?category=consumables', number: '02' },
  { icon: Cpu, title: 'تجهیزات بانکی و فروشگاهی', desc: 'ملزومات فروش و پرداخت', href: '/shop/products?category=banking', number: '03' },
  { icon: PackageCheck, title: 'کاغذ و ملزومات اداری', desc: 'انواع کاغذ و لوازم پرمصرف', href: '/shop/products?category=paper', number: '04' },
];

const services = [
  { icon: Headphones, title: 'مشاوره تخصصی', desc: 'انتخاب دقیق محصول متناسب با نیاز و بودجه شما' },
  { icon: ShieldCheck, title: 'تضمین اصالت کالا', desc: 'اطمینان از کیفیت و اصالت محصولات خریداری‌شده' },
  { icon: Truck, title: 'ارسال و پیگیری', desc: 'هماهنگی سفارش و اطلاع‌رسانی وضعیت ارسال' },
];

export default function Home() {
  return (
    <main className="shaya-shell" dir="rtl">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="topline"><div className="wrap topline-inner"><span><span className="live-dot" /> همراه مطمئن کسب‌وکار شما در تجهیزات اداری</span><span>پشتیبانی و ثبت درخواست خرید و خدمات</span></div></div>
      <header className="site-header"><div className="wrap header-inner">
        <Link href="/" className="brand"><span className="brand-mark">ش<span>.</span></span><span className="brand-copy"><b>شایا چاپگر</b><small>تجهیزات اداری و راهکارهای چاپ</small></span></Link>
        <nav className="main-nav"><Link href="/">خانه</Link><Link href="/shop/products">فروشگاه</Link><Link href="/#categories">دسته‌بندی‌ها</Link><Link href="/#services">خدمات شایا</Link><Link href="/blog">مجله</Link><Link href="/#contact">تماس با ما</Link></nav>
        <div className="header-actions"><Link className="search-link" href="/shop/products"><Search size={17}/><span>جستجوی محصولات</span></Link><Link className="cart-link" href="/shop/cart">سبد خرید <ArrowLeft size={16}/></Link></div>
      </div></header>
      <section className="hero"><div className="wrap hero-grid">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> راهکارهای هوشمند چاپ و اداری <span className="eyebrow-chip">SHAYA / 2026</span></div>
          <h1>تجهیزات اداری،<br/><span>با انتخابی دقیق‌تر.</span></h1>
          <p className="hero-lead">از کاغذ و مواد مصرفی تا دستگاه‌های چاپ و تجهیزات تخصصی؛ هر آنچه برای کار روان‌تر و حرفه‌ای‌تر نیاز دارید، در شایا چاپگر.</p>
          <div className="hero-buttons"><Link href="/shop/products" className="button-primary">ورود به فروشگاه <ArrowLeft size={18}/></Link><Link href="/forms/consultation" className="button-ghost">دریافت مشاوره <ArrowUpLeft size={17}/></Link></div>
          <div className="hero-trust"><span><BadgeCheck size={16}/> انتخاب آگاهانه</span><span><Zap size={16}/> پاسخ‌گویی سریع</span><span><ShieldCheck size={16}/> خرید مطمئن</span></div>
        </div>
        <div className="hero-art" aria-label="تصویر گرافیکی تجهیزات چاپ">
          <div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/>
          <div className="art-label label-top"><span className="live-dot"/> PRINT / OFFICE / SUPPLY</div>
          <div className="device-card"><div className="device-top"><span>SHAYA SYSTEMS</span><span className="device-status">● ONLINE</span></div><div className="printer-visual"><div className="printer-top"/><div className="printer-body"><div className="printer-panel"><i/><i/><i/></div><div className="printer-slot"/></div><div className="paper-sheet"/></div><div className="device-bottom"><span>PRECISION PRINTING</span><b>01 <small>/ 04</small></b></div></div>
          <div className="floating-tag tag-orange"><span className="tag-icon"><PackageCheck size={17}/></span><span><b>ملزومات کامل</b><small>برای محیط کار شما</small></span></div>
          <div className="floating-tag tag-blue"><span className="tag-icon"><Cpu size={17}/></span><span><b>تجهیزات تخصصی</b><small>انتخاب حرفه‌ای</small></span></div>
          <div className="art-index">SC / 01—26</div>
        </div>
      </div><div className="hero-bottom-line"><div className="wrap"><span>01 — فروش تخصصی</span><span>02 — پشتیبانی</span><span>03 — راهکار سازمانی</span><span className="scroll-hint">SCROLL TO EXPLORE ↓</span></div></div></section>
      <section className="metrics"><div className="wrap metrics-grid"><div><b>01</b><span>تجهیزات و ملزومات اداری</span></div><div><b>02</b><span>تأمین نیازهای چاپ</span></div><div><b>03</b><span>مشاوره پیش از خرید</span></div><div><b>04</b><span>خدمات و پشتیبانی</span></div></div></section>
      <section className="section categories-section" id="categories"><div className="wrap"><div className="section-head"><div><span className="section-kicker">EXPLORE CATEGORIES / 01</span><h2>هر بخش از کار،<br/><em>تجهیزات خودش را می‌خواهد.</em></h2></div><Link href="/shop/products" className="text-link">مشاهده همه محصولات <ArrowLeft size={17}/></Link></div>
        <div className="category-grid">{categories.map((item) => { const Icon = item.icon; return <Link href={item.href} className="category-card" key={item.number}><div className="category-top"><span>{item.number} / CATEGORY</span><ArrowUpLeft size={18}/></div><div className="category-icon"><Icon size={27}/></div><h3>{item.title}</h3><p>{item.desc}</p><div className="category-bottom"><span>مشاهده محصولات</span><ChevronLeft size={17}/></div></Link>})}</div>
      </div></section>
      <section className="feature-band"><div className="wrap feature-inner"><div><span className="section-kicker">WHY SHAYA / 02</span><h2>فقط فروش محصول نیست؛<br/><span>همراهی تا انتخاب درست است.</span></h2></div><p>برای خرید تجهیزات اداری، جزئیات اهمیت دارند. ما کمک می‌کنیم محصول مناسب را بشناسید، نیازتان را دقیق‌تر تعریف کنید و با اطمینان تصمیم بگیرید.</p><Link href="/forms/consultation" className="button-primary">با کارشناسان صحبت کنید <ArrowLeft size={17}/></Link></div></section>
      <section className="section services-section" id="services"><div className="wrap"><div className="section-head"><div><span className="section-kicker">SHAYA EXPERIENCE / 03</span><h2>تجربه‌ای ساده‌تر<br/><em>از شروع تا پشتیبانی.</em></h2></div></div><div className="services-grid">{services.map((s,i)=>{const Icon=s.icon;return <div className="service-item" key={s.title}><span className="service-number">0{i+1}</span><div className="service-icon"><Icon size={23}/></div><h3>{s.title}</h3><p>{s.desc}</p></div>})}</div></div></section>
      <section className="download-strip"><div className="wrap download-inner"><div><span className="section-kicker">DRIVER & SUPPORT CENTER / 04</span><h2>دستگاهتان آماده کار نیست؟</h2><p>درایورها، فایل‌های راهنما و درخواست خدمات را از مرکز پشتیبانی شایا دنبال کنید.</p></div><Link href="/drivers" className="button-primary">ورود به مرکز دانلود <ArrowLeft size={18}/></Link></div></section>
      <footer className="site-footer" id="contact"><div className="wrap footer-inner"><Link href="/" className="brand"><span className="brand-mark">ش<span>.</span></span><span className="brand-copy"><b>شایا چاپگر</b><small>تجهیزات اداری و راهکارهای چاپ</small></span></Link><p>شایا چاپگر آریا — انتخابی مطمئن برای نیازهای چاپ و اداری شما.</p><div className="footer-links"><Link href="/shop/products">فروشگاه</Link><Link href="/blog">مجله</Link><Link href="/forms/contact">تماس با ما</Link><Link href="/admin/dashboard">مدیریت</Link></div><span className="copyright">© SHAYA CHAPGAR</span></div></footer>
    </main>
  );
}
