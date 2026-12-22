import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <span
          className={`inline-flex items-center justify-center rounded-xl bg-white overflow-hidden shrink-0 shadow-xs border border-[#ede5e8] ${
            compact ? 'w-10 h-10 p-0.5' : 'w-11 h-11 p-0.5'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain scale-110"
            referrerPolicy="no-referrer"
          />
        </span>
        {!compact && (
          <span className="flex flex-col leading-none text-right">
            <span
              className={`font-extrabold tracking-tight text-lg ${
                isLightText ? 'text-white' : 'text-[var(--brand-text)]'
              }`}
            >
              {BRAND.persianName}
            </span>
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.14em] mt-1 ${
                isLightText ? 'text-[#f3b8c8]' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.latinName}
            </span>
          </span>
        )}
        {compact && (
          <span
            className={`font-extrabold tracking-tight text-sm ${
              isLightText ? 'text-white' : 'text-[var(--brand-text)]'
            }`}
          >
            {BRAND.persianName}
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-[14px] shrink-0 shadow-xs ${
          compact ? 'w-8 h-8' : 'w-10 h-10'
        } ${
          isLightText
            ? 'bg-white text-[var(--brand-text)]'
            : 'bg-[var(--brand-primary)] text-white'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className={compact ? 'w-5 h-5' : 'w-6 h-6'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.5 23V9.5L16 17.5L24.5 9.5V23"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="8.5" r="2.5" fill="var(--brand-primary)" />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 ${
              isLightText ? 'text-slate-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
