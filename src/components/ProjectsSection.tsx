import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Award, RotateCcw, RotateCw, X } from 'lucide-react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectPreviewGraphic } from './ProjectPreviewGraphic';
import {
  LUXURY_EASE,
  MagneticWrapper,
  MaskLineReveal,
  Tilt3DWrapper,
} from './motion/MotionPrimitives';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Full-Stack',
  'Web & Mobile',
  'Data Analytics',
  'C++ Systems',
];

interface ProjectCardProps {
  project: ProjectItem;
  idx: number;
  activeCategory: ProjectCategory;
  isFlipped: boolean;
  onToggleFlip: (id: string) => void;
  onSelect: (project: ProjectItem) => void;
  variant: 'row2' | 'row3' | 'row4';
}

function ProjectCard({
  project,
  idx,
  activeCategory,
  isFlipped,
  onToggleFlip,
  onSelect,
  variant,
}: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const staggerDelay = (idx % 4) * 0.06;
  const cardDuration = 0.54 + (idx % 3) * 0.04;

  const isRow2 = variant === 'row2';
  const isRow4 = variant === 'row4';

  return (
    <motion.div
      key={`${activeCategory}-${project.id}`}
      initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: cardDuration,
        delay: staggerDelay,
        ease: LUXURY_EASE,
      }}
      data-cursor="card"
      className="group/tilt flip-perspective h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
    >
      <Tilt3DWrapper
        disabled={isFlipped}
        maxTilt={isRow2 ? 2.6 : 3.2}
        className="h-full"
      >
        <article
          className={`flip-card-inner h-full ${isFlipped ? 'is-flipped' : ''}`}
        >
          {/* Front Side (Light Card on Dark Canvas with Project Preview Image) */}
          <div
            aria-hidden={isFlipped}
            className={`flip-card-face flip-card-front group relative flex flex-col overflow-hidden rounded-xl border shadow-md transition-all duration-300 hover:border-[#F5D547] hover:shadow-2xl ${
              isRow2
                ? 'border-[#C5A568]/70 bg-[#FFFDF7]'
                : 'border-[#C5A568]/55 bg-[#F8F4EC]'
            } ${isFlipped ? 'pointer-events-none' : ''}`}
          >
            <button
              type="button"
              onClick={() => onToggleFlip(project.id)}
              title="Flip for details"
              aria-pressed={isFlipped}
              aria-label={`Flip ${project.title} card for project details`}
              tabIndex={isFlipped ? -1 : undefined}
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#C5A568]/60 bg-[#10243F] text-[#F5D547] shadow-md transition-all duration-150 hover:scale-110 hover:bg-[#F5D547] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
            </button>

            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { clipPath: 'inset(12% 0% 0% 0%)', scale: 1.05 }
              }
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.74,
                delay: staggerDelay * 0.65,
                ease: LUXURY_EASE,
              }}
              className="overflow-hidden border-b border-[#E9D7B8]"
            >
              <ProjectPreviewGraphic
                visualType={project.visualType}
                title={project.title}
                tall={isRow2}
              />
            </motion.div>

            <div
              className={`flex flex-1 flex-col justify-between ${
                isRow2 ? 'p-6' : isRow4 ? 'p-4 sm:p-5' : 'p-5'
              }`}
            >
              <div>
                <p className="text-xs font-semibold text-[#6D6A63]">
                  {project.category} · {project.categoryContext}
                </p>

                <h3
                  className={`mt-2 font-serif font-semibold tracking-tight text-[#10243F] transition-colors group-hover:text-[#0D203B] ${
                    isRow2
                      ? 'text-xl sm:text-2xl'
                      : isRow4
                        ? 'text-base sm:text-lg leading-snug'
                        : 'text-lg sm:text-xl'
                  }`}
                >
                  {project.title}
                </h3>

                <p
                  className={`mt-2 leading-relaxed text-[#6D6A63] ${
                    isRow4 ? 'text-xs sm:text-sm' : 'text-sm'
                  }`}
                >
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E9D7B8] pt-3.5">
                <span className="truncate text-xs font-semibold text-[#0D203B]">
                  {project.technologies.join(' · ')}
                </span>

                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  tabIndex={isFlipped ? -1 : undefined}
                  aria-label={`View details for ${project.title}`}
                  className="inline-flex min-h-[40px] sm:min-h-0 items-center gap-1 text-xs font-bold text-[#10243F] transition-colors hover:text-[#C5A568] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
                >
                  <span>View Details</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Back Side (Alternate Light Card #FFFDF7) */}
          <div
            aria-hidden={!isFlipped}
            className={`flip-card-face flip-card-back relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#C5A568] bg-[#FFFDF7] p-5 text-[#10243F] shadow-2xl sm:p-6 ${
              !isFlipped ? 'pointer-events-none' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => onToggleFlip(project.id)}
              title="Flip back to preview"
              aria-pressed={isFlipped}
              aria-label={`Flip ${project.title} card back to front`}
              tabIndex={!isFlipped ? -1 : undefined}
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#C5A568]/60 bg-[#10243F] text-[#F5D547] shadow-md transition-all duration-150 hover:scale-110 hover:bg-[#F5D547] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="pr-10">
              <p className="text-xs font-semibold text-[#6D6A63]">
                {project.category} · {project.categoryContext}
              </p>

              <h3 className="mt-2 font-serif text-xl font-semibold tracking-tight text-[#10243F]">
                {project.title}
              </h3>

              {project.awardNote && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#10243F]">
                  <Award className="h-3.5 w-3.5 text-[#C5A568]" aria-hidden="true" />
                  <span>{project.awardNote}</span>
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[#6D6A63]">
                {project.summary}
              </p>

              <div className="mt-4 border-t border-[#E9D7B8] pt-3.5">
                <p className="text-xs font-semibold text-[#6D6A63]">
                  Built With
                </p>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#0D203B]">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E9D7B8] pt-3.5">
              <button
                type="button"
                onClick={() => onSelect(project)}
                tabIndex={!isFlipped ? -1 : undefined}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#10243F] px-3.5 py-2 text-xs font-bold text-[#FFFDF7] transition-colors hover:bg-[#F5D547] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
              >
                <span>View Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onToggleFlip(project.id)}
                tabIndex={!isFlipped ? -1 : undefined}
                className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-1.5 text-xs font-semibold text-[#6D6A63] transition-colors hover:text-[#10243F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
              >
                <span>Flip Back</span>
              </button>
            </div>
          </div>
        </article>
      </Tilt3DWrapper>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    setFlippedCards({});
  };

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const featuredProject = PROJECTS.find((p) => p.featured);
  const nonFeaturedFiltered =
    activeCategory === 'All'
      ? PROJECTS.filter((p) => !p.featured)
      : PROJECTS.filter((p) => p.category === activeCategory && !p.featured);

  const showRow1Spotlight =
    Boolean(featuredProject) &&
    (activeCategory === 'All' || activeCategory === 'AI & Full-Stack');

  const isFeaturedFlipped = featuredProject
    ? Boolean(flippedCards[featuredProject.id])
    : false;

  // 1 - 2 - 3 - 4 card progression in All view (1 + 2 + 3 + 4 = 10 total cards)
  const row2Cards =
    activeCategory === 'All' ? nonFeaturedFiltered.slice(0, 2) : [];
  const row3Cards =
    activeCategory === 'All' ? nonFeaturedFiltered.slice(2, 5) : [];
  const row4Cards =
    activeCategory === 'All' ? nonFeaturedFiltered.slice(5, 9) : [];
  const filteredOnlyCards =
    activeCategory === 'All' ? [] : nonFeaturedFiltered;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#171717] py-14 sm:py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Single-Row Category Filter Tabs */}
        <div className="flex flex-col gap-6 border-b border-[#C5A568]/35 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <MaskLineReveal delay={0.06}>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#F8F4EC] sm:text-3xl lg:text-4xl">
                Selected Work.
              </h2>
            </MaskLineReveal>
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#E9D7B8] sm:text-base">
              A collection of ideas, experiments and applications built through practical problem-solving.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#C5A568]/40 bg-[#10243F] p-1 lg:flex-nowrap lg:shrink-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D547] ${
                    isActive
                      ? 'bg-[#F8F4EC] text-[#10243F] shadow-sm hover:bg-[#F5D547] hover:text-[#171717]'
                      : 'text-[#E9D7B8] hover:text-[#FFFDF7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 1 (1 Card): Flagship Spotlight — AI Cure Cue with Project Preview Picture */}
        {showRow1Spotlight && featuredProject && (
          <motion.div
            initial={
              prefersReduced ? false : { opacity: 0, y: 24, scale: 0.985 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.68, ease: LUXURY_EASE }}
            data-cursor="card"
            className="mt-10 group/tilt flip-perspective transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
          >
            <Tilt3DWrapper disabled={isFeaturedFlipped} maxTilt={2}>
              <article
                className={`flip-card-inner ${
                  isFeaturedFlipped ? 'is-flipped' : ''
                }`}
              >
                {/* Front Side */}
                <div
                  aria-hidden={isFeaturedFlipped}
                  className={`group flip-card-face flip-card-front relative overflow-hidden rounded-xl border border-[#C5A568]/65 bg-[#F8F4EC] shadow-lg transition-all duration-300 hover:border-[#F5D547] hover:shadow-2xl ${
                    isFeaturedFlipped ? 'pointer-events-none' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFlip(featuredProject.id)}
                    title="Flip for details"
                    aria-pressed={isFeaturedFlipped}
                    aria-label={`Flip ${featuredProject.title} card for project details`}
                    tabIndex={isFeaturedFlipped ? -1 : undefined}
                    className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#C5A568]/60 bg-[#10243F] text-[#F5D547] shadow-md transition-all duration-150 hover:scale-110 hover:bg-[#F5D547] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
                  >
                    <RotateCw className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    <motion.div
                      initial={
                        prefersReduced
                          ? false
                          : { clipPath: 'inset(10% 0% 0% 0%)', scale: 1.05 }
                      }
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.8, ease: LUXURY_EASE }}
                      className="overflow-hidden border-b border-[#E9D7B8] lg:col-span-5 lg:border-b-0 lg:border-r"
                    >
                      <ProjectPreviewGraphic
                        visualType={featuredProject.visualType}
                        title={featuredProject.title}
                        large
                      />
                    </motion.div>

                    <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7 lg:pr-16">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6D6A63]">
                          <span>{featuredProject.categoryContext}</span>
                          <span aria-hidden="true" className="text-[#C5A568]">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#10243F]">
                            <Award
                              className="h-3.5 w-3.5 text-[#C5A568]"
                              aria-hidden="true"
                            />
                            {featuredProject.awardNote}
                          </span>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-[#10243F] transition-colors duration-200 group-hover:text-[#0D203B] sm:text-3xl">
                          {featuredProject.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[#6D6A63] sm:text-base">
                          {featuredProject.summary}
                        </p>

                        <div className="mt-5 border-t border-[#E9D7B8] pt-4 text-xs font-semibold text-[#0D203B]">
                          {featuredProject.technologies.join(' · ')}
                        </div>
                      </div>

                      <div className="mt-6">
                        <MagneticWrapper strength={0.16}>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(featuredProject)}
                            tabIndex={isFeaturedFlipped ? -1 : undefined}
                            className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#10243F] px-4 py-2 text-xs font-bold text-[#FFFDF7] transition-all duration-200 hover:bg-[#F5D547] hover:text-[#171717] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
                          >
                            <span>View Project Details</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </MagneticWrapper>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Side */}
                <div
                  aria-hidden={!isFeaturedFlipped}
                  className={`flip-card-face flip-card-back relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#C5A568] bg-[#FFFDF7] p-6 text-[#10243F] shadow-2xl sm:p-8 ${
                    !isFeaturedFlipped ? 'pointer-events-none' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFlip(featuredProject.id)}
                    title="Flip back to preview"
                    aria-pressed={isFeaturedFlipped}
                    aria-label={`Flip ${featuredProject.title} card back to front`}
                    tabIndex={!isFeaturedFlipped ? -1 : undefined}
                    className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#C5A568]/60 bg-[#10243F] text-[#F5D547] shadow-md transition-all duration-150 hover:scale-110 hover:bg-[#F5D547] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="pr-12">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6D6A63]">
                      <span>{featuredProject.category}</span>
                      <span aria-hidden="true" className="text-[#C5A568]">
                        ·
                      </span>
                      <span className="text-[#0D203B]">
                        {featuredProject.categoryContext}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#10243F] sm:text-3xl">
                      {featuredProject.title}
                    </h3>

                    {featuredProject.awardNote && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#10243F]">
                        <Award
                          className="h-4 w-4 text-[#C5A568]"
                          aria-hidden="true"
                        />
                        <span>{featuredProject.awardNote}</span>
                      </p>
                    )}

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#6D6A63] sm:text-base">
                      {featuredProject.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-5 border-t border-[#E9D7B8] pt-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#6D6A63]">
                        Technologies Used
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#10243F]">
                        {featuredProject.technologies.join(' · ')}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(featuredProject)}
                      tabIndex={!isFeaturedFlipped ? -1 : undefined}
                      className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md bg-[#10243F] px-4 py-2 text-xs font-bold text-[#FFFDF7] transition-colors hover:bg-[#F5D547] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Tilt3DWrapper>
          </motion.div>
        )}

        {/* Row 2 (2 Cards) */}
        {row2Cards.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {row2Cards.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                activeCategory={activeCategory}
                isFlipped={Boolean(flippedCards[project.id])}
                onToggleFlip={toggleFlip}
                onSelect={setSelectedProject}
                variant="row2"
              />
            ))}
          </div>
        )}

        {/* Row 3 (3 Cards) */}
        {row3Cards.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {row3Cards.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                activeCategory={activeCategory}
                isFlipped={Boolean(flippedCards[project.id])}
                onToggleFlip={toggleFlip}
                onSelect={setSelectedProject}
                variant="row3"
              />
            ))}
          </div>
        )}

        {/* Row 4 (Last 4 Cards) */}
        {row4Cards.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {row4Cards.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                activeCategory={activeCategory}
                isFlipped={Boolean(flippedCards[project.id])}
                onToggleFlip={toggleFlip}
                onSelect={setSelectedProject}
                variant="row4"
              />
            ))}
          </div>
        )}

        {/* Filtered Category View */}
        {filteredOnlyCards.length > 0 && (
          <div
            className={`mt-6 grid grid-cols-1 gap-6 ${
              filteredOnlyCards.length === 1
                ? 'md:grid-cols-1'
                : filteredOnlyCards.length === 2
                  ? 'md:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredOnlyCards.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                activeCategory={activeCategory}
                isFlipped={Boolean(flippedCards[project.id])}
                onToggleFlip={toggleFlip}
                onSelect={setSelectedProject}
                variant={filteredOnlyCards.length <= 2 ? 'row2' : 'row3'}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Inspection Modal with Project Preview Picture */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/85 p-3 backdrop-blur-sm sm:p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#C5A568] bg-[#FFFDF7] text-[#10243F] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#C5A568]/30 bg-[#10243F] px-5 py-3.5 sm:px-6 sm:py-4">
                <p className="text-xs font-semibold tracking-wide text-[#E9D7B8]">
                  {selectedProject.category} · {selectedProject.categoryContext}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-[#C5A568]/40 text-[#F8F4EC] hover:border-[#F5D547] hover:bg-[#F5D547] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D547]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ProjectPreviewGraphic
                visualType={selectedProject.visualType}
                title={selectedProject.title}
                tall
              />

              <div className="p-5 sm:p-8">
                <h3
                  id="project-modal-title"
                  className="font-serif text-2xl font-semibold text-[#10243F]"
                >
                  {selectedProject.title}
                </h3>

                {selectedProject.awardNote && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#10243F]">
                    <Award
                      className="h-4 w-4 text-[#C5A568]"
                      aria-hidden="true"
                    />
                    <span>{selectedProject.awardNote}</span>
                  </p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#6D6A63] sm:text-base">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 border-t border-[#E9D7B8] pt-4">
                  <p className="text-xs font-semibold text-[#6D6A63]">
                    Technologies Used
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#0D203B]">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
