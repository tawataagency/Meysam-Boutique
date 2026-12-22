export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'meysam-boutique',
  persianName: 'بوتیک میثم',
  latinName: 'Boutique meysam',
  domainTitle: 'فروش تکی و عمده پوشاک زنانه و دخترانه',
  slogan: 'استایل روز، خرید آسان تکی و عمده',
  description:
    'پیش‌نمایش فروشگاه اینترنتی بوتیک میثم برای عرضه مستقیم، تکی و عمده جدیدترین مدل‌های مانتو، هودی، شومیز، شلوار جین، لباس مجلسی و اکسسوری زنانه و دخترانه با قیمت شفاف و انتخاب سریع سایز و رنگ.',
  previewNotice: 'پیشنمایش طراحی بوتیک میثم؛ محصولات، قیمت‌های تکی/عمده و موجودی‌ها نمونه هستند.',
  logoUrl: '/assets/aistudio/734545991_18415891675194791_7886158858765053826_n_58a6b143.jpg',
  palette: {
    primary: '#d46a8a',
    primaryHover: '#be5274',
    primarySoft: 'rgba(243, 184, 200, 0.25)',
    secondary: '#8c3b55',
    background: '#fcf9fa',
    surface: '#ffffff',
    surfaceAlt: '#f7eef1',
    text: '#2b2427',
    muted: '#786970',
    border: '#f0e4e8',
    dark: '#fdf2f6',
    darkElevated: '#ffffff',
  },
  searchKeywords: [
    'مانتو کتی',
    'هودی اورسایز',
    'شلوار جین واید',
    'شومیز ساتن',
    'لباس مجلسی',
    'کت و شلوار زنانه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
