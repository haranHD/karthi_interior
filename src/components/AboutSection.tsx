import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { aboutPrinciples } from '../config/process';

interface AboutSectionProps {
  onConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onConsultation }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="bg-[#E8D9C5]/45 py-20 sm:py-28 lg:py-32 border-y border-[#32190F]/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Architectural Craftsmanship Photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#E8D9C5]">
                <img
                  src="/images/about-craftsmanship.jpg"
                  alt="Fine solid wood joinery and hand-finished wooden interior panelling"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Subtle Architectural Caption Frame */}
              <div className="mt-4 flex items-center justify-between text-xs tracking-[0.14em] uppercase text-[#996039]">
                <span>Woodwork &amp; Interior Craftsmanship</span>
                <span className="font-serif-accent italic normal-case text-sm text-[#32190F]">
                  Beautiful Interiors for a Better Tomorrow
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Copy & Principles */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#D5A437]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#996039]">
                About Karthi Interior
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[#32190F]">
              Where Your Vision Meets Our Craftsmanship.
            </h2>

            <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-[#242424]/85">
              At Karthi Interior, we believe every space should reflect the
              people who live in it. From customised woodwork to modern interior
              solutions, our approach brings together aesthetics, functionality
              and attention to detail to create spaces that feel truly yours.
            </p>

            {/* Four Core Principles */}
            <div className="mt-8 border-t border-[#32190F]/12 pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {aboutPrinciples.map((principle) => (
                <div
                  key={principle}
                  className="flex items-start gap-3 py-1"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#D5A437]/70 bg-[#FAF6EE] text-[#996039]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm font-medium text-[#32190F]">
                    {principle}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={onConsultation}
                className="group inline-flex items-center gap-3 bg-[#32190F] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6EE] transition-colors duration-300 hover:bg-[#996039] cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4 text-[#D5A437] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
