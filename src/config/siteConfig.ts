export interface NavItem {
  label: string;
  href: string;
}

export interface ContactConfig {
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  address: string;
  whatsappNumber: string; // Set to a valid E.164 digits-only number (e.g., "919876543210") when live
  businessHours: string;
  social: {
    instagram: string;
    facebook: string;
    pinterest: string;
  };
  isPlaceholder: boolean;
}

export const siteConfig = {
  brandName: 'Karthi Interior',
  primaryTagline: 'Your Dream Space, Our Work',
  secondaryTagline: 'Beautiful Interiors for a Better Tomorrow',
  industry: 'Interior Design, Woodwork and Interior Solutions',
  navItems: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Our Projects', href: '#projects' },
    { label: 'Contact', href: '#enquiry' },
  ] as NavItem[],
  contact: {
    phoneDisplay: '+91 00000 00000 (Configure Phone)',
    phoneHref: '',
    email: 'contact@karthiinterior.example',
    address: 'Studio & Workshop Address — To Be Updated',
    whatsappNumber: '', // Intentionally empty until a valid business number is configured
    businessHours: 'Mon – Sat · 9:30 AM – 7:00 PM (Placeholder)',
    social: {
      instagram: '#enquiry',
      facebook: '#enquiry',
      pinterest: '#enquiry',
    },
    isPlaceholder: true,
  } as ContactConfig,
};

export function hasValidWhatsApp(): boolean {
  const cleaned = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return cleaned.length >= 10 && !/^0+$/.test(cleaned);
}
