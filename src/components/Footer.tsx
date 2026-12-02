import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { servicesList } from '../config/services';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectService: (serviceValue: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#32190F] text-[#E8D9C5] border-t border-[#D5A437]/20">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" showTagline />
            <p className="max-w-sm text-sm leading-relaxed text-[#E8D9C5]/75">
              {siteConfig.secondaryTagline}. Thoughtfully designed interiors,
              customised woodwork and practical solutions crafted around your
              home.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.contact.social.instagram}
                aria-label="Instagram (Configure link)"
                className="flex h-9 w-9 items-center justify-center border border-[#E8D9C5]/20 text-[#E8D9C5]/80 hover:border-[#D5A437] hover:text-[#D5A437] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.social.facebook}
                aria-label="Facebook (Configure link)"
                className="flex h-9 w-9 items-center justify-center border border-[#E8D9C5]/20 text-[#E8D9C5]/80 hover:border-[#D5A437] hover:text-[#D5A437] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A437]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#E8D9C5]/80 hover:text-[#FAF6EE] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A437]">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {servicesList.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.enquiryValue)}
                    className="text-left text-[#E8D9C5]/80 hover:text-[#FAF6EE] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A437]">
              Contact Details
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#E8D9C5]/80">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D5A437] mt-0.5" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D5A437] mt-0.5" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#D5A437] mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
            {siteConfig.contact.isPlaceholder && (
              <p className="mt-4 text-[11px] text-[#E8D9C5]/55">
                Configurable placeholders shown until live business contact
                details are provided.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal & Credit Row */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E8D9C5]/12 pt-8 text-xs text-[#E8D9C5]/60">
          <p>
            © {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="tracking-wide">
            Designed &amp; Developed by{' '}
            <span className="font-semibold text-[#D5A437]">SOLVEXA</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
