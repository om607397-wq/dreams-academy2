import React, { useState } from 'react';
import { Camera, Expand, X } from 'lucide-react';
import type { Language, SiteContent, TeamPhotoItem } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { EditablePhotoSlot } from './EditablePhotoSlot';
import { SectionHeader } from './SectionHeader';

interface TeamPhotosSectionProps {
  content: SiteContent;
  lang: Language;
}

export const TeamPhotosSection: React.FC<TeamPhotosSectionProps> = ({ content, lang }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<TeamPhotoItem | null>(null);
  const teamPhotos = content.teamPhotos;

  return (
    <section
      id="team-photos"
      className="border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0A1624] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={Camera}
          eyebrow={
            content.sections?.teamPhotos
              ? getText(content.sections.teamPhotos.eyebrow, lang)
              : lang === 'ar'
                ? 'الصور الجماعية'
                : 'Full Team'
          }
          title={
            content.sections?.teamPhotos
              ? getText(content.sections.teamPhotos.title, lang)
              : lang === 'ar'
                ? 'صور الفريق الكامل'
                : 'Full Team Photographs'
          }
          description={
            content.sections?.teamPhotos?.description
              ? getText(content.sections.teamPhotos.description, lang)
              : lang === 'ar'
                ? 'لقطات جماعية رسمية تجمع لاعبي الأكاديمية والجهاز الفني في الملعب.'
                : 'Official group photographs featuring the entire academy squad and coaching staff.'
          }
        />

        {teamPhotos.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8]">
            {lang === 'ar' ? 'لا توجد صور جماعية مضافة حالياً.' : 'No team photographs added yet.'}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {teamPhotos.map((item) => {
              const caption = getText(item.caption, lang);
              const isWide = item.aspect === 'wide';
              const aspectClass =
                item.aspect === 'wide'
                  ? 'aspect-[16/9]'
                  : item.aspect === 'tall'
                    ? 'aspect-[4/5]'
                    : 'aspect-[3/2]';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedPhoto(item)}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-start transition-colors hover:border-[var(--academy-green)]/60 dark:border-[#1E3552] dark:bg-[#13253B] ${
                    isWide ? 'md:col-span-2' : ''
                  }`}
                >
                  <EditablePhotoSlot
                    imageUrl={sanitizeExternalUrl(item.imageUrl)}
                    alt={caption}
                    placeholderTitle={caption}
                    aspectClass={aspectClass}
                    objectPositionClass="object-center"
                    overlayContent={
                      caption ? (
                        <p className="font-display text-base font-bold text-white sm:text-lg">
                          {caption}
                        </p>
                      ) : undefined
                    }
                  />
                  <div className="pointer-events-none absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#152840]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-white dark:border-[#1E3552] dark:bg-[#13253B]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3 dark:border-[#1E3552]">
              <p className="font-display text-sm font-bold text-[#152840] dark:text-white">
                {getText(selectedPhoto.caption, lang)}
              </p>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-[#B4C8D8] dark:hover:bg-[#1A314D]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <img
              src={sanitizeExternalUrl(selectedPhoto.imageUrl)}
              alt={getText(selectedPhoto.caption, lang)}
              className="max-h-[80vh] w-full bg-black object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
