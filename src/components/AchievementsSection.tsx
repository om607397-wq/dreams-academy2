import React from 'react';
import { Trophy } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText } from '../utils/urlSafety';
import { SectionHeader } from './SectionHeader';

interface AchievementsSectionProps {
  content: SiteContent;
  lang: Language;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ content, lang }) => {
  const achievements = content.achievements;

  return (
    <section
      id="achievements"
      className="border-b border-slate-200/80 bg-slate-50 py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0E1D2F] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={Trophy}
          eyebrow={
            content.sections?.achievements
              ? getText(content.sections.achievements.eyebrow, lang)
              : lang === 'ar'
                ? 'الإنجازات والمحطات'
                : 'Achievements'
          }
          title={
            content.sections?.achievements
              ? getText(content.sections.achievements.title, lang)
              : lang === 'ar'
                ? 'محطات وإنجازات الأكاديمية'
                : 'Club Milestones & Achievements'
          }
          description={
            content.sections?.achievements?.description
              ? getText(content.sections.achievements.description, lang)
              : lang === 'ar'
                ? 'توثيق أبرز البطولات والمشاركات الرياضية منذ تأسيس الأكاديمية.'
                : 'Documented milestones, tournament appearances, and academy honors.'
          }
        />

        {achievements.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8]">
            {lang === 'ar' ? 'لا توجد إنجازات مضافة حالياً.' : 'No achievements added yet.'}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {achievements.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-[#1E3552] dark:bg-[#13253B]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-extrabold text-[var(--academy-green)] tabular-nums">
                      {item.year}
                    </span>
                    <Trophy className="h-4.5 w-4.5 text-[#152840]/60 dark:text-[#B4C8D8]" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#152840] dark:text-white">
                    {getText(item.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#B4C8D8]">
                    {getText(item.description, lang)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
