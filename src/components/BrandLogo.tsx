import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark' | 'blush';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';
  const isBlush = tone === 'blush';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className={
            compact
              ? 'w-9 h-9 rounded-lg object-contain shrink-0'
              : 'w-11 h-11 rounded-xl object-contain shrink-0'
          }
          referrerPolicy="no-referrer"
        />
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-xl shrink-0 font-serif font-extrabold ${
            compact ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-base'
          } bg-[#f5c6d1] text-white`}
          aria-hidden="true"
        >
          N
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm sm:text-base' : 'text-base lg:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.2em] mt-1 ${
              isLightText
                ? 'text-[#fdeff3]'
                : isBlush
                  ? 'text-[#8f2950]'
                  : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
