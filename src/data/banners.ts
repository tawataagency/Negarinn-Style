import type { CategoryId } from './categories';

import heroNegarinnImg from '../assets/images/hero_negarinn_collection_1797321951643.jpg';
import boxyTeeBlushImg from '../assets/images/product_boxy_tee_blush_1797321951735.jpg';
import boxyShomizCreamImg from '../assets/images/product_boxy_shomiz_cream_1797321952182.jpg';
import sportBoxyTeeImg from '../assets/images/product_sport_boxy_tee_1797321954063.jpg';
import stripedShomizImg from '../assets/images/product_striped_shomiz_1797321953026.jpg';
import denimShomizSvg from '../assets/images/apparel_denim_shomiz.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-boxy-collection',
    eyebrow: 'کالکشن ویژه نگارین استایل',
    title: 'برش‌های باکسی، استایل خاص و راحت',
    subtitle:
      'تنوع تیشرت‌های باکسی پنبه‌ای و شومیزهای آزاد زنانه و دخترانه برای استایل روزمره و متفاوت',
    ctaLabel: 'مشاهده تیشرت باکسی',
    targetProductId: 'negarinn-boxy-tee-rose',
    image: heroNegarinnImg,
    gradientBg: 'from-[#992b54] via-[#b83d6a] to-[#d97296]',
  },
  {
    id: 'slide-boxy-shomiz',
    eyebrow: 'شومیزهای خاص بهاری و چهارفصل',
    title: 'شومیز باکسی کرم و راه‌راه پاپلین',
    subtitle:
      'دوخت تمیز، فرم آزاد سرشانه و پارچه‌های خنک تنفس‌پذیر مناسب قرارهای کژوال و استایل دانشجویی',
    ctaLabel: 'بررسی شومیز باکسی',
    targetProductId: 'negarinn-boxy-shomiz-cream',
    image: boxyShomizCreamImg,
    gradientBg: 'from-[#a4335d] via-[#c24976] to-[#e086a7]',
  },
  {
    id: 'slide-sport-casual',
    eyebrow: 'استایل اسپرت و کژوال دخترانه',
    title: 'تیشرت‌های اسپرت استریت با ایستایی بالا',
    subtitle:
      'مدل‌های باکسی و روزمره با پارچه پنبه سنگین و رنگ‌های کاربردی برای ست‌کردن سریع در هر روز',
    ctaLabel: 'مشاهده مدل‌های اسپرت',
    targetCategory: 'sport-sets',
    image: sportBoxyTeeImg,
    gradientBg: 'from-[#8f2950] via-[#b83d6a] to-[#cc5c85]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-boxy-tees',
    tag: 'ترند محبوب',
    title: 'تیشرت‌های باکسی',
    subtitle: 'فرم مربعی و سرشانه افتاده',
    categoryId: 'boxy-tees',
    image: boxyTeeBlushImg,
    surfaceGradient: 'from-[#a4335d] via-[#c24976] to-[#dd769b]',
  },
  {
    id: 'quad-boxy-shomiz',
    tag: 'شیک و متفاوت',
    title: 'شومیزهای باکسی',
    subtitle: 'مینیمال، خنک و دکمه‌دار',
    categoryId: 'boxy-shomiz',
    image: boxyShomizCreamImg,
    surfaceGradient: 'from-[#992b54] via-[#b83d6a] to-[#d66a90]',
  },
  {
    id: 'quad-classic-shomiz',
    tag: 'استایل خاص',
    title: 'شومیز راه‌راه و خاص',
    subtitle: 'پاپلین، لینن و جین سبک',
    categoryId: 'classic-shomiz',
    image: stripedShomizImg,
    surfaceGradient: 'from-[#b03663] via-[#c9527e] to-[#e386a7]',
  },
  {
    id: 'quad-sport-casual',
    tag: 'راحتی روزمره',
    title: 'اسپرت و استریت',
    subtitle: 'تن‌خور رها و خوش‌ایست',
    categoryId: 'sport-sets',
    image: sportBoxyTeeImg,
    surfaceGradient: 'from-[#8f2950] via-[#ae3964] to-[#cf638b]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'st-boxy', name: 'Boxy Cut', subtitle: 'برش مربعی و مدرن بالاتنه' },
  { id: 'st-casual', name: 'Daily Casual', subtitle: 'راحتی برای استایل هر روز' },
  { id: 'st-shomiz', name: 'Boxy Shomiz', subtitle: 'شومیزهای کوتاه و خوش‌فرم' },
  { id: 'st-cotton', name: 'Super Compact', subtitle: 'پارچه نخ پنبه با ایستایی بالا' },
  { id: 'st-sport', name: 'Sport Chic', subtitle: 'ترکیب استایل ورزشی و شهری' },
  { id: 'st-pastel', name: 'Soft Blush', subtitle: 'پالت رنگ‌های ملایم دخترانه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'st-drop', name: 'Drop Shoulder', subtitle: 'سرشانه افتاده با تن‌خور آزاد' },
  { id: 'st-poplin', name: 'Crisp Poplin', subtitle: 'بافت پاپلین سبک و خنک' },
  { id: 'st-linen', name: 'Linen Touch', subtitle: 'لطافت الیاف طبیعی بهاری' },
  { id: 'st-layer', name: 'Easy Layering', subtitle: 'مناسب ست با کت و شلوار بگ' },
  { id: 'st-street', name: 'Street Fit', subtitle: 'استایل جسورانه و جوان‌پسند' },
  { id: 'st-minimal', name: 'NEGARINN', subtitle: 'انتخاب خاص برای سلیقه تو' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-boxy-tees',
    title: 'تیشرت‌های باکسی و روزمره',
    subtitle: 'پارچه‌های پنبه‌ای خوش‌فرم با رنگ‌بندی دخترانه و خنثی',
    categoryId: 'boxy-tees',
    image: boxyTeeBlushImg,
  },
  {
    id: 'spot-shomiz',
    title: 'شومیزهای باکسی، راه‌راه و جین',
    subtitle: 'از شومیزهای کوتاه لینن تا مدل‌های پاپلین و شامبری سبک',
    categoryId: 'boxy-shomiz',
    image: denimShomizSvg,
  },
];
