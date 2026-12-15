export type CategoryId =
  | 'all'
  | 'boxy-tees'
  | 'boxy-shomiz'
  | 'casual-tees'
  | 'classic-shomiz'
  | 'sport-sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'مشاهده کلکسیون نمونه پوشاک زنانه و دخترانه نگارین استایل',
  },
  {
    id: 'boxy-tees',
    title: 'تیشرت باکسی',
    shortTitle: 'تیشرت باکسی',
    description: 'تیشرت‌های برش باکسی و سرشانه افتاده با پارچه‌های پنبه‌ای خوش‌فرم',
  },
  {
    id: 'boxy-shomiz',
    title: 'شومیز باکسی',
    shortTitle: 'شومیز باکسی',
    description: 'شومیزهای کوتاه و برش آزاد با استایل مدرن برای استفاده روزمره',
  },
  {
    id: 'casual-tees',
    title: 'تیشرت روزمره و کژوال',
    shortTitle: 'تیشرت کژوال',
    description: 'تیشرت‌های نخی سبک و راحت برای استایل‌های روزمره و لایه‌پوشی',
  },
  {
    id: 'classic-shomiz',
    title: 'شومیز خاص و راه‌راه',
    shortTitle: 'شومیز خاص',
    description: 'شومیزهای پاپلین، لینن و جین سبک با طراحی متفاوت و جزئیات ظریف',
  },
  {
    id: 'sport-sets',
    title: 'استایل اسپرت دخترانه',
    shortTitle: 'اسپرت',
    description: 'مدل‌های اسپرت، لانگ و دوخت‌های مدرن مخصوص استایل‌های پویا',
  },
];
