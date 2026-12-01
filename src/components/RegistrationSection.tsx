import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, MessageCircle, RotateCcw, UserPlus } from 'lucide-react';
import type { Language, SiteContent } from '../types/siteContent';
import { getText, sanitizeExternalUrl } from '../utils/urlSafety';

interface RegistrationSectionProps {
  content: SiteContent;
  lang: Language;
  preselectedProgram?: string;
}

const POSITION_OPTIONS = [
  { ar: 'حارس مرمى', en: 'Goalkeeper' },
  { ar: 'مدافع', en: 'Defender' },
  { ar: 'لاعب وسط', en: 'Midfielder' },
  { ar: 'جناح', en: 'Winger' },
  { ar: 'مهاجم', en: 'Striker' },
  { ar: 'غير محدد بعد', en: 'Not Sure Yet' },
];

interface FormValues {
  playerName: string;
  guardianName: string;
  phoneNumber: string;
  dateOfBirth: string;
  position: string;
  notes: string;
}

interface FormErrors {
  playerName?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  position?: string;
}

function calculateAgeFromDob(dobString: string): number | null {
  if (!dobString) return null;
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  if (dob > today) return null;

  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  if (age < 0 || age > 60) return null;
  return age;
}

function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-().]/g, '');
  return /^\+?\d{8,15}$/.test(cleaned);
}

export const RegistrationSection: React.FC<RegistrationSectionProps> = ({
  content,
  lang,
  preselectedProgram,
}) => {
  const [values, setValues] = useState<FormValues>({
    playerName: '',
    guardianName: '',
    phoneNumber: '',
    dateOfBirth: '',
    position: '',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedState, setSubmittedState] = useState<{
    whatsappUrl: string;
    messagePreview: string;
  } | null>(null);
  const redirectLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (preselectedProgram) {
      const prefix = lang === 'ar' ? 'البرنامج المطلوب:' : 'Selected Program:';
      setValues((prev) => ({
        ...prev,
        notes: prev.notes.includes(preselectedProgram)
          ? prev.notes
          : `${prefix} ${preselectedProgram}${prev.notes ? `\n${prev.notes}` : ''}`,
      }));
    }
  }, [preselectedProgram, lang]);

  const calculatedAge = useMemo(() => calculateAgeFromDob(values.dateOfBirth), [values.dateOfBirth]);
  const maxDobString = useMemo(() => new Date().toISOString().split('T')[0], []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.playerName.trim() || values.playerName.trim().length < 3) {
      nextErrors.playerName =
        lang === 'ar'
          ? 'يرجى إدخال الاسم الكامل للاعب (3 أحرف على الأقل).'
          : 'Please enter the player full name (at least 3 characters).';
    }

    if (!values.phoneNumber.trim()) {
      nextErrors.phoneNumber =
        lang === 'ar' ? 'يرجى إدخال رقم الهاتف للتواصل.' : 'Phone number is required.';
    } else if (!isValidPhone(values.phoneNumber)) {
      nextErrors.phoneNumber =
        lang === 'ar'
          ? 'يرجى إدخال رقم هاتف صحيح (من 8 إلى 15 رقماً).'
          : 'Please enter a valid phone number (8 to 15 digits).';
    }

    if (!values.dateOfBirth) {
      nextErrors.dateOfBirth =
        lang === 'ar' ? 'يرجى تحديد تاريخ ميلاد اللاعب.' : 'Please select date of birth.';
    } else {
      const age = calculateAgeFromDob(values.dateOfBirth);
      if (age === null || age < 4 || age > 35) {
        nextErrors.dateOfBirth =
          lang === 'ar'
            ? 'يرجى إدخال تاريخ ميلاد صحيح (العمر المسموح من 4 إلى 35 سنة).'
            : 'Please enter a valid date of birth (ages 4 to 35).';
      }
    }

    if (!values.position) {
      nextErrors.position =
        lang === 'ar' ? 'يرجى اختيار المركز المفضل في الملعب.' : 'Please select playing position.';
    }

    return nextErrors;
  };

  const buildWhatsAppMessage = (): string => {
    const guardianDisplay = values.guardianName.trim() || 'غير محدد';
    const notesDisplay = values.notes.trim() || 'لا توجد ملاحظات إضافية';
    const ageDisplay = calculatedAge !== null ? `${calculatedAge} سنة` : 'غير محدد';

    return [
      'السلام عليكم، أرغب في تسجيل لاعب جديد في الأكاديمية.',
      '',
      `اسم اللاعب: ${values.playerName.trim()}`,
      `اسم ولي الأمر: ${guardianDisplay}`,
      `رقم التواصل: ${values.phoneNumber.trim()}`,
      `تاريخ الميلاد: ${values.dateOfBirth}`,
      `العمر: ${ageDisplay}`,
      `المركز: ${values.position}`,
      `ملاحظات: ${notesDisplay}`,
      '',
      'برجاء التواصل معي لاستكمال إجراءات التسجيل.',
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const message = buildWhatsAppMessage();
    const cleanNumber = content.contact.whatsappNumber.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

    setSubmittedState({ whatsappUrl, messagePreview: message });

    window.setTimeout(() => {
      redirectLinkRef.current?.click();
    }, 900);
  };

  const handleReset = () => {
    setSubmittedState(null);
    setErrors({});
    setValues({
      playerName: '',
      guardianName: '',
      phoneNumber: '',
      dateOfBirth: '',
      position: '',
      notes: '',
    });
  };

  return (
    <section
      id="register"
      className="border-b border-slate-200/80 bg-slate-50 py-20 transition-colors dark:border-[#1E3552] dark:bg-[#0E1D2F] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              {sanitizeExternalUrl(content.general.logoUrl) !== '#' && (
                <>
                  <img
                    src={sanitizeExternalUrl(content.general.logoUrl)}
                    alt={getText(content.general.shortName, lang)}
                    className="h-7 w-7 shrink-0 object-contain"
                  />
                  <span aria-hidden="true" className="h-4 w-px bg-slate-300 dark:bg-[#244061]" />
                </>
              )}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--academy-green)]/12 text-[var(--academy-green)]">
                <UserPlus className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold text-[var(--academy-green)]">
                {content.sections?.registration
                  ? getText(content.sections.registration.eyebrow, lang)
                  : lang === 'ar'
                    ? 'انضم إلى الأكاديمية'
                    : 'Join Our Academy'}
              </span>
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#152840] dark:text-white sm:text-4xl [text-wrap:balance]">
              {content.sections?.registration
                ? getText(content.sections.registration.title, lang)
                : lang === 'ar'
                  ? 'استمارة تسجيل لاعب جديد'
                  : 'Player Registration Form'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#B4C8D8]">
              {content.sections?.registration?.description
                ? getText(content.sections.registration.description, lang)
                : lang === 'ar'
                  ? 'أدخل بيانات اللاعب ليتم تجهيز طلب الانضمام وإرساله مباشرة عبر واتساب لتحديد موعد التقييم الميداني.'
                  : 'Fill in the player details below to prepare and send your registration request directly via WhatsApp.'}
            </p>

            <ol className="mt-8 space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-[#1E3552] dark:text-[#B4C8D8]">
              <li className="flex items-start gap-2.5">
                <span className="font-display text-xs font-extrabold text-[var(--academy-green)] tabular-nums mt-0.5">
                  01.
                </span>
                <span>
                  {content.sections?.registration?.step1
                    ? getText(content.sections.registration.step1, lang)
                    : lang === 'ar'
                      ? 'تُجهَّز رسالة الطلب وتُفتح محادثة واتساب الرسمية للأكاديمية تلقائياً.'
                      : 'Your formatted request opens directly in the official academy WhatsApp chat.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-display text-xs font-extrabold text-[var(--academy-green)] tabular-nums mt-0.5">
                  02.
                </span>
                <span>
                  {content.sections?.registration?.step2
                    ? getText(content.sections.registration.step2, lang)
                    : lang === 'ar'
                      ? 'يتم تنسيق موعد الحصة التقييمية مع الجهاز الفني.'
                      : 'Our staff coordinates your field assessment session.'}
                </span>
              </li>
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-[#1E3552] dark:bg-[#13253B] sm:p-8">
              {submittedState ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5 rounded-xl border border-[var(--academy-green)]/40 bg-[var(--academy-green)]/10 p-4 text-[#152840] dark:text-white">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--academy-green)]" />
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        {lang === 'ar' ? 'تم تجهيز طلب التسجيل بنجاح' : 'Registration Ready to Send'}
                      </h3>
                      <p className="mt-1 text-sm text-slate-700 dark:text-[#B4C8D8]">
                        {lang === 'ar'
                          ? 'يتم الآن فتح تطبيق واتساب لإرسال الطلب مباشرة إلى إدارة الأكاديمية.'
                          : 'Opening WhatsApp to send your registration directly to academy administration.'}
                      </p>
                    </div>
                  </div>

                  <pre
                    dir="rtl"
                    className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-right font-sans text-sm leading-relaxed text-slate-800 dark:border-[#1E3552] dark:bg-[#0A1624] dark:text-slate-200"
                  >
                    {submittedState.messagePreview}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      ref={redirectLinkRef}
                      href={submittedState.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--academy-green)] px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                    >
                      <MessageCircle className="h-4.5 w-4.5" />
                      <span>{lang === 'ar' ? 'فتح واتساب الآن' : 'Open WhatsApp Now'}</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#152840] transition-colors hover:bg-slate-100 dark:border-[#27384D] dark:bg-[#172331] dark:text-white"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>{lang === 'ar' ? 'تسجيل لاعب آخر' : 'Register Another Player'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="playerName"
                        className="mb-1.5 block text-sm font-semibold text-[#152840] dark:text-slate-100"
                      >
                        {lang === 'ar' ? 'اسم اللاعب الكامل' : 'Player Full Name'}{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <input
                        id="playerName"
                        type="text"
                        required
                        value={values.playerName}
                        onChange={(e) => {
                          setValues({ ...values, playerName: e.target.value });
                          if (errors.playerName) setErrors({ ...errors, playerName: undefined });
                        }}
                        placeholder={lang === 'ar' ? 'أدخل الاسم الكامل للاعب' : 'Enter player full name'}
                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-[#152840] focus:outline-none focus:ring-2 dark:bg-[#0A1624] dark:text-white ${
                          errors.playerName
                            ? 'border-red-500 focus:ring-red-500/25'
                            : 'border-slate-300 focus:border-[var(--academy-green)] focus:ring-[var(--academy-green)]/20 dark:border-[#244061]'
                        }`}
                      />
                      {errors.playerName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.playerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="guardianName"
                        className="mb-1.5 block text-sm font-semibold text-[#152840] dark:text-slate-100"
                      >
                        {lang === 'ar' ? 'اسم ولي الأمر (اختياري)' : 'Parent / Guardian (Optional)'}
                      </label>
                      <input
                        id="guardianName"
                        type="text"
                        value={values.guardianName}
                        onChange={(e) => setValues({ ...values, guardianName: e.target.value })}
                        placeholder={lang === 'ar' ? 'اسم ولي الأمر' : 'Parent or guardian name'}
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-[#152840] focus:border-[var(--academy-green)] focus:outline-none focus:ring-2 focus:ring-[var(--academy-green)]/20 dark:border-[#244061] dark:bg-[#0A1624] dark:text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phoneNumber"
                        className="mb-1.5 block text-sm font-semibold text-[#152840] dark:text-slate-100"
                      >
                        {lang === 'ar' ? 'رقم الهاتف / الواتساب' : 'Phone / WhatsApp'}{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <input
                        id="phoneNumber"
                        type="tel"
                        dir="ltr"
                        required
                        value={values.phoneNumber}
                        onChange={(e) => {
                          setValues({ ...values, phoneNumber: e.target.value });
                          if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: undefined });
                        }}
                        placeholder="+20 100 000 0000"
                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-[#152840] focus:outline-none focus:ring-2 dark:bg-[#0A1624] dark:text-white ${
                          lang === 'ar' ? 'text-right' : 'text-left'
                        } ${
                          errors.phoneNumber
                            ? 'border-red-500 focus:ring-red-500/25'
                            : 'border-slate-300 focus:border-[var(--academy-green)] focus:ring-[var(--academy-green)]/20 dark:border-[#244061]'
                        }`}
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phoneNumber}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dateOfBirth"
                        className="mb-1.5 block text-sm font-semibold text-[#152840] dark:text-slate-100"
                      >
                        {lang === 'ar' ? 'تاريخ الميلاد' : 'Date of Birth'}{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <input
                        id="dateOfBirth"
                        type="date"
                        required
                        max={maxDobString}
                        value={values.dateOfBirth}
                        onChange={(e) => {
                          setValues({ ...values, dateOfBirth: e.target.value });
                          if (errors.dateOfBirth) setErrors({ ...errors, dateOfBirth: undefined });
                        }}
                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-[#152840] focus:outline-none focus:ring-2 dark:bg-[#0A1624] dark:text-white ${
                          errors.dateOfBirth
                            ? 'border-red-500 focus:ring-red-500/25'
                            : 'border-slate-300 focus:border-[var(--academy-green)] focus:ring-[var(--academy-green)]/20 dark:border-[#244061]'
                        }`}
                      />
                      {errors.dateOfBirth && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.dateOfBirth}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="calculatedAge"
                        className="mb-1.5 block text-sm font-semibold text-[#152840] dark:text-slate-100"
                      >
                        {lang === 'ar' ? 'العمر (محسوب تلقائياً)' : 'Age (Auto-calculated)'}
                      </label>
                      <input
                        id="calculatedAge"
                        type="text"
                        readOnly
                        value={
                          calculatedAge !== null
                            ? lang === 'ar'
                              ? `${calculatedAge} سنة`
                              : `${calculatedAge} years`
                            : lang === 'ar'
                              ? 'اختر تاريخ الميلاد'
                              : 'Select date of birth'
                        }
                        className="w-full cursor-default rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-[#152840] tabular-nums dark:border-[#1E3552] dark:bg-[#0E1D2F] dark:text-[#B4C8D8]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="position"
                        className="mb-1.5 block text-sm font-semibold text-[#152840] dark:text-slate-100"
                      >
                        {lang === 'ar' ? 'المركز المفضل' : 'Playing Position'}{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <select
                        id="position"
                        required
                        value={values.position}
                        onChange={(e) => {
                          setValues({ ...values, position: e.target.value });
                          if (errors.position) setErrors({ ...errors, position: undefined });
                        }}
                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-[#152840] focus:outline-none focus:ring-2 dark:bg-[#0A1624] dark:text-white ${
                          errors.position
                            ? 'border-red-500 focus:ring-red-500/25'
                            : 'border-slate-300 focus:border-[var(--academy-green)] focus:ring-[var(--academy-green)]/20 dark:border-[#244061]'
                        }`}
                      >
                        <option value="">
                          {lang === 'ar' ? 'اختر المركز المفضل' : 'Select playing position'}
                        </option>
                        {POSITION_OPTIONS.map((pos) => (
                          <option key={pos.ar} value={pos.ar}>
                            {lang === 'ar' ? pos.ar : pos.en}
                          </option>
                        ))}
                      </select>
                      {errors.position && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.position}</span>
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="notes"
                        className="mb-1.5 block text-sm font-semibold text-[#152840] dark:text-slate-100"
                      >
                        {lang === 'ar' ? 'ملاحظات إضافية (اختياري)' : 'Additional Notes (Optional)'}
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        value={values.notes}
                        onChange={(e) => setValues({ ...values, notes: e.target.value })}
                        placeholder={
                          lang === 'ar'
                            ? 'القدم المفضلة، خبرة سابقة، أو أي ملاحظات إضافية'
                            : 'Preferred foot, previous experience, or additional notes'
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-[#152840] focus:border-[var(--academy-green)] focus:outline-none focus:ring-2 focus:ring-[var(--academy-green)]/20 dark:border-[#244061] dark:bg-[#0A1624] dark:text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--academy-green)] px-6 py-3.5 text-base font-bold text-white transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>
                      {content.sections?.registration?.submitButtonText
                        ? getText(content.sections.registration.submitButtonText, lang)
                        : lang === 'ar'
                          ? 'إرسال طلب التسجيل عبر واتساب'
                          : 'Submit Registration via WhatsApp'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
