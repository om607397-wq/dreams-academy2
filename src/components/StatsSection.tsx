import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import type { Language, SiteContent, StatItem } from '../types/siteContent';
import { getText } from '../utils/urlSafety';

interface StatsSectionProps {
  content: SiteContent;
  lang: Language;
}

const CounterTile: React.FC<{ stat: StatItem; lang: Language }> = ({ stat, lang }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const [displayValue, setDisplayValue] = useState(stat.value);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(stat.value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * stat.value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, stat.value]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-6 text-center transition-colors dark:border-[#1E3552] dark:bg-[#13253B]"
    >
      <div
        dir="ltr"
        className="font-display text-3xl font-extrabold tracking-tight text-[#152840] dark:text-white sm:text-4xl tabular-nums"
      >
        {stat.prefix && <span className="text-[var(--academy-green)]">{stat.prefix}</span>}
        <span>{displayValue}</span>
        {stat.suffix && <span className="text-[var(--academy-green)]">{stat.suffix}</span>}
      </div>
      <p className="mt-2 text-sm font-medium text-slate-600 dark:text-[#B4C8D8]">
        {getText(stat.label, lang)}
      </p>
    </div>
  );
};

export const StatsSection: React.FC<StatsSectionProps> = ({ content, lang }) => {
  if (!content.homepage.stats.length) return null;

  return (
    <section
      aria-label={lang === 'ar' ? 'إحصائيات الأكاديمية' : 'Academy Statistics'}
      className="border-b border-slate-200/80 bg-slate-50 py-10 transition-colors dark:border-[#1E3552] dark:bg-[#0E1D2F] sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {content.homepage.stats.map((stat) => (
            <CounterTile key={stat.id} stat={stat} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
};
