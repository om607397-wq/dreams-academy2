import React, { useEffect, useState } from 'react';
import type { Language, SiteContent } from '../types/siteContent';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { StatsSection } from './StatsSection';
import { QuoteStripSection } from './QuoteStripSection';
import { AboutSection } from './AboutSection';
import { StaffSection } from './StaffSection';
import { PlayersSection } from './PlayersSection';
import { TeamPhotosSection } from './TeamPhotosSection';
import { GallerySection } from './GallerySection';
import { ProgramsSection } from './ProgramsSection';
import { AchievementsSection } from './AchievementsSection';
import { ParentsReviewsSection } from './ParentsReviewsSection';
import { RegistrationSection } from './RegistrationSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { FloatingWhatsAppButton } from './FloatingWhatsAppButton';
import { KitSection } from './KitSection';

interface PublicSiteProps {
  content: SiteContent;
  lang: Language;
  onToggleLang: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  isPreview?: boolean;
}

export const PublicSite: React.FC<PublicSiteProps> = ({
  content,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  isPreview = false,
}) => {
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>(undefined);

  useEffect(() => {
    const { brandColors } = content.general;
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--academy-green', brandColors.primaryGreen || '#39A949');
    rootStyle.setProperty('--academy-navy', brandColors.secondaryNavy || '#152840');
    rootStyle.setProperty('--academy-steel', brandColors.steelAccent || '#A2B8C7');
  }, [content.general]);

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-white text-[#152840] transition-colors duration-200 dark:bg-[#0A1624] dark:text-slate-100"
    >
      <Navbar
        content={content}
        lang={lang}
        onToggleLang={onToggleLang}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
      <main>
        <HeroSection content={content} lang={lang} />
        <StatsSection content={content} lang={lang} />
        <QuoteStripSection content={content} lang={lang} initialOffset={0} />
        <AboutSection content={content} lang={lang} />
        <StaffSection content={content} lang={lang} />
        <QuoteStripSection content={content} lang={lang} initialOffset={1} />
        <PlayersSection content={content} lang={lang} />
        <TeamPhotosSection content={content} lang={lang} />
        <GallerySection content={content} lang={lang} />
        <QuoteStripSection content={content} lang={lang} initialOffset={2} />
        <KitSection content={content} lang={lang} />
        <ProgramsSection
          content={content}
          lang={lang}
          onSelectProgram={(programName) => setSelectedProgram(programName)}
        />
        <AchievementsSection content={content} lang={lang} />
        <QuoteStripSection content={content} lang={lang} initialOffset={3} />
        <ParentsReviewsSection content={content} lang={lang} />
        <RegistrationSection
          content={content}
          lang={lang}
          preselectedProgram={selectedProgram}
        />
        <QuoteStripSection content={content} lang={lang} initialOffset={0} />
        <ContactSection content={content} lang={lang} />
      </main>
      <Footer content={content} lang={lang} />
      {!isPreview && (
        <FloatingWhatsAppButton
          whatsappNumber={content.contact.whatsappNumber}
          lang={lang}
        />
      )}
    </div>
  );
};
