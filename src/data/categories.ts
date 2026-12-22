export type CategoryId =
  | 'all'
  | 'manto'
  | 'hoodie'
  | 'blouse'
  | 'pants'
  | 'dress'
  | 'accessory';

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
    description: 'نمایش تمام پوشاک زنانه و دخترانه موجود در بوتیک میثم',
  },
  {
    id: 'manto',
    title: 'مانتو و کت',
    shortTitle: 'مانتو',
    description: 'مانتوهای کتی، ترنچ‌کت و ست‌های رسمی و روزمره',
  },
  {
    id: 'hoodie',
    title: 'هودی و بافت',
    shortTitle: 'هودی',
    description: 'هودی‌های دورس ضخیم، بافت‌های یقه‌اسکی و پوشاک پاییزه',
  },
  {
    id: 'blouse',
    title: 'شومیز و تاپ',
    shortTitle: 'شومیز',
    description: 'شومیزهای ساتن، ابریشمی و مدل‌های مجلسی و اداری',
  },
  {
    id: 'pants',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار',
    description: 'شلوار جین وایدلگ، بگ و دامن‌های پلیسه میدی',
  },
  {
    id: 'dress',
    title: 'لباس مجلسی',
    shortTitle: 'مجلسی',
    description: 'پیراهن‌های ساتن میدی و ست‌های مهمانی زنانه و دخترانه',
  },
  {
    id: 'accessory',
    title: 'کیف و شال',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های دوشی چرم و شال‌های نخی و ابریشمی',
  },
];
