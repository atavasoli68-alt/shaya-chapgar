import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    { error: 'احراز هویت قدیمی غیرفعال شده است. از ورود امن Supabase استفاده کنید.' },
    { status: 410 }
  );
}
