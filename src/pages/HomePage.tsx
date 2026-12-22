import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Package } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import suitSetSvg from '../assets/images/fashion_set_suit.svg';

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory, purchaseMode, setPurchaseMode } = useStore();

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.categoryId === activeCategory);
  }, [activeCategory]);

  const blousesAndDresses = useMemo(
    () => PRODUCTS.filter((p) => p.categoryId === 'blouse' || p.categoryId === 'dress' || p.categoryId === 'accessory'),
    []
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Light Blush Special Offers Section with Top Curved Notch */}
      <section
        id="special-offers-section"
        className="relative bg-[#fdf2f6] text-[var(--brand-text)] border-y border-[#f0dce3] pt-10 pb-10 sm:pb-12"
      >
        {/* Top White-to-Blush Curved Dip */}
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[var(--brand-primary)] hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[var(--brand-text)]">
              پیشنهادهای ویژه {BRAND.persianName}
            </h2>
            <p className="text-xs text-[var(--brand-muted)] mt-1">
              منتخب پرفروش‌ترین مدل‌های زنانه و دخترانه با امکان خرید تکی و عمده
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            {/* Retail vs Wholesale Switcher inside special offers */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#efdce3] shadow-xs">
              <button
                type="button"
                onClick={() => setPurchaseMode('retail')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  purchaseMode === 'retail'
                    ? 'bg-[var(--brand-primary)] text-white shadow-sm'
                    : 'text-[var(--brand-muted)] hover:text-[var(--brand-text)]'
                }`}
              >
                قیمت تکی
              </button>
              <button
                type="button"
                onClick={() => setPurchaseMode('wholesale')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  purchaseMode === 'wholesale'
                    ? 'bg-[var(--brand-secondary)] text-white shadow-sm'
                    : 'text-[var(--brand-muted)] hover:text-[var(--brand-text)]'
                }`}
              >
                قیمت عمده (پک)
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--brand-text)] hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-white border border-[#efdce3] text-[var(--brand-secondary)] inline-flex items-center justify-center shadow-xs">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="dark"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards (4-col desktop, 2x2 mobile) */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} border border-[#f0dce3] text-[var(--brand-text)] text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-xs hover:shadow-md transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[75%]">
                  <span className="text-[10px] sm:text-xs font-bold text-[var(--brand-secondary)]">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug text-[var(--brand-text)]">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[var(--brand-muted)] mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--brand-secondary)] group-hover:text-[var(--brand-primary)]">
                  <span>مشاهده مدل‌ها</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-white/95 p-1.5 shadow-lg transform rotate-6 group-hover:rotate-3 transition-transform overflow-hidden">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-contain rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Side Promo Card, Category Tabs & Retail/Wholesale Switch */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`محصولات ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} مدل · ${
              purchaseMode === 'wholesale' ? 'نمایش نرخ عمده (پک)' : 'نمایش نرخ تکی'
            }`}
            actionLabel="نمایش همه"
            onAction={() => setActiveCategory('all')}
          />

          {/* Interactive Category Filter Bar + Purchase Mode Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-2">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-xs'
                        : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50'
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--brand-surface-alt)] border border-[var(--brand-border)] self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setPurchaseMode('retail')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  purchaseMode === 'retail'
                    ? 'bg-white text-[var(--brand-text)] shadow-xs'
                    : 'text-[var(--brand-muted)] hover:text-[var(--brand-text)]'
                }`}
              >
                خرید تکی
              </button>
              <button
                type="button"
                onClick={() => setPurchaseMode('wholesale')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  purchaseMode === 'wholesale'
                    ? 'bg-[var(--brand-secondary)] text-white shadow-xs'
                    : 'text-[var(--brand-muted)] hover:text-[var(--brand-text)]'
                }`}
              >
                خرید عمده
              </button>
            </div>
          </div>

          <HorizontalProductCarousel
            products={filteredCatalog}
            promoBanner={
              <button
                type="button"
                onClick={() => {
                  setPurchaseMode('wholesale');
                  navigate('/product/manto-blazer-stone');
                }}
                className="w-full rounded-[22px] bg-gradient-to-b from-[#fdf2f6] via-[#f8e4eb] to-[#efd0dc] border border-[#eccad7] text-[var(--brand-text)] p-5 flex flex-col justify-between text-center shadow-xs hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/90 text-[var(--brand-secondary)] border border-[#edd2dc] mx-auto shadow-xs">
                    <Package className="w-6 h-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug text-[var(--brand-text)]">
                    پک‌های عمده {BRAND.persianName}
                  </h3>
                  <p className="text-[11px] text-[var(--brand-muted)] leading-relaxed">
                    سایزبندی سری کامل و رنگ‌بندی ترند با نرخ ویژه همکاران و مزون‌ها
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--brand-secondary)] text-white text-xs font-bold shadow-xs">
                  <span>بررسی نرخ عمده</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </div>
              </button>
            }
          />
        </div>
      </section>

      {/* 6. Best Sellers Ranked Section */}
      <BestSellersGrid />

      {/* 7. Mid-Page Wide Wholesale Collaboration Banner */}
      <section className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-l from-[#fdf2f6] via-[#f8e4eb] to-[#efd0dc] border border-[#eccad7] text-[var(--brand-text)] p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="text-center sm:text-right max-w-xl">
              <span className="text-[11px] sm:text-xs font-bold text-[var(--brand-secondary)]">
                ویژه بوتیک‌داران، آنلاین‌شاپ‌ها و مزون‌ها
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold mt-1 text-[var(--brand-text)]">
                تامین عمده مستقیم بدون واسطه از {BRAND.persianName}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1.5 leading-relaxed">
                امکان سفارش پک‌های ۴، ۵ و ۶ عددی رنگ‌بندی کامل با حاشیه سود عالی و نمایش شفاف تفاوت قیمت تکی و عمده
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPurchaseMode('wholesale');
                    setActiveCategory('all');
                    scrollToSection('catalog-section');
                  }}
                  className="px-4 py-2 rounded-xl bg-[var(--brand-secondary)] text-white hover:brightness-90 text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  فعال‌سازی قیمت عمده
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/product/suit-set-charcoal')}
                  className="px-4 py-2 rounded-xl bg-white/90 hover:bg-white text-[var(--brand-text)] border border-[#e7c9d4] text-xs font-semibold transition-colors cursor-pointer"
                >
                  مشاهده ست کت و شلوار
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-white p-2.5 shadow-xl shrink-0">
              <img
                src={suitSetSvg}
                alt="ست کت و شلوار زنانه عمده"
                loading="lazy"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Blouses, Dresses & Accessories Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                    <span>فیلتر این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#F5F6F8] p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="شومیز، لباس مجلسی و اکسسوری"
              subtitle="انتخاب‌های ویژه مهمانی و تکمیل استایل"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('dress');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={blousesAndDresses} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Fashion Brands Marquee */}
      <BrandsMarquee />

      {/* 11. Fashion Magazine & Wholesale Guide */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
