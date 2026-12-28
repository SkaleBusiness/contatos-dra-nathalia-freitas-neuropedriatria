export interface PrimaryActionConfig {
  id: 'whatsapp-booking';
  title: string;
  href: string;
  ariaLabel: string;
}

export interface ClinicLocationConfig {
  id: string;
  title: string;
  clinicName: string;
  accentVariant: 'blue' | 'rose';
  href: string;
  ariaLabel: string;
}

export interface AgencyCreditConfig {
  eyebrow: string;
  ctaLabel: string;
  logoSrc: string;
  logoAlt: string;
  accentHex: string;
  href: string;
  ariaLabel: string;
}

export const BRAND_CONFIG = {
  doctorName: 'Dra. Nathália Freitas',
  specialties: 'Neuropediatria | Medicina de Família e Comunidade',
  introHint: 'Clique nos botões abaixo para entrar em contato',
  portraitSrc: '/assets/aistudio/FOTO_DA_NATHALIA_50bc9371.png',
  portraitAlt: 'Fotografia oficial da Dra. Nathália Freitas em consultório',
  doctorLogoSrc: '/assets/aistudio/LOGOMARCA_NATHALIA_FREITAS_f7889aeb.png',
  doctorLogoAlt: 'Logomarca oficial da Dra. Nathália Freitas — Neuropediatria e Médica de Família e Comunidade',
  palette: {
    blueInstitutional: '#2060A0',
    blueComplementary: '#478BC9',
    rose: '#F45E91',
    roseCoral: '#FF8F8F',
    yellow: '#FFBF32',
    turquoise: '#19AAB3',
    white: '#FFFFFF',
    gray: '#A0A0A0',
    skaleRed: '#C20100',
  },
} as const;

export const PRIMARY_ACTION: PrimaryActionConfig = {
  id: 'whatsapp-booking',
  title: 'Agende sua consulta',
  href: 'https://wa.me/556492442585?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20com%20o%20atendimento%20da%20Dra.%20Nathalia%20Freitas.',
  ariaLabel: 'Agende sua consulta pelo WhatsApp com o atendimento da Dra. Nathália Freitas',
};

export const CLINIC_LOCATIONS: readonly ClinicLocationConfig[] = [
  {
    id: 'rio-verde',
    title: 'Atendimento em Rio Verde',
    clinicName: 'Clínica Hormonal',
    accentVariant: 'rose',
    href: 'https://share.google/2GEl9mvKKwCTymzEw',
    ariaLabel: 'Abrir localização do atendimento em Rio Verde, Clínica Hormonal',
  },
  {
    id: 'santa-helena',
    title: 'Atendimento em Santa Helena',
    clinicName: 'Clínica CEMP',
    accentVariant: 'blue',
    href: 'https://maps.app.goo.gl/eL7Q4epmg1VTPYgA7',
    ariaLabel: 'Abrir localização do atendimento em Santa Helena, Clínica CEMP, no Google Maps',
  },
] as const;

export const SKALE_CREDIT: AgencyCreditConfig = {
  eyebrow: 'Gestão de Tráfego Pago e Marketing por',
  ctaLabel: 'Clique aqui e acesse nosso Instagram',
  logoSrc: '/assets/aistudio/logomarca_skale_ef9afbc7.png',
  logoAlt: 'Logomarca oficial da Skale Marketing',
  accentHex: '#C20100',
  href: 'https://www.instagram.com/skale.business/',
  ariaLabel: 'Gestão de Tráfego Pago e Marketing por Skale Marketing — clique aqui e acesse nosso Instagram',
};

export function isValidSecureUrl(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

export function extractWhatsAppMessage(urlString: string): string | null {
  try {
    const parsed = new URL(urlString);
    if (parsed.hostname !== 'wa.me') {
      return null;
    }
    return parsed.searchParams.get('text');
  } catch {
    return null;
  }
}

export function getAllDestinationUrls(): string[] {
  return [
    PRIMARY_ACTION.href,
    ...CLINIC_LOCATIONS.map((location) => location.href),
    SKALE_CREDIT.href,
  ];
}
