import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { CLINIC_LOCATIONS, PRIMARY_ACTION } from '../config/links';
import { WhatsAppIcon } from './BrandMarks';

export const ActionLinks: React.FC = () => {
  return (
    <nav aria-label="Canais de atendimento e localização" className="flex w-full flex-col gap-3.5">
      {/* Primary Highlighted CTA: Agende sua consulta */}
      <div className="animate-reveal-2">
        <a
          href={PRIMARY_ACTION.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={PRIMARY_ACTION.ariaLabel}
          className="group relative flex min-h-[68px] w-full items-center justify-between gap-3 overflow-hidden rounded-[22px] bg-gradient-to-r from-[#2060A0] via-[#2B6EB3] to-[#478BC9] px-4.5 py-4 text-white shadow-[0_16px_36px_-10px_rgba(32,96,160,0.46),0_4px_12px_-4px_rgba(32,96,160,0.22),inset_0_1px_0_rgba(255,255,255,0.34)] transition-[transform,box-shadow,filter] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-10px_rgba(32,96,160,0.54),0_6px_16px_-4px_rgba(244,94,145,0.18),inset_0_1px_0_rgba(255,255,255,0.45)] hover:brightness-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#2060A0]"
        >
          {/* Subtle moving light sheen */}
          <span
            aria-hidden="true"
            className="animate-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />

          {/* Delicate rose warmth glow on right edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-25 transition-opacity duration-200 group-hover:opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(244, 94, 145, 0.75) 0%, rgba(255, 255, 255, 0) 70%)',
            }}
          />

          <span className="relative z-10 flex items-center gap-3.5 min-w-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/18 text-white ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-105">
              <WhatsAppIcon className="h-[22px] w-[22px]" />
            </span>

            <span className="text-[16px] sm:text-[16.5px] font-semibold tracking-[-0.012em] text-white">
              {PRIMARY_ACTION.title}
            </span>
          </span>

          <span
            aria-hidden="true"
            className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/16 text-white ring-1 ring-white/20 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.1} />
          </span>
        </a>
      </div>

      {/* Clinic Location Floating Cards */}
      <div className="mt-1 flex flex-col gap-3">
        {CLINIC_LOCATIONS.map((location, index) => {
          const isBlue = location.accentVariant === 'blue';
          return (
            <div
              key={location.id}
              className={index === 0 ? 'animate-reveal-3' : 'animate-reveal-4'}
            >
              <a
                href={location.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={location.ariaLabel}
                className="group relative flex min-h-[68px] w-full items-center justify-between gap-3 overflow-hidden rounded-[22px] border border-[#2060A0]/[0.10] bg-white/94 px-4 py-3.5 text-[#172B4D] shadow-[0_10px_28px_-12px_rgba(32,96,160,0.16),0_2px_6px_-2px_rgba(32,96,160,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] transition-[transform,border-color,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#478BC9]/35 hover:bg-white hover:shadow-[0_16px_34px_-12px_rgba(32,96,160,0.22),0_4px_10px_-4px_rgba(32,96,160,0.08)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#2060A0]"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${
                      isBlue
                        ? 'bg-gradient-to-br from-[#2060A0]/12 to-[#19AAB3]/12 text-[#2060A0] ring-1 ring-[#2060A0]/12'
                        : 'bg-gradient-to-br from-[#F45E91]/13 to-[#FF8F8F]/14 text-[#E0487D] ring-1 ring-[#F45E91]/15'
                    }`}
                  >
                    <MapPin className="h-[19px] w-[19px]" strokeWidth={1.9} />
                  </span>

                  <span className="flex flex-col min-w-0 text-left">
                    <span className="text-[14.5px] sm:text-[15px] font-semibold tracking-[-0.012em] leading-snug text-[#183354]">
                      {location.title}
                    </span>
                    <span className="mt-0.5 text-[12.5px] sm:text-[13px] font-normal tracking-[0.005em] text-[#728092] group-hover:text-[#2060A0] transition-colors duration-200">
                      {location.clinicName}
                    </span>
                  </span>
                </span>

                {/* Subtle directional indicator */}
                <span
                  aria-hidden="true"
                  className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isBlue
                      ? 'border-[#2060A0]/12 bg-[#F4F8FD] text-[#2060A0] group-hover:border-[#2060A0]/25 group-hover:bg-[#EBF3FB]'
                      : 'border-[#F45E91]/16 bg-[#FFF5F8] text-[#E0487D] group-hover:border-[#F45E91]/30 group-hover:bg-[#FFEBF2]'
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </nav>
  );
};
