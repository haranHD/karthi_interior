import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';

interface HeroProps {
  onExploreWork: () => void;
  onGetQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onGetQuote }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], ['0%', prefersReducedMotion ? '0%' : '14%']);

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] lg:min-h-screen w-full items-center overflow-hidden bg-[#32190F]"
    >
      {/* Background Architectural Photograph with Subtle Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-12 -bottom-12"
      >
        <img
          src="/images/hero-living.jpg"
          alt="Luxury contemporary living room with wooden wall panelling, warm lighting and beige furniture"
          className="h-full w-full object-cover object-center"
        />
        {/* Warm Architectural Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(50, 25, 15, 0.86) 0%, rgba(50, 25, 15, 0.64) 48%, rgba(50, 25, 15, 0.34) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              'linear-gradient(to top, rgba(50, 25, 15, 0.72), transparent)',
          }}
        />
      </motion.div>

      {/* Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-[1px] w-8 bg-[#D5A437]" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#D5A437]">
              Crafted with Passion. Designed for Life.
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium leading-[1.08] tracking-[-0.01em] text-[#FAF6EE]"
          >
            Beautiful Spaces.
            <br />
            <span className="font-serif-accent italic font-normal text-[#E8D9C5]">
              Timeless Craftsmanship.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#E8D9C5]/90 font-light"
          >
            Transform your home with thoughtfully designed interiors, exceptional
            woodwork and personalised solutions crafted around your lifestyle.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex items-center justify-center gap-3 bg-[#D5A437] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#32190F] transition-all duration-300 hover:bg-[#FAF6EE] cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onGetQuote}
              className="inline-flex items-center justify-center gap-2 border border-[#FAF6EE]/55 bg-[#32190F]/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6EE] backdrop-blur-xs transition-all duration-300 hover:border-[#D5A437] hover:bg-[#32190F]/70 cursor-pointer"
            >
              <span>Get a Free Quote</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#services"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        aria-label="Scroll to services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#E8D9C5]/75 hover:text-[#D5A437] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.26em]">Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
};
