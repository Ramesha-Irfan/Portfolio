import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { EDUCATION, WORK_EXPERIENCE } from '../data/portfolioData';
import { LUXURY_EASE, MaskLineReveal } from './motion/MotionPrimitives';
import { SectionSeparator } from './SectionSeparator';

export function ExperienceEducationSection() {
  const experienceRef = useRef<HTMLElement>(null);
  const educationRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: expProgress } = useScroll({
    target: experienceRef,
    offset: ['start 85%', 'end 65%'],
  });
  const { scrollYProgress: eduProgress } = useScroll({
    target: educationRef,
    offset: ['start 85%', 'end 65%'],
  });

  const expLineScaleY = useTransform(expProgress, [0, 1], [0, 1]);
  const eduLineScaleY = useTransform(eduProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* Work Experience — LIGHT SECTION (#FFFDF7 bg, #10243F Headings, Dark Cards) */}
      <section
        ref={experienceRef}
        id="experience"
        className="relative overflow-x-clip bg-[#FFFDF7] py-14 sm:py-20 lg:py-28"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Sticky Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <MaskLineReveal delay={0.06}>
                <h2 className="font-serif text-2xl font-semibold leading-[1.14] tracking-tight text-[#10243F] sm:text-3xl lg:text-4xl">
                  Where I&apos;ve Made an Impact.
                </h2>
              </MaskLineReveal>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#0D203B] sm:text-base">
                My professional journey through hands-on development and real-world collaboration.
              </p>
              <div className="mt-7 h-px w-24 bg-gradient-to-r from-[#10243F] via-[#C5A568] to-transparent" />
            </div>

            {/* Refined Vertical Timeline */}
            <div className="lg:col-span-7">
              <div className="relative space-y-6 pl-6 sm:space-y-7 sm:pl-7">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-px bg-[#E9D7B8]"
                />
                <motion.div
                  aria-hidden="true"
                  style={prefersReduced ? undefined : { scaleY: expLineScaleY }}
                  className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-[#10243F] via-[#C5A568] to-[#F5D547]"
                />

                {WORK_EXPERIENCE.map((item, idx) => (
                  <motion.article
                    key={`${item.company}-${item.role}`}
                    initial={
                      prefersReduced ? false : { opacity: 0, x: -12, y: 12 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.08 + idx * 0.1,
                      ease: LUXURY_EASE,
                    }}
                    className={`relative rounded-xl border p-5 shadow-md transition-all duration-200 hover:border-[#F5D547]/70 hover:shadow-xl sm:p-8 ${
                      item.isCurrent
                        ? 'border-[#C5A568]/50 bg-[#10243F]'
                        : 'border-[#E9D7B8]/35 bg-[#171717]'
                    }`}
                  >
                    {/* Architectural Diamond Node on Timeline */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] sm:-left-[33px] top-7 sm:top-8 h-3 w-3 rotate-45 ring-4 ring-[#FFFDF7] ${
                        item.isCurrent ? 'bg-[#F5D547]' : 'bg-[#10243F]'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs font-semibold text-[#F5D547] tabular-nums">
                        {item.period}
                      </p>
                      {item.isCurrent && (
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F5D547]">
                          Present
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#F8F4EC] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#C5A568]">
                      {item.company}
                    </p>

                    {item.employmentMeta && (
                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#C5A568]/25 pt-4 text-xs font-medium text-[#E9D7B8] sm:text-sm">
                        <span>{item.employmentMeta}</span>
                      </div>
                    )}

                    {item.details && (
                      <p className="mt-4 border-t border-[#C5A568]/20 pt-4 text-sm leading-relaxed text-[#E9D7B8] sm:text-base">
                        {item.details}
                      </p>
                    )}

                    {item.highlights && item.highlights.length > 0 && (
                      <div className="mt-5 border-t border-[#C5A568]/25 pt-5">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5A568]">
                          Key Contributions &amp; Areas
                        </p>
                        <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                          {item.highlights.map((highlight) => (
                            <li
                              key={highlight.area}
                              className="border-t border-[#C5A568]/20 pt-3.5"
                            >
                              <div className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5D547]"
                                />
                                <p className="text-sm font-semibold leading-snug text-[#F8F4EC]">
                                  {highlight.area}
                                </p>
                              </div>
                              <p className="mt-1.5 pl-4 text-sm leading-relaxed text-[#E9D7B8]/90">
                                {highlight.description}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionSeparator
        topBg="#FFFDF7"
        bottomBg="#171717"
        label="Education"
      />

      {/* Education — DARK SECTION (#171717 bg, #F8F4EC Headings, Light Card #F8F4EC) */}
      <section
        ref={educationRef}
        id="education"
        className="relative overflow-x-clip bg-[#171717] py-14 sm:py-20 lg:py-28"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Sticky Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <MaskLineReveal delay={0.06}>
                <h2 className="font-serif text-2xl font-semibold leading-[1.14] tracking-tight text-[#F8F4EC] sm:text-3xl lg:text-4xl">
                  Academic Foundation.
                </h2>
              </MaskLineReveal>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E9D7B8] sm:text-base">
                The knowledge and learning that shape my engineering perspective.
              </p>
              <div className="mt-7 h-px w-24 bg-gradient-to-r from-[#F5D547] via-[#C5A568] to-transparent" />
            </div>

            {/* Polished Academic Monograph Card */}
            <div className="lg:col-span-7">
              <div className="relative space-y-6 pl-6 sm:space-y-8 sm:pl-7">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-px bg-[#C5A568]/30"
                />
                <motion.div
                  aria-hidden="true"
                  style={prefersReduced ? undefined : { scaleY: eduLineScaleY }}
                  className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-[#F5D547] to-[#C5A568]"
                />

                {EDUCATION.map((edu, idx) => (
                  <motion.article
                    key={edu.degree}
                    initial={
                      prefersReduced ? false : { opacity: 0, x: -12, y: 12 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.08 + idx * 0.1,
                      ease: LUXURY_EASE,
                    }}
                    className="relative rounded-xl border border-[#C5A568]/60 bg-[#F8F4EC] p-5 shadow-md transition-all duration-200 hover:border-[#F5D547] hover:bg-[#FFFDF7] hover:shadow-xl sm:p-8"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[30px] sm:-left-[33px] top-7 sm:top-8 h-3 w-3 rotate-45 bg-[#F5D547] ring-4 ring-[#171717]"
                    />

                    <p className="font-mono text-xs font-semibold text-[#6D6A63] tabular-nums">
                      {edu.period}
                    </p>
                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#10243F] sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#0D203B]">
                      {edu.institution}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E9D7B8] pt-4 text-xs font-semibold text-[#10243F]">
                      <span className="font-mono tabular-nums">{edu.cgpa}</span>
                      <span className="text-[#6D6A63]">
                        4-Year Bachelor&apos;s Degree
                      </span>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
