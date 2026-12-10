import { cookies } from 'next/headers';

const cookieName = 'shaya_admin_access';

export async function getAdminContext() {
  const token = (await cookies()).get(cookieName)?.value;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!token || !url || !key) return null;
  const auth = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, Authorization: `Bearer ${token}` }, cache: 'no-store' });
  if (!auth.ok) return null;
  const user = await auth.json();
  if (!user?.id) return null;
  const membership = await fetch(`${url}/rest/v1/store_admins?select=user_id&user_id=eq.${encodeURIComponent(user.id)}`, { headers: { apikey: key, Authorization: `Bearer ${token}` }, cache: 'no-store' });
  if (!membership.ok) return null;
  const rows = await membership.json();
  if (!Array.isArray(rows) || rows.length !== 1) return null;
  return { token, user, url, key };
}

export function isSameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try { return new URL(origin).host === new URL(req.url).host; } catch { return false; }
}

export const adminCookieName = cookieName;
