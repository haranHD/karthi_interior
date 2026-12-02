import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { servicesList } from '../config/services';

interface ServicesSectionProps {
  onEnquireService: (serviceValue: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onEnquireService,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="bg-[#FAF6EE] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-[#D5A437]" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#996039]">
              Our Expertise
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.15] text-[#32190F]">
            Crafting Every Detail of Your Dream Space
          </h2>
        </motion.div>

        <div className="mt-8 h-[1px] w-full bg-[#32190F]/10" />

        {/* Editorial 6-Service Image Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service, index) => (
            <motion.article
              key={service.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col"
            >
              {/* Image Container with Controlled Hover Zoom */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8D9C5]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#FAF6EE]/92 px-2.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#32190F]">
                  {service.number}
                </div>
              </div>

              {/* Editorial Copy */}
              <div className="mt-5 flex flex-1 flex-col justify-between border-b border-[#32190F]/12 pb-6">
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#32190F] transition-colors group-hover:text-[#996039]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#242424]/80">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.enquiryValue)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#32190F] transition-colors hover:text-[#996039] cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D5A437] transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
