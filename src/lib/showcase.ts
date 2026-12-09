import type { Lang } from '../i18n/ui';

export type RealScreenKind = 'home' | 'store' | 'vendor' | 'driver';

export interface RealScreenAsset {
  src: string;
  alt: string;
  trimBottom?: boolean;
}

const FA_REAL_SCREENS: Record<RealScreenKind, RealScreenAsset> = {
  home: {
    src: '/assets/aistudio/image_9c1580e6.png',
    alt: 'نمای واقعی صفحه اول فروشگاه نیلیکس شامل بنر تحویل با QR، دسته‌بندی کالاها و جستجو',
    trimBottom: true,
  },
  store: {
    src: '/assets/aistudio/image_c42fba96.png',
    alt: 'نمای واقعی پنل خریدار نیلیکس شامل سفارش جدید، اسکن بارکد، آمار سفارش‌ها و ردیابی تحویل',
    trimBottom: false,
  },
  vendor: {
    src: '/assets/aistudio/image_43b8760b.png',
    alt: 'نمای واقعی پنل شرکت پخش نیلیکس شامل داشبورد سفارش‌ها، همکاری‌ها، ناوگان، انبار و حسابداری',
    trimBottom: true,
  },
  driver: {
    src: '/assets/aistudio/image_3636940e.png',
    alt: 'نمای واقعی پنل راننده نیلیکس شامل ماموریت‌های امروز، ترتیب تخلیه بار و ثبت توکن',
    trimBottom: false,
  },
};

export function getRealScreenAsset(kind: string, lang: Lang): RealScreenAsset | null {
  if (lang !== 'fa') return null;
  if (kind in FA_REAL_SCREENS) {
    return FA_REAL_SCREENS[kind as RealScreenKind];
  }
  return null;
}

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export interface ShowcaseSlots {
  active: number;
  prev: number;
  next: number;
}

export function getShowcaseSlots(activeIndex: number, total: number): ShowcaseSlots {
  const active = wrapIndex(activeIndex, total);
  return {
    active,
    prev: wrapIndex(active - 1, total),
    next: wrapIndex(active + 1, total),
  };
}
