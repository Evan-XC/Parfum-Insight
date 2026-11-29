import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  dark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showWordmark = true,
  dark = false,
}) => {
  const iconDim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textClass =
    size === 'lg'
      ? 'text-xl font-bold tracking-tight'
      : size === 'sm'
      ? 'text-base font-bold tracking-tight'
      : 'text-lg font-bold tracking-tight';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <div
        className={`${iconDim} rounded-xl flex items-center justify-center shrink-0 ${
          dark ? 'bg-[#121116] text-white' : 'bg-[#121116] text-white'
        } shadow-sm`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="w-5 h-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="12.5" y="4.5" width="7" height="3.5" rx="1" stroke="#E9DFFE" strokeWidth="1.75" />
          <path d="M14 8V10.5H18V8" stroke="#E9DFFE" strokeWidth="1.5" />
          <rect
            x="8"
            y="10.5"
            width="16"
            height="16.5"
            rx="4"
            stroke="white"
            strokeWidth="1.75"
          />
          <path
            d="M11.5 21.5L14.5 18.2L17 20L20.5 15.5"
            stroke="#C4B5FD"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="15.5" r="1.4" fill="#E9DFFE" />
        </svg>
      </div>
      {showWordmark && (
        <span
          className={`font-display whitespace-nowrap ${textClass} ${
            dark ? 'text-white' : 'text-[#121116]'
          }`}
        >
          Perfume Insight
        </span>
      )}
    </div>
  );
};
