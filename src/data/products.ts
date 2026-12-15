import type { CategoryId } from './categories';

import boxyTeeBlushImg from '../assets/images/product_boxy_tee_blush_1797321951735.jpg';
import boxyShomizCreamImg from '../assets/images/product_boxy_shomiz_cream_1797321952182.jpg';
import sportBoxyTeeImg from '../assets/images/product_sport_boxy_tee_1797321954063.jpg';
import stripedShomizImg from '../assets/images/product_striped_shomiz_1797321953026.jpg';
import casualTeeMochaImg from '../assets/images/product_casual_tee_mocha_1797321953892.jpg';
import denimShomizSvg from '../assets/images/apparel_denim_shomiz.svg';
import sportOliveTeeSvg from '../assets/images/apparel_sport_olive_tee.svg';
import linenTerracottaShomizSvg from '../assets/images/apparel_linen_terracotta_shomiz.svg';
import ivoryBoxyTeeSvg from '../assets/images/apparel_ivory_boxy_tee.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'negarinn-boxy-tee-rose',
    title: 'تیشرت باکسی زنانه نگارین مدل رز پاستلی یقه ضخیم',
    englishModel: 'NEGARINN Boxy Heavy Tee',
    brandName: 'NEGARINN',
    categoryId: 'boxy-tees',
    categoryLabel: 'تیشرت باکسی',
    image: boxyTeeBlushImg,
    gallery: [boxyTeeBlushImg, sportBoxyTeeImg, ivoryBoxyTeeSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'تیشرت باکسی با سرشانه افتاده، کشباف یقه پهن و پارچه نخ پنبه خوش‌ایست برای استایل کژوال و روزمره.',
    fullDescription:
      'این تیشرت باکسی نمونه برای نمایش انتخاب رنگ و سایز در فروشگاه نگارین استایل طراحی شده است. برش مربعی و آزاد در بالاتنه همراه با دوخت تمیز سرشانه افتاده، تن‌خوری مدرن و راحت روی انواع شلوار جین، بگ و کارگو ایجاد می‌کند.',
    variants: [
      {
        id: 'boxy-rose-1',
        label: 'صورتی چرک · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'صورتی چرک',
        colorHex: '#d89aa8',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 780000,
        originalPrice: 920000,
        stock: 12,
        image: boxyTeeBlushImg,
      },
      {
        id: 'boxy-rose-2',
        label: 'صورتی چرک · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'صورتی چرک',
        colorHex: '#d89aa8',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 780000,
        originalPrice: 920000,
        stock: 8,
        image: boxyTeeBlushImg,
      },
      {
        id: 'boxy-charcoal-free',
        label: 'ذغالی مات · فری‌سایز باکسی',
        colorName: 'ذغالی مات',
        colorHex: '#2f3136',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز باکسی (۳۶ تا ۴۴)',
        price: 820000,
        originalPrice: 920000,
        stock: 5,
        image: sportBoxyTeeImg,
      },
      {
        id: 'boxy-ivory-free',
        label: 'شیری استخوانی · فری‌سایز باکسی',
        colorName: 'شیری استخوانی',
        colorHex: '#eae3d5',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز باکسی (۳۶ تا ۴۴)',
        price: 790000,
        stock: 0,
        image: ivoryBoxyTeeSvg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'باکسی اوورسایز با قد متوسط روی کمر و سرشانه افتاده' },
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه سوپرکامپکت ایستایی بالا' },
      { label: 'یقه و آستین', value: 'یقه گرد کشباف پهن دوخت‌دوبل · آستین آزاد تا بالای آرنج' },
      { label: 'استایل پیشنهادی', value: 'کژوال روزمره، اسپرت و ست با شلوار بگ یا دامن جین' },
      { label: 'نگهداری پیشنهادی', value: 'شست‌وشو با آب سرد ۳۰ درجه و اتو از پشت کار' },
    ],
    faqs: [
      {
        question: 'قد این تیشرت باکسی تا کجاست؟',
        answer:
          'در اطلاعات نمونه این مدل، قد کار حدود ۵۸ تا ۶۲ سانتی‌متر در نظر گرفته شده تا با شلوارهای فاق‌بلند و بگ تناسب زیبایی داشته باشد.',
      },
      {
        question: 'تفاوت سایز ۱ و سایز ۲ در برش باکسی چیست؟',
        answer:
          'هر دو سایز فرم آزاد و باکسی دارند؛ سایز ۱ برای فرم نیمه‌اوورسایز (۳۶ تا ۴۰) و سایز ۲ برای عرض سینه و راحتی بیشتر (۴۲ تا ۴۶) مناسب‌تر است.',
      },
    ],
  },
  {
    id: 'negarinn-boxy-shomiz-cream',
    title: 'شومیز باکسی کرم نخی نگارین مدل مینیمال دکمه‌دار',
    englishModel: 'NEGARINN Cropped Boxy Shomiz',
    brandName: 'NEGARINN',
    categoryId: 'boxy-shomiz',
    categoryLabel: 'شومیز باکسی',
    image: boxyShomizCreamImg,
    gallery: [boxyShomizCreamImg, stripedShomizImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'مدل شاخص',
    bestSellerRank: 2,
    shortDescription:
      'شومیز باکسی کوتاه با پارچه ترکیب لینن و نخ، دکمه‌های صدفی و آستین کیمونوی آزاد.',
    fullDescription:
      'شومیز باکسی کرم با طراحی ساده و دوخت تمیز، انتخابی شیک برای استایل‌های کژوال، قرارهای دوستانه و روزمره بهار و تابستان است. برش آزاد در سرشانه و قد کوتاه باکسی، جلوه مرتب و به‌روزی به استایل می‌بخشد.',
    variants: [
      {
        id: 'shomiz-cream-1',
        label: 'کرم استخوانی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'کرم استخوانی',
        colorHex: '#efe5d3',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 1180000,
        originalPrice: 1360000,
        stock: 9,
        image: boxyShomizCreamImg,
      },
      {
        id: 'shomiz-cream-2',
        label: 'کرم استخوانی · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'کرم استخوانی',
        colorHex: '#efe5d3',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 1180000,
        originalPrice: 1360000,
        stock: 6,
        image: boxyShomizCreamImg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'شومیز باکسی کراپ با خط سرشانه رها و لبه صاف' },
      { label: 'جنس پارچه (نمونه)', value: 'الیاف ترکیبی لینن و نخ تنفس‌پذیر' },
      { label: 'جزئیات دوخت', value: 'یقه کلاسیک، دکمه‌های هم‌رنگ صدفی و سرآستین پهن' },
      { label: 'مناسب برای', value: 'استفاده تک یا روی تاپ و تیشرت ساده' },
    ],
    faqs: [
      {
        question: 'آیا پارچه این شومیز بدن‌نماست؟',
        answer:
          'بافت پارچه در این مدل نمونه با تراکم متوسط در نظر گرفته شده و برای استفاده روزمره پوشش مناسبی دارد.',
      },
    ],
  },
  {
    id: 'negarinn-striped-poplin-shomiz',
    title: 'شومیز باکسی راه‌راه صورتی پاپلین نگارین جیب‌دار',
    englishModel: 'NEGARINN Striped Boxy Poplin',
    brandName: 'NEGARINN',
    categoryId: 'classic-shomiz',
    categoryLabel: 'شومیز خاص و راه‌راه',
    image: stripedShomizImg,
    gallery: [stripedShomizImg, boxyShomizCreamImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شومیز پاپلین راه‌راه صورتی و سفید با جیب سینه، برش باکسی و تن‌خور خنک دخترانه.',
    fullDescription:
      'طرح راه‌راه عمودی در ترکیب با برش باکسی و آستین پاکتی‌دوز، این شومیز را به یکی از محبوب‌ترین آیتم‌های استایل دخترانه و دانشجویی تبدیل می‌کند. به‌راحتی با شلوار سفید، کرم یا جین آبی ست می‌شود.',
    variants: [
      {
        id: 'striped-pink-free',
        label: 'راه‌راه صورتی و سفید · فری‌سایز',
        colorName: 'راه‌راه صورتی',
        colorHex: '#e5b2c0',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز باکسی (۳۶ تا ۴۴)',
        price: 1240000,
        originalPrice: 1420000,
        stock: 11,
        image: stripedShomizImg,
      },
      {
        id: 'striped-pink-plus',
        label: 'راه‌راه صورتی و سفید · سایز آزاد ۲',
        colorName: 'راه‌راه صورتی',
        colorHex: '#d58da1',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۸)',
        price: 1290000,
        stock: 4,
        image: stripedShomizImg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'باکسی آزاد با قد استاندارد و یک جیب روی سینه' },
      { label: 'جنس پارچه (نمونه)', value: 'پاپلین نخی خنک با اتوکش‌پذیری آسان' },
      { label: 'طراحی آستین', value: 'آستین کوتاه با لبه تاخورده و دوخت تمیز' },
      { label: 'کاربرد استایل', value: 'دانشگاهی، روزمره، کژوال و لایه‌پوشی' },
    ],
    faqs: [
      {
        question: 'آیا راه‌راه‌های پارچه چاپ هستند یا بافت؟',
        answer:
          'در این مدل نمایشی از الگوی پارچه راه‌راه بافته پاپلین استفاده شده که در شست‌وشو تغییر رنگ نمی‌دهد.',
      },
    ],
  },
  {
    id: 'negarinn-sport-boxy-charcoal',
    title: 'تیشرت باکسی اسپرت ذغالی دخترانه نگارین مدل استریت',
    englishModel: 'NEGARINN Street Boxy Tee',
    brandName: 'NEGARINN',
    categoryId: 'sport-sets',
    categoryLabel: 'استایل اسپرت دخترانه',
    image: sportBoxyTeeImg,
    gallery: [sportBoxyTeeImg, sportOliveTeeSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'تیشرت اسپرت باکسی با پارچه ضخیم و خوش‌فرم، مناسب استایل‌های خیابانی، ورزشی و روزمره.',
    fullDescription:
      'مدل استریت باکسی برای طرفداران استایل اسپرت و تیره طراحی شده است. سرشانه کاملاً افتاده، برش مربعی پهن و ایستایی قوی پارچه باعث می‌شود حتی بدون اتوکش زیاد، فرم لباس مرتب و خاص بماند.',
    variants: [
      {
        id: 'sport-charcoal-m',
        label: 'ذغالی تیره · سایز M',
        colorName: 'ذغالی تیره',
        colorHex: '#2c2d30',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'M (مناسب ۳۶ تا ۴۰)',
        price: 840000,
        originalPrice: 960000,
        stock: 15,
        image: sportBoxyTeeImg,
      },
      {
        id: 'sport-charcoal-l',
        label: 'ذغالی تیره · سایز L',
        colorName: 'ذغالی تیره',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L (مناسب ۴۲ تا ۴۶)',
        price: 840000,
        stock: 9,
        image: sportBoxyTeeImg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'باکسی استریت‌ویر پهن با یقه کشباف ضخیم' },
      { label: 'جنس پارچه (نمونه)', value: 'دورس پنبه سبک / نخ پنبه سنگین ۲۶۰ گرم' },
      { label: 'کاربرد', value: 'باشگاه، پیاده‌روی، استایل اسپرت و روزمره' },
      { label: 'جزئیات', value: 'دوخت سرشانه تقویت‌شده بدون تغییر فرم یقه' },
    ],
    faqs: [
      {
        question: 'آیا این مدل برای فصل گرم هم مناسب است؟',
        answer:
          'پارچه نخ پنبه با بافت تنفس‌پذیر و فرم آزاد باکسی مانع چسبیدن لباس به بدن می‌شود و جریان هوا را حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'negarinn-casual-tee-mocha',
    title: 'تیشرت کژوال روزمره زنانه نگارین رنگ موکا لاته',
    englishModel: 'NEGARINN Everyday Relaxed Tee',
    brandName: 'NEGARINN',
    categoryId: 'casual-tees',
    categoryLabel: 'تیشرت روزمره و کژوال',
    image: casualTeeMochaImg,
    gallery: [casualTeeMochaImg, boxyTeeBlushImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'تیشرت نخی لطیف با تن‌خور ریلکس و رنگ گرم موکا؛ ایده‌آل برای زیر مانتو، شومیز و استفاده روزانه.',
    fullDescription:
      'تیشرت موکا لاته یک پایه ثابت برای کمد کپسولی بانوان و دختران جوان است. بافت نرم، وزن سبک و دوخت تمیز یقه گرد، آن را برای پوشیدن طولانی‌مدت در طول روز و زیر شومیزهای روباز فوق‌العاده راحت می‌کند.',
    variants: [
      {
        id: 'casual-mocha-s',
        label: 'موکا لاته · سایز S/M',
        colorName: 'موکا لاته',
        colorHex: '#b89477',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'S/M (مناسب ۳۶ تا ۴۰)',
        price: 620000,
        originalPrice: 740000,
        stock: 18,
        image: casualTeeMochaImg,
      },
      {
        id: 'casual-mocha-l',
        label: 'موکا لاته · سایز L/XL',
        colorName: 'موکا لاته',
        colorHex: '#a37f63',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L/XL (مناسب ۴۲ تا ۴۶)',
        price: 620000,
        stock: 10,
        image: casualTeeMochaImg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'ریلکس فیت استاندارد (راحت و غیرچسبان)' },
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه ۱۰۰٪ نرم و لطیف (۱۸۰ گرم)' },
      { label: 'کاربرد', value: 'استفاده روزمره، کژوال و لایه‌پوشی زیر شومیز' },
    ],
    faqs: [
      {
        question: 'آیا پس از شست‌وشو آبرفت دارد؟',
        answer:
          'در این مشخصات نمونه، پارچه با تکمیل ضدآبرفت و شست‌وشو با آب خنک توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'negarinn-boxy-shomiz-denim',
    title: 'شومیز باکسی جین سبک نگارین مدل آبی آسمانی',
    englishModel: 'NEGARINN Chambray Boxy Shomiz',
    brandName: 'NEGARINN',
    categoryId: 'boxy-shomiz',
    categoryLabel: 'شومیز باکسی',
    image: denimShomizSvg,
    gallery: [denimShomizSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شومیز باکسی جین کاغذی سبک با دوخت کنتراست، جیب سینه و فرم آزاد کژوال.',
    fullDescription:
      'شومیز جین سبک نگارین ظاهری کژوال و همیشه محبوب دارد و بدون سنگینی جین‌های ضخیم، ایستایی تمیز و باکسی روی تن ایجاد می‌کند.',
    variants: [
      {
        id: 'denim-shomiz-1',
        label: 'آبی جین روشن · سایز ۱',
        colorName: 'آبی جین روشن',
        colorHex: '#5d7b9d',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۱ (۳۶ تا ۴۲)',
        price: 1340000,
        originalPrice: 1520000,
        stock: 7,
        image: denimShomizSvg,
      },
      {
        id: 'denim-shomiz-2',
        label: 'آبی جین تیره · سایز ۲',
        colorName: 'آبی جین تیره',
        colorHex: '#3f5875',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 1340000,
        stock: 4,
        image: denimShomizSvg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'باکسی کوتاه با دوخت سرشانه رها' },
      { label: 'جنس پارچه (نمونه)', value: 'شامبری / جین کاغذی نخی لطیف' },
      { label: 'جزئیات', value: 'دکمه‌های صدفی، جیب سینه و دوخت نخ کرم' },
    ],
    faqs: [
      {
        question: 'آیا با شلوار جین هم‌رنگ یا مشکی قابل ست کردن است؟',
        answer: 'بله، هم برای استایل دنیم‌روی‌دنیم و هم با شلوارهای کتان کرم و مشکی کاربرد دارد.',
      },
    ],
  },
  {
    id: 'negarinn-sport-olive-tee',
    title: 'تیشرت اسپرت باکسی دخترانه نگارین مدل زیتونی دوخت کنتراست',
    englishModel: 'NEGARINN Contrast Stitch Sport Tee',
    brandName: 'NEGARINN',
    categoryId: 'sport-sets',
    categoryLabel: 'استایل اسپرت دخترانه',
    image: sportOliveTeeSvg,
    gallery: [sportOliveTeeSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'تیشرت اسپرت باکسی زیتونی با دوخت نمای ظریف و نوار مینیمال روی سینه، مناسب استایل روزمره پویا.',
    fullDescription:
      'طراحی جوان‌پسند و اسپرت با دوخت‌های کنتراست در سرشانه و لبه پایین که جلوه‌ای خاص و متفاوت به تیشرت‌های روزمره می‌دهد.',
    variants: [
      {
        id: 'olive-sport-free',
        label: 'سبز زیتونی · فری‌سایز باکسی',
        colorName: 'سبز زیتونی',
        colorHex: '#5e6e58',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز باکسی (۳۶ تا ۴۴)',
        price: 760000,
        originalPrice: 890000,
        stock: 14,
        image: sportOliveTeeSvg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'باکسی اسپرت با قد متعادل' },
      { label: 'جنس پارچه (نمونه)', value: 'پنبه لاکرادار نرم و کشسان' },
      { label: 'استایل', value: 'اسپرت، دانشگاهی و روزمره' },
    ],
    faqs: [],
  },
  {
    id: 'negarinn-linen-terracotta-shomiz',
    title: 'شومیز روزمره آستین‌بلند نگارین رنگ آجری ملایم',
    englishModel: 'NEGARINN Relaxed Linen Shomiz',
    brandName: 'NEGARINN',
    categoryId: 'classic-shomiz',
    categoryLabel: 'شومیز خاص و راه‌راه',
    image: linenTerracottaShomizSvg,
    gallery: [linenTerracottaShomizSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'شومیز آزاد آستین‌بلند با رنگ خاص آجری ملایم، مچ دکمه‌دار و تن‌خور خنک چهارفصل.',
    fullDescription:
      'برای روزهایی که شومیز آستین‌بلند خوش‌رنگ با فرم راحت می‌خواهید؛ با مچ‌های قابل تا زدن و بافت طبیعی پارچه به‌خوبی روی تن می‌نشیند.',
    variants: [
      {
        id: 'linen-terracotta-free',
        label: 'آجری ملایم · فری‌سایز آزاد',
        colorName: 'آجری ملایم',
        colorHex: '#c88d74',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز آزاد (۳۶ تا ۴۴)',
        price: 1290000,
        stock: 9,
        image: linenTerracottaShomizSvg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'آزاد روزمره با سرآستین دکمه‌دار' },
      { label: 'جنس پارچه (نمونه)', value: 'لینن نخی سبک و ضدحساسیت' },
      { label: 'قد کار', value: 'حدود ۶۸ سانتی‌متر (نمونه)' },
    ],
    faqs: [],
  },
  {
    id: 'negarinn-ivory-motif-boxy-tee',
    title: 'تیشرت باکسی گلدوزی مینیمال نگارین رنگ شیری',
    englishModel: 'NEGARINN Minimal Motif Boxy Tee',
    brandName: 'NEGARINN',
    categoryId: 'boxy-tees',
    categoryLabel: 'تیشرت باکسی',
    image: ivoryBoxyTeeSvg,
    gallery: [ivoryBoxyTeeSvg, boxyTeeBlushImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'تیشرت باکسی شیری با گلدوزی ظریف روی سینه، یقه کشباف مرتب و تن‌خور دخترانه شیک.',
    fullDescription:
      'ترکیب رنگ خنثی شیری با نقوش ظریف و برش باکسی باعث می‌شود این تیشرت هم در استایل مینیمال روزمره و هم زیر کت یا شومیز باز بدرخشد.',
    variants: [
      {
        id: 'ivory-motif-free',
        label: 'شیری کرم · فری‌سایز باکسی',
        colorName: 'شیری کرم',
        colorHex: '#f2ede4',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز باکسی (۳۶ تا ۴۲)',
        price: 740000,
        originalPrice: 860000,
        stock: 16,
        image: ivoryBoxyTeeSvg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'باکسی کراپ آزاد' },
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه کامپکت بدون پرزدهی' },
      { label: 'جزئیات', value: 'گلدوزی مینیمال روی سمت چپ سینه' },
    ],
    faqs: [],
  },
  {
    id: 'negarinn-casual-blush-combo-tee',
    title: 'تیشرت کژوال روزمره نگارین مدل پاستلی سرشانه رها',
    englishModel: 'NEGARINN Soft Drop Tee',
    brandName: 'NEGARINN',
    categoryId: 'casual-tees',
    categoryLabel: 'تیشرت روزمره و کژوال',
    image: boxyTeeBlushImg,
    gallery: [boxyTeeBlushImg, casualTeeMochaImg],
    hasVariants: true,
    shortDescription:
      'تیشرت سبک و لطیف روزمره با فرم نیمه‌باکسی و رنگ‌بندی ملایم دخترانه.',
    fullDescription:
      'گزینه‌ای کاربردی برای استفاده روزانه، پیاده‌روی و دورهمی‌های کژوال که با رنگ‌بندی پاستلی و خنثی به‌آسانی ست می‌شود.',
    variants: [
      {
        id: 'soft-drop-pink',
        label: 'گلبهی صورتی · سایز ۳۶ تا ۴۲',
        colorName: 'گلبهی صورتی',
        colorHex: '#e09fae',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز کژوال (۳۶ تا ۴۲)',
        price: 690000,
        stock: 13,
        image: boxyTeeBlushImg,
      },
      {
        id: 'soft-drop-mocha',
        label: 'موکا روشن · سایز ۳۶ تا ۴۴',
        colorName: 'موکا روشن',
        colorHex: '#c29e82',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز کژوال (۳۶ تا ۴۴)',
        price: 690000,
        stock: 7,
        image: casualTeeMochaImg,
      },
    ],
    specs: [
      { label: 'نوع برش و فیت', value: 'نیمه‌باکسی راحت' },
      { label: 'جنس پارچه (نمونه)', value: 'تریکو نخ پنبه لطیف' },
      { label: 'کاربرد', value: 'روزمره، کژوال و سفر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
