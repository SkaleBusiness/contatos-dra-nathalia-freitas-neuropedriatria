import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SKALE_CREDIT } from '../config/links';
import { SkaleLogo } from './BrandMarks';

/**
 * Wide, rounded, premium institutional signature card for Skale Marketing.
 * Uses a refined dark obsidian-navy surface so the official transparent PNG Skale
 * logo (red mark + crisp white typography) stands out with maximum clarity, accented
 * subtly with Skale's institutional red (#C20100).
 */
export const SkaleSignature: React.FC = () => {
  return (
    <footer className="animate-reveal-5 w-full pt-7 pb-safe">
      <a
        href={SKALE_CREDIT.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={SKALE_CREDIT.ariaLabel}
        className="group relative flex min-h-[82px] w-full items-center justify-between gap-3.5 overflow-hidden rounded-[22px] border border-[#1E2534] bg-gradient-to-br from-[#131823] via-[#171C29] to-[#0E1119] px-4 py-4 text-white shadow-[0_14px_34px_-12px_rgba(14,17,25,0.42),inset_0_1px_0_rgba(255,255,255,0.08)] transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#C20100]/45 hover:shadow-[0_18px_38px_-12px_rgba(194,1,0,0.22),0_12px_28px_-10px_rgba(14,17,25,0.48)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C20100]"
      >
        {/* Subtle institutional red (#C20100) top light line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-7 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C20100]/80 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-100"
        />

        {/* Whisper-soft institutional red ambient glow behind Skale logo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 h-28 w-36 rounded-full opacity-30 transition-opacity duration-200 group-hover:opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(194, 1, 0, 0.34) 0%, rgba(194, 1, 0, 0) 72%)',
          }}
        />

        {/* Left column: Credit copy & Instagram callout */}
        <span className="relative z-10 flex flex-1 flex-col justify-center min-w-0 text-left">
          <span className="text-[11px] font-normal leading-[1.35] tracking-[0.005em] text-[#B8C1D1]">
            {SKALE_CREDIT.eyebrow}
          </span>
          <span className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-medium leading-[1.3] text-white">
            <span>{SKALE_CREDIT.ctaLabel}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-[#C20100] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.4}
            />
          </span>
        </span>

        {/* Center: Thin, elegant vertical divider */}
        <span
          aria-hidden="true"
          className="relative z-10 h-11 w-px shrink-0 bg-gradient-to-b from-transparent via-white/25 to-transparent transition-colors duration-200 group-hover:via-[#C20100]/75"
        />

        {/* Right column: Official Skale Marketing logo, prominent and crisp */}
        <span className="relative z-10 flex shrink-0 items-center justify-center pl-0.5">
          <SkaleLogo />
        </span>
      </a>
    </footer>
  );
};
