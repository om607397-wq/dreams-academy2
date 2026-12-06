import type { BilingualText } from '../types/siteContent';

export type KitCategory = 'all' | 'match_kit' | 'tracksuit' | 'bag' | 'accessories';

export interface KitGearItem {
  id: string;
  category: Exclude<KitCategory, 'all'>;
  name: BilingualText;
  categoryLabel: BilingualText;
  description: BilingualText;
  details: BilingualText;
  imageUrl: string;
}

export interface KitSectionData {
  eyebrow: BilingualText;
  title: BilingualText;
  description: BilingualText;
  items: KitGearItem[];
}

/**
 * ============================================================================
 * ملف إدارة صور وتفاصيل طقم الأكاديمية والترينج والشنطة (Kit & Gear)
 * ----------------------------------------------------------------------------
 * - حط صور الطقم والترينج والشنطة في مجلد: public/images/kit/
 * - وعدّل أسماء الملفات والنصوص هنا مباشرة بدون لمس siteContent.ts
 * ============================================================================
 */
export const academyKitData: KitSectionData = {
  eyebrow: {
    ar: 'الزي والتجهيزات الرسمية',
    en: 'Official Kit & Gear',
  },
  title: {
    ar: 'طقم الأكاديمية والترينج والشنطة',
    en: 'Academy Kit, Tracksuit & Gear',
  },
  description: {
    ar: 'الزي الرسمي المعتمد للاعبي أكاديمية دريمز في التدريبات والمباريات الرسمية، متوفر بمقاسات البراعم والناشئين.',
    en: 'Official Dreams Academy apparel for training sessions and matchdays, available across all youth sizes.',
  },
  items: [
    {
      id: 'kit-official-1',
      category: 'match_kit',
      name: {
        ar: 'الطقم الرسمي للأكاديمية (1)',
        en: 'Official Academy Match Kit (1)',
      },
      categoryLabel: {
        ar: 'طقم المباريات والتدريب',
        en: 'Match & Training Kit',
      },
      description: {
        ar: 'تيشيرت وشورت وجوارب الأكاديمية بالخامة الرياضية المريحة والشعار الرسمي.',
        en: 'Breathable performance jersey, shorts, and socks featuring the official academy crest.',
      },
      details: {
        ar: 'متوفر بجميع المقاسات',
        en: 'All youth sizes available',
      },
      imageUrl: '/images/kit/official-kit.jpg',
    },
    {
      id: 'kit-official-2',
      category: 'match_kit',
      name: {
        ar: 'الطقم الرسمي للأكاديمية (2)',
        en: 'Official Academy Match Kit (2)',
      },
      categoryLabel: {
        ar: 'طقم المباريات والتدريب',
        en: 'Match & Training Kit',
      },
      description: {
        ar: 'التصميم الثاني للطقم الرسمي للأكاديمية للمباريات والبطولات الرسمية.',
        en: 'Second official academy matchday kit option for league games and tournaments.',
      },
      details: {
        ar: 'متوفر بجميع المقاسات',
        en: 'All youth sizes available',
      },
      imageUrl: '/images/kit/official-kit-2.jpg',
    },
    {
      id: 'kit-tracksuit',
      category: 'tracksuit',
      name: {
        ar: 'الترينج الرسمي للأكاديمية',
        en: 'Official Academy Tracksuit',
      },
      categoryLabel: {
        ar: 'الترينج الرياضي',
        en: 'Training Tracksuit',
      },
      description: {
        ar: 'ترينج كامل للتدريبات المسائية والأجواء الشتوية والتنقلات الرسمية للبطولات.',
        en: 'Full academy tracksuit designed for evening training sessions and tournament travel.',
      },
      details: {
        ar: 'خامة عملية مريحة',
        en: 'Lightweight athletic fabric',
      },
      imageUrl: '/images/kit/training-suit.jpg',
    },
    {
      id: 'kit-bag',
      category: 'bag',
      name: {
        ar: 'شنطة الأكاديمية الرياضية',
        en: 'Official Academy Gear Bag',
      },
      categoryLabel: {
        ar: 'شنطة الأدوات والملابس',
        en: 'Sports Backpack / Bag',
      },
      description: {
        ar: 'شنطة متينة مخصصة لحمل الحذاء والملابس والأدوات الشخصية الخاصة باللاعب.',
        en: 'Durable sports bag sized for boots, training apparel, and daily player essentials.',
      },
      details: {
        ar: 'مقسمة لحفظ الأحذية والأدوات',
        en: 'Dedicated boot compartment',
      },
      imageUrl: '/images/kit/academy-bag.jpg',
    },
  ],
};
