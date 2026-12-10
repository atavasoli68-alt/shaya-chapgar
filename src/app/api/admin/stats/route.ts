import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/supabase-admin';
export const runtime='nodejs';
export async function GET(){
 const a=await getAdminContext();if(!a)return NextResponse.json({error:'دسترسی مدیر لازم است.'},{status:401});
 try{
  const h={apikey:a.key,Authorization:`Bearer ${a.token}`};
  const [products,orders,forms]=await Promise.all([
   fetch(`${a.url}/rest/v1/products?select=id,is_active,price`,{headers:h,cache:'no-store'}),
   fetch(`${a.url}/rest/v1/store_orders?select=*&order=created_at.desc&limit=300`,{headers:h,cache:'no-store'}),
   fetch(`${a.url}/rest/v1/form_submissions?select=id,status`,{headers:h,cache:'no-store'})
  ]);
  if(!products.ok||!orders.ok||!forms.ok)return NextResponse.json({error:'دریافت آمار انجام نشد.'},{status:503});
  const ps=await products.json(),os=await orders.json(),fs=await forms.json();
  const month=new Date();month.setDate(1);month.setHours(0,0,0,0);
  const monthly=os.filter((o:any)=>new Date(o.created_at)>=month);
  const map=(o:any)=>({...o,orderNumber:o.order_number,customerName:o.customer_name,customerPhone:o.customer_phone,totalAmount:Number(o.total_amount),createdAt:o.created_at});
  return NextResponse.json({
   totalProducts:ps.length,activeProducts:ps.filter((p:any)=>p.is_active).length,
   totalOrders:os.length,monthlyOrders:monthly.length,
   totalRevenue:os.reduce((s:number,o:any)=>s+Number(o.total_amount||0),0),
   monthlyRevenue:monthly.reduce((s:number,o:any)=>s+Number(o.total_amount||0),0),
   totalUsers:0,newSubmissions:fs.filter((f:any)=>f.status==='new').length,
   recentOrders:os.slice(0,5).map(map)
  });
 }catch{return NextResponse.json({error:'خطا در دریافت آمار پنل.'},{status:500});}
}
