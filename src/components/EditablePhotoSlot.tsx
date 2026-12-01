import React, { useState } from 'react';
import { Camera } from 'lucide-react';

interface EditablePhotoSlotProps {
  imageUrl?: string;
  alt: string;
  placeholderTitle: string;
  placeholderSubtitle?: string;
  aspectClass?: string;
  className?: string;
  badgeText?: string;
  objectPositionClass?: string;
  overlayContent?: React.ReactNode;
}

export const EditablePhotoSlot: React.FC<EditablePhotoSlotProps> = ({
  imageUrl,
  alt,
  placeholderTitle,
  placeholderSubtitle = '',
  aspectClass = 'aspect-[4/3]',
  className = '',
  badgeText,
  objectPositionClass = 'object-[center_20%]',
  overlayContent,
}) => {
  const [hasError, setHasError] = useState(false);

  if (imageUrl && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#0E1824] ${aspectClass} ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${objectPositionClass} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(9,19,30,0.22)]"
        />
        {overlayContent && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111B]/90 via-[#08111B]/35 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 z-10 p-5">
              {overlayContent}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 dark:bg-[#13253B] border border-slate-200/90 dark:border-[#1E3552] ${aspectClass} ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-[#152840]/[0.06] dark:text-[#A2B8C7]/[0.07]"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect x="20" y="20" width="360" height="260" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <line x1="200" y1="20" x2="200" y2="280" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="200" cy="150" r="46" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="200" cy="150" r="3" fill="currentColor" />
      </svg>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/80 bg-white/90 text-[#152840] dark:border-[#244061] dark:bg-[#0A1624] dark:text-[#B4C8D8]">
          <Camera className="h-5 w-5" strokeWidth={1.75} />
        </div>
        {badgeText && (
          <span className="mb-1 text-xs font-medium text-[var(--academy-green)]">{badgeText}</span>
        )}
        <p className="font-display text-sm font-bold text-[#152840] dark:text-slate-100">
          {placeholderTitle}
        </p>
        {placeholderSubtitle && (
          <p className="mt-1 max-w-[26ch] text-xs leading-relaxed text-slate-500 dark:text-[#A2B8C7]">
            {placeholderSubtitle}
          </p>
        )}
      </div>
    </div>
  );
};
