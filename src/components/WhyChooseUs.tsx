import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Compass,
  Layers,
  Sparkles,
  LayoutGrid,
  HeartHandshake,
} from 'lucide-react';
import { whyChooseUsItems, WhyChooseUsItem } from '../config/process';

const iconMap: Record<WhyChooseUsItem['iconName'], React.ReactNode> = {
  compass: <Compass className="h-5 w-5" strokeWidth={1.5} />,
  layers: <Layers className="h-5 w-5" strokeWidth={1.5} />,
  sparkles: <Sparkles className="h-5 w-5" strokeWidth={1.5} />,
  layout: <LayoutGrid className="h-5 w-5" strokeWidth={1.5} />,
  heartHandshake: <HeartHandshake className="h-5 w-5" strokeWidth={1.5} />,
};

export const WhyChooseUs: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#E8D9C5]/50 py-20 sm:py-28 border-b border-[#32190F]/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Editorial Intro */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#D5A437]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#996039]">
                Why Choose Us
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.18] text-[#32190F]">
              Built on Integrity, Detail &amp; Practical Elegance.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#242424]/80">
              We focus on honest materials, thoughtful proportions and
              dependable execution so every room feels cohesive and enduring.
            </p>
          </motion.div>

          {/* Right Five Pillars */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUsItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReducedMotion ? 0 : idx * 0.07,
                }}
                className={`border border-[#32190F]/10 bg-[#FAF6EE] p-6 sm:p-7 ${
                  idx === whyChooseUsItems.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D5A437]/70 bg-[#FAF6EE] text-[#996039]">
                    {iconMap[item.iconName]}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[#32190F]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#242424]/80">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
