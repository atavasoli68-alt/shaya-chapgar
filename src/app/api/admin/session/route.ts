import { NextResponse } from 'next/server';
import { getAdminContext, adminCookieName } from '@/lib/supabase-admin';
import { cookies } from 'next/headers';
export const runtime = 'nodejs';
export async function GET() {
  const ctx = await getAdminContext();
  return NextResponse.json({ authenticated: Boolean(ctx), email: ctx?.user?.email || null });
}
export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(adminCookieName, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 });
  return response;
}
