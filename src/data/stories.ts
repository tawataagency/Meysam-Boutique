import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'shoppingBag'
  | 'tag'
  | 'scissors'
  | 'layers'
  | 'heart'
  | 'package';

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
    id: 'story-manto',
    title: 'مانتو کتی',
    icon: 'scissors',
    badge: 'بار جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'مانتو کتی دکمه‌دوبل مدل آوا',
        caption: 'پارچه فاستونی ترک چهارفصل با آستر کامل، عرضه به‌صورت تکی و پک عمده ۶ عددی.',
        accentLabel: 'پیشنهاد مزون',
        targetProductId: 'manto-blazer-stone',
        gradientClass: 'from-zinc-900 via-rose-950 to-neutral-900',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ و سایزبندی ۳۶ تا ۴۶',
        caption: 'در صفحه محصول می‌توانید قیمت تکی و قیمت همکاری عمده را با یک کلیک مقایسه کنید.',
        accentLabel: 'تکی و عمده',
        targetProductId: 'manto-blazer-stone',
        gradientClass: 'from-neutral-900 via-zinc-800 to-rose-950',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی اورسایز',
    icon: 'layers',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'هودی دورس سه‌نخ مدل پاریس',
        caption: 'توکرک ضخیم و ضدپرزدهی، فری‌سایز مناسب ۳۶ تا ۴۶ در رنگ‌بندی پاییزه.',
        accentLabel: 'کالکشن پاییز',
        targetProductId: 'hoodie-oversize-rose',
        gradientClass: 'from-stone-900 via-rose-950 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-jeans',
    title: 'شلوار جین',
    icon: 'tag',
    slides: [
      {
        id: 'st-3-1',
        headline: 'جین وایدلگ فاق‌بلند یخی',
        caption: 'پنبه خالص بدون آبرفت با پک‌های سری کامل سایز ۳۶ تا ۴۴ برای فروشگاه‌داران.',
        accentLabel: 'پرطرفدار',
        targetProductId: 'jeans-wide-light',
        gradientClass: 'from-slate-900 via-slate-800 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-shoomiz',
    title: 'شومیز ساتن',
    icon: 'shirt',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شومیز ساتن سیلک سوفیا',
        caption: 'بسیار لطیف و ضدچروک با سرآستین دوبل مجلسی در رنگ‌های نباتی و رزگلد.',
        accentLabel: 'مجلسی و اداری',
        targetProductId: 'shoomiz-satin-ivory',
        gradientClass: 'from-neutral-900 via-stone-800 to-rose-950',
      },
    ],
  },
  {
    id: 'story-dress',
    title: 'لباس مجلسی',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-5-1',
        headline: 'پیراهن ساتن میدی مدل نلا',
        caption: 'یقه دراپه ظریف با پارچه ساتن آمریکایی مات برای درخشش در مهمانی‌ها.',
        accentLabel: 'کالکشن شب',
        targetProductId: 'dress-satin-burgundy',
        gradientClass: 'from-zinc-950 via-rose-950 to-black',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ‌کت',
    icon: 'heart',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ترنچ‌کت ضدآب کلاسیک آنجل',
        caption: 'استایل همیشه محبوب پاییزی با کمربند سگک‌دار و آستر چهارخانه.',
        accentLabel: 'چهارفصل',
        targetProductId: 'manto-trench-camel',
        gradientClass: 'from-stone-900 via-amber-950 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف و شال',
    icon: 'shoppingBag',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کیف دوشی چرم و شال ابریشم',
        caption: 'تکمیل‌کننده استایل زنانه و دخترانه با عرضه تکی و جین‌های ۱۲ عددی.',
        accentLabel: 'اکسسوری',
        targetProductId: 'bag-leather-burgundy',
        gradientClass: 'from-zinc-900 via-rose-950 to-neutral-950',
      },
    ],
  },
  {
    id: 'story-wholesale',
    title: 'فروش عمده',
    icon: 'package',
    badge: 'همکاری',
    slides: [
      {
        id: 'st-8-1',
        headline: 'فروش عمده مستقیم برای بوتیک‌داران',
        caption: 'حالت نمایش قیمت را در صفحه محصولات روی «عمده (پک)» قرار دهید تا نرخ همکاری را ببینید.',
        accentLabel: 'همکاری مزون',
        targetProductId: 'suit-set-charcoal',
        gradientClass: 'from-slate-950 via-teal-950 to-zinc-900',
      },
    ],
  },
];
