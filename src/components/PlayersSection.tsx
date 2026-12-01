import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Users } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { EditablePhotoSlot } from './EditablePhotoSlot';
import { SectionHeader } from './SectionHeader';

interface PlayersSectionProps {
  content: SiteContent;
  lang: Language;
}

export const PlayersSection: React.FC<PlayersSectionProps> = ({ content, lang }) => {
  const players = content.players;
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = 300;
    const delta =
      lang === 'ar'
        ? direction === 'next'
          ? -step
          : step
        : direction === 'next'
          ? step
          : -step;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section
      id="players"
      className="border-b border-slate-200/80 bg-slate-50 py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0E1D2F] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={Users}
          eyebrow={
            content.sections?.players
              ? getText(content.sections.players.eyebrow, lang)
              : lang === 'ar'
                ? 'اللاعبون'
                : 'Players'
          }
          title={
            content.sections?.players
              ? getText(content.sections.players.title, lang)
              : lang === 'ar'
                ? 'نجوم ولاعبو الأكاديمية'
                : 'Academy Players'
          }
          description={
            content.sections?.players?.description
              ? getText(content.sections.players.description, lang)
              : lang === 'ar'
                ? 'ملفات فردية للاعبين توضح الفئة العمرية والمركز داخل الملعب.'
                : 'Individual player profiles displaying age group, playing position, and squad number.'
          }
          rightSlot={
            players.length > 0 ? (
              <div className="hidden items-center gap-2 md:flex shrink-0">
                <button
                  type="button"
                  onClick={() => scrollCarousel('prev')}
                  aria-label={lang === 'ar' ? 'التمرير للخلف' : 'Scroll previous'}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#152840] transition-colors hover:border-[var(--academy-green)] hover:text-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#13253B] dark:text-white"
                >
                  {lang === 'ar' ? (
                    <ChevronRight className="h-5 w-5" />
                  ) : (
                    <ChevronLeft className="h-5 w-5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('next')}
                  aria-label={lang === 'ar' ? 'التمرير للأمام' : 'Scroll next'}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#152840] transition-colors hover:border-[var(--academy-green)] hover:text-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#13253B] dark:text-white"
                >
                  {lang === 'ar' ? (
                    <ChevronLeft className="h-5 w-5" />
                  ) : (
                    <ChevronRight className="h-5 w-5" />
                  )}
                </button>
              </div>
            ) : undefined
          }
        />

        {players.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-[#1E3552] dark:bg-[#13253B]">
            <p className="font-display text-base font-bold text-[#152840] dark:text-white">
              {lang === 'ar'
                ? 'سيتم عرض بطاقات اللاعبين الفردية هنا فور إضافتها في ملف المحتوى'
                : 'Individual player profiles will appear here once added to src/data/siteContent.ts'}
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-[#B4C8D8]">
              {lang === 'ar'
                ? 'يمكن إضافة صورة كل لاعب واسمه ومركزه ورقم قميصه بسهولة عبر مصفوفة players.'
                : 'Add each player photo along with name, age group, position, and number.'}
            </p>
          </div>
        ) : (
          <div className="relative mt-10">
            <div
              ref={trackRef}
              className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {players.map((player) => {
                const name = getText(player.name, lang);
                const ageGroup = getText(player.ageGroup, lang);
                const position = getText(player.position, lang);

                return (
                  <article
                    key={player.id}
                    className="group w-[248px] sm:w-[272px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--academy-green)]/60 dark:border-[#1E3552] dark:bg-[#13253B]"
                  >
                    <EditablePhotoSlot
                      imageUrl={sanitizeExternalUrl(player.imageUrl)}
                      alt={name}
                      placeholderTitle={name}
                      placeholderSubtitle={position}
                      aspectClass="aspect-[3/4]"
                      objectPositionClass="object-[center_18%]"
                    />
                    <div className="p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="truncate font-display text-base font-bold text-[#152840] dark:text-white">
                          {name}
                        </h3>
                        {player.jerseyNumber && (
                          <span className="font-display text-sm font-extrabold text-[var(--academy-green)] tabular-nums shrink-0">
                            #{player.jerseyNumber}
                          </span>
                        )}
                      </div>
                      {(position || ageGroup) && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-[#B4C8D8]">
                          {position && <span>{position}</span>}
                          {position && ageGroup && <span aria-hidden="true">·</span>}
                          {ageGroup && <span>{ageGroup}</span>}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
