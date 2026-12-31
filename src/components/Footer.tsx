import { ArrowUp, Download, Linkedin, Mail, Phone } from 'lucide-react';
import {
  buildPortfolioMailtoHref,
  PORTFOLIO_PROFILE,
} from '../data/portfolioData';

const DIRECT_LINKS = [
  {
    label: 'LinkedIn',
    href: PORTFOLIO_PROFILE.linkedinUrl,
    icon: Linkedin,
    external: true,
  },
  {
    label: 'Resume',
    href: PORTFOLIO_PROFILE.resumePath,
    icon: Download,
    download: PORTFOLIO_PROFILE.resumeFilename,
  },
  {
    label: 'Call',
    href: `tel:${PORTFOLIO_PROFILE.phone.replace(/-/g, '')}`,
    icon: Phone,
  },
  {
    label: 'Email',
    href: buildPortfolioMailtoHref(),
    icon: Mail,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative bg-[#10243F] text-[#E9D7B8]"
    >
      {/* Subtle Top Gold Hairline Rule */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A568]/60 to-transparent"
      />

      {/* Compact Single-Row Editorial Footer */}
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 sm:py-7 md:flex-row md:items-center md:justify-between lg:px-8">
        {/* Left: Uniform, Crisp Typography Attribution */}
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="hidden h-4 w-0.5 shrink-0 rounded-full bg-[#C5A568] sm:inline-block"
          />
          <p className="font-sans text-[13px] leading-relaxed tracking-normal text-[#E9D7B8]/85">
            <span>&copy; {year} </span>
            <span className="font-semibold text-[#F8F4EC]">
              {PORTFOLIO_PROFILE.name}
            </span>
            <span className="mx-2 text-[#C5A568]/75" aria-hidden="true">
              &middot;
            </span>
            <span className="font-medium text-[#C5A568]">
              {PORTFOLIO_PROFILE.title}
            </span>
            <span className="hidden lg:inline">
              <span className="mx-2 text-[#C5A568]/60" aria-hidden="true">
                &middot;
              </span>
              <span className="text-[#E9D7B8]/75">
                Web, Mobile &amp; AI Engineering
              </span>
            </span>
          </p>
        </div>

        {/* Right: Clean Icon Links + Back to Top */}
        <nav
          aria-label="Footer Links"
          className="flex flex-wrap items-center gap-x-5 gap-y-1 font-sans text-[13px] font-medium sm:gap-x-6"
        >
          {DIRECT_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                download={item.download}
                className="group relative inline-flex min-h-[40px] items-center gap-1.5 text-[#E9D7B8] transition-colors duration-150 hover:text-[#F5D547] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D547]"
              >
                <Icon
                  className="h-3.5 w-3.5 shrink-0 text-[#C5A568] transition-colors duration-150 group-hover:text-[#F5D547]"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-[#F5D547] transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            );
          })}

          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-[#C5A568]/30 sm:inline-block"
          />

          <a
            href="#home"
            aria-label="Back to top"
            className="group inline-flex min-h-[40px] items-center gap-1.5 text-[#C5A568] transition-colors duration-150 hover:text-[#F5D547] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D547]"
          >
            <span>Top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </nav>
      </div>
    </footer>
  );
}
