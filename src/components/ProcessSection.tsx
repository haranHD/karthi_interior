import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { processSteps } from '../config/process';

export const ProcessSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="bg-[#32190F] text-[#FAF6EE] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-[#D5A437]" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D5A437]">
              Our Process
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.15] text-[#FAF6EE]">
            From Your Vision to Your Space
          </h2>
        </motion.div>

        {/* Four-Step Editorial Grid with Connecting Lines */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0 : idx * 0.1,
              }}
              className="relative flex flex-col"
            >
              {/* Numeral + Connecting Line */}
              <div className="flex items-center gap-4">
                <span className="font-serif-accent text-5xl sm:text-6xl font-normal leading-none text-[#D5A437]">
                  {item.step}
                </span>
                <span className="h-[1px] flex-1 bg-[#E8D9C5]/25" />
              </div>

              <h3 className="mt-6 font-display text-2xl font-medium text-[#FAF6EE]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#E8D9C5]/80 font-light">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
