'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, LogIn, UserPlus, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login'|'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [setupToken, setSetupToken] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(mode === 'login' ? '/api/admin/login' : '/api/admin/signup', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'عملیات انجام نشد'); return; }
      if (mode === 'signup') {
        toast.success(data.message || 'حساب ساخته شد');
        setMode('login');
      } else if (data.isAdmin) {
        toast.success('ورود مدیر موفق بود');
        router.replace('/admin/dashboard');
      } else {
        setNeedsSetup(true);
        toast('برای اولین مدیر، کد راه‌اندازی یک‌بارمصرف لازم است.');
      }
    } catch { toast.error('خطا در ارتباط با سرور'); }
    finally { setLoading(false); }
  };

  const claimAdmin = async () => {
    if (!setupToken.trim()) { toast.error('کد راه‌اندازی را وارد کنید'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/admin/claim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ setupToken }) });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'راه‌اندازی مدیر انجام نشد'); return; }
      toast.success('حساب شما به‌عنوان مدیر اصلی فعال شد');
      router.replace('/admin/dashboard');
    } catch { toast.error('خطا در ارتباط با سرور'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-slate-950 font-black text-2xl shadow-xl">ش</div>
            <div className="text-white font-bold text-xl">شایا چاپگر آریا</div>
          </Link>
        </div>
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center"><ShieldCheck size={22}/></div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">پنل مدیریت امن</h1>
              <p className="text-gray-500 text-xs mt-1">ورود با Supabase Auth</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl mb-6">
            <button type="button" onClick={() => {setMode('login');setNeedsSetup(false);}} className={`rounded-lg py-2 text-sm font-semibold ${mode==='login'?'bg-white text-gray-900 shadow-sm':'text-gray-500'}`}>ورود</button>
            <button type="button" onClick={() => {setMode('signup');setNeedsSetup(false);}} className={`rounded-lg py-2 text-sm font-semibold ${mode==='signup'?'bg-white text-gray-900 shadow-sm':'text-gray-500'}`}>ساخت حساب</button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1.5 font-medium">ایمیل</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="input-field" placeholder="you@example.com" dir="ltr" required autoComplete="email"/>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1.5 font-medium">رمز عبور</label>
              <div className="relative">
                <input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} className="input-field pl-10" placeholder={mode==='signup'?'حداقل ۱۰ کاراکتر':'رمز عبور'} dir="ltr" minLength={mode==='signup'?10:8} required autoComplete={mode==='signup'?'new-password':'current-password'}/>
                <button type="button" onClick={()=>setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
              {mode==='login'?<LogIn size={18}/>:<UserPlus size={18}/>}
              {loading?'لطفاً صبر کنید...':mode==='login'?'ورود به پنل':'ایجاد حساب مدیر'}
            </button>
          </form>

          {needsSetup && mode==='login' && (
            <div className="mt-5 rounded-2xl border border-orange-200 bg-orange-50 p-4 space-y-3">
              <div className="text-sm font-bold text-orange-900">راه‌اندازی اولین مدیر</div>
              <p className="text-xs text-orange-800 leading-6">حساب شما ساخته شده، اما هنوز مدیر نیست. کد یک‌بارمصرف راه‌اندازی را وارد کنید. این کد فقط برای اولین مدیر قابل استفاده است.</p>
              <input value={setupToken} onChange={e=>setSetupToken(e.target.value)} className="input-field" placeholder="کد راه‌اندازی" dir="ltr" autoComplete="off"/>
              <button type="button" onClick={claimAdmin} disabled={loading} className="w-full rounded-xl bg-orange-500 text-slate-950 font-bold py-3">{loading?'در حال فعال‌سازی...':'فعال‌سازی دسترسی مدیر'}</button>
            </div>
          )}

          <div className="text-center mt-6">
            <Link href="/" className="text-sm text-gray-500 hover:text-blue-700">بازگشت به فروشگاه</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
