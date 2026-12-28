import React from 'react';

/**
 * Luminous, welcoming organic studio backdrop inspired by Dra. Nathália Freitas's
 * official palette (institutional blue #2060A0, complementary blue #478BC9, soft rose #F45E91,
 * with delicate hints of turquoise #19AAB3 and warm yellow #FFBF32).
 * Built with lightweight multi-stop radial gradients and SVG curves (zero heavy blur filters)
 * for smooth 60fps performance inside Instagram's iOS and Android browsers.
 */
export const AmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Clean luminous white-to-porcelain-blue base canvas */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#F5F9FE_0%,#FFFFFF_44%,#F6FAFF_78%,#F2F6FC_100%)]" />

      {/* Soft moving complementary blue light orb (top-left) */}
      <div
        className="animate-organic-a absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(71, 139, 201, 0.16) 0%, rgba(32, 96, 160, 0.06) 42%, rgba(255, 255, 255, 0) 72%)',
        }}
      />

      {/* Soft moving delicate rose blush light orb (mid-right) */}
      <div
        className="animate-organic-b absolute top-[34%] -right-28 h-[400px] w-[400px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(244, 94, 145, 0.13) 0%, rgba(255, 143, 143, 0.055) 42%, rgba(255, 255, 255, 0) 72%)',
        }}
      />

      {/* Whisper-subtle turquoise & warm yellow ambient light near lower third */}
      <div
        className="animate-organic-c absolute bottom-[-110px] left-[-90px] h-[360px] w-[360px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(25, 170, 179, 0.09) 0%, rgba(71, 139, 201, 0.04) 45%, rgba(255, 255, 255, 0) 72%)',
        }}
      />
      <div
        className="animate-organic-a absolute bottom-[12%] right-[-100px] h-[280px] w-[280px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 191, 50, 0.08) 0%, rgba(255, 143, 143, 0.03) 48%, rgba(255, 255, 255, 0) 72%)',
        }}
      />

      {/* Delicate organic curved hairline wave */}
      <svg
        viewBox="0 0 430 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 mx-auto h-full w-full max-w-[520px] opacity-[0.38]"
        preserveAspectRatio="none"
      >
        <path
          d="M-40 430C70 390 155 470 265 442C350 420 405 385 470 408"
          stroke="#478BC9"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <path
          d="M-30 690C85 655 180 735 300 700C380 676 425 652 475 670"
          stroke="#F45E91"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};
