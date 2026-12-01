import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { Language } from '../types/siteContent';

interface FloatingWhatsAppButtonProps {
  whatsappNumber: string;
  lang: Language;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  whatsappNumber,
  lang,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === 'ar' ? 'تواصل مباشر عبر واتساب' : 'Chat on WhatsApp'}
      className="fixed bottom-4 start-4 z-40 inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--academy-green)] px-4 text-xs font-bold text-white shadow-lg transition-transform duration-200 active:scale-95 md:hidden"
    >
      <MessageCircle className="h-4.5 w-4.5" />
      <span>{lang === 'ar' ? 'تواصل واتساب' : 'WhatsApp'}</span>
    </a>
  );
};
