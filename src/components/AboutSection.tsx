import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { MaskLineReveal, ScrollReveal } from './motion/MotionPrimitives';

const ABOUT_CARDS = [
  {
    label: 'Current Experience',
    title: 'Full Stack Engineer',
    organization: 'Revive Medical Technologies Inc.',
    meta: 'September 2026 – Present · On-site · Internship',
    tone: 'cream' as const,
  },
  {
    label: 'Academic Track',
    title: 'Bachelor of Information Engineering Technology',
    organization: 'Foundation University',
    meta: '2023 – 2027 · Current CGPA: 3.01',
    tone: 'offwhite' as const,
  },
  {
    label: 'Prior Industry Role',
    title: 'Web Developer',
    organization: 'Next Pak Agile Solutions',
    meta: '2025 · 3 Months · Agile Team',
    tone: 'offwhite' as const,
  },
  {
    label: 'Open House Recognition',
    title: 'First Position – Open House',
    organization: 'Team Project: AI Cure Cue',
    meta: 'Final Year Project Award',
    tone: 'cream' as const,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-[#171717] py-14 sm:py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Full-Width Section Header (Matches Skills, Projects, Credentials, Contact) */}
        <div className="border-b border-[#C5A568]/35 pb-6 sm:pb-8">
          <MaskLineReveal delay={0.06}>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#F8F4EC] sm:text-3xl lg:text-4xl">
              A Little About My Journey.
            </h2>
          </MaskLineReveal>
        </div>

        {/* Balanced 12-Column Editorial Composition */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Bio + Focus Strip */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={0.1} y={14} scale={1}>
              <div className="space-y-4 text-base leading-relaxed text-[#FFFDF7] sm:space-y-5 sm:text-lg sm:leading-8">
                {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 border-t border-[#C5A568]/30 pt-5 sm:mt-8 sm:pt-6">
                <p className="text-xs font-semibold tracking-wider text-[#F5D547]">
                  What I Work On
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#E9D7B8]">
                  Websites &amp; Web Apps · Mobile Apps · Smart AI Tools · User Interface Design
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: High-Contrast Light Cards Grid on Dark Canvas */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {ABOUT_CARDS.map((card, idx) => (
                <ScrollReveal
                  key={card.label}
                  delay={0.08 + idx * 0.06}
                  y={16}
                  scale={0.99}
                >
                  <article
                    className={`flex h-full flex-col justify-between rounded-xl border border-[#C5A568]/60 p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D547] hover:shadow-xl sm:p-6 ${
                      card.tone === 'cream' ? 'bg-[#F8F4EC]' : 'bg-[#FFFDF7]'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#6D6A63]">
                        {card.label}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#10243F]">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#0D203B]">
                        {card.organization}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-[#E9D7B8] pt-3 font-mono text-xs font-medium text-[#6D6A63] tabular-nums">
                      {card.meta}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
