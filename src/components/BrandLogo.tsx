import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Architectural Monogram Frame */}
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-300 ${
          isLight
            ? 'border-[#D5A437]/70 bg-[#32190F]/40'
            : 'border-[#32190F]/25 bg-[#FAF6EE]'
        }`}
        aria-hidden="true"
      >
        <span
          className={`font-display text-lg font-semibold tracking-tight ${
            isLight ? 'text-[#FAF6EE]' : 'text-[#32190F]'
          }`}
        >
          K
        </span>
        <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 bg-[#D5A437]" />
      </div>

      {/* Wordmark Lockup */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display text-lg sm:text-xl font-semibold tracking-[0.04em] transition-colors duration-300 ${
              isLight ? 'text-[#FAF6EE]' : 'text-[#32190F]'
            }`}
          >
            KARTHI
          </span>
          <span
            className={`font-serif-accent text-lg sm:text-xl italic font-medium tracking-wide transition-colors duration-300 ${
              isLight ? 'text-[#D5A437]' : 'text-[#996039]'
            }`}
          >
            Interior
          </span>
        </div>
        {showTagline && (
          <span
            className={`text-[10px] uppercase tracking-[0.22em] font-medium ${
              isLight ? 'text-[#E8D9C5]/80' : 'text-[#996039]'
            }`}
          >
            Your Dream Space, Our Work
          </span>
        )}
      </div>
    </div>
  );
};
