export type Product={id:string;name:string;category:string;price:number;unit:string;description:string;sku:string;badge?:string};
export const products:Product[]=[
{id:"paper-a4",name:"کاغذ A4 سفید ۸۰ گرمی",category:"paper",price:245000,unit:"بسته ۵۰۰ برگ",description:"کاغذ مناسب چاپ روزمره اداری و پرینترهای لیزری و جوهرافشان.",sku:"SH-PAP-A4",badge:"پرفروش"},
{id:"paper-a3",name:"کاغذ A3 سفید ۸۰ گرمی",category:"paper",price:490000,unit:"بسته ۵۰۰ برگ",description:"برای چاپ نقشه، گزارش و اسناد در قطع بزرگ.",sku:"SH-PAP-A3"},
{id:"toner-85a",name:"کارتریج تونر HP 85A",category:"consumables",price:890000,unit:"عدد",description:"کارتریج مشکی سازگار با خانواده‌ای از پرینترهای HP LaserJet.",sku:"SH-TN-85A",badge:"محبوب"},
{id:"toner-12a",name:"کارتریج تونر HP 12A",category:"consumables",price:970000,unit:"عدد",description:"گزینه اقتصادی برای چاپ اسناد روزمره.",sku:"SH-TN-12A"},
{id:"printer-m2035",name:"پرینتر لیزری HP 2035",category:"printers",price:0,unit:"استعلام قیمت",description:"پرینتر لیزری تک‌کاره؛ برای اطلاع از موجودی و قیمت روز تماس بگیرید.",sku:"SH-HP-2035",badge:"استعلام"},
{id:"printer-m2055",name:"پرینتر چندکاره HP 2055",category:"printers",price:0,unit:"استعلام قیمت",description:"دستگاه اداری برای چاپ و اسکن و کپی؛ قیمت و وضعیت موجودی نیازمند تأیید است.",sku:"SH-HP-2055"},
{id:"ribbon-ol-3011",name:"ریبون اولیس 3011",category:"consumables",price:0,unit:"استعلام قیمت",description:"ریبون دستگاه‌های چاپ و صدور مرتبط؛ سازگاری را پیش از سفارش بررسی کنید.",sku:"SH-OL-3011"},
{id:"pos-terminal",name:"تجهیزات فروشگاهی و بانکی",category:"banking",price:0,unit:"استعلام قیمت",description:"برای انتخاب مدل مناسب و دریافت قیمت روز درخواست مشاوره ثبت کنید.",sku:"SH-BNK-001"}
];
export const categories=[{id:"all",name:"همه محصولات"},{id:"paper",name:"کاغذ و ملزومات"},{id:"printers",name:"پرینتر و دستگاه چاپ"},{id:"consumables",name:"مواد مصرفی و کارتریج"},{id:"banking",name:"تجهیزات بانکی و فروشگاهی"}];
export const money=(n:number)=>n?new Intl.NumberFormat("fa-IR").format(n)+" تومان":"استعلام قیمت";
