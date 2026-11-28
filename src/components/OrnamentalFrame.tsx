import React from 'react';

interface CornerOrnamentProps {
  className?: string;
  color?: string;
}

export function CornerOrnament({
  className = 'w-12 h-12',
  color = '#D2AE69',
}: CornerOrnamentProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 60V18C4 10.268 10.268 4 18 4H60"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M10 56V22C10 15.373 15.373 10 22 10H56"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.72"
      />
      <path
        d="M14 14C20 14 25 18 27 25C20 23 16 19 14 14Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.18"
      />
      <path
        d="M14 14C14 21 19 29 28 31M14 14C21 14 29 19 31 28"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.8"
      />
      <circle cx="14" cy="14" r="2.2" fill={color} />
      <circle cx="29" cy="10" r="1.3" fill={color} fillOpacity="0.8" />
      <circle cx="10" cy="29" r="1.3" fill={color} fillOpacity="0.8" />
    </svg>
  );
}

interface LotusDividerProps {
  className?: string;
  color?: string;
}

export function LotusDivider({
  className = '',
  color = '#D2AE69',
}: LotusDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(90deg, transparent, ${color})`,
        }}
      />
      <svg
        width="38"
        height="22"
        viewBox="0 0 38 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19 2C16.5 6.8 16.5 11.5 19 15.8C21.5 11.5 21.5 6.8 19 2Z"
          stroke={color}
          strokeWidth="1.15"
          fill={color}
          fillOpacity="0.22"
        />
        <path
          d="M19 15.8C14.8 14.5 11.5 10.8 10.5 6.5C14.2 7.8 17.2 11 19 15.8Z"
          stroke={color}
          strokeWidth="1.05"
          fill={color}
          fillOpacity="0.14"
        />
        <path
          d="M19 15.8C23.2 14.5 26.5 10.8 27.5 6.5C23.8 7.8 20.8 11 19 15.8Z"
          stroke={color}
          strokeWidth="1.05"
          fill={color}
          fillOpacity="0.14"
        />
        <path
          d="M19 16.5C13.8 16.5 8.8 14.5 5 11.2C8.8 11.5 14 13.5 19 16.5Z"
          stroke={color}
          strokeWidth="0.95"
        />
        <path
          d="M19 16.5C24.2 16.5 29.2 14.5 33 11.2C29.2 11.5 24 13.5 19 16.5Z"
          stroke={color}
          strokeWidth="0.95"
        />
        <circle cx="19" cy="19.5" r="1.4" fill={color} />
      </svg>
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(270deg, transparent, ${color})`,
        }}
      />
    </div>
  );
}

interface ScrollRodProps {
  className?: string;
  accent?: 'gold' | 'shiva' | 'parvati';
}

/**
 * Physical 3D cylindrical antique-gold scroll rod with sculpted metallic finials
 */
export function ScrollRod({ className = '', accent = 'gold' }: ScrollRodProps) {
  const ringColor =
    accent === 'shiva'
      ? 'bg-[#496BA5]'
      : accent === 'parvati'
      ? 'bg-[#8F354C]'
      : 'bg-[#641B32]';

  return (
    <div
      className={`relative flex w-full items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      {/* Left Carved Finial */}
      <div className="flex items-center shrink-0">
        <div className="h-3.5 w-3.5 rounded-full gold-rod-cylinder border border-[#5D3F14]/40" />
        <div className="h-6 w-2.5 -ml-0.5 rounded-l-md gold-rod-cylinder border-y border-l border-[#5D3F14]/40" />
        <div className={`h-7 w-1.5 ${ringColor} opacity-85 shadow-inner`} />
        <div className="h-7 w-3 rounded-r-sm gold-rod-cylinder border-y border-r border-[#5D3F14]/40" />
      </div>

      {/* Main Cylindrical Brass/Gold Rod */}
      <div className="relative h-4 sm:h-[18px] flex-1 gold-rod-cylinder">
        <div className="absolute inset-x-4 top-[3px] h-[2px] rounded-full bg-[#FFF7DF]/65 blur-[0.5px]" />
      </div>

      {/* Right Carved Finial */}
      <div className="flex items-center shrink-0">
        <div className="h-7 w-3 rounded-l-sm gold-rod-cylinder border-y border-l border-[#5D3F14]/40" />
        <div className={`h-7 w-1.5 ${ringColor} opacity-85 shadow-inner`} />
        <div className="h-6 w-2.5 -mr-0.5 rounded-r-md gold-rod-cylinder border-y border-r border-[#5D3F14]/40" />
        <div className="h-3.5 w-3.5 rounded-full gold-rod-cylinder border border-[#5D3F14]/40" />
      </div>
    </div>
  );
}

interface OrnamentalFrameProps {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
  cornerColor?: string;
}

export function OrnamentalFrame({
  children,
  className = '',
  borderColor = 'border-[#D2AE69]/55',
  cornerColor = '#D2AE69',
}: OrnamentalFrameProps) {
  return (
    <div className={`relative border ${borderColor} p-2 sm:p-3 ${className}`}>
      <div className={`relative border ${borderColor} h-full w-full`}>
        <CornerOrnament
          color={cornerColor}
          className="pointer-events-none absolute -top-1 -left-1 h-9 w-9 sm:h-11 sm:w-11"
        />
        <CornerOrnament
          color={cornerColor}
          className="pointer-events-none absolute -top-1 -right-1 h-9 w-9 sm:h-11 sm:w-11 rotate-90"
        />
        <CornerOrnament
          color={cornerColor}
          className="pointer-events-none absolute -bottom-1 -right-1 h-9 w-9 sm:h-11 sm:w-11 rotate-180"
        />
        <CornerOrnament
          color={cornerColor}
          className="pointer-events-none absolute -bottom-1 -left-1 h-9 w-9 sm:h-11 sm:w-11 -rotate-90"
        />
        {children}
      </div>
    </div>
  );
}
