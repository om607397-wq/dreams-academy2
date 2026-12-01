import React from 'react';
import { ArrowLeft, ArrowRight, ClipboardList } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { EditablePhotoSlot } from './EditablePhotoSlot';
import { SectionHeader } from './SectionHeader';

interface ProgramsSectionProps {
  content: SiteContent;
  lang: Language;
  onSelectProgram?: (programName: string) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  content,
  lang,
  onSelectProgram,
}) => {
  const programs = content.trainingPrograms;
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="programs"
      className="border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0A1624] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={ClipboardList}
          eyebrow={
            content.sections?.programs
              ? getText(content.sections.programs.eyebrow, lang)
              : lang === 'ar'
                ? 'البرامج التدريبية'
                : 'Training Programs'
          }
          title={
            content.sections?.programs
              ? getText(content.sections.programs.title, lang)
              : lang === 'ar'
                ? 'نظام التدريب في الأكاديمية'
                : 'Academy Training Curriculum'
          }
          description={
            content.sections?.programs?.description
              ? getText(content.sections.programs.description, lang)
              : lang === 'ar'
                ? 'برامج تدريبية منظمة تجمع بين التطوير المهاري والجاهزية البدنية واللعب الجماعي.'
                : 'Structured football sessions uniting ball mastery, physical conditioning, and match play.'
          }
        />

        {programs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8]">
            {lang === 'ar' ? 'لا توجد برامج مضافة حالياً.' : 'No training programs configured yet.'}
          </div>
        ) : (
          <div
            className={`mt-12 grid gap-8 ${
              programs.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {programs.map((program) => {
              const name = getText(program.name, lang);
              const ageGroup = getText(program.ageGroup, lang);
              const schedule = getText(program.schedule, lang);
              const description = getText(program.description, lang);

              return (
                <article
                  key={program.id}
                  className={`group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-[#1E3552] dark:bg-[#13253B] ${
                    programs.length === 1 ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                  }`}
                >
                  <div className={programs.length === 1 ? 'lg:col-span-5' : ''}>
                    <EditablePhotoSlot
                      imageUrl={sanitizeExternalUrl(program.imageUrl)}
                      alt={name}
                      placeholderTitle={name}
                      placeholderSubtitle={ageGroup}
                      aspectClass={programs.length === 1 ? 'aspect-[3/2] lg:h-full' : 'aspect-[16/9]'}
                      objectPositionClass="object-[center_20%]"
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                      programs.length === 1 ? 'lg:col-span-7' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#B4C8D8]">
                        <span className="font-semibold text-[var(--academy-green)]">{ageGroup}</span>
                        {schedule && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{schedule}</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold text-[#152840] dark:text-white">
                        {name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#B4C8D8] sm:text-base">
                        {description}
                      </p>
                    </div>

                    <div className="mt-6">
                      <a
                        href="#register"
                        onClick={() => onSelectProgram?.(name)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[var(--academy-green)] transition-opacity hover:opacity-80"
                      >
                        <span>
                          {content.sections?.programs?.registerLinkText
                            ? getText(content.sections.programs.registerLinkText, lang)
                            : lang === 'ar'
                              ? 'سجّل في هذا البرنامج'
                              : 'Register for this program'}
                        </span>
                        <ArrowIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
