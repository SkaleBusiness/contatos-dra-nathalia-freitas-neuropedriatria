import React, { useState } from 'react';
import { BRAND_CONFIG, SKALE_CREDIT } from '../config/links';

interface DoctorLogoProps {
  className?: string;
}

/**
 * Displays the official Dra. Nathália Freitas transparent PNG logomarca preserving
 * all original proportions, elements, and colors intact, paired with crisp accessible
 * typography for her full name and official specialties.
 */
export const DoctorLogo: React.FC<DoctorLogoProps> = ({ className = '' }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className={`flex flex-col items-center text-center select-none ${className}`}>
      {!logoError ? (
        <img
          src={BRAND_CONFIG.doctorLogoSrc}
          alt={BRAND_CONFIG.doctorLogoAlt}
          referrerPolicy="no-referrer"
          decoding="async"
          onError={() => setLogoError(true)}
          className="h-auto w-full max-w-[292px] sm:max-w-[306px] object-contain drop-shadow-[0_8px_20px_rgba(32,96,160,0.08)]"
        />
      ) : (
        <div className="mb-1 text-2xl font-semibold tracking-tight text-[#2060A0]">
          {BRAND_CONFIG.doctorName}
        </div>
      )}

      <h1 className="sr-only">
        {BRAND_CONFIG.doctorName} — {BRAND_CONFIG.specialties}
      </h1>

      {/* Subtle guidance text below the official logomarca */}
      <p className="mt-3 text-[13px] font-normal tracking-[0.005em] leading-relaxed text-[#6E7A8A]">
        {BRAND_CONFIG.introHint}
      </p>

      {/* Subtle signature palette hairline motif */}
      <div
        aria-hidden="true"
        className="mt-3 flex items-center gap-1.5"
      >
        <span className="h-[2.5px] w-7 rounded-full bg-[#2060A0]" />
        <span className="h-[2.5px] w-4 rounded-full bg-[#478BC9]" />
        <span className="h-[2.5px] w-3 rounded-full bg-[#F45E91]" />
        <span className="h-[2.5px] w-2 rounded-full bg-[#19AAB3]" />
        <span className="h-[2.5px] w-1.5 rounded-full bg-[#FFBF32]" />
      </div>
    </div>
  );
};

interface SkaleLogoProps {
  className?: string;
}

/**
 * Displays the official Skale Marketing PNG logo preserving original proportions.
 * Note: The official PNG contains a red emblem and white wordmark, rendered on a
 * deep obsidian-navy card background for crisp contrast.
 */
export const SkaleLogo: React.FC<SkaleLogoProps> = ({ className = '' }) => {
  const [logoError, setLogoError] = useState(false);

  if (logoError) {
    return (
      <span className={`text-sm font-bold tracking-[0.2em] text-white ${className}`}>
        SKALE
      </span>
    );
  }

  return (
    <img
      src={SKALE_CREDIT.logoSrc}
      alt={SKALE_CREDIT.logoAlt}
      referrerPolicy="no-referrer"
      decoding="async"
      onError={() => setLogoError(true)}
      className={`h-11 sm:h-12 w-auto max-w-[116px] sm:max-w-[128px] object-contain select-none ${className}`}
    />
  );
};

interface WhatsAppIconProps {
  className?: string;
}

export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({ className = 'w-5 h-5' }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.18-1.24-6.17-3.47-8.41ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
};
