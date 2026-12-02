import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onGetQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onGetQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#32190F]/10 py-3.5 shadow-[0_4px_24px_rgba(50,25,15,0.06)]'
            : 'bg-gradient-to-b from-[#32190F]/65 via-[#32190F]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            aria-label="Karthi Interior Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5A437]"
          >
            <BrandLogo variant={isScrolled ? 'dark' : 'light'} />
          </a>

          {/* Centre: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`group relative py-1 text-sm font-medium tracking-[0.06em] transition-colors duration-300 ${
                  isScrolled
                    ? 'text-[#242424] hover:text-[#32190F]'
                    : 'text-[#FAF6EE]/90 hover:text-[#FFFFFF]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                    isScrolled ? 'bg-[#996039]' : 'bg-[#D5A437]'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Right: CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onGetQuote}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer ${
                isScrolled
                  ? 'bg-[#32190F] text-[#FAF6EE] hover:bg-[#996039]'
                  : 'border border-[#D5A437]/80 bg-[#32190F]/45 text-[#FAF6EE] hover:bg-[#D5A437] hover:text-[#32190F]'
              }`}
            >
              <span>Get a Free Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex lg:hidden h-10 w-10 items-center justify-center border transition-colors ${
                isScrolled
                  ? 'border-[#32190F]/20 text-[#32190F] hover:bg-[#E8D9C5]/60'
                  : 'border-[#FAF6EE]/30 text-[#FAF6EE] hover:bg-[#FAF6EE]/10'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#32190F]/60 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#FAF6EE] text-[#32190F] shadow-2xl flex flex-col justify-between p-7"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#32190F]/10 pb-5">
                  <BrandLogo variant="dark" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#32190F]/15 text-[#32190F] hover:bg-[#E8D9C5]/50 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-1">
                  {siteConfig.navItems.map((item, idx) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * idx + 0.1 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="flex items-center justify-between border-b border-[#32190F]/8 py-4 font-display text-2xl text-[#32190F] hover:text-[#996039] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#D5A437]" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="border-t border-[#32190F]/10 pt-6 space-y-4">
                <p className="font-serif-accent italic text-lg text-[#996039]">
                  {siteConfig.primaryTagline}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onGetQuote();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#32190F] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6EE] hover:bg-[#996039] transition-colors"
                >
                  <span>Get a Free Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
