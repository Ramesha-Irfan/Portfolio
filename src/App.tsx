/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SectionSeparator } from './components/SectionSeparator';
import { ScrollProgressBar } from './components/motion/MotionPrimitives';
import { MagneticCursor } from './components/motion/MagneticCursor';
import { useScrollTheme } from './hooks/useScrollTheme';

export default function App() {
  useScrollTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          backgroundColor: 'var(--canvas-bg)',
          color: 'var(--text-primary)',
        }}
        className="min-h-screen flex flex-col"
      >
        <MagneticCursor />
        <ScrollProgressBar />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#F5D547] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#171717]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection />

          <SectionSeparator
            topBg="#FFFDF7"
            bottomBg="#171717"
            label="About"
          />
          <AboutSection />

          <SectionSeparator
            topBg="#171717"
            bottomBg="#F8F4EC"
            label="Technical Skills"
          />
          <SkillsSection />

          <SectionSeparator
            topBg="#F8F4EC"
            bottomBg="#171717"
            label="Featured Projects"
          />
          <ProjectsSection />

          <SectionSeparator
            topBg="#171717"
            bottomBg="#FFFDF7"
            label="Work Experience"
          />
          <ExperienceEducationSection />

          <SectionSeparator
            topBg="#171717"
            bottomBg="#F8F4EC"
            label="Certifications & Achievements"
          />
          <CredentialsSection />

          <SectionSeparator
            topBg="#F8F4EC"
            bottomBg="#171717"
            label="Contact"
          />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
