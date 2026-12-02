import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Expand, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import {
  projectCategories,
  projectConcepts,
  ProjectCategory,
  ProjectConcept,
} from '../config/projects';

interface ProjectsGalleryProps {
  onEnquireConcept: (serviceValue: string) => void;
}

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  onEnquireConcept,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projectConcepts
      : projectConcepts.filter((p) => p.category === activeCategory);

  const activeItem: ProjectConcept | null =
    lightboxIndex !== null && filteredProjects[lightboxIndex]
      ? filteredProjects[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filteredProjects.length]);

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="projects" className="bg-[#FAF6EE] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header & Demo Disclaimer */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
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
                Design Inspiration &amp; Concepts
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.15] text-[#32190F]">
              Spaces That Speak for Themselves
            </h2>
          </motion.div>

          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#242424]/70 border-l-2 border-[#D5A437]/70 pl-4">
            Representative design concepts curated to illustrate our aesthetic
            direction, material palette and woodwork capabilities for this demo.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project concept categories"
          className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3 border-b border-[#32190F]/10 pb-5"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#32190F] text-[#FAF6EE]'
                    : 'bg-[#E8D9C5]/45 text-[#32190F]/80 hover:bg-[#E8D9C5] hover:text-[#32190F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry-Style Architectural Grid */}
        <motion.div
          layout
          className="mt-10 columns-1 gap-7 sm:columns-2 lg:columns-3 space-y-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.figure
                layout
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group break-inside-avoid overflow-hidden bg-[#FFFFFF] border border-[#32190F]/8"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#E8D9C5] cursor-pointer ${
                    project.aspect === 'tall'
                      ? 'aspect-[4/5]'
                      : project.aspect === 'wide'
                        ? 'aspect-[16/11]'
                        : 'aspect-[4/3]'
                  }`}
                  onClick={() => setLightboxIndex(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(index);
                    }
                  }}
                  aria-label={`Open ${project.title} in fullscreen lightbox`}
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#32190F]/0 transition-colors duration-300 group-hover:bg-[#32190F]/25" />

                  <span className="absolute top-3.5 left-3.5 bg-[#FAF6EE]/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#32190F]">
                    Design Concept
                  </span>

                  <span className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center bg-[#32190F]/85 text-[#FAF6EE] opacity-90 sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>

                <figcaption className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#996039]">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-[#32190F]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#242424]/70">
                    {project.materialFocus}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#32190F]/95 p-4 sm:p-8 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative flex w-full max-w-5xl flex-col bg-[#FAF6EE] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[#32190F]/10 px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#996039]">
                    {activeItem.category}
                  </span>
                  <span className="text-[#32190F]/25">·</span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#242424]/60">
                    Representative Concept
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#32190F]/15 text-[#32190F] hover:bg-[#E8D9C5]/60 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Image Area */}
              <div className="relative flex items-center justify-center bg-[#242424] max-h-[65vh] overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="max-h-[65vh] w-full object-contain"
                />

                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredProjects.length) %
                            filteredProjects.length
                        )
                      }
                      aria-label="Previous concept"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#FAF6EE]/90 text-[#32190F] hover:bg-[#D5A437] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % filteredProjects.length
                        )
                      }
                      aria-label="Next concept"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#FAF6EE]/90 text-[#32190F] hover:bg-[#D5A437] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-5 bg-[#FAF6EE]">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#32190F]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#242424]/75">
                    {activeItem.conceptNote} · {activeItem.materialFocus}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const serviceVal = activeItem.serviceValue;
                    setLightboxIndex(null);
                    onEnquireConcept(serviceVal);
                  }}
                  className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#32190F] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#996039] transition-colors cursor-pointer"
                >
                  <span>Enquire Similar Design</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D5A437]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
