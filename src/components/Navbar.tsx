import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';
import { MagneticWrapper } from './motion/MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      style={{
        backgroundColor: 'var(--nav-bg)',
        borderColor: 'var(--surface-border)',
      }}
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-2 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark & Botanical Monogram Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 sm:gap-3 text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A568] rounded-sm"
        >
          <BrandLogo
            size={48}
            tone="adaptive"
            showArcText
            className="transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-base sm:text-lg font-semibold tracking-tight">
              {PORTFOLIO_PROFILE.name}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[var(--text-secondary)]">
              {PORTFOLIO_PROFILE.title}
            </span>
          </div>
        </a>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A568] ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#C5A568] to-[#F5D547] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Actions (Resume + Polarity-Inverted Contact CTA) */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <MagneticWrapper strength={0.14}>
            <a
              href={PORTFOLIO_PROFILE.resumePath}
              download={PORTFOLIO_PROFILE.resumeFilename}
              style={{
                backgroundColor: 'var(--nav-resume-bg)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)',
              }}
              className="inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-all duration-150 hover:border-[#C5A568] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A568]"
            >
              <Download className="h-3.5 w-3.5 text-[#C5A568]" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </MagneticWrapper>

          <MagneticWrapper strength={0.18}>
            <a
              href="#contact"
              style={{
                backgroundColor: 'var(--nav-btn-bg)',
                color: 'var(--nav-btn-text)',
              }}
              className="inline-flex items-center justify-center rounded-md px-4 py-2 text-xs font-bold transition-all duration-150 hover:!bg-[#F5D547] hover:!text-[#171717] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D547]"
            >
              Contact
            </a>
          </MagneticWrapper>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--surface-border)] text-[var(--text-primary)] lg:hidden hover:border-[#C5A568] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A568]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: 'var(--canvas-bg)',
            borderColor: 'var(--surface-border)',
          }}
          className="border-t px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                  activeHash === link.href
                    ? 'bg-[#10243F] text-[#F5D547]'
                    : 'text-[var(--text-primary)] hover:bg-[#C5A568]/15'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--surface-border)] pt-4 sm:flex-row">
            <a
              href={PORTFOLIO_PROFILE.resumePath}
              download={PORTFOLIO_PROFILE.resumeFilename}
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--surface-border)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[#C5A568]"
            >
              <Download className="h-4 w-4 text-[#C5A568]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              style={{
                backgroundColor: 'var(--nav-btn-bg)',
                color: 'var(--nav-btn-text)',
              }}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md px-4 py-2.5 text-sm font-bold transition-colors hover:!bg-[#F5D547] hover:!text-[#171717]"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
