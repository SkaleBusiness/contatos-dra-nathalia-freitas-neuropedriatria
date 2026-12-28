import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HeroPortrait } from './components/HeroPortrait';
import { DoctorLogo } from './components/BrandMarks';
import { ActionLinks } from './components/ActionLinks';
import { SkaleSignature } from './components/SkaleSignature';

/**
 * 100% Mobile-First Instagram Link-in-Bio experience for Dra. Nathália Freitas
 * (reference viewport: 390 x 844 px), centered elegantly on desktop screens.
 */
export default function App() {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#F7FAFE] text-[#172B4D] sm:flex sm:items-center sm:justify-center sm:py-8 sm:px-4">
      <AmbientBackdrop />

      <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[430px] flex-col sm:min-h-0 sm:overflow-hidden sm:rounded-[36px] sm:bg-white/72 sm:shadow-[0_32px_90px_-24px_rgba(32,96,160,0.20),0_8px_24px_-8px_rgba(32,96,160,0.08)] sm:ring-1 sm:ring-[#2060A0]/10 sm:backdrop-blur-md">
        {/* Top Hero Portrait seamlessly integrated via CSS mask-image */}
        <section aria-label="Fotografia da Dra. Nathália Freitas" className="w-full">
          <HeroPortrait />
        </section>

        {/* Official Brand Lockup, Action Buttons, and Skale Institutional Card */}
        <section
          aria-label="Identidade e canais de atendimento"
          className="relative z-20 -mt-12 flex flex-1 flex-col items-center px-5"
        >
          <header className="animate-reveal-1 mb-6 w-full">
            <DoctorLogo />
          </header>

          <div className="flex w-full flex-1 flex-col justify-between">
            <ActionLinks />
            <SkaleSignature />
          </div>
        </section>
      </main>
    </div>
  );
}
