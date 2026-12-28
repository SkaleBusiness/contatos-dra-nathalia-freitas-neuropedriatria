import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/links';

/**
 * Official portrait of Dra. Nathália Freitas integrated seamlessly into the luminous
 * page canvas via CSS mask-image and -webkit-mask-image.
 * Reaches full transparency before the real bottom edge of the image so there is
 * never a visible cut line, seam, or abrupt tonal break.
 */
export const HeroPortrait: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Soft top-edge atmospheric blue/rose halo behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-65"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% 10%, rgba(71, 139, 201, 0.14) 0%, rgba(244, 94, 145, 0.06) 48%, rgba(255, 255, 255, 0) 76%)',
        }}
      />

      {/* Portrait frame preserving Dra. Nathália's natural appearance and framing */}
      <div className="relative w-full aspect-[1080/1100] animate-reveal-portrait">
        {!imageError ? (
          <img
            src={BRAND_CONFIG.portraitSrc}
            alt={BRAND_CONFIG.portraitAlt}
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            onError={() => setImageError(true)}
            className="portrait-seamless-mask h-full w-full object-cover object-[50%_10%] select-none"
          />
        ) : (
          <div
            role="img"
            aria-label={BRAND_CONFIG.portraitAlt}
            className="portrait-seamless-mask flex h-full w-full items-center justify-center bg-gradient-to-b from-[#EAF2FB] via-[#F4F8FD] to-transparent"
          >
            <span className="text-sm font-medium tracking-wide text-[#2060A0]/60">
              {BRAND_CONFIG.doctorName}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
