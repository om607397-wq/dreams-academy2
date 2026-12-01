import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';

interface QuoteStripSectionProps {
  content: SiteContent;
  lang: Language;
  initialOffset?: number;
}

export const QuoteStripSection: React.FC<QuoteStripSectionProps> = ({
  content,
  lang,
  initialOffset = 0,
}) => {
  const quotes = content.motivationalQuotes || [];
  const [activeIndex, setActiveIndex] = useState(() =>
    quotes.length > 0 ? initialOffset % quotes.length : 0
  );
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (quotes.length > 0 && activeIndex >= quotes.length) {
      setActiveIndex(initialOffset % quotes.length);
    }
  }, [quotes.length, activeIndex, initialOffset]);

  useEffect(() => {
    if (quotes.length <= 1 || paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [quotes.length, paused]);

  if (quotes.length === 0) return null;

  const safeIndex = activeIndex % quotes.length;
  const currentQuote = quotes[safeIndex];
  const quoteText = getText(currentQuote.text, lang);
  const safeLogo = sanitizeExternalUrl(content.general.logoUrl);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % quotes.length);
  };

  return (
    <section
      aria-label={lang === 'ar' ? 'شريط العبارات التحفيزية' : 'Motivational Club Strip'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-slate-200/80 bg-white py-4 transition-colors dark:border-[#1E3552] dark:bg-[#0D1A2B]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {safeLogo !== '#' && (
            <img
              src={safeLogo}
              alt={getText(content.general.shortName, lang)}
              className="hidden h-7 w-7 shrink-0 object-contain sm:block"
            />
          )}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--academy-green)]/12 text-[var(--academy-green)]">
            <Quote className="h-4 w-4" />
          </div>

          <div className="relative min-h-[2.25rem] flex-1 overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={`${currentQuote.id}-${lang}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-sm font-bold text-[#152840] dark:text-white sm:text-base md:text-lg"
              >
                “{quoteText}”
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {quotes.length > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden text-xs font-semibold text-slate-400 dark:text-[#A2B8C7] sm:inline tabular-nums">
              {safeIndex + 1} / {quotes.length}
            </span>
            <button
              type="button"
              onClick={lang === 'ar' ? handleNext : handlePrev}
              aria-label={lang === 'ar' ? 'العبارة السابقة' : 'Previous quote'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#152840] transition-colors hover:border-[var(--academy-green)] hover:text-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8] dark:hover:text-white"
            >
              {lang === 'ar' ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={lang === 'ar' ? handlePrev : handleNext}
              aria-label={lang === 'ar' ? 'العبارة التالية' : 'Next quote'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#152840] transition-colors hover:border-[var(--academy-green)] hover:text-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8] dark:hover:text-white"
            >
              {lang === 'ar' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
