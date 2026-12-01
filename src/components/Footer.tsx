import React from 'react';
import { ArrowUp } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './SocialIcons';

interface FooterProps {
  content: SiteContent;
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ content, lang }) => {
  const currentYear = new Date().getFullYear();

  const nav = content.sections?.navigation;
  const footerCopy = content.sections?.footer;
  const quickLinks = [
    { href: '#home', label: nav ? getText(nav.home, lang) : lang === 'ar' ? 'الرئيسية' : 'Home' },
    { href: '#about', label: nav ? getText(nav.about, lang) : lang === 'ar' ? 'عن الأكاديمية' : 'About' },
    { href: '#coaches', label: nav ? getText(nav.coaches, lang) : lang === 'ar' ? 'الجهاز الفني' : 'Coaches' },
    { href: '#players', label: nav ? getText(nav.players, lang) : lang === 'ar' ? 'اللاعبون' : 'Players' },
    { href: '#gallery', label: nav ? getText(nav.gallery, lang) : lang === 'ar' ? 'المعرض' : 'Gallery' },
    { href: '#reviews', label: nav ? getText(nav.reviews, lang) : lang === 'ar' ? 'آراء أولياء الأمور' : 'Reviews' },
    { href: '#register', label: nav ? getText(nav.joinCta, lang) : lang === 'ar' ? 'التسجيل' : 'Register' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-[#152840] transition-colors duration-200 dark:border-[#1E3552] dark:bg-[#07101B] dark:text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={sanitizeExternalUrl(content.general.logoUrl)}
                alt={getText(content.general.academyName, lang)}
                className="h-14 w-14 object-contain"
              />
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#152840] dark:text-white">
                  {getText(content.general.academyName, lang)}
                </h3>
                <p className="text-xs font-semibold text-slate-500 dark:text-[#A2B8C7] tabular-nums">
                  {content.general.academyName.en} · EST. {content.general.establishedYear}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-[#B4C8D8]">
              {getText(content.general.siteDescription, lang)}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={sanitizeExternalUrl(content.contact.socialLinks.facebook)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#152840] transition-colors hover:border-[var(--academy-green)] hover:text-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8] dark:hover:text-white"
              >
                <FacebookIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={sanitizeExternalUrl(content.contact.socialLinks.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#152840] transition-colors hover:border-[var(--academy-green)] hover:text-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8] dark:hover:text-white"
              >
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={sanitizeExternalUrl(content.contact.socialLinks.tiktok)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#152840] transition-colors hover:border-[var(--academy-green)] hover:text-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#13253B] dark:text-[#B4C8D8] dark:hover:text-white"
              >
                <TikTokIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-bold text-[#152840] dark:text-white">
              {footerCopy
                ? getText(footerCopy.quickLinksTitle, lang)
                : lang === 'ar'
                  ? 'روابط سريعة'
                  : 'Quick Links'}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-[var(--academy-green)] dark:text-[#B4C8D8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-bold text-[#152840] dark:text-white">
              {footerCopy
                ? getText(footerCopy.contactTitle, lang)
                : lang === 'ar'
                  ? 'معلومات التواصل'
                  : 'Contact Information'}
            </h4>
            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-[#B4C8D8]">
              <p className="leading-relaxed">{getText(content.contact.address, lang)}</p>
              <div className="flex flex-col gap-1">
                {content.contact.phoneNumbers.map((phone, idx) => (
                  <a
                    key={idx}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    dir="ltr"
                    className="w-fit font-semibold text-[#152840] transition-colors hover:text-[var(--academy-green)] dark:text-white tabular-nums"
                  >
                    {phone}
                  </a>
                ))}
              </div>
              {content.contact.email && (
                <a
                  href={`mailto:${content.contact.email}`}
                  dir="ltr"
                  className="inline-block transition-colors hover:text-[var(--academy-green)]"
                >
                  {content.contact.email}
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-7 dark:border-[#1E3552] sm:flex-row">
          <p className="text-xs text-slate-500 dark:text-[#A2B8C7] tabular-nums">
            © {currentYear} {getText(content.general.academyName, lang)}.{' '}
            {footerCopy
              ? getText(footerCopy.copyrightNote, lang)
              : lang === 'ar'
                ? 'جميع الحقوق محفوظة.'
                : 'All rights reserved.'}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#152840] transition-colors hover:border-[var(--academy-green)] hover:bg-[var(--academy-green)] hover:text-white dark:border-[#1E3552] dark:bg-[#13253B] dark:text-white whitespace-nowrap shrink-0"
          >
            <span>{lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
