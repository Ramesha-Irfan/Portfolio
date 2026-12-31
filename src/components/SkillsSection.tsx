import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  Palette,
  Server,
  Smartphone,
  Users,
} from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';
import { LUXURY_EASE, MaskLineReveal } from './motion/MotionPrimitives';

type SkillClusterFilter = 'All' | 'Core Engineering' | 'Mobile, AI & Design';

const FILTER_OPTIONS: SkillClusterFilter[] = [
  'All',
  'Core Engineering',
  'Mobile, AI & Design',
];

function getGroupIcon(id: string) {
  switch (id) {
    case 'frontend-dev':
      return Globe;
    case 'backend-fullstack':
      return Server;
    case 'database':
      return Database;
    case 'cloud-desktop':
      return Cloud;
    case 'programming':
      return Code2;
    case 'mobile-dev':
      return Smartphone;
    case 'ai-data':
      return BrainCircuit;
    case 'development':
      return Layers;
    case 'graphic-uiux':
      return Palette;
    case 'soft-skills':
      return Users;
    default:
      return Code2;
  }
}

function getBentoSpan(id: string, totalPrimary: number) {
  if (totalPrimary <= 2) return 'lg:col-span-3';
  if (id === 'frontend-dev' || id === 'backend-fullstack') {
    return 'lg:col-span-3';
  }
  return 'lg:col-span-2';
}

export function SkillsSection() {
  const [selectedCluster, setSelectedCluster] =
    useState<SkillClusterFilter>('All');
  const prefersReduced = useReducedMotion();

  const visibleGroups: SkillGroup[] =
    selectedCluster === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.cluster === selectedCluster);

  const primaryGroups = visibleGroups.filter((g) => g.tier === 'primary');
  const supportingGroups = visibleGroups.filter(
    (g) => g.tier === 'supporting'
  );

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#F8F4EC] py-14 sm:py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Segmented Filter (Light Section = Dark Typography) */}
        <div className="flex flex-col gap-5 border-b border-[#E9D7B8] pb-6 sm:gap-6 sm:pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <MaskLineReveal delay={0.06}>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#10243F] sm:text-3xl lg:text-4xl">
                The Tools Behind My Work.
              </h2>
            </MaskLineReveal>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#0D203B] sm:mt-2.5 sm:text-base">
              Technologies and engineering practices I use to turn ideas into functional products.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#E9D7B8] bg-[#FFFDF7] p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedCluster === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCluster(option)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F] ${
                    active
                      ? 'bg-[#10243F] text-[#FFFDF7] shadow-sm hover:bg-[#F5D547] hover:text-[#171717]'
                      : 'text-[#6D6A63] hover:text-[#10243F]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier 1: Core Engineering Bento Grid (5 Requested Categories — Dark Cards on Light Section) */}
        {primaryGroups.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {primaryGroups.map((group, idx) => {
              const Icon = getGroupIcon(group.id);
              const isCharcoal = idx % 2 === 1;
              const isWide =
                group.id === 'frontend-dev' ||
                group.id === 'backend-fullstack';

              return (
                <motion.div
                  key={group.id}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: LUXURY_EASE,
                  }}
                  className={`group flex flex-col justify-between rounded-xl border border-[#C5A568]/35 p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D547]/70 hover:shadow-xl sm:p-6 ${getBentoSpan(
                    group.id,
                    primaryGroups.length
                  )} ${isCharcoal ? 'bg-[#171717]' : 'bg-[#10243F]'}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#C5A568]/45 bg-[#0D203B] text-[#C5A568] transition-colors duration-200 group-hover:border-[#F5D547] group-hover:text-[#F5D547]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-[#F8F4EC] transition-colors group-hover:text-[#F5D547]">
                            {group.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#E9D7B8]">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-medium text-[#C5A568] tabular-nums">
                        {String(group.items.length).padStart(2, '0')}
                      </span>
                    </div>

                    <div
                      className={`mt-5 border-t border-[#C5A568]/25 pt-4 ${
                        isWide
                          ? 'grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2'
                          : 'space-y-2.5'
                      }`}
                    >
                      {group.items.map((skill) => (
                        <div
                          key={skill}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#FFFDF7]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A568] transition-colors group-hover:bg-[#F5D547]"
                          />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Tier 2: Complementary Disciplines Editorial Ledger (Mobile, AI & Data, Practices, UI/UX, Soft Skills) */}
        {supportingGroups.length > 0 && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
            className="mt-6 rounded-xl border border-[#C5A568]/45 bg-[#10243F] p-5 shadow-md sm:p-8"
          >
            <div className="flex flex-col gap-1 border-b border-[#C5A568]/25 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-serif text-lg font-semibold text-[#F8F4EC]">
                Mobile Apps, AI, Design &amp; Teamwork
              </h3>
              <span className="text-xs font-medium text-[#C5A568]">
                Additional Capabilities
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
              {supportingGroups.map((group) => {
                const Icon = getGroupIcon(group.id);
                return (
                  <div key={group.id} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#F5D547]"
                        aria-hidden="true"
                      />
                      <h4 className="font-sans text-sm font-bold text-[#F8F4EC]">
                        {group.title}
                      </h4>
                    </div>
                    <p className="text-xs leading-relaxed text-[#C5A568]">
                      {group.subtitle}
                    </p>
                    <ul className="space-y-1.5 border-t border-[#C5A568]/20 pt-2.5 text-sm leading-relaxed text-[#E9D7B8] sm:text-xs">
                      {group.items.map((skill) => (
                        <li key={skill} className="flex items-center gap-2 text-[#E9D7B8]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A568]"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
