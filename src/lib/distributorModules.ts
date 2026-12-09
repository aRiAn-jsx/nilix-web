import type { Lang } from '../i18n/ui';
import { wrapIndex } from './showcase';

export type DistributorModuleId =
  | 'orders'
  | 'requests'
  | 'fleet'
  | 'inventory'
  | 'accounting'
  | 'club';

export interface BilingualText {
  fa: string;
  en: string;
}

export interface DistributorCapability {
  lead: BilingualText;
  detail: BilingualText;
}

export interface DistributorModule {
  id: DistributorModuleId;
  icon: string;
  pathSlug: string;
  image: string;
  imageAlt: BilingualText;
  tab: BilingualText;
  kicker: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  capabilities: DistributorCapability[];
}

export const DISTRIBUTOR_WEB_HOST = 'web.nilix.co/vendor';

export const DISTRIBUTOR_MODULES: readonly DistributorModule[] = [
  {
    id: 'orders',
    icon: 'invoice',
    pathSlug: 'orders',
    image: '/assets/aistudio/image_a32eb05f.png',
    imageAlt: {
      fa: 'نمای واقعی کارتابل سفارش‌ها در پنل وب شرکت پخش نیلیکس شامل ستون‌های پیش‌فاکتور جدید، در حال آماده‌سازی و در مسیر تحویل',
      en: 'Live screenshot of the nilix Distributor Order Board showing new pro-formas, packing and in-transit columns',
    },
    tab: { fa: 'کارتابل سفارش‌ها', en: 'Order board' },
    kicker: { fa: 'عملیات روزانه · کارتابل سفارش‌ها', en: 'Daily operations · Order board' },
    title: {
      fa: 'مدیریت زنده پیش‌فاکتورها از لحظه ثبت تا تحویل به مغازه',
      en: 'Track every pro-forma from intake to store delivery',
    },
    summary: {
      fa: 'همه‌ی سفارش‌های دریافتی از فروشگاه‌ها در سه ستون شفاف پیش‌فاکتور جدید، در حال آماده‌سازی و در مسیر تحویل دسته‌بندی می‌شوند تا هیچ سفارشی در شلوغی روزانه گم نشود.',
      en: 'Incoming store orders flow cleanly across New Pro-forma, Packing and In Transit columns so dispatch teams never lose track of a carton.',
    },
    capabilities: [
      {
        lead: { fa: 'چهار شمارنده زنده عملیاتی', en: 'Four live operational counters' },
        detail: {
          fa: 'مشاهده فوری تعداد و مبلغ پیش‌فاکتورهای جدید، سفارش‌های در حال آماده‌سازی، محموله‌های در مسیر و بایگانی ۳۰ روزه.',
          en: 'Instant counts and totals for new pro-formas, packing loads, deliveries in transit and the 30-day archive.',
        },
      },
      {
        lead: { fa: 'نمای ستونی، فهرستی و نمودار فروش', en: 'Kanban, list and sales chart views' },
        detail: {
          fa: 'جابه‌جایی آنی بین برد ستونی کانبان، جدول فهرست و نمودار روند فروش برای تحلیل سریع مدیر پخش.',
          en: 'Switch immediately between the Kanban column board, compact list table and live sales trend chart.',
        },
      },
      {
        lead: { fa: 'جزئیات کامل روی هر کارت سفارش', en: 'Full dispatch detail on every card' },
        detail: {
          fa: 'نام فروشگاه، کد سفارش NLX، شهر، تعداد کارتن، زمان ثبت، مبلغ کل و نام و پلاک راننده اختصاص‌یافته در یک نگاه.',
          en: 'Store name, NLX order code, city, carton count, timestamp, invoice total and assigned driver plate at a glance.',
        },
      },
      {
        lead: { fa: 'جستجوی سریع و ثبت کالای جدید', en: 'Instant search & quick item creation' },
        detail: {
          fa: 'جستجو بر اساس شماره سفارش، نام فروشگاه یا شهر به همراه دسترسی مستقیم به دکمه‌ی «+ ثبت کالای جدید» در نوار کناری.',
          en: 'Filter by order number, store or city alongside one-click "+ Add product" access from the collapsible sidebar.',
        },
      },
    ],
  },
  {
    id: 'requests',
    icon: 'handshake',
    pathSlug: 'requests',
    image: '/assets/aistudio/image_99b4e411.png',
    imageAlt: {
      fa: 'نمای واقعی بخش درخواست‌های همکاری پنل شرکت پخش نیلیکس با تفکیک مشتریان و رانندگان ناوگان',
      en: 'Live screenshot of the nilix Partnership Requests panel separated into Customers and Fleet Drivers',
    },
    tab: { fa: 'درخواست‌های همکاری', en: 'Partnerships' },
    kicker: { fa: 'توسعه شبکه · درخواست‌های همکاری', en: 'Network growth · Partnerships' },
    title: {
      fa: 'پذیرش و احراز هویت فروشگاه‌ها و رانندگان متقاضی همکاری',
      en: 'Approve and verify new retail buyers and fleet drivers',
    },
    summary: {
      fa: 'درخواست‌های خرید فروشگاه‌های جدید و درخواست عضویت رانندگان در ناوگان شرکت شما در دو بخش مجزا ثبت و پس از بررسی مشخصات هویتی تأیید یا رد می‌شوند.',
      en: 'Review stores applying to buy from your catalog and drivers requesting to join your delivery fleet in two clean approval queues.',
    },
    capabilities: [
      {
        lead: { fa: 'تفکیک کامل مشتریان و رانندگان', en: 'Separate buyer & driver queues' },
        detail: {
          fa: 'دو تب اختصاصی برای «مشتریان» (فروشگاه‌های متقاضی خرید) و «رانندگان» (متقاضیان عضویت در ناوگان توزیع).',
          en: 'Dedicated queues for store buyers applying for trade access and drivers applying to join your fleet.',
        },
      },
      {
        lead: { fa: 'فیلتر دقیق وضعیت درخواست‌ها', en: 'Clear status filtering' },
        detail: {
          fa: 'دسته‌بندی فوری بر اساس در انتظار بررسی، رانندگان فعال ناوگان، ردشده‌ها و نمای کلی همه‌ی درخواست‌ها.',
          en: 'Filter instantaneously across Pending, Active Fleet, Rejected and All requests with live counters.',
        },
      },
      {
        lead: { fa: 'کارت کامل احراز هویت هر متقاضی', en: 'Complete verification profile cards' },
        detail: {
          fa: 'نمایش وضعیت فعال، شماره تماس، پلاک خودرو، کد ملی و تاریخ ثبت درخواست پیش از تأیید همکاری.',
          en: 'Inspect active badge, phone number, vehicle plate, national ID and registration date before approval.',
        },
      },
      {
        lead: { fa: 'جستجوی مستقیم بر اساس نام، موبایل یا پلاک', en: 'Search by name, phone or plate' },
        detail: {
          fa: 'پیدا کردن سریع هر فروشگاه یا راننده در چند ثانیه بدون نیاز به ورق زدن فهرست‌های طولانی.',
          en: 'Locate any store owner or driver in seconds without scrolling through long directories.',
        },
      },
    ],
  },
  {
    id: 'fleet',
    icon: 'truck',
    pathSlug: 'fleet',
    image: '/assets/aistudio/image_435a3a80.png',
    imageAlt: {
      fa: 'نمای واقعی بخش ناوگان رانندگان در پنل شرکت پخش نیلیکس با وضعیت زنده آماده بارگیری و در مسیر',
      en: 'Live screenshot of the nilix Driver Fleet panel showing ready and in-transit driver status',
    },
    tab: { fa: 'ناوگان رانندگان', en: 'Driver fleet' },
    kicker: { fa: 'توزیع و لجستیک · ناوگان رانندگان', en: 'Dispatch & logistics · Driver fleet' },
    title: {
      fa: 'رصد لحظه‌ای رانندگان آماده بارگیری و محموله‌های در مسیر',
      en: 'Live visibility into ready drivers and active deliveries',
    },
    summary: {
      fa: 'تیم توزیع در هر لحظه می‌بیند کدام راننده آماده‌ی بارگیری است، کدام خودرو در مسیر فروشگاه قرار دارد و چند کارتن روی هر ناوگان بارگیری شده است.',
      en: 'Dispatch managers see at a glance which drivers are ready to load, who is en route to a store and how many cartons each vehicle carries.',
    },
    capabilities: [
      {
        lead: { fa: 'آمار زنده کل ناوگان در بالای صفحه', en: 'Real-time fleet KPI strip' },
        detail: {
          fa: 'تفکیک عددی کل رانندگان عضو ناوگان، رانندگان آماده بارگیری در انبار و رانندگان در مسیر تحویل.',
          en: 'Instant totals for all enrolled fleet drivers, drivers ready for loading and vehicles currently on the road.',
        },
      },
      {
        lead: { fa: 'وضعیت عملیاتی روی کارت هر راننده', en: 'Live status on every driver card' },
        detail: {
          fa: 'نمایش برچسب «در مسیر» یا «آماده بارگیری»، مشخصات خودرو و پلاک، تعداد تحویل‌ها و مجموع کارتن‌ها.',
          en: 'In-transit or ready-to-load state, vehicle plate, completed deliveries and total cartons handled.',
        },
      },
      {
        lead: { fa: 'رهگیری مسیر و شماره سفارش فعال', en: 'Active route & order binding' },
        detail: {
          fa: 'مشاهده مستقیم مقصد فعلی راننده (مثلاً «در راه فروشگاه · سفارش NLX-...») و تازه‌سازی لحظه‌ای لیست.',
          en: 'See the exact store destination and linked NLX order ID for every active run with one-click refresh.',
        },
      },
      {
        lead: { fa: 'مدیریت منعطف عضویت رانندگان', en: 'Flexible fleet roster control' },
        detail: {
          fa: 'فیلتر سریع بین همه‌ی ناوگان، آماده، در مسیر، درخواست‌ها و خارج‌شده به همراه امکان مدیریت خروج از ناوگان.',
          en: 'Filter by All, Ready, On Route, Pending or Departed drivers and manage fleet membership directly.',
        },
      },
    ],
  },
  {
    id: 'inventory',
    icon: 'box',
    pathSlug: 'inventory',
    image: '/assets/aistudio/image_aca7c689.png',
    imageAlt: {
      fa: 'نمای واقعی بخش انبار و کالاها در پنل شرکت پخش نیلیکس شامل موجودی کارتن، قیمت، سود مغازه و ارزش انبار',
      en: 'Live screenshot of the nilix Warehouse and Inventory panel showing stock levels, carton prices and store margin',
    },
    tab: { fa: 'انبار و کالاها', en: 'Warehouse & stock' },
    kicker: { fa: 'مدیریت موجودی · انبار و کالاها', en: 'Stock control · Warehouse & items' },
    title: {
      fa: 'کنترل موجودی کارتن، قیمت‌گذاری و حاشیه سود فروشگاه',
      en: 'Control carton stock, wholesale pricing and retailer margins',
    },
    summary: {
      fa: 'موجودی همه‌ی کالاها بر اساس کارتن، ارزش ریالی انبار و اقلام رو به اتمام به‌صورت خودکار پس از هر سفارش به‌روزرسانی می‌شوند تا فروش بدون خطای کسری انجام شود.',
      en: 'Carton counts, total inventory valuation and low-stock alerts update automatically after every confirmed invoice so you never oversell.',
    },
    capabilities: [
      {
        lead: { fa: 'چهار شاخص کلیدی انبار در یک نگاه', en: 'Four warehouse KPIs up front' },
        detail: {
          fa: 'نمایش دقیق تعداد کل کالاها، موجودی کل به کارتن، تعداد اقلام رو به اتمام و ارزش کل موجودی انبار به تومان.',
          en: 'Live SKU count, total cartons on hand, low-stock item alerts and total warehouse value.',
        },
      },
      {
        lead: { fa: 'جدول کامل مشخصات و قیمت‌گذاری کارتنی', en: 'Complete carton pricing ledger' },
        detail: {
          fa: 'ثبت نام کالا، برند، بارکد، دسته‌بندی، تعداد عدد در هر کارتن، قیمت هر کارتن و محاسبه شفاف درصد «سود مغازه».',
          en: 'Product name, brand, barcode, category, units per carton, carton price and calculated retailer profit margin.',
        },
      },
      {
        lead: { fa: 'نوار بصری موجودی و هشدار کمبود', en: 'Visual stock bars & shortage filters' },
        detail: {
          fa: 'فیلتر فوری کالاهای «رو به اتمام» و «ناموجود» به همراه نوار رنگی میزان موجودی برای سفارش‌گذاری به‌موقع.',
          en: 'One-click Low Stock and Out of Stock filters paired with color-coded carton capacity bars.',
        },
      },
      {
        lead: { fa: 'دکمه‌ی اختصاصی مدیریت و قیمت‌گذاری', en: 'Dedicated pricing manager' },
        detail: {
          fa: 'جستجو با نام کالا، برند یا بارکد و دسترسی مستقیم به ابزار «مدیریت و قیمت‌گذاری» برای ویرایش سریع قیمت‌ها.',
          en: 'Search by title, brand or barcode and jump directly into bulk pricing and catalog management.',
        },
      },
    ],
  },
  {
    id: 'accounting',
    icon: 'chart',
    pathSlug: 'accounting',
    image: '/assets/aistudio/image_d4886f85.png',
    imageAlt: {
      fa: 'نمای واقعی بخش فروش و حسابداری در پنل شرکت پخش نیلیکس شامل سود و زیان نقدی، نمودار فروش و تسویه راننده',
      en: 'Live screenshot of the nilix Sales and Accounting panel showing Cash P&L, sales trend chart and driver settlement',
    },
    tab: { fa: 'فروش و حسابداری', en: 'Sales & accounting' },
    kicker: { fa: 'گزارش‌های مالی · فروش و حسابداری', en: 'Financial control · Sales & accounting' },
    title: {
      fa: 'سود و زیان نقدی، تسویه رانندگان و دفاتر مالی خودکار',
      en: 'Cash P&L, driver settlements and automated ledgers',
    },
    summary: {
      fa: 'از محاسبه سود خالص و حاشیه سود تا پیگیری وجوه نزد رانندگان، ثبت هزینه‌ها، دفتر روزنامه و تراز مالی؛ همه چیز بدون ورود دستی دوباره با سفارش‌ها همگام است.',
      en: 'From net cash profit and margins to cash held by drivers, expense entry, journals and balance sheets — every invoice posts automatically.',
    },
    capabilities: [
      {
        lead: { fa: 'هفت زیرسیستم کامل حسابداری پخش', en: 'Seven integrated accounting tabs' },
        detail: {
          fa: 'سود و فروش، فاکتورها، تسویه راننده (با شمارنده موارد منتظر تطبیق)، ثبت هزینه، حساب‌ها، دفتر روزنامه و تراز مالی.',
          en: 'Profit & Sales, Invoices, Driver Settlement queue, Expenses, Accounts & Cashflow, Journal and Balance Sheet.',
        },
      },
      {
        lead: { fa: 'کارت شفاف سود و زیان نقدی', en: 'Instant Cash P&L breakdown' },
        detail: {
          fa: 'تفکیک فروش نقدی، بهای خرید کالا، هزینه‌های جاری و باربری، سود خالص واقعی و درصد دقیق حاشیه سود.',
          en: 'Breaks down cash sales, cost of goods, operating & freight costs, true net profit and profit margin.',
        },
      },
      {
        lead: { fa: 'کنترل وجه نزد رانندگان و روش وصول', en: 'Driver cash reconciliation & mix' },
        detail: {
          fa: 'ردیابی مبالغ منتظر تطبیق کارتخوان راننده به همراه نمودار روند فروش و سهم هر روش پرداخت (نقد، کارتخوان و کیف پول).',
          en: 'Track funds awaiting driver POS reconciliation alongside sales trend lines and payment-method charts.',
        },
      },
      {
        lead: { fa: 'بازه زمانی منعطف و مخفی‌سازی ارقام', en: 'Flexible periods & privacy mode' },
        detail: {
          fa: 'گزارش‌گیری ۷ روزه، ۳۰ روزه، ۳ ماهه یا کل دوره، نمایش سودآورترین کالاها، سرمایه خوابیده انبار و حالت «مخفی کردن ارقام».',
          en: 'Switch between 7d, 30d, 3m and all-time ranges, inspect top-margin SKUs, idle stock capital and toggle figure privacy.',
        },
      },
    ],
  },
  {
    id: 'club',
    icon: 'star',
    pathSlug: 'club',
    image: '/assets/aistudio/image_512bbfe5.png',
    imageAlt: {
      fa: 'نمای واقعی بخش باشگاه مشتریان در پنل شرکت پخش نیلیکس شامل سطوح برنزی تا الماسی، آفرها و امتیاز اعضا',
      en: 'Live screenshot of the nilix Customer Club panel showing tiers, member purchase totals and points progress',
    },
    tab: { fa: 'باشگاه مشتریان', en: 'Customer club' },
    kicker: { fa: 'وفاداری خریداران · باشگاه مشتریان', en: 'Buyer retention · Customer club' },
    title: {
      fa: 'سطح‌بندی فروشگاه‌ها، امتیاز خرید و آفرهای وفاداری',
      en: 'Tiered store loyalty, purchase points and custom offers',
    },
    summary: {
      fa: 'برای خریداران عمده‌ی وفادار سطوح برنزی، نقره‌ای، طلایی و الماسی بسازید، قوانین امتیازدهی تعریف کنید و با آفرهای هدفمند تکرار خرید فروشگاه‌ها را بالا ببرید.',
      en: 'Reward repeat buyers with Bronze, Silver, Gold and Diamond tiers, configurable point rules and targeted wholesale offers.',
    },
    capabilities: [
      {
        lead: { fa: 'نمای کلی اعضا و ترکیب سطوح وفاداری', en: 'Club overview & tier mix bar' },
        detail: {
          fa: 'مشاهده تعداد کل اعضای باشگاه، اعضای طلایی و الماسی، مجموع خرید اعضا، امتیاز در گردش و نوار ترکیب ۴ سطح عضویت.',
          en: 'Track total members, Gold & Diamond buyers, total member revenue, circulating points and tier distribution.',
        },
      },
      {
        lead: { fa: 'چهار ابزار مدیریت وفاداری در یک پنل', en: 'Four loyalty management workspaces' },
        detail: {
          fa: 'مدیریت کامل فهرست اعضا، تنظیم سطوح عضویت، تعریف آفرها و تخفیف‌های ویژه و شخصی‌سازی قوانین امتیازدهی.',
          en: 'Dedicated tabs for Members, Membership Tiers, Special Offers and Point Rules.',
        },
      },
      {
        lead: { fa: 'جدول عملکرد و پیشرفت هر فروشگاه', en: 'Per-store performance & progress' },
        detail: {
          fa: 'نمایش سطح فعلی، امتیاز و نوار پیشرفت تا سطح بعدی، کل خرید، تعداد سفارش و درصد تکمیل سفارش هر مشتری.',
          en: 'Inspect each store’s tier, points progress bar toward the next level, lifetime spend, orders and completion rate.',
        },
      },
      {
        lead: { fa: 'فیلتر سطح عضویت و مرتب‌سازی مشتریان برتر', en: 'Tier filtering & top-buyer sorting' },
        detail: {
          fa: 'جستجو با نام فروشگاه، مدیر، موبایل یا شناسه و مرتب‌سازی فوری بر اساس بیشترین خرید برای شناسایی مشتریان کلیدی.',
          en: 'Search by store, manager, phone or ID and sort instantly by highest purchase volume.',
        },
      },
    ],
  },
];

export function resolveDistributorModuleIndex(index: number): number {
  return wrapIndex(index, DISTRIBUTOR_MODULES.length);
}

export function getDistributorModule(index: number): DistributorModule {
  return DISTRIBUTOR_MODULES[resolveDistributorModuleIndex(index)];
}

export function getDistributorModuleUrl(module: DistributorModule): string {
  return `${DISTRIBUTOR_WEB_HOST}/${module.pathSlug}`;
}

export function getNextModuleIndex(
  currentIndex: number,
  key: string,
  isRtl: boolean,
  total: number = DISTRIBUTOR_MODULES.length,
): number | null {
  if (total <= 0) return null;
  if (key === 'Home') return 0;
  if (key === 'End') return total - 1;
  if (key === 'ArrowDown') {
    return wrapIndex(currentIndex + 1, total);
  }
  if (key === 'ArrowUp') {
    return wrapIndex(currentIndex - 1, total);
  }
  if (key === 'ArrowRight') {
    return wrapIndex(currentIndex + (isRtl ? -1 : 1), total);
  }
  if (key === 'ArrowLeft') {
    return wrapIndex(currentIndex + (isRtl ? 1 : -1), total);
  }
  return null;
}

export function formatModuleCounter(index: number, lang: Lang): string {
  const safe = resolveDistributorModuleIndex(index);
  const curr = String(safe + 1).padStart(2, '0');
  const total = String(DISTRIBUTOR_MODULES.length).padStart(2, '0');
  if (lang !== 'fa') return `${curr} / ${total}`;
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toFa = (s: string) => s.replace(/\d/g, (d) => digits[Number(d)]);
  return `${toFa(curr)} از ${toFa(total)}`;
}
