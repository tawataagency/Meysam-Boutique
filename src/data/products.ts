import type { CategoryId } from './categories';

import mantoBlazerImg from '../assets/images/product_manto_blazer_1797924466641.jpg';
import hoodieOversizeImg from '../assets/images/product_hoodie_oversize_1797924467396.jpg';
import denimJeansImg from '../assets/images/product_denim_jeans_1797924466895.jpg';
import silkShoomizImg from '../assets/images/product_silk_shoomiz_1797924465618.jpg';
import eveningDressImg from '../assets/images/product_evening_dress_1797924468389.jpg';
import trenchCoatSvg from '../assets/images/fashion_trench_coat.svg';
import knitSweaterSvg from '../assets/images/fashion_knit_sweater.svg';
import pleatedSkirtSvg from '../assets/images/fashion_pleated_skirt.svg';
import leatherBagSvg from '../assets/images/fashion_leather_bag.svg';
import silkScarfSvg from '../assets/images/fashion_silk_scarf.svg';
import suitSetSvg from '../assets/images/fashion_set_suit.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  wholesalePrice: number;
  wholesaleMinQty: number;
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
  seriesNote?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'manto-blazer-stone',
    title: 'مانتو کتی دکمه‌دوبل زنانه مدل آوا پارچه فاستونی',
    englishModel: 'AVA Double-Breasted Blazer',
    brandName: 'MEYSAM',
    categoryId: 'manto',
    categoryLabel: 'مانتو و کت',
    image: mantoBlazerImg,
    gallery: [mantoBlazerImg, suitSetSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش هفته',
    bestSellerRank: 1,
    seriesNote: 'پک عمده شامل ۶ عدد در سایزهای ۱ و ۲ و ۳',
    shortDescription:
      'مانتو کتی خوش‌فرم با آسترکشی کامل، دوخت مزونی و پارچه پشم‌ولین چهارفصل مناسب استایل رسمی و روزمره.',
    fullDescription:
      'مانتو کتی مدل آوا یکی از پرفروش‌ترین آیتم‌های کالکشن بوتیک میثم است. برش دقیق سرشانه، دکمه‌های مرمری مات و آستر لطیف داخلی، تن‌خوری شیک و راحت برای استفاده طولانی‌مدت در محل کار و قرارهای رسمی ایجاد می‌کند.',
    variants: [
      {
        id: 'ava-stone-38',
        label: 'کرم سنگی · سایز ۳۶-۳۸',
        colorName: 'کرم سنگی',
        colorHex: '#C2B09B',
        optionGroupLabel: 'سایز',
        optionValue: '36 - 38 (سایز ۱)',
        price: 1850000,
        wholesalePrice: 1390000,
        wholesaleMinQty: 6,
        originalPrice: 2150000,
        stock: 24,
        image: mantoBlazerImg,
      },
      {
        id: 'ava-stone-42',
        label: 'کرم سنگی · سایز ۴۰-۴۲',
        colorName: 'کرم سنگی',
        colorHex: '#C2B09B',
        optionGroupLabel: 'سایز',
        optionValue: '40 - 42 (سایز ۲)',
        price: 1850000,
        wholesalePrice: 1390000,
        wholesaleMinQty: 6,
        originalPrice: 2150000,
        stock: 18,
        image: mantoBlazerImg,
      },
      {
        id: 'ava-charcoal-40',
        label: 'ذغالی مات · سایز ۳۸-۴۰',
        colorName: 'ذغالی مات',
        colorHex: '#334155',
        optionGroupLabel: 'سایز',
        optionValue: '38 - 40 (سایز ۲)',
        price: 1890000,
        wholesalePrice: 1420000,
        wholesaleMinQty: 6,
        stock: 15,
        image: mantoBlazerImg,
      },
      {
        id: 'ava-noir-44',
        label: 'مشکی کلاسیک · سایز ۴۴-۴۶',
        colorName: 'مشکی کلاسیک',
        colorHex: '#111827',
        optionGroupLabel: 'سایز',
        optionValue: '44 - 46 (سایز ۳)',
        price: 1890000,
        wholesalePrice: 1420000,
        wholesaleMinQty: 6,
        stock: 0,
        image: mantoBlazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'فاستونی ترک چهارفصل بدون پرزدهی' },
      { label: 'نوع آستر', value: 'آستر پونژه ابریشمی هم‌رنگ' },
      { label: 'قد مانتو', value: '۷۶ سانتی‌متر' },
      { label: 'بسته‌بندی عمده', value: 'پک ۶ عددی رنگ‌بندی کامل' },
      { label: 'نحوه شست‌وشو', value: 'خشکشویی یا شست‌وشوی ملایم با آب سرد' },
    ],
    faqs: [
      {
        question: 'شرایط خرید عمده برای این مانتو چیست؟',
        answer: 'برای مزون‌داران و بوتیک‌ها، خرید عمده حداقل در قالب ۶ عدد (سایزبندی سری کامل) با قیمت همکاری محاسبه می‌شود.',
      },
      {
        question: 'آیا تن‌خور مدل آوا استاندارد است؟',
        answer: 'بله، الگوی این کار کاملاً استاندارد بوده و اگر بین دو سایز هستید، پیشنهاد می‌کنیم سایز بزرگ‌تر را انتخاب کنید.',
      },
    ],
  },
  {
    id: 'hoodie-oversize-rose',
    title: 'هودی دورس ضخیم اورسایز دخترانه مدل پاریس دورنگ',
    englishModel: 'PARIS Oversized Fleece Hoodie',
    brandName: 'MEYSAM',
    categoryId: 'hoodie',
    categoryLabel: 'هودی و بافت',
    image: hoodieOversizeImg,
    gallery: [hoodieOversizeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'شارژ جدید',
    bestSellerRank: 2,
    seriesNote: 'پک عمده شامل ۶ عدد در ۴ رنگ ترند',
    shortDescription:
      'هودی پاییزه دورس سه‌نخ توکرک با طراحی کالر‌بلاک کالباسی و طوسی، مچ کشباف محکم و جیب کانگورویی.',
    fullDescription:
      'هودی مدل پاریس از پارچه دورس سه‌نخ پنبه سوپر تولید شده و داخل آن کاملاً توکرک و گرم است. پس از شست‌وشو تغییر سایز و پرزدهی ندارد و برای استایل کژوال و خیابانی انتخابی ایده‌آل است.',
    variants: [
      {
        id: 'hoodie-rose-free',
        label: 'کالباسی / طوسی · فری‌سایز',
        colorName: 'کالباسی طوسی',
        colorHex: '#B67D7C',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (36 - 46)',
        price: 980000,
        wholesalePrice: 690000,
        wholesaleMinQty: 6,
        originalPrice: 1180000,
        stock: 36,
        image: hoodieOversizeImg,
      },
      {
        id: 'hoodie-taupe-free',
        label: 'نسکافه‌ای / کرم · فری‌سایز',
        colorName: 'نسکافه‌ای کرم',
        colorHex: '#9A8C82',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (36 - 46)',
        price: 980000,
        wholesalePrice: 690000,
        wholesaleMinQty: 6,
        originalPrice: 1180000,
        stock: 22,
        image: hoodieOversizeImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'دورس سه‌نخ پنبه توکرک ضخیم' },
      { label: 'قد هودی', value: '۷۰ سانتی‌متر' },
      { label: 'سایزبندی', value: 'فری‌سایز مناسب ۳۶ تا ۴۶' },
      { label: 'پک عمده', value: '۶ عددی (۳ عدد از هر رنگ)' },
    ],
    faqs: [
      {
        question: 'آیا داخل کلاه هم آسترکشی دارد؟',
        answer: 'بله، کلاه دولایه بوده و ایستایی بسیار خوبی روی شانه دارد.',
      },
    ],
  },
  {
    id: 'jeans-wide-light',
    title: 'شلوار جین وایدلگ فاق‌بلند زنانه یخی سنگ‌شور',
    englishModel: 'LUNA Wide-Leg Denim Jeans',
    brandName: 'ZARA-Style',
    categoryId: 'pants',
    categoryLabel: 'شلوار و دامن',
    image: denimJeansImg,
    gallery: [denimJeansImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    seriesNote: 'پک عمده سری کامل سایز ۳۶ تا ۴۴ (۵ عددی)',
    shortDescription:
      'جین پنبه ضخیم بدون کش‌آمدن اضافه، فاق بلند استاندارد و دم‌پای گشاد خوش‌استایل با دوخت زنجیره‌ای.',
    fullDescription:
      'شلوار جین وایدلگ لونا با شست‌وشوی یخی ملایم و بافت تویل پنبه اصل، گزینه‌ای همه‌کاره برای ست کردن با هودی، شومیز و مانتوهای کوتاه است.',
    variants: [
      {
        id: 'jean-ice-38',
        label: 'آبی یخی · سایز ۳۸',
        colorName: 'آبی یخی',
        colorHex: '#93B4D1',
        optionGroupLabel: 'سایز جین',
        optionValue: '38',
        price: 1290000,
        wholesalePrice: 920000,
        wholesaleMinQty: 5,
        originalPrice: 1490000,
        stock: 30,
        image: denimJeansImg,
      },
      {
        id: 'jean-ice-40',
        label: 'آبی یخی · سایز ۴۰',
        colorName: 'آبی یخی',
        colorHex: '#93B4D1',
        optionGroupLabel: 'سایز جین',
        optionValue: '40',
        price: 1290000,
        wholesalePrice: 920000,
        wholesaleMinQty: 5,
        originalPrice: 1490000,
        stock: 25,
        image: denimJeansImg,
      },
      {
        id: 'jean-dark-40',
        label: 'آبی ذغالی · سایز ۴۰',
        colorName: 'آبی ذغالی',
        colorHex: '#3B4D6B',
        optionGroupLabel: 'سایز جین',
        optionValue: '40',
        price: 1320000,
        wholesalePrice: 950000,
        wholesaleMinQty: 5,
        stock: 16,
        image: denimJeansImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'جین ۱۰۰٪ پنبه بدون آبرفت' },
      { label: 'قد شلوار', value: '۱۰۵ سانتی‌متر' },
      { label: 'فرم دمپا', value: 'وایدلگ آزاد (عرض ۲۸ سانتی‌متر)' },
      { label: 'سری عمده', value: '۵ عددی شامل سایزهای ۳۶ تا ۴۴' },
    ],
    faqs: [
      {
        question: 'آیا برای افراد قدبلند هم مناسب است؟',
        answer: 'قد ۱۰۵ سانتی‌متری این مدل برای قد تا ۱۷۵ سانتی‌متر پوشش کامل روی کتانی ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'shoomiz-satin-ivory',
    title: 'شومیز ساتن سیلک زنانه مدل سوفیا سرآستین پهن',
    englishModel: 'SOPHIA Satin Silk Blouse',
    brandName: 'MANGO-Style',
    categoryId: 'blouse',
    categoryLabel: 'شومیز و تاپ',
    image: silkShoomizImg,
    gallery: [silkShoomizImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    seriesNote: 'پک عمده ۶ عددی رنگ‌بندی پاستلی',
    shortDescription:
      'شومیز ساتن سیلک نرم و لطیف با درخشش مات، دکمه‌های هم‌رنگ مخفی و سرآستین دوبل مجلسی.',
    fullDescription:
      'شومیز مدل سوفیا هم برای زیر کت و مانتوهای مجلسی و هم به‌صورت تکی با شلوار پارچه‌ای و دامن پلیسه جلوه‌ای بسیار شیک و آراسته دارد.',
    variants: [
      {
        id: 'shoomiz-ivory-1',
        label: 'نباتی شامپاینی · سایز ۳۶-۴۰',
        colorName: 'نباتی شامپاینی',
        colorHex: '#EFE8DA',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (36 - 40)',
        price: 780000,
        wholesalePrice: 540000,
        wholesaleMinQty: 6,
        originalPrice: 920000,
        stock: 40,
        image: silkShoomizImg,
      },
      {
        id: 'shoomiz-rose-2',
        label: 'رزگلد ملایم · سایز ۴۰-۴۴',
        colorName: 'رزگلد ملایم',
        colorHex: '#D8A9A8',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (40 - 44)',
        price: 780000,
        wholesalePrice: 540000,
        wholesaleMinQty: 6,
        stock: 28,
        image: silkShoomizImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن سیلک ابریشمی ضدچروک' },
      { label: 'قد شومیز', value: '۶۶ سانتی‌متر' },
      { label: 'سرآستین', value: 'دوبل دکمه‌دار با برش آزاد' },
      { label: 'بسته‌بندی عمده', value: '۶ عددی (هر رنگ ۳ عدد)' },
    ],
    faqs: [],
  },
  {
    id: 'dress-satin-burgundy',
    title: 'پیراهن مجلسی میدی ساتن آمریکایی مدل نلا یقه دراپه',
    englishModel: 'NELLA Draped Satin Dress',
    brandName: 'MEYSAM',
    categoryId: 'dress',
    categoryLabel: 'لباس مجلسی',
    image: eveningDressImg,
    gallery: [eveningDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    seriesNote: 'پک عمده ۴ عددی سایز ۳۶ تا ۴۲',
    shortDescription:
      'لباس مجلسی شیک و مینیمال با پارچه ساتن آمریکایی مات، برش اریب تن‌خور دار و رنگ زرشکی عمیق.',
    fullDescription:
      'مدل نلا با یقه دراپه لطیف و ایستایی ابریشمی روی بدن، یکی از انتخاب‌های محبوب برای مهمانی‌ها و مجالس شبانه است.',
    variants: [
      {
        id: 'dress-burgundy-38',
        label: 'زرشکی شرابی · سایز ۳۶-۳۸',
        colorName: 'زرشکی شرابی',
        colorHex: '#5C1A28',
        optionGroupLabel: 'سایز',
        optionValue: '36 - 38',
        price: 1650000,
        wholesalePrice: 1180000,
        wholesaleMinQty: 4,
        originalPrice: 1950000,
        stock: 19,
        image: eveningDressImg,
      },
      {
        id: 'dress-burgundy-42',
        label: 'زرشکی شرابی · سایز ۴۰-۴۲',
        colorName: 'زرشکی شرابی',
        colorHex: '#5C1A28',
        optionGroupLabel: 'سایز',
        optionValue: '40 - 42',
        price: 1650000,
        wholesalePrice: 1180000,
        wholesaleMinQty: 4,
        stock: 12,
        image: eveningDressImg,
      },
      {
        id: 'dress-noir-40',
        label: 'مشکی شب · سایز ۳۸-۴۰',
        colorName: 'مشکی شب',
        colorHex: '#18181B',
        optionGroupLabel: 'سایز',
        optionValue: '38 - 40',
        price: 1650000,
        wholesalePrice: 1180000,
        wholesaleMinQty: 4,
        stock: 10,
        image: eveningDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن آمریکایی گرم‌بالا مات' },
      { label: 'قد پیراهن', value: '۱۲۰ سانتی‌متر (میدی)' },
      { label: 'زیپ', value: 'زیپ مخفی پشت کار' },
    ],
    faqs: [],
  },
  {
    id: 'manto-trench-camel',
    title: 'ترنچ‌کت کلاسیک زنانه کمربنددار ضدآب مدل آنجل',
    englishModel: 'ANGEL Classic Trench Coat',
    brandName: 'MEYSAM',
    categoryId: 'manto',
    categoryLabel: 'مانتو و کت',
    image: trenchCoatSvg,
    gallery: [trenchCoatSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 6,
    seriesNote: 'پک عمده ۴ عددی تک‌رنگ یا ترکیبی',
    shortDescription:
      'بارانی و ترنچ‌کت بلند با پارچه کتان بارانی ترک، یقه انگلیسی و کمربند سگک‌دار کلاسیک.',
    fullDescription:
      'ترنچ‌کت آنجل مناسب روزهای خنک پاییز و بهار طراحی شده و با پوشش مقاوم در برابر نم باران و دوخت تمیز مزونی، استایلی جاودانه می‌سازد.',
    variants: [
      {
        id: 'trench-camel-1',
        label: 'شتری گرم · سایز ۳۶-۴۰',
        colorName: 'شتری گرم',
        colorHex: '#C9B29B',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (36 - 40)',
        price: 2180000,
        wholesalePrice: 1620000,
        wholesaleMinQty: 4,
        originalPrice: 2490000,
        stock: 14,
        image: trenchCoatSvg,
      },
      {
        id: 'trench-camel-2',
        label: 'شتری گرم · سایز ۴۲-۴۶',
        colorName: 'شتری گرم',
        colorHex: '#C9B29B',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (42 - 46)',
        price: 2180000,
        wholesalePrice: 1620000,
        wholesaleMinQty: 4,
        stock: 9,
        image: trenchCoatSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'گاباردین کتان ضدآب' },
      { label: 'قد کار', value: '۱۰۸ سانتی‌متر' },
      { label: 'آستر', value: 'آستر کامل طرح چهارخانه کلاسیک' },
    ],
    faqs: [],
  },
  {
    id: 'knit-sweater-oat',
    title: 'پلیور بافت یقه‌اسکی راه‌راه دخترانه رنگ نباتی',
    englishModel: 'SOFT Knit Turtleneck Sweater',
    brandName: 'KOTON-Style',
    categoryId: 'hoodie',
    categoryLabel: 'هودی و بافت',
    image: knitSweaterSvg,
    gallery: [knitSweaterSvg],
    hasVariants: false,
    bestSellerRank: 7,
    seriesNote: 'جین ۶ عددی رنگ‌بندی زمستانه',
    shortDescription:
      'بافت نرم و گرم بدون خارش با بافت عمودی لاغرکننده و کشباف مقاوم در سرآستین و کمر.',
    fullDescription:
      'این پلیور بافت با نخ اکرولیک لطیف و الیاف کشی متعادل، به‌راحتی زیر پالتو و مانتوهای کتی ست می‌شود.',
    variants: [
      {
        id: 'knit-oat-free',
        label: 'نباتی گرم · فری‌سایز',
        colorName: 'نباتی گرم',
        colorHex: '#E5DBD0',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (36 - 44)',
        price: 720000,
        wholesalePrice: 485000,
        wholesaleMinQty: 6,
        originalPrice: 860000,
        stock: 48,
        image: knitSweaterSvg,
      },
    ],
    specs: [
      { label: 'جنس نخ', value: 'تریکوبافت نرم ضدحساسیت' },
      { label: 'قد بافت', value: '۶۵ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'suit-set-charcoal',
    title: 'ست کت و شلوار مجلسی و اداری زنانه مدل کارن',
    englishModel: 'KAREN Two-Piece Suit Set',
    brandName: 'MEYSAM',
    categoryId: 'manto',
    categoryLabel: 'مانتو و کت',
    image: suitSetSvg,
    gallery: [suitSetSvg],
    hasVariants: true,
    bestSellerRank: 8,
    seriesNote: 'پک عمده ۴ ست کامل سایز ۳۶ تا ۴۲',
    shortDescription:
      'ست دو تکه شامل کت یقه بلیزر آستردار و شلوار راسته فاق‌بلند با تن‌خور مزونی.',
    fullDescription:
      'ست کت و شلوار کارن از پارچه کرپ مازراتی درجه یک دوخته شده که چروک نمی‌شود و در طول روز ایستایی مرتب خود را حفظ می‌کند.',
    variants: [
      {
        id: 'suit-charcoal-1',
        label: 'سرمه‌ای ذغالی · سایز ۳۸-۴۰',
        colorName: 'سرمه‌ای ذغالی',
        colorHex: '#2A303C',
        optionGroupLabel: 'سایز',
        optionValue: '38 - 40',
        price: 2450000,
        wholesalePrice: 1840000,
        wholesaleMinQty: 4,
        stock: 14,
        image: suitSetSvg,
      },
      {
        id: 'suit-charcoal-2',
        label: 'مشکی پرکلاغی · سایز ۴۰-۴۲',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#0F172A',
        optionGroupLabel: 'سایز',
        optionValue: '40 - 42',
        price: 2450000,
        wholesalePrice: 1840000,
        wholesaleMinQty: 4,
        stock: 11,
        image: suitSetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ مازراتی اعلا گرم‌بالا' },
      { label: 'اقلام ست', value: 'کت آستردار + شلوار راسته' },
    ],
    faqs: [],
  },
  {
    id: 'skirt-pleated-noir',
    title: 'دامن پلیسه میدی زنانه کرپ حریر ذغالی',
    englishModel: 'CLARA Pleated Midi Skirt',
    brandName: 'MEYSAM',
    categoryId: 'pants',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: false,
    bestSellerRank: 9,
    seriesNote: 'پک عمده ۶ عددی فری‌سایز کمرکش',
    shortDescription:
      'دامن پلیسه آکاردئونی با کمر کشی پهن، ایستایی ریزشی زیبا و آستر داخلی.',
    fullDescription:
      'دامن پلیسه کلارا در دمای استاندارد پرس حرارتی شده تا چین‌های آن پس از شست‌وشو کاملاً حفظ شوند.',
    variants: [
      {
        id: 'skirt-noir-free',
        label: 'ذغالی مشکی · فری‌سایز',
        colorName: 'ذغالی مشکی',
        colorHex: '#2F3542',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (36 - 46)',
        price: 690000,
        wholesalePrice: 460000,
        wholesaleMinQty: 6,
        stock: 32,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'قد دامن', value: '۸۴ سانتی‌متر' },
      { label: 'نوع کمر', value: 'کمرکش پهن مخفی' },
    ],
    faqs: [],
  },
  {
    id: 'bag-leather-burgundy',
    title: 'کیف دوشی و دستی زنانه چرم مصنوعی درجه یک زرشکی',
    englishModel: 'VERA Structured Shoulder Bag',
    brandName: 'MARAL-Style',
    categoryId: 'accessory',
    categoryLabel: 'کیف و شال',
    image: leatherBagSvg,
    gallery: [leatherBagSvg],
    hasVariants: false,
    shortDescription:
      'کیف روزمره و مجلسی با قفل فلزی طلایی رنگ‌ثابت، بند بلند تنظیمی و فضای داخلی جادار.',
    fullDescription:
      'این کیف از چرم مصنوعی نرم و مقاوم در برابر پوسته‌شدن تولید شده و رنگ زرشکی عمیق آن هماهنگی عالی با لباس‌های پاییزی و مجلسی دارد.',
    variants: [
      {
        id: 'bag-burgundy-std',
        label: 'زرشکی تیره · تک‌سایز',
        colorName: 'زرشکی تیره',
        colorHex: '#7C2D42',
        optionGroupLabel: 'ابعاد',
        optionValue: '24 × 17 cm',
        price: 840000,
        wholesalePrice: 590000,
        wholesaleMinQty: 6,
        originalPrice: 990000,
        stock: 20,
        image: leatherBagSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'چرم صنعتی نرم با یراق‌آلات رنگ‌ثابت' },
      { label: 'بند دوشی', value: 'دارای بند بلند قابل جدا شدن' },
    ],
    faqs: [],
  },
  {
    id: 'scarf-silk-rose',
    title: 'شال حریر ابریشم سبک چهارفصل رنگ کالباسی',
    englishModel: 'VELVET Silk Twill Shawl',
    brandName: 'MEYSAM',
    categoryId: 'accessory',
    categoryLabel: 'کیف و شال',
    image: silkScarfSvg,
    gallery: [silkScarfSvg],
    hasVariants: false,
    shortDescription:
      'شال قواره بزرگ سبک و بدون سر خوردن روی سر، مناسب استایل مجلسی و روزانه.',
    fullDescription:
      'شال ابریشمی با دور دوزی تمیز و لطافت بالا که هم روی مانتوهای کتی و هم با شومیزهای ساده بسیار شکیل می‌نشیند.',
    variants: [
      {
        id: 'scarf-rose-std',
        label: 'کالباسی روشن · قواره ۲۰۰×۷۵',
        colorName: 'کالباسی روشن',
        colorHex: '#E1B7BF',
        optionGroupLabel: 'قواره',
        optionValue: '200 × 75 cm',
        price: 390000,
        wholesalePrice: 245000,
        wholesaleMinQty: 12,
        stock: 60,
        image: silkScarfSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'حریر ابریشم مات ضدسرخوردن' },
      { label: 'بسته‌بندی عمده', value: 'جین ۱۲ عددی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
