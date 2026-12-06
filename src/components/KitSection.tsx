import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, Shirt, X } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { academyKitData, type KitCategory } from '../data/kitContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { EditablePhotoSlot } from './EditablePhotoSlot';
import { SectionHeader } from './SectionHeader';

interface KitSectionProps {
  content: SiteContent;
  lang: Language;
}

type KitItem = (typeof academyKitData.items)[number] & { extraImages?: string[] };

// الصورة الأساسية أولاً، وبعدها أي صور إضافية من kitContent.ts
const getItemImages = (item: KitItem) => [
  sanitizeExternalUrl(item.imageUrl),
  ...(item.extraImages ?? []).map((url) => sanitizeExternalUrl(url)).filter(Boolean),
];

export const KitSection: React.FC<KitSectionProps> = ({ content, lang }) => {
  const [activeCategory, setActiveCategory] = useState<KitCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [slides, setSlides] = useState<Record<string, number>>({});

  const filterTabs: Array<{ id: KitCategory; label: string }> = [
    { id: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
    { id: 'match_kit', label: lang === 'ar' ? 'الطقم الرسمي' : 'Match Kit' },
    { id: 'tracksuit', label: lang === 'ar' ? 'الترينج' : 'Tracksuit' },
    { id: 'bag', label: lang === 'ar' ? 'الشنطة' : 'Bag' },
    { id: 'accessories', label: lang === 'ar' ? 'تجهيزات إضافية' : 'Accessories' },
  ];

  const availableTabs = useMemo(() => {
    const usedCategories = new Set(academyKitData.items.map((item) => item.category));
    return filterTabs.filter((tab) => tab.id === 'all' || usedCategories.has(tab.id));
  }, []);

  const filteredItems: KitItem[] = useMemo(() => {
    if (activeCategory === 'all') return academyKitData.items;
    return academyKitData.items.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem = lightboxIdx !== null ? filteredItems[lightboxIdx] : null;
  const activeImages = activeItem ? getItemImages(activeItem) : [];
  const activeSlide = activeItem ? (slides[String(activeItem.id)] ?? 0) : 0;

  const goToSlide = (itemId: string, index: number, total: number) => {
    setSlides((prev) => ({ ...prev, [itemId]: (index + total) % total }));
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (!activeItem || activeImages.length < 2) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const nextKey = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
        const step = e.key === nextKey ? 1 : -1;
        goToSlide(String(activeItem.id), activeSlide + step, activeImages.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, activeItem, activeSlide, activeImages.length, lang]);

  const cleanWhatsapp = content.contact.whatsappNumber.replace(/\D/g, '');

  const buildOrderWhatsappUrl = (itemName: string) => {
    const msg =
      lang === 'ar'
        ? `السلام عليكم، أرغب في الاستفسار أو حجز (${itemName}) من تجهيزات الأكاديمية.`
        : `Hello, I would like to inquire about ordering (${itemName}) from the academy kit.`;
    return `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(msg)}`;
  };

  // أسهم ومؤشرات التنقل (تُستخدم في الكارت وفي المعاينة الكبيرة)
  const renderSliderControls = (itemId: string, current: number, total: number) => {
    if (total < 2) return null;
    const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft;
    const NextIcon = lang === 'ar' ? ChevronLeft : ChevronRight;
    const arrowClass =
      'absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#152840]/85 text-white transition-colors hover:bg-[var(--academy-green)] focus-visible:outline-2 focus-visible:outline-[var(--academy-green)]';

    return (
      <>
        <button
          type="button"
          onClick={() => goToSlide(itemId, current - 1, total)}
          aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
          className={`${arrowClass} start-3`}
        >
          <PrevIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => goToSlide(itemId, current + 1, total)}
          aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
          className={`${arrowClass} end-3`}
        >
          <NextIcon className="h-4 w-4" />
        </button>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#152840]/70 px-2.5 py-1.5">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goToSlide(itemId, i, total)}
              aria-label={lang === 'ar' ? `الصورة ${i + 1}` : `Image ${i + 1}`}
              aria-current={i === current}
              className={`h-2 rounded-full transition-all ${
                i === current ? 'w-5 bg-[var(--academy-green)]' : 'w-2 bg-white/70'
              }`}
            />
          ))}
        </div>
      </>
    );
  };

  return (
    <section
      id="kit"
      className="border-b border-slate-200/80 bg-slate-50 py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0E1D2F] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={Shirt}
          eyebrow={getText(academyKitData.eyebrow, lang)}
          title={getText(academyKitData.title, lang)}
          description={getText(academyKitData.description, lang)}
          rightSlot={
            availableTabs.length > 2 ? (
              <div
                role="tablist"
                aria-label={lang === 'ar' ? 'تصنيفات الطقم والتجهيزات' : 'Kit Categories'}
                className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-[#1E3552] dark:bg-[#13253B]"
              >
                {availableTabs.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCategory(tab.id);
                        setLightboxIdx(null);
                      }}
                      className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#152840] text-white dark:bg-[var(--academy-green)]'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-[#152840] dark:text-[#B4C8D8] dark:hover:bg-[#1A314D] dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            ) : undefined
          }
        />

        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8]">
            {lang === 'ar'
              ? 'لا توجد عناصر مضافة في هذا التصنيف حالياً.'
              : 'No kit items added in this category yet.'}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const name = getText(item.name, lang);
              const catLabel = getText(item.categoryLabel, lang);
              const desc = getText(item.description, lang);
              const details = getText(item.details, lang);
              const images = getItemImages(item);
              const current = slides[String(item.id)] ?? 0;

              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-[var(--academy-green)]/60 dark:border-[#1E3552] dark:bg-[#13253B]"
                >
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="relative block w-full text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--academy-green)]"
                    >
                      {images.map((src, i) => (
                        <div
                          key={`${item.id}-${i}`}
                          aria-hidden={i !== current}
                          className={`transition-[opacity,visibility] duration-500 ${
                            i === 0 ? 'relative' : 'absolute inset-0'
                          } ${i === current ? 'visible opacity-100' : 'invisible opacity-0'}`}
                        >
                          <EditablePhotoSlot
                            imageUrl={src}
                            alt={images.length > 1 ? `${name} (${i + 1})` : name}
                            placeholderTitle={name}
                            placeholderSubtitle={catLabel}
                            aspectClass="aspect-[4/3]"
                            objectPositionClass="object-center"
                          />
                        </div>
                      ))}
                      <div className="pointer-events-none absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#152840]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </div>
                    </button>
                    {renderSliderControls(String(item.id), current, images.length)}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#A2B8C7]">
                        <span className="font-bold text-[var(--academy-green)]">{catLabel}</span>
                        {details && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{details}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#152840] dark:text-white">
                        {name}
                      </h3>
                      {desc && (
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#B4C8D8]">
                          {desc}
                        </p>
                      )}
                    </div>

                    {cleanWhatsapp && (
                      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-[#1E3552]">
                        <a
                          href={buildOrderWhatsappUrl(name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-bold text-[var(--academy-green)] transition-opacity hover:opacity-80"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>
                            {lang === 'ar'
                              ? 'استفسر أو اطلب عبر واتساب'
                              : 'Inquire or order via WhatsApp'}
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Preview Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-700 bg-white dark:border-[#1E3552] dark:bg-[#13253B]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3 dark:border-[#1E3552]">
              <span className="text-xs font-bold text-[var(--academy-green)]">
                {getText(activeItem.categoryLabel, lang)}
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
            <div className="relative bg-black">
              <img
                key={activeSlide}
                src={activeImages[activeSlide]}
                alt={getText(activeItem.name, lang)}
                className={`${activeImages.length > 1 ? 'h-[60vh]' : ''} max-h-[70vh] w-full object-contain`}
              />
              {renderSliderControls(String(activeItem.id), activeSlide, activeImages.length)}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 p-5 dark:border-[#1E3552]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#152840] dark:text-white">
                  {getText(activeItem.name, lang)}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-[#B4C8D8]">
                  {getText(activeItem.description, lang)}
                </p>
              </div>
              {cleanWhatsapp && (
                <a
                  href={buildOrderWhatsappUrl(getText(activeItem.name, lang))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--academy-green)] px-5 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'طلب عبر واتساب' : 'Order via WhatsApp'}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
