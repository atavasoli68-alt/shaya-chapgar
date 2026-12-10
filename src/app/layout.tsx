import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'شایا چاپگر آریا | فروشگاه تخصصی تجهیزات اداری',
  description: 'خرید تجهیزات چاپ و اداری، کاغذ، مواد مصرفی و کارتریج به همراه مشاوره تخصصی و مرکز دانلود درایور شایا چاپگر.',
  keywords: ['شایا چاپگر', 'تجهیزات اداری', 'کاغذ', 'کارتریج', 'پرینتر', 'درایور پرینتر'],
  openGraph: { title: 'شایا چاپگر آریا', description: 'راهکارهای هوشمند چاپ و اداری', locale: 'fa_IR', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head><link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet" /></head>
      <body suppressHydrationWarning>{children}<Toaster position="bottom-left" toastOptions={{ style: { fontFamily: 'Vazirmatn, sans-serif', direction: 'rtl', borderRadius: '12px' } }} /></body>
    </html>
  );
}
