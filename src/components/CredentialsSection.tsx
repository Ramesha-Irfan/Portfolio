import { motion, useReducedMotion } from 'motion/react';
import { Award, BadgeCheck } from 'lucide-react';
import { AWARDS, CERTIFICATIONS } from '../data/portfolioData';
import { LUXURY_EASE, MaskLineReveal } from './motion/MotionPrimitives';

export function CredentialsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="credentials"
      className="relative overflow-hidden bg-[#F8F4EC] py-14 sm:py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header (Light Section = Dark Typography) */}
        <div className="border-b border-[#E9D7B8] pb-8">
          <MaskLineReveal delay={0.06}>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#10243F] sm:text-3xl lg:text-4xl">
              Milestones Along the Way.
            </h2>
          </MaskLineReveal>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#0D203B] sm:text-base">
            Recognition and learning experiences that reflect my commitment to growth.
          </p>
        </div>

        {/* Asymmetric 12-Col Dark Cards on Light Section */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {AWARDS.map((award) => (
            <motion.article
              key={award.title}
              initial={
                prefersReduced ? false : { opacity: 0, y: 20, scale: 0.985 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="group flex flex-col justify-between rounded-xl border border-[#C5A568]/45 bg-[#10243F] p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D547]/70 hover:shadow-xl sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 border-b border-[#C5A568]/25 pb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5D547]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>Achievement</span>
                  </span>
                  <span className="text-xs font-medium text-[#E9D7B8]">
                    Project · {award.project}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-[#F8F4EC] sm:text-[1.75rem]">
                  {award.title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E9D7B8] sm:text-base">
                  {award.description}
                </p>
              </div>
            </motion.article>
          ))}

          {CERTIFICATIONS.map((cert) => (
            <motion.article
              key={cert.title}
              initial={
                prefersReduced ? false : { opacity: 0, y: 20, scale: 0.985 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
              className="group flex flex-col justify-between rounded-xl border border-[#E9D7B8]/30 bg-[#171717] p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D547]/70 hover:shadow-xl sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 border-b border-[#C5A568]/25 pb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5D547]">
                    <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Certification</span>
                  </span>
                  <span className="font-mono text-xs font-medium text-[#C5A568] tabular-nums">
                    {cert.period}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-[#F8F4EC]">
                  {cert.title}
                </h3>

                <p className="mt-1 text-sm font-semibold text-[#F5D547]">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#E9D7B8]">
                  {cert.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
