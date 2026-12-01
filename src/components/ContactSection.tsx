import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './SocialIcons';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  content: SiteContent;
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ content, lang }) => {
  const { contact } = content;
  const cleanWhatsapp = contact.whatsappNumber.replace(/\D/g, '');
  const whatsappDirectUrl = `https://wa.me/${cleanWhatsapp}`;
  const directionsUrl = sanitizeExternalUrl(contact.googleMapsDirectionsUrl);
  const embedUrl = sanitizeExternalUrl(contact.googleMapsEmbedUrl);

  return (
    <section
      id="contact"
      className="bg-white py-20 transition-colors dark:bg-[#0A1624] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          logoUrl={content.general.logoUrl}
          clubName={getText(content.general.shortName, lang)}
          icon={MapPin}
          eyebrow={
            content.sections?.contact
              ? getText(content.sections.contact.eyebrow, lang)
              : lang === 'ar'
                ? 'الموقع والتواصل'
                : 'Location & Contact'
          }
          title={
            content.sections?.contact
              ? getText(content.sections.contact.title, lang)
              : lang === 'ar'
                ? 'تواصل معنا أو تفضل بزيارة ملعب التدريب'
                : 'Get in Touch or Visit Our Training Ground'
          }
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-[#1E3552] dark:bg-[#13253B] sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--academy-green)]">
                  <Phone className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'أرقام الهاتف' : 'Phone Numbers'}</span>
                </div>
                <div className="mt-2 flex flex-col gap-1.5">
                  {contact.phoneNumbers.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      dir="ltr"
                      className="w-fit text-base font-bold text-[#152840] transition-colors hover:text-[var(--academy-green)] dark:text-white tabular-nums"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200/80 pt-4 dark:border-[#1E3552]">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--academy-green)]">
                  <MapPin className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'عنوان ملعب التدريب' : 'Training Ground Address'}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#B4C8D8]">
                  {getText(contact.address, lang)}
                </p>
              </div>

              <div className="border-t border-slate-200/80 pt-4 dark:border-[#1E3552]">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--academy-green)]">
                  <Clock className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'مواعيد التدريب' : 'Training Hours'}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#B4C8D8]">
                  {getText(contact.workingHours, lang)}
                </p>
              </div>

              {contact.email && (
                <div className="border-t border-slate-200/80 pt-4 dark:border-[#1E3552]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--academy-green)]">
                    <Mail className="h-4 w-4" />
                    <span>{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</span>
                  </div>
                  <a
                    href={`mailto:${contact.email}`}
                    dir="ltr"
                    className="mt-2 inline-block text-sm font-semibold text-[#152840] transition-colors hover:text-[var(--academy-green)] dark:text-white"
                  >
                    {contact.email}
                  </a>
                </div>
              )}

              <div className="border-t border-slate-200/80 pt-4 dark:border-[#1E3552]">
                <p className="text-xs font-bold text-[#152840] dark:text-slate-200">
                  {lang === 'ar' ? 'منصات التواصل الاجتماعي' : 'Social Media'}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <a
                    href={sanitizeExternalUrl(contact.socialLinks.facebook)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#152840] transition-colors hover:border-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#0A1624] dark:text-[#B4C8D8] dark:hover:text-white"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={sanitizeExternalUrl(contact.socialLinks.instagram)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#152840] transition-colors hover:border-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#0A1624] dark:text-[#B4C8D8] dark:hover:text-white"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={sanitizeExternalUrl(contact.socialLinks.tiktok)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#152840] transition-colors hover:border-[var(--academy-green)] dark:border-[#1E3552] dark:bg-[#0A1624] dark:text-[#B4C8D8] dark:hover:text-white"
                  >
                    <TikTokIcon className="h-4 w-4" />
                    <span>TikTok</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--academy-green)] px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>{lang === 'ar' ? 'تواصل واتساب' : 'WhatsApp'}</span>
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#152840] transition-colors hover:bg-slate-100 dark:border-[#244061] dark:bg-[#0A1624] dark:text-white whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 text-[var(--academy-green)]" />
                <span>{lang === 'ar' ? 'الاتجاهات' : 'Directions'}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-[#1E3552] dark:bg-[#13253B] lg:col-span-7">
            <div className="border-b border-slate-200 bg-white p-5 dark:border-[#1E3552] dark:bg-[#0E1D2F]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--academy-green)]/12 text-[var(--academy-green)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#152840] dark:text-white">
                    {content.sections?.contact?.mapCardTitle
                      ? getText(content.sections.contact.mapCardTitle, lang)
                      : lang === 'ar'
                        ? 'عنوان ووصف موقع الملعب'
                        : 'Training Ground Location & Overview'}
                  </h3>
                </div>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--academy-green)] hover:underline"
                >
                  <span>{lang === 'ar' ? 'فتح في خرائط جوجل' : 'Open in Google Maps'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-3 space-y-1.5">
                <p className="text-sm font-bold text-[#152840] dark:text-slate-100">
                  {getText(contact.address, lang)}
                </p>
                {getText(contact.locationDescription, lang) && (
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#B4C8D8]">
                    {getText(contact.locationDescription, lang)}
                  </p>
                )}
              </div>
            </div>

            <div className="relative min-h-[340px] flex-1 bg-slate-200 dark:bg-[#0A1624]">
              {embedUrl !== '#' && (
                <iframe
                  title={lang === 'ar' ? 'موقع الأكاديمية' : 'Academy Map'}
                  src={embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
