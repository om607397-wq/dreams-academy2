import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';

interface NavbarProps {
  content: SiteContent;
  lang: Language;
  onToggleLang: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  content,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const nav = content.sections?.navigation;
  const navLinks = [
    { href: '#home', label: nav ? getText(nav.home, lang) : lang === 'ar' ? 'الرئيسية' : 'Home' },
    { href: '#about', label: nav ? getText(nav.about, lang) : lang === 'ar' ? 'عن الأكاديمية' : 'About' },
    { href: '#coaches', label: nav ? getText(nav.coaches, lang) : lang === 'ar' ? 'الجهاز الفني' : 'Coaches' },
    { href: '#players', label: nav ? getText(nav.players, lang) : lang === 'ar' ? 'اللاعبون' : 'Players' },
    { href: '#gallery', label: nav ? getText(nav.gallery, lang) : lang === 'ar' ? 'المعرض' : 'Gallery' },
    { href: '#reviews', label: nav ? getText(nav.reviews, lang) : lang === 'ar' ? 'آراء أولياء الأمور' : 'Reviews' },
    { href: '#contact', label: nav ? getText(nav.contact, lang) : lang === 'ar' ? 'تواصل معنا' : 'Contact' },
  ];
  const joinLabel = nav ? getText(nav.joinCta, lang) : lang === 'ar' ? 'انضم الآن' : 'Join Now';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shortName = getText(content.general.shortName, lang);
  const logoSrc = sanitizeExternalUrl(content.general.logoUrl);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-[#1E3552] dark:bg-[#0A1624]/95'
          : 'border-b border-slate-200/60 bg-white/95 backdrop-blur-sm dark:border-[#1E3552]/70 dark:bg-[#0A1624]/92'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Crest + Name */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--academy-green)]"
        >
          <img src={logoSrc} alt={shortName} className="h-9 w-9 object-contain shrink-0" />
          <span className="font-display text-base font-extrabold tracking-tight text-[#152840] dark:text-white sm:text-lg whitespace-nowrap shrink-0">
            {shortName}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main Navigation'} className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-slate-600 transition-colors hover:text-[#152840] dark:text-[#B4C8D8] dark:hover:text-white whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:start-0 after:h-[2px] after:w-0 after:bg-[var(--academy-green)] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language + Theme + Primary Join CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold text-[#152840] transition-colors hover:bg-slate-100 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-slate-100 dark:hover:bg-[#1A314D] whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--academy-green)]" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#152840] transition-colors hover:bg-slate-100 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-slate-100 dark:hover:bg-[#1A314D]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#register"
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-lg bg-[var(--academy-green)] px-4 text-xs font-bold text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
          >
            {joinLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#152840] transition-colors hover:bg-slate-100 dark:border-[#1E3552] dark:bg-[#13253B] dark:text-slate-100 dark:hover:bg-[#1A314D] xl:hidden"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-[#1E3552] dark:bg-[#0A1624] xl:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#152840] dark:text-[#B4C8D8] dark:hover:bg-[#13253B] dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#register"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--academy-green)] px-4 py-2.5 text-sm font-bold text-white"
            >
              {joinLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
