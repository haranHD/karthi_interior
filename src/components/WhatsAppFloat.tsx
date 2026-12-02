import React from 'react';
import { MessageCircle } from 'lucide-react';
import { hasValidWhatsApp, siteConfig } from '../config/siteConfig';

export const WhatsAppFloat: React.FC = () => {
  if (!hasValidWhatsApp()) {
    return null;
  }

  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const href = `https://wa.me/${number}?text=${encodeURIComponent(
    `Hello ${siteConfig.brandName}, I would like to enquire about interior design and woodwork.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#32190F] border border-[#D5A437] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] shadow-xl hover:bg-[#996039] transition-colors"
    >
      <MessageCircle className="h-4 w-4 text-[#D5A437]" />
      <span>WhatsApp</span>
    </a>
  );
};
