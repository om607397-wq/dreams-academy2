import React, { useState } from 'react';
import { ChevronDown, UserCheck } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { EditablePhotoSlot } from './EditablePhotoSlot';
import { SectionHeader } from './SectionHeader';

interface StaffSectionProps {
  content: SiteContent;
  lang: Language;
}

export const StaffSection: React.FC<StaffSectionProps> = ({ content, lang }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const coaches = content.coaches;

  return (
    <section
      id="coaches"
      className="border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0A1624] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={UserCheck}
          eyebrow={
            content.sections?.coaches
              ? getText(content.sections.coaches.eyebrow, lang)
              : lang === 'ar'
                ? 'الجهاز الفني'
                : 'Coaching Staff'
          }
          title={
            content.sections?.coaches
              ? getText(content.sections.coaches.title, lang)
              : lang === 'ar'
                ? 'مدربو الأكاديمية'
                : 'Academy Coaches'
          }
          description={
            content.sections?.coaches?.description
              ? getText(content.sections.coaches.description, lang)
              : lang === 'ar'
                ? 'الطاقم الفني والإداري المشرف على التدريب وتطوير مهارات اللاعبين.'
                : 'Dedicated coaches and coordinators leading pitch training and player development.'
          }
        />

        {coaches.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8]">
            {lang === 'ar'
              ? 'لم تتم إضافة أعضاء الجهاز الفني بعد.'
              : 'No coaching staff profiles have been added yet.'}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coaches.map((coach) => {
              const isExpanded = expandedId === coach.id;
              const name = getText(coach.name, lang);
              const role = getText(coach.role, lang);
              const responsibilities = getText(coach.responsibilities, lang);
              const bio = getText(coach.bio, lang);

              return (
                <article
                  key={coach.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition-colors hover:border-[var(--academy-green)]/50 dark:border-[#1E3552] dark:bg-[#13253B]"
                >
                  <EditablePhotoSlot
                    imageUrl={sanitizeExternalUrl(coach.imageUrl)}
                    alt={`${name} - ${role}`}
                    placeholderTitle={name}
                    placeholderSubtitle={role}
                    aspectClass="aspect-[4/3]"
                    objectPositionClass="object-[center_18%]"
                  />

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-bold text-[var(--academy-green)]">{role}</p>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#152840] dark:text-white">
                        {name}
                      </h3>
                    </div>

                    {(responsibilities || bio) && (
                      <>
                        {isExpanded && (
                          <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-3 dark:border-[#1E3552]">
                            {responsibilities && (
                              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#B4C8D8]">
                                {responsibilities}
                              </p>
                            )}
                            {bio && (
                              <p className="text-xs leading-relaxed text-slate-500 dark:text-[#A2B8C7]">
                                {bio}
                              </p>
                            )}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : coach.id)}
                          aria-expanded={isExpanded}
                          className="mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[var(--academy-green)] dark:text-[#B4C8D8] dark:hover:text-white"
                        >
                          <span>
                            {isExpanded
                              ? lang === 'ar'
                                ? 'إخفاء الوصف'
                                : 'Hide details'
                              : lang === 'ar'
                                ? 'عرض النبذة والمهام'
                                : 'View role details'}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </>
                    )}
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
