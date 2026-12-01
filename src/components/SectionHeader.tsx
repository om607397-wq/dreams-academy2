import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { sanitizeExternalUrl } from '../utils/urlSafety';

interface SectionHeaderProps {
  logoUrl?: string;
  clubName?: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  rightSlot?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  logoUrl,
  clubName = 'Dreams Academy',
  icon: Icon,
  eyebrow,
  title,
  description,
  centered = false,
  rightSlot,
}) => {
  const safeLogo = logoUrl ? sanitizeExternalUrl(logoUrl) : '#';

  const emblemRow = (
    <div
      className={`inline-flex items-center gap-2.5 ${
        centered ? 'justify-center' : ''
      }`}
    >
      {safeLogo !== '#' && (
        <>
          <img
            src={safeLogo}
            alt={clubName}
            className="h-7 w-7 shrink-0 object-contain drop-shadow-xs"
          />
          <span
            aria-hidden="true"
            className="h-4 w-px bg-slate-300 dark:bg-[#244061]"
          />
        </>
      )}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--academy-green)]/12 text-[var(--academy-green)]">
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-sm font-semibold text-[var(--academy-green)]">
        {eyebrow}
      </span>
    </div>
  );

  if (centered) {
    return (
      <div className="mx-auto max-w-3xl text-center">
        {emblemRow}
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#152840] dark:text-white sm:text-4xl [text-wrap:balance]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#B4C8D8] sm:text-lg">
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        {emblemRow}
        <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#152840] dark:text-white sm:text-4xl">
          {title}
        </h2>
      </div>

      {(description || rightSlot) && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          {description && (
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-[#B4C8D8]">
              {description}
            </p>
          )}
          {rightSlot}
        </div>
      )}
    </div>
  );
};
