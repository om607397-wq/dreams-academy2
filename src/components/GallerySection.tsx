import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react';
import type { ActivityCategory, Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { EditablePhotoSlot } from './EditablePhotoSlot';
import { SectionHeader } from './SectionHeader';

interface GallerySectionProps {
  content: SiteContent;
  lang: Language;
}

type MainGalleryTab = 'coaches' | 'players' | 'full_team' | 'activities';

interface LightboxEntry {
  title: string;
  subtitle: string;
  badge: string;
  imageUrl: string;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ content, lang }) => {
  const [activeTab, setActiveTab] = useState<MainGalleryTab>('activities');
  const [activityFilter, setActivityFilter] = useState<'all' | ActivityCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const mainTabs: Array<{ id: MainGalleryTab; label: string }> = [
    { id: 'coaches', label: lang === 'ar' ? 'الجهاز الفني' : 'Coaching Staff' },
    { id: 'players', label: lang === 'ar' ? 'اللاعبون' : 'Players' },
    { id: 'full_team', label: lang === 'ar' ? 'الفريق الكامل' : 'Full Team' },
    { id: 'activities', label: lang === 'ar' ? 'الأنشطة والمباريات' : 'Activities & Matches' },
  ];

  const activitySubTabs: Array<{ id: 'all' | ActivityCategory; label: string }> = [
    { id: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
    { id: 'training', label: lang === 'ar' ? 'التدريبات' : 'Training' },
    { id: 'matches', label: lang === 'ar' ? 'المباريات' : 'Matches' },
    { id: 'tournaments', label: lang === 'ar' ? 'البطولات' : 'Tournaments' },
    { id: 'events', label: lang === 'ar' ? 'ملعب الأكاديمية' : 'Academy Pitch' },
    { id: 'celebrations', label: lang === 'ar' ? 'الجوائز' : 'Awards' },
  ];

  const categoryLabel = (cat: ActivityCategory): string => {
    const found = activitySubTabs.find((t) => t.id === cat);
    return found ? found.label : cat;
  };

  const currentItems: LightboxEntry[] = useMemo(() => {
    if (activeTab === 'coaches') {
      return content.coaches.map((c) => ({
        title: getText(c.name, lang),
        subtitle: getText(c.bio, lang) || getText(c.responsibilities, lang),
        badge: getText(c.role, lang),
        imageUrl: sanitizeExternalUrl(c.imageUrl),
      }));
    }
    if (activeTab === 'players') {
      return content.players.map((p) => ({
        title: getText(p.name, lang),
        subtitle: [getText(p.position, lang), getText(p.ageGroup, lang)].filter(Boolean).join(' · '),
        badge: p.jerseyNumber ? `#${p.jerseyNumber}` : lang === 'ar' ? 'لاعب' : 'Player',
        imageUrl: sanitizeExternalUrl(p.imageUrl),
      }));
    }
    if (activeTab === 'full_team') {
      return content.teamPhotos.map((t) => ({
        title: getText(t.caption, lang),
        subtitle: '',
        badge: lang === 'ar' ? 'صورة جماعية' : 'Full Team',
        imageUrl: sanitizeExternalUrl(t.imageUrl),
      }));
    }
    const filtered =
      activityFilter === 'all'
        ? content.activitiesGallery
        : content.activitiesGallery.filter((a) => a.category === activityFilter);
    return filtered.map((a) => ({
      title: getText(a.title, lang),
      subtitle: getText(a.caption, lang),
      badge: categoryLabel(a.category),
      imageUrl: sanitizeExternalUrl(a.imageUrl),
    }));
  }, [activeTab, activityFilter, content, lang]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft' && currentItems.length > 0) {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % currentItems.length));
      }
      if (e.key === 'ArrowRight' && currentItems.length > 0) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + currentItems.length) % currentItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, currentItems.length]);

  const activeLightbox = lightboxIdx !== null ? currentItems[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="border-b border-slate-200/80 bg-slate-50 py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0E1D2F] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={Images}
          eyebrow={
            content.sections?.gallery
              ? getText(content.sections.gallery.eyebrow, lang)
              : lang === 'ar'
                ? 'معرض الأكاديمية'
                : 'Academy Gallery'
          }
          title={
            content.sections?.gallery
              ? getText(content.sections.gallery.title, lang)
              : lang === 'ar'
                ? 'تصفح الصور حسب التصنيف'
                : 'Browse Visual Archive'
          }
          rightSlot={
            <div
              role="tablist"
              aria-label={lang === 'ar' ? 'تصنيفات المعرض' : 'Gallery Categories'}
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-[#1E3552] dark:bg-[#13253B]"
            >
              {mainTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setLightboxIdx(null);
                    }}
                    className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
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
          }
        />

        {/* Sub-filters strictly for Activities & Matches */}
        {activeTab === 'activities' && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {activitySubTabs.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setActivityFilter(sub.id);
                  setLightboxIdx(null);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activityFilter === sub.id
                    ? 'border-[var(--academy-green)] bg-[var(--academy-green)]/10 text-[var(--academy-green)]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8]'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}

        {/* Strict category-consistent grid */}
        {currentItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8]">
            {lang === 'ar'
              ? 'لا توجد صور مضافة في هذا التصنيف حالياً.'
              : 'No photographs in this category yet.'}
          </div>
        ) : (
          <div
            className={`mt-10 grid gap-6 ${
              activeTab === 'full_team'
                ? 'grid-cols-1 md:grid-cols-2'
                : activeTab === 'players'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {currentItems.map((item, idx) => {
              const aspectClass =
                activeTab === 'full_team'
                  ? 'aspect-[16/10]'
                  : activeTab === 'players'
                    ? 'aspect-[3/4]'
                    : 'aspect-[4/3]';

              return (
                <button
                  key={`${activeTab}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-start transition-colors hover:border-[var(--academy-green)]/60 dark:border-[#1E3552] dark:bg-[#13253B]"
                >
                  <div className="relative w-full overflow-hidden">
                    <EditablePhotoSlot
                      imageUrl={item.imageUrl}
                      alt={item.title}
                      placeholderTitle={item.title}
                      placeholderSubtitle={item.subtitle}
                      aspectClass={aspectClass}
                      objectPositionClass={
                        activeTab === 'full_team' ? 'object-center' : 'object-[center_18%]'
                      }
                      overlayContent={
                        item.imageUrl && item.imageUrl !== '#' ? (
                          <div>
                            {item.badge && (
                              <span className="text-xs font-semibold text-[var(--academy-green)]">
                                {item.badge}
                              </span>
                            )}
                            <h3 className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                              {item.title}
                            </h3>
                            {item.subtitle && (
                              <p className="mt-0.5 line-clamp-1 text-xs text-slate-200">
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        ) : undefined
                      }
                    />
                    <div className="pointer-events-none absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#152840]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Viewer */}
      {activeLightbox && lightboxIdx !== null && (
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
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--academy-green)]">
                <span>{activeLightbox.badge}</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="tabular-nums text-slate-500 dark:text-[#B4C8D8]">
                  {lightboxIdx + 1} / {currentItems.length}
                </span>
              </div>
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
                src={activeLightbox.imageUrl}
                alt={activeLightbox.title}
                className="max-h-[72vh] w-full object-contain"
              />
              {currentItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + currentItems.length) % currentItems.length)
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#152840]/85 text-white hover:bg-[var(--academy-green)]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % currentItems.length)}
                    className="absolute top-1/2 left-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#152840]/85 text-white hover:bg-[var(--academy-green)]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-[#152840] dark:text-white">
                {activeLightbox.title}
              </h3>
              {activeLightbox.subtitle && (
                <p className="mt-1 text-sm text-slate-600 dark:text-[#A2B8C7]">
                  {activeLightbox.subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
