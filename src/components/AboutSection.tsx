import React from 'react';
import { Shield } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { EditablePhotoSlot } from './EditablePhotoSlot';
import { SectionHeader } from './SectionHeader';

interface AboutSectionProps {
  content: SiteContent;
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ content, lang }) => {
  const { about } = content;
  const { visibility } = about;

  const infoBlocks = [
    visibility.showVision && {
      key: 'vision',
      title: getText(about.visionTitle, lang),
      text: getText(about.visionText, lang),
    },
    visibility.showMission && {
      key: 'mission',
      title: getText(about.missionTitle, lang),
      text: getText(about.missionText, lang),
    },
    visibility.showGoals && {
      key: 'goals',
      title: getText(about.goalsTitle, lang),
      text: getText(about.goalsText, lang),
    },
  ].filter(Boolean) as Array<{ key: string; title: string; text: string }>;

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-slate-50 py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0E1D2F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={Shield}
          eyebrow={about.eyebrow ? getText(about.eyebrow, lang) : lang === 'ar' ? 'هوية الأكاديمية' : 'Club Identity'}
          title={getText(about.heading, lang)}
          description={visibility.showIntro ? getText(about.intro, lang) : undefined}
          centered
        />

        {/* 3: One large academy team photograph */}
        {visibility.showTeamPhoto && (
          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-[#1E3552] dark:bg-[#13253B]">
            <EditablePhotoSlot
              imageUrl={sanitizeExternalUrl(about.teamPhotoUrl)}
              alt={getText(about.heading, lang)}
              placeholderTitle={
                lang === 'ar' ? 'الصورة الجماعية للأكاديمية' : 'Academy Full Team Photograph'
              }
              aspectClass="aspect-[16/9]"
              objectPositionClass="object-center"
            />
          </div>
        )}

        {/* 4: Three compact information blocks (Vision, Mission, Goals) */}
        {infoBlocks.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200 pt-10 dark:border-[#1E3552] md:grid-cols-3">
            {infoBlocks.map((block) => (
              <div key={block.key} className="space-y-2">
                <h3 className="font-display text-lg font-bold text-[#152840] dark:text-white">
                  {block.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-[#B4C8D8]">
                  {block.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
