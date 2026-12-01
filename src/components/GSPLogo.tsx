import React from 'react';

interface GSPLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const GSPLogo: React.FC<GSPLogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
}) => {
  const isDarkBg = variant === 'dark';
  const mainTextColor = isDarkBg ? 'text-white' : 'text-[#071326]';
  const subTextColor = isDarkBg ? 'text-[#93C5FD]' : 'text-[#2563EB]';

  const dimensions =
    size === 'sm'
      ? 'h-8 w-8'
      : size === 'lg'
        ? 'h-11 w-11'
        : 'h-9 w-9';

  const gspSize =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-xl';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="48"
          height="48"
          rx="10"
          fill={isDarkBg ? '#101F38' : '#071326'}
          stroke={isDarkBg ? 'rgba(96, 165, 250, 0.28)' : 'rgba(16, 31, 56, 0.15)'}
          strokeWidth="1.5"
        />
        <rect x="10" y="27" width="6" height="11" rx="1.5" fill="#2563EB" />
        <rect x="19" y="21" width="6" height="17" rx="1.5" fill="#3B82F6" />
        <rect x="28" y="15" width="6" height="23" rx="1.5" fill="#60A5FA" />
        <path
          d="M10 22L21.5 13L27.5 17L38 8.5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31.5 8.5H38V15"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-heading font-extrabold tracking-tight ${gspSize} ${mainTextColor}`}>
          GSP
        </span>
        <span className={`font-heading font-semibold text-[9px] tracking-[0.28em] uppercase mt-0.5 ${subTextColor}`}>
          AGENCY
        </span>
      </span>
    </span>
  );
};
