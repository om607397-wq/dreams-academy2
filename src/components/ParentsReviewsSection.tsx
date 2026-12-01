import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageSquareQuote, X } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { SectionHeader } from './SectionHeader';

interface ParentsReviewsSectionProps {
  content: SiteContent;
  lang: Language;
}

export const ParentsReviewsSection: React.FC<ParentsReviewsSectionProps> = ({ content, lang }) => {
  const reviews = content.parentsReviews || [];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft' && reviews.length > 0) {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % reviews.length));
      }
      if (e.key === 'ArrowRight' && reviews.length > 0) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + reviews.length) % reviews.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, reviews.length]);

  const activeReview = lightboxIdx !== null ? reviews[lightboxIdx] : null;

  return (
    <section
      id="reviews"
      className="border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0A1624] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={MessageSquareQuote}
          eyebrow={
            content.sections?.reviews
              ? getText(content.sections.reviews.eyebrow, lang)
              : lang === 'ar'
                ? 'تقييمات حقيقية موثقة'
                : 'Verified Parent Screenshots'
          }
          title={
            content.sections?.reviews
              ? getText(content.sections.reviews.title, lang)
              : lang === 'ar'
                ? 'آراء أولياء الأمور'
                : "PARENTS' REVIEWS"
          }
          description={
            content.sections?.reviews?.description
              ? getText(content.sections.reviews.description, lang)
              : lang === 'ar'
                ? 'لقطات شاشة حقيقية لرسائل وتعليقات أولياء الأمور حول تجربة أبنائهم في الأكاديمية.'
                : 'Authentic screenshots of parent messages and feedback about their children’s experience.'
          }
        />

        {reviews.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-10 text-center dark:border-[#1E3552] dark:bg-[#13253B]">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#152840] dark:border-[#1E3552] dark:bg-[#0A1624] dark:text-[#A2B8C7]">
              <MessageSquareQuote className="h-5 w-5" />
            </div>
            <p className="font-display text-base font-bold text-[#152840] dark:text-white">
              {lang === 'ar'
                ? 'سيتم عرض لقطات آراء أولياء الأمور هنا فور إضافتها'
                : 'Parent review screenshots will appear here once added'}
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-[#B4C8D8]">
              {lang === 'ar'
                ? 'يُعرض هذا القسم لقطات الشاشة الحقيقية فقط دون أي نصوص تقييمية مصطنعة.'
                : 'This gallery strictly displays authentic screenshots with no synthetic testimonials.'}
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((item, idx) => {
              const caption = getText(item.caption, lang);
              const imgSrc = sanitizeExternalUrl(item.imageUrl);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 text-start transition-colors hover:border-[var(--academy-green)]/60 dark:border-[#1E3552] dark:bg-[#13253B]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 p-3 dark:bg-[#0A1624]">
                    {imgSrc && imgSrc !== '#' && (
                      <img
                        src={imgSrc}
                        alt={
                          caption ||
                          (lang === 'ar'
                            ? `رأي ولي أمر رقم ${idx + 1}`
                            : `Parent review screenshot ${idx + 1}`)
                        }
                        loading="lazy"
                        className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                    <div className="pointer-events-none absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#152840]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </div>
                  </div>
                  {caption && (
                    <div className="border-t border-slate-100 px-4 py-3 dark:border-[#1E3552]">
                      <p className="text-sm font-semibold text-[#152840] dark:text-slate-100">
                        {caption}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Viewer */}
      {activeReview && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-white dark:border-[#1E3552] dark:bg-[#13253B]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3 dark:border-[#1E3552]">
              <span className="text-xs font-bold text-[var(--academy-green)] tabular-nums">
                {lang === 'ar' ? 'آراء أولياء الأمور' : "PARENTS' REVIEWS"} · {lightboxIdx + 1} /{' '}
                {reviews.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-[#B4C8D8] dark:hover:bg-[#1A314D]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="relative bg-slate-950 p-2 sm:p-4">
              <img
                src={sanitizeExternalUrl(activeReview.imageUrl)}
                alt={getText(activeReview.caption, lang) || 'Parent review screenshot'}
                className="max-h-[75vh] w-full object-contain"
              />
              {reviews.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + reviews.length) % reviews.length)
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#152840]/85 text-white hover:bg-[var(--academy-green)]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % reviews.length)}
                    className="absolute top-1/2 left-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#152840]/85 text-white hover:bg-[var(--academy-green)]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {getText(activeReview.caption, lang) && (
              <div className="border-t border-slate-200 px-5 py-4 dark:border-[#1E3552]">
                <p className="font-display text-sm font-bold text-[#152840] dark:text-white">
                  {getText(activeReview.caption, lang)}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
