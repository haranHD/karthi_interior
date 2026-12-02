import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface FinalCtaProps {
  onDiscussProject: () => void;
  onGetQuote: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({
  onDiscussProject,
  onGetQuote,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#32190F] py-24 sm:py-32">
      {/* Background Photograph with Deep Espresso Brown Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/cta-interior.jpg"
          alt="Warm luxury dining and living interior with coffered wood ceiling"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(50, 25, 15, 0.9) 0%, rgba(50, 25, 15, 0.78) 55%, rgba(50, 25, 15, 0.72) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.26em] text-[#D5A437]">
            Begin Your Transformation
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-medium leading-[1.12] text-[#FAF6EE]">
            Your Dream Space Starts Here.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#E8D9C5]/90 font-light">
            Let us bring your ideas to life with thoughtful designs and
            exceptional craftsmanship.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <button
              type="button"
              onClick={onDiscussProject}
              className="group inline-flex items-center justify-center gap-3 bg-[#D5A437] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#32190F] transition-colors duration-300 hover:bg-[#FAF6EE] cursor-pointer"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={onGetQuote}
              className="inline-flex items-center justify-center border border-[#FAF6EE]/55 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6EE] transition-colors duration-300 hover:border-[#D5A437] hover:bg-[#32190F]/70 cursor-pointer"
            >
              <span>Get a Quote</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
