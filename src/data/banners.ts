import type { CategoryId } from './categories';

import heroBoutiqueImg from '../assets/images/hero_boutique_fashion_1797924465638.jpg';
import mantoBlazerImg from '../assets/images/product_manto_blazer_1797924466641.jpg';
import hoodieOversizeImg from '../assets/images/product_hoodie_oversize_1797924467396.jpg';
import denimJeansImg from '../assets/images/product_denim_jeans_1797924466895.jpg';
import silkShoomizImg from '../assets/images/product_silk_shoomiz_1797924465618.jpg';
import eveningDressImg from '../assets/images/product_evening_dress_1797924468389.jpg';
import leatherBagSvg from '../assets/images/fashion_leather_bag.svg';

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
    id: 'slide-collection',
    eyebrow: 'کالکشن جدید بوتیک میثم',
    title: 'پوشاک زنانه و دخترانه، تکی و عمده',
    subtitle: 'جدیدترین مدل‌های مانتو کتی، هودی، شومیز ساتن و لباس مجلسی با قیمت شفاف همکاری و خرده',
    ctaLabel: 'مشاهده کالکشن',
    targetProductId: 'manto-blazer-stone',
    image: heroBoutiqueImg,
    gradientBg: 'from-[#fffafb] via-[#fdf2f6] to-[#f8e7ee]',
  },
  {
    id: 'slide-hoodie',
    eyebrow: 'پاییز و زمستان ۱۴۰۵',
    title: 'هودی‌های دورس سه‌نخ اورسایز',
    subtitle: 'رنگ‌بندی ترند، دوخت تمیز و پک‌های ۶ عددی ویژه مزون‌ها و بوتیک‌داران سراسر کشور',
    ctaLabel: 'مشاهده هودی و بافت',
    targetCategory: 'hoodie',
    image: hoodieOversizeImg,
    gradientBg: 'from-[#fff9f7] via-[#fcf0f3] to-[#f6e3e8]',
  },
  {
    id: 'slide-dress',
    eyebrow: 'مجلسی و مهمانی',
    title: 'پیراهن‌های ساتن یقه دراپه',
    subtitle: 'پارچه ساتن آمریکایی گرم‌بالا با برش مزونی و ارسال سریع به صورت تکی و عمده',
    ctaLabel: 'بررسی لباس مجلسی',
    targetProductId: 'dress-satin-burgundy',
    image: eveningDressImg,
    gradientBg: 'from-[#fffafb] via-[#faeef2] to-[#f3dce5]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-manto',
    tag: 'رسمی و روزمره',
    title: 'مانتو و کت‌های مزونی',
    subtitle: 'تن‌خور دقیق و چهارفصل',
    categoryId: 'manto',
    image: mantoBlazerImg,
    surfaceGradient: 'from-[#fff9fb] via-[#fdf0f4] to-[#f6dce5]',
  },
  {
    id: 'quad-hoodie',
    tag: 'کالکشن پاییزه',
    title: 'هودی و بافت دخترانه',
    subtitle: 'دورس سه‌نخ و فری‌سایز',
    categoryId: 'hoodie',
    image: hoodieOversizeImg,
    surfaceGradient: 'from-[#fffaf8] via-[#f9eff2] to-[#f2dde3]',
  },
  {
    id: 'quad-denim',
    tag: 'ترند امسال',
    title: 'شلوار جین وایدلگ',
    subtitle: 'فاق بلند و بدون آبرفت',
    categoryId: 'pants',
    image: denimJeansImg,
    surfaceGradient: 'from-[#f9fafc] via-[#f3f0f5] to-[#eae1ec]',
  },
  {
    id: 'quad-accessory',
    tag: 'تکمیل استایل',
    title: 'کیف، شال و اکسسوری',
    subtitle: 'فروش تکی و جین عمده',
    categoryId: 'accessory',
    image: leatherBagSvg,
    surfaceGradient: 'from-[#fffafb] via-[#fbeef2] to-[#f4d8e2]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-lcw', name: 'LC WAIKIKI', subtitle: 'ال‌سی وایکیکی' },
  { id: 'b-zara', name: 'ZARA', subtitle: 'پوشاک ترند زنانه' },
  { id: 'b-mango', name: 'MANGO', subtitle: 'مانتو و شومیز کلاسیک' },
  { id: 'b-koton', name: 'KOTON', subtitle: 'کتن استایل روزمره' },
  { id: 'b-maral', name: 'MARAL', subtitle: 'مارال چرم و اکسسوری' },
  { id: 'b-polo', name: 'U.S. POLO', subtitle: 'پولو کلاسیک' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-pierre', name: 'Pierre Cardin', subtitle: 'پیرگاردین رسمی' },
  { id: 'b-bershka', name: 'BERSHKA', subtitle: 'استایل دخترانه و کژوال' },
  { id: 'b-stradi', name: 'Stradivarius', subtitle: 'جین و لباس مهمانی' },
  { id: 'b-pullbear', name: 'PULL&BEAR', subtitle: 'هودی و بافت پاییزه' },
  { id: 'b-serge', name: 'SERGE', subtitle: 'سرج لباس راحتی' },
  { id: 'b-dutti', name: 'Massimo Dutti', subtitle: 'کت و شلوار مزونی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-shoomiz',
    title: 'شومیزهای ساتن و سیلک',
    subtitle: 'مدل‌های مجلسی و اداری با رنگ‌بندی پاستلی',
    categoryId: 'blouse',
    image: silkShoomizImg,
  },
  {
    id: 'spot-dress',
    title: 'پیراهن‌های مجلسی میدی',
    subtitle: 'دوخت تمیز مزونی مناسب مهمانی‌ها و سفارش عمده',
    categoryId: 'dress',
    image: eveningDressImg,
  },
];
