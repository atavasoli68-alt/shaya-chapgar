export type Product={id:string;name:string;category:string;price:number;unit:string;description:string;sku:string;badge?:string};

export const products:Product[]=[
  {id:"paper-a4",name:"کاغذ A4 سفید ۸۰ گرمی",category:"paper",price:0,unit:"استعلام قیمت",description:"کاغذ اداری برای چاپ روزمره و استفاده در محیط‌های کاری.",sku:"SH-PAP-A4",badge:"کالای پرتقاضا"},
  {id:"paper-a3",name:"کاغذ A3 سفید ۸۰ گرمی",category:"paper",price:0,unit:"استعلام قیمت",description:"کاغذ قطع A3 برای چاپ اسناد و خروجی‌های بزرگ‌تر.",sku:"SH-PAP-A3"},
  {id:"printer-hp-2035",name:"پرینتر HP LaserJet P2035",category:"printers",price:0,unit:"استعلام قیمت",description:"صفحه معرفی و استعلام موجودی و قیمت پرینتر HP LaserJet P2035.",sku:"SH-HP-2035",badge:"مرکز دانلود درایور"},
  {id:"printer-hp-2055",name:"پرینتر HP LaserJet P2055",category:"printers",price:0,unit:"استعلام قیمت",description:"صفحه معرفی و استعلام موجودی و قیمت پرینتر HP LaserJet P2055.",sku:"SH-HP-2055",badge:"مرکز دانلود درایور"},
  {id:"toner-85a",name:"کارتریج تونر HP 85A",category:"consumables",price:0,unit:"استعلام قیمت",description:"کارتریج تونر HP 85A؛ سازگاری دستگاه پیش از سفارش بررسی شود.",sku:"SH-TN-85A"},
  {id:"toner-12a",name:"کارتریج تونر HP 12A",category:"consumables",price:0,unit:"استعلام قیمت",description:"کارتریج تونر HP 12A؛ برای دریافت قیمت روز درخواست ثبت کنید.",sku:"SH-TN-12A"},
  {id:"ribbon-ol-3011",name:"ریبون اولیس OLSYS 3011",category:"ribbons",price:0,unit:"استعلام قیمت",description:"ریبون اولیس مدل 3011؛ پیش از خرید سازگاری با دستگاه بررسی شود.",sku:"SH-OL-3011"},
  {id:"ribbon-ol-3012",name:"ریبون اولیس OLSYS 3012",category:"ribbons",price:0,unit:"استعلام قیمت",description:"ریبون اولیس مدل 3012؛ برای استعلام قیمت و موجودی تماس بگیرید.",sku:"SH-OL-3012"},
  {id:"ribbon-ol-2011",name:"ریبون اولیس OLSYS 2011",category:"ribbons",price:0,unit:"استعلام قیمت",description:"ریبون اولیس مدل 2011؛ سازگاری مدل دستگاه هنگام سفارش تأیید شود.",sku:"SH-OL-2011"},
  {id:"card-printer-pebble4",name:"پرینتر کارت OLSYS Pebble4",category:"card-printers",price:0,unit:"استعلام قیمت",description:"معرفی و استعلام پرینتر کارت اولیس Pebble4؛ فایل‌های راهنما و درایور در مرکز دانلود قرار می‌گیرند.",sku:"SH-OL-PEBBLE4",badge:"محصول تخصصی"},
  {id:"card-ribbon",name:"ریبون پرینتر کارت",category:"card-printers",price:0,unit:"استعلام قیمت",description:"برای انتخاب ریبون سازگار، مدل دقیق پرینتر کارت را در درخواست خود بنویسید.",sku:"SH-CARD-RIBBON"},
  {id:"banking-equipment",name:"تجهیزات بانکی و فروشگاهی",category:"banking",price:0,unit:"استعلام قیمت",description:"تجهیزات موردنیاز فروشگاه‌ها و مجموعه‌های اداری؛ مدل و کاربرد را برای دریافت پیشنهاد اعلام کنید.",sku:"SH-BNK-001"},
  {id:"office-stationery",name:"لوازم‌التحریر و ملزومات اداری",category:"stationery",price:0,unit:"استعلام قیمت",description:"ملزومات مصرفی ادارات و سازمان‌ها؛ فهرست اقلام موردنیاز را برای استعلام ارسال کنید.",sku:"SH-STA-001"}
];

export const categories=[
  {id:"all",name:"همه محصولات"},
  {id:"paper",name:"کاغذ و مقوا"},
  {id:"printers",name:"پرینتر و دستگاه چاپ"},
  {id:"consumables",name:"کارتریج و مواد مصرفی"},
  {id:"ribbons",name:"ریبون چاپگرهای سوزنی"},
  {id:"card-printers",name:"پرینتر کارت و ریبون"},
  {id:"banking",name:"تجهیزات بانکی و فروشگاهی"},
  {id:"stationery",name:"لوازم‌التحریر"}
];

export const money=(n:number)=>n?new Intl.NumberFormat("fa-IR").format(n)+" تومان":"استعلام قیمت";
