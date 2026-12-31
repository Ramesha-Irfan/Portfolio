import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Synchronizes Light <-> Dark polarity transitions across the sticky Navbar,
 * inverted action buttons, cards, and root tokens using GSAP ScrollTrigger.
 *
 * LIGHT SECTION = Cream/Off-White bg, Navy headings/body, Dark cards, Navy buttons.
 * DARK SECTION  = Charcoal/Navy bg, Cream/Off-White text, Light cards, Cream buttons.
 */
export function useScrollTheme() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const root = document.documentElement;

    const LIGHT_OFFWHITE_THEME = {
      '--canvas-bg': '#FFFDF7',
      '--surface-bg': '#F8F4EC',
      '--surface-elevated': '#10243F',
      '--surface-border': '#E9D7B8',
      '--text-primary': '#10243F',
      '--text-body': '#0D203B',
      '--text-secondary': '#6D6A63',
      '--nav-bg': 'rgba(255, 253, 247, 0.94)',
      '--nav-btn-bg': '#10243F',
      '--nav-btn-text': '#FFFDF7',
      '--nav-resume-bg': '#F8F4EC',
      '--card-bg': '#10243F',
      '--card-heading': '#F8F4EC',
      '--card-desc': '#E9D7B8',
    };

    const LIGHT_CREAM_THEME = {
      ...LIGHT_OFFWHITE_THEME,
      '--canvas-bg': '#F8F4EC',
      '--surface-bg': '#FFFDF7',
      '--nav-bg': 'rgba(248, 244, 236, 0.94)',
      '--nav-resume-bg': '#FFFDF7',
    };

    const DARK_CHARCOAL_THEME = {
      '--canvas-bg': '#171717',
      '--surface-bg': '#F8F4EC',
      '--surface-elevated': '#F8F4EC',
      '--surface-border': 'rgba(197, 165, 104, 0.45)',
      '--text-primary': '#F8F4EC',
      '--text-body': '#FFFDF7',
      '--text-secondary': '#E9D7B8',
      '--nav-bg': 'rgba(23, 23, 23, 0.94)',
      '--nav-btn-bg': '#F8F4EC',
      '--nav-btn-text': '#10243F',
      '--nav-resume-bg': '#10243F',
      '--card-bg': '#F8F4EC',
      '--card-heading': '#10243F',
      '--card-desc': '#6D6A63',
    };

    if (prefersReduced) {
      gsap.set(root, LIGHT_OFFWHITE_THEME);
      return;
    }

    const applyTheme = (theme: Record<string, string>) => {
      gsap.to(root, {
        ...theme,
        duration: 0.42,
        ease: 'power3.inOut',
        overwrite: 'auto',
      });
    };

    const ctx = gsap.context(() => {
      gsap.set(root, LIGHT_OFFWHITE_THEME);

      const sectionSchedule: Array<{
        trigger: string;
        enter: Record<string, string>;
        leaveBack: Record<string, string>;
      }> = [
        { trigger: '#about', enter: DARK_CHARCOAL_THEME, leaveBack: LIGHT_OFFWHITE_THEME },
        { trigger: '#skills', enter: LIGHT_CREAM_THEME, leaveBack: DARK_CHARCOAL_THEME },
        { trigger: '#projects', enter: DARK_CHARCOAL_THEME, leaveBack: LIGHT_CREAM_THEME },
        { trigger: '#experience', enter: LIGHT_OFFWHITE_THEME, leaveBack: DARK_CHARCOAL_THEME },
        { trigger: '#education', enter: DARK_CHARCOAL_THEME, leaveBack: LIGHT_OFFWHITE_THEME },
        { trigger: '#credentials', enter: LIGHT_CREAM_THEME, leaveBack: DARK_CHARCOAL_THEME },
        { trigger: '#contact', enter: DARK_CHARCOAL_THEME, leaveBack: LIGHT_CREAM_THEME },
        { trigger: '#footer', enter: DARK_CHARCOAL_THEME, leaveBack: DARK_CHARCOAL_THEME },
      ];

      sectionSchedule.forEach(({ trigger, enter, leaveBack }) => {
        ScrollTrigger.create({
          trigger,
          start: 'top 14%',
          end: 'bottom 14%',
          onEnter: () => applyTheme(enter),
          onEnterBack: () => applyTheme(enter),
          onLeaveBack: () => applyTheme(leaveBack),
        });
      });
    });

    return () => ctx.revert();
  }, []);
}
