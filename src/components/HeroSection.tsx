import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';

interface HeroSectionProps {
  content: SiteContent;
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content, lang }) => {
  const { general, homepage } = content;
  const heroLogo = sanitizeExternalUrl(homepage.heroLogoUrl || general.logoUrl);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200 bg-white pt-14 pb-16 text-[#152840] transition-colors duration-200 dark:border-[#1E3552] dark:bg-[#0A1624] dark:text-white sm:pt-20 sm:pb-20"
    >
      {/* Subtle geometric pitch markings — strictly no photos */}
      <div
        aria-hidden="true"
        className="pitch-grid-pattern pointer-events-none absolute inset-0 opacity-80 dark:opacity-100"
      />

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-[#152840]/[0.05] dark:text-[#A2B8C7]/[0.09]"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="720" cy="300" r="230" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="720" cy="300" r="330" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 8" />
        <line x1="0" y1="300" x2="1440" y2="300" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[var(--academy-green)]/[0.08] via-transparent to-transparent dark:from-[var(--academy-green)]/15"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Centered Academy Crest */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mb-6 flex w-fit items-center justify-center"
        >
          <div
            className="absolute -inset-4 rounded-full border border-[var(--academy-green)]/35 dark:border-[var(--academy-green)]/40"
            aria-hidden="true"
          />
          <div
            className="absolute -inset-8 rounded-full border border-[#152840]/10 dark:border-white/10"
            aria-hidden="true"
          />
          <img
            src={heroLogo}
            alt={getText(general.academyName, lang)}
            className="relative h-32 w-32 object-contain drop-shadow-sm sm:h-36 sm:w-36"
          />
        </motion.div>

        {/* Foundation & Official Identity Metadata */}
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-bold tracking-wider text-[var(--academy-green)] sm:text-sm">
          <span>{general.academyName.en}</span>
          <span aria-hidden="true" className="text-slate-300 dark:text-white/25">·</span>
          <span>{general.clubSubtitleEn}</span>
          <span aria-hidden="true" className="text-slate-300 dark:text-white/25">·</span>
          <span className="tabular-nums">
            {lang === 'ar'
              ? `تأسست عام ${general.establishedYear}`
              : `EST. ${general.establishedYear}`}
          </span>
        </div>

        <p className="font-display text-lg font-extrabold text-[#152840] dark:text-[#B4C8D8] sm:text-xl">
          {getText(general.academyName, lang)}
        </p>

        {/* Main Academy Slogan / Headline */}
        <h1 className="mx-auto mt-4 max-w-4xl font-display text-3xl leading-[1.2] font-extrabold tracking-tight text-[#152840] dark:text-white sm:text-5xl lg:text-[3.35rem] [text-wrap:balance]">
          {getText(homepage.headline, lang)}
        </h1>

        {/* Large Prominent Supporting Statement Directly Underneath Headline */}
        {getText(homepage.supportingStatement, lang) && (
          <p className="mx-auto mt-4 max-w-3xl font-display text-xl leading-snug font-bold text-[var(--academy-green)] sm:text-2xl lg:text-[1.7rem] [text-wrap:balance]">
            {getText(homepage.supportingStatement, lang)}
          </p>
        )}

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#B4C8D8] sm:text-lg">
          {getText(homepage.supportingDescription, lang)}
        </p>

        {getText(general.slogan, lang) &&
          getText(general.slogan, lang) !== getText(homepage.headline, lang) && (
            <p className="mt-3 text-sm font-semibold text-[#152840]/80 dark:text-[#A2B8C7]">
              {getText(general.slogan, lang)}
            </p>
          )}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#register"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--academy-green)] px-7 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 sm:text-base"
          >
            <span>{getText(homepage.primaryCta, lang)}</span>
            <ArrowIcon className="h-4.5 w-4.5" />
          </a>

          <a
            href="#about"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-7 py-3 text-sm font-bold text-[#152840] transition-colors hover:border-[#152840]/40 hover:bg-slate-100 dark:border-white/20 dark:bg-white/[0.06] dark:text-white dark:hover:border-white/40 dark:hover:bg-white/[0.12] whitespace-nowrap shrink-0 sm:text-base"
          >
            <Compass className="h-4.5 w-4.5 text-[var(--academy-green)]" />
            <span>{getText(homepage.secondaryCta, lang)}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
