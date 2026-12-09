import type { Role } from '../data/content';

export interface RoleArtwork {
  src: string;
  alt: { fa: string; en: string };
}

export const ROLE_ARTWORKS: Record<Role['id'], RoleArtwork> = {
  store: {
    src: '/assets/aistudio/1_89831d8e.webp',
    alt: {
      fa: 'مدل سه‌بعدی فروشگاه و کیسه خرید نیلیکس',
      en: '3D illustration of a nilix storefront with striped awning and shopping bag',
    },
  },
  distributor: {
    src: '/assets/aistudio/2_a76be5fe.webp',
    alt: {
      fa: 'مدل سه‌بعدی انبار پخش، پالت و جک پالت نیلیکس',
      en: '3D illustration of a nilix distribution warehouse with cartons and pallet jack',
    },
  },
  driver: {
    src: '/assets/aistudio/4_05bf4aa2.webp',
    alt: {
      fa: 'مدل سه‌بعدی کامیونت پخش و ناوگان رانندگان نیلیکس',
      en: '3D illustration of a nilix delivery truck with cargo box on the roof rack',
    },
  },
  admin: {
    src: '/assets/aistudio/3_78dc3c2e.webp',
    alt: {
      fa: 'مدل سه‌بعدی کارخانه و واحد تولیدکننده نیلیکس',
      en: '3D illustration of a nilix manufacturer factory',
    },
  },
};

export function getRoleArtwork(id: Role['id']): RoleArtwork {
  return ROLE_ARTWORKS[id];
}
