import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'scissors'
  | 'palette'
  | 'sun'
  | 'heart'
  | 'layers'
  | 'tag';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-boxy-tee',
    title: 'تیشرت باکسی',
    icon: 'shirt',
    badge: 'ترند',
    slides: [
      {
        id: 'st-1-1',
        headline: 'تیشرت باکسی رز پاستلی با یقه پهن',
        caption: 'فرم مربعی و سرشانه افتاده با نخ پنبه ایستایی بالا برای استایل روزمره و متفاوت.',
        accentLabel: 'کالکشن باکسی',
        targetProductId: 'negarinn-boxy-tee-rose',
        gradientClass: 'from-[#992b54] via-[#b83d6a] to-[#c9527e]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ صورتی، ذغالی و شیری',
        caption: 'انتخاب آسان سایز ۱ و سایز ۲ یا فری‌سایز باکسی در صفحه جزئیات کالا.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'negarinn-boxy-tee-rose',
        gradientClass: 'from-[#a4335d] via-[#c24976] to-[#8f2950]',
      },
    ],
  },
  {
    id: 'story-boxy-shomiz',
    title: 'شومیز باکسی',
    icon: 'sparkles',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'شومیز باکسی کرم با دکمه‌های صدفی',
        caption: 'برش کراپ و آستین آزاد، ایده‌آل برای ست‌کردن با شلوارهای بگ و دامن.',
        accentLabel: 'شیک و مینیمال',
        targetProductId: 'negarinn-boxy-shomiz-cream',
        gradientClass: 'from-[#a4335d] via-[#b83d6a] to-[#d66a90]',
      },
    ],
  },
  {
    id: 'story-striped-shomiz',
    title: 'شومیز راه‌راه',
    icon: 'layers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'شومیز پاپلین راه‌راه صورتی و سفید',
        caption: 'طراحی جیب‌دار با آستین تاخورده؛ خنک، سبک و مناسب استایل دانشگاهی و کژوال.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'negarinn-striped-poplin-shomiz',
        gradientClass: 'from-[#b03663] via-[#c9527e] to-[#992b54]',
      },
    ],
  },
  {
    id: 'story-sport-style',
    title: 'استایل اسپرت',
    icon: 'scissors',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'تیشرت باکسی اسپرت مدل استریت ذغالی',
        caption: 'دوخت محکم یقه و پارچه خوش‌فرم مناسب استایل خیابانی، پیاده‌روی و باشگاه.',
        accentLabel: 'اسپرت دخترانه',
        targetProductId: 'negarinn-sport-boxy-charcoal',
        gradientClass: 'from-[#8f2950] via-[#b83d6a] to-[#a4335d]',
      },
    ],
  },
  {
    id: 'story-everyday-tee',
    title: 'تیشرت کژوال',
    icon: 'sun',
    slides: [
      {
        id: 'st-5-1',
        headline: 'تیشرت روزمره رنگ موکا لاته',
        caption: 'پارچه نخی سبک و لطیف برای پوشیدن زیر شومیز یا استایل مونوکروم روزانه.',
        accentLabel: 'راحتی تمام‌روز',
        targetProductId: 'negarinn-casual-tee-mocha',
        gradientClass: 'from-[#992b54] via-[#c24976] to-[#b03663]',
      },
    ],
  },
  {
    id: 'story-denim-shomiz',
    title: 'شومیز جین',
    icon: 'tag',
    slides: [
      {
        id: 'st-6-1',
        headline: 'شومیز باکسی جین سبک شامبری',
        caption: 'زیبایی جین آبی روشن با نرمی و سبکی پارچه نخی برای استایل چهارفصل.',
        accentLabel: 'مدل خاص',
        targetProductId: 'negarinn-boxy-shomiz-denim',
        gradientClass: 'from-[#a4335d] via-[#b83d6a] to-[#8f2950]',
      },
    ],
  },
  {
    id: 'story-pastel-colors',
    title: 'پالت پاستلی',
    icon: 'palette',
    slides: [
      {
        id: 'st-7-1',
        headline: 'رنگ‌های ملایم و دخترانه نگارین',
        caption: 'از صورتی چرک و شیری تا موکا لاته؛ انتخاب رنگ‌هایی که به‌سادگی با هم ست می‌شوند.',
        accentLabel: 'هماهنگی رنگ',
        targetProductId: 'negarinn-ivory-motif-boxy-tee',
        gradientClass: 'from-[#b83d6a] via-[#c9527e] to-[#992b54]',
      },
    ],
  },
  {
    id: 'story-special-cuts',
    title: 'برش متفاوت',
    icon: 'heart',
    slides: [
      {
        id: 'st-8-1',
        headline: 'شومیزهای لینن و کژوال نگارین استایل',
        caption: 'مدل‌های خاص و متفاوت برای بانوان و دختران خوش‌سلیقه.',
        accentLabel: 'خاص بپوش',
        targetProductId: 'negarinn-linen-terracotta-shomiz',
        gradientClass: 'from-[#992b54] via-[#b83d6a] to-[#a4335d]',
      },
    ],
  },
];
