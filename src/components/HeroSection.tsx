import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Linkedin,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import {
  buildPortfolioMailtoHref,
  PORTFOLIO_PROFILE,
} from '../data/portfolioData';
import {
  LUXURY_EASE,
  MagneticWrapper,
  MaskLineReveal,
  ScrollReveal,
} from './motion/MotionPrimitives';

const HERO_ANCHORS = [
  {
    label: 'Current Role',
    value: 'Full Stack Engineer',
    detail: 'Revive Medical Technologies Inc.',
  },
  {
    label: 'Education',
    value: 'Foundation University',
    detail: 'BS Information Engineering Technology · 2023–2027',
  },
  {
    label: 'What I Build',
    value: 'Web, Mobile & AI',
    detail: 'Websites, phone apps, and smart AI tools',
  },
  {
    label: 'Recognition',
    value: '1st Position · Open House',
    detail: 'Final Year Project: AI Cure Cue',
  },
];

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const dotGridY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const auraY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-[#FFFDF7]"
    >
      {/* Subtle Bright Yellow & Soft Beige Ambient Glows */}
      {!prefersReduced && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ y: auraY }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.22, 0.36, 0.22] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-24 top-4 h-[24rem] w-[24rem] rounded-full bg-[#F5D547]/35 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            style={{ y: dotGridY }}
            animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute right-6 top-10 h-80 w-80 rounded-full bg-[#E9D7B8]/60 blur-3xl"
          />
        </>
      )}

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Display Typography (Dark Navy on Off-White) */}
          <div className="lg:col-span-7">
            <MaskLineReveal immediate delay={0.04}>
              <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#0D203B]">
                <span aria-hidden="true" className="h-px w-8 bg-[#C5A568]" />
                <span className="font-serif italic text-base text-[#10243F]">
                  {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.title}
                </span>
              </div>
            </MaskLineReveal>

            <MaskLineReveal immediate delay={0.12} className="mt-4 sm:mt-5">
              <h1 className="max-w-2xl font-sans text-[clamp(2rem,4.3vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#10243F]">
                {PORTFOLIO_PROFILE.heroHeading}
              </h1>
            </MaskLineReveal>

            <ScrollReveal immediate delay={0.22} y={16} scale={1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0D203B] sm:mt-6 sm:text-lg sm:leading-8">
                {PORTFOLIO_PROFILE.heroSubheading}
              </p>
            </ScrollReveal>

            {/* Primary CTA + Restrained Secondary Actions */}
            <ScrollReveal immediate delay={0.32} y={16} scale={1}>
              <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticWrapper strength={0.22} className="w-full sm:w-auto">
                  <a
                    href="#projects"
                    className="group inline-flex min-h-[48px] w-full items-center justify-between gap-3 rounded-md bg-[#10243F] py-2 pl-5 pr-2 text-sm font-semibold text-[#FFFDF7] shadow-sm transition-all duration-200 hover:bg-[#F5D547] hover:text-[#171717] hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F] sm:w-auto sm:justify-start"
                  >
                    <span>View My Projects</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#F5D547] text-[#171717] transition-colors duration-200 group-hover:bg-[#10243F] group-hover:text-[#F5D547]">
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </MagneticWrapper>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <MagneticWrapper strength={0.16} className="flex-1 sm:flex-initial">
                    <a
                      href="#contact"
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md border border-[#E9D7B8] bg-[#F8F4EC] px-5 py-2.5 text-sm font-semibold text-[#10243F] transition-all duration-200 hover:border-[#10243F] hover:bg-[#10243F] hover:text-[#FFFDF7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F] sm:w-auto"
                    >
                      Contact Me
                    </a>
                  </MagneticWrapper>

                  <MagneticWrapper strength={0.14}>
                    <a
                      href={PORTFOLIO_PROFILE.resumePath}
                      download={PORTFOLIO_PROFILE.resumeFilename}
                      className="inline-flex min-h-[48px] items-center gap-2 px-3 py-2 text-sm font-semibold text-[#10243F] underline decoration-[#C5A568] decoration-2 underline-offset-4 transition-colors hover:text-[#0D203B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
                    >
                      <Download
                        className="h-4 w-4 text-[#C5A568]"
                        aria-hidden="true"
                      />
                      <span>Download Resume</span>
                    </a>
                  </MagneticWrapper>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Original Arched Portrait Card + Dot Grid + Contact Details */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.14, ease: LUXURY_EASE }}
            style={prefersReduced ? undefined : { y: portraitParallaxY }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[340px]">
              {/* Parallax Decorative Gold Dot Grid */}
              <motion.div
                aria-hidden="true"
                style={prefersReduced ? undefined : { y: dotGridY }}
                animate={
                  prefersReduced ? undefined : { opacity: [0.5, 0.8, 0.5] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none -right-2 -top-3 absolute h-36 w-24 bg-editorial-dots opacity-60 sm:-right-4 sm:-top-4"
              />

              <div className="relative overflow-hidden rounded-t-[160px] rounded-b-xl border border-[#E9D7B8] bg-[#10243F] shadow-lg">
                {/* Portrait Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#E9D7B8] to-[#F8F4EC] px-4 pt-4">
                  <motion.div
                    initial={prefersReduced ? false : { scale: 1.07 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.18, ease: LUXURY_EASE }}
                    className="h-full w-full overflow-hidden rounded-t-[148px] bg-[#FFFDF7]"
                  >
                    {!imgError ? (
                      <img
                        src={PORTFOLIO_PROFILE.portraitPath}
                        alt="Portrait of Ramesha Irfan, Software Engineer"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#10243F] p-6 text-center text-[#F8F4EC]">
                        <User
                          className="h-14 w-14 text-[#C5A568]"
                          aria-hidden="true"
                        />
                        <span className="mt-3 font-serif text-xl font-semibold">
                          {PORTFOLIO_PROFILE.name}
                        </span>
                        <span className="mt-1 text-xs text-[#E9D7B8]">
                          {PORTFOLIO_PROFILE.title}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Dark Contact Card beneath Portrait */}
                <div className="bg-[#10243F] px-6 py-5 text-[#F8F4EC]">
                  <div className="flex items-center justify-between border-b border-[#C5A568]/25 pb-2.5">
                    <h2 className="font-serif text-lg font-semibold text-[#F8F4EC]">
                      Contact
                    </h2>
                    <span className="text-xs font-medium text-[#C5A568]">
                      Direct Details
                    </span>
                  </div>

                  <ul className="mt-3.5 space-y-2.5 text-xs sm:text-[13px]">
                    <li>
                      <a
                        href={buildPortfolioMailtoHref()}
                        className="flex items-center gap-2.5 text-[#E9D7B8] transition-colors hover:text-[#F5D547]"
                      >
                        <Mail
                          className="h-3.5 w-3.5 shrink-0 text-[#F5D547]"
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          {PORTFOLIO_PROFILE.email}
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${PORTFOLIO_PROFILE.phone.replace(/-/g, '')}`}
                        className="flex items-center gap-2.5 text-[#E9D7B8] transition-colors hover:text-[#F5D547] tabular-nums"
                      >
                        <Phone
                          className="h-3.5 w-3.5 shrink-0 text-[#F5D547]"
                          aria-hidden="true"
                        />
                        <span>{PORTFOLIO_PROFILE.phone}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={PORTFOLIO_PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${PORTFOLIO_PROFILE.name}'s LinkedIn profile in a new tab`}
                        className="group flex cursor-pointer items-center justify-between gap-2 text-[#E9D7B8] transition-colors hover:text-[#F5D547]"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Linkedin
                            className="h-3.5 w-3.5 shrink-0 text-[#F5D547]"
                            aria-hidden="true"
                          />
                          <span className="truncate underline decoration-[#C5A568]/70 underline-offset-4 group-hover:decoration-[#F5D547]">
                            {PORTFOLIO_PROFILE.linkedinDisplay}
                          </span>
                        </span>
                        <ExternalLink
                          className="h-3 w-3 shrink-0 text-[#C5A568] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5D547]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Editorial Proof Row Below Split */}
        <ScrollReveal immediate delay={0.38} y={14} scale={1}>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-[#E9D7B8] pt-7 sm:mt-14 sm:gap-x-5 sm:gap-y-6 sm:pt-8 lg:grid-cols-4">
            {HERO_ANCHORS.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-xs font-semibold text-[#6D6A63]">
                  {item.label}
                </p>
                <p className="font-serif text-sm font-semibold text-[#10243F] sm:text-base">
                  {item.value}
                </p>
                <p className="text-xs leading-relaxed text-[#0D203B]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
