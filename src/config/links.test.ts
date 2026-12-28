import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_CONFIG,
  PRIMARY_ACTION,
  CLINIC_LOCATIONS,
  SKALE_CREDIT,
  isValidSecureUrl,
  extractWhatsAppMessage,
  getAllDestinationUrls,
} from './links';

test('all destination links are valid HTTPS URLs', () => {
  const urls = getAllDestinationUrls();
  assert.equal(urls.length, 4);
  for (const url of urls) {
    assert.equal(isValidSecureUrl(url), true, `Expected valid HTTPS URL: ${url}`);
  }
});

test('brand identity preserves official attached assets, intro hint, and exact color palette', () => {
  assert.equal(BRAND_CONFIG.doctorName, 'Dra. Nathália Freitas');
  assert.equal(BRAND_CONFIG.introHint, 'Clique nos botões abaixo para entrar em contato');
  assert.equal(BRAND_CONFIG.portraitSrc, '/assets/aistudio/FOTO_DA_NATHALIA_50bc9371.png');
  assert.equal(BRAND_CONFIG.doctorLogoSrc, '/assets/aistudio/LOGOMARCA_NATHALIA_FREITAS_f7889aeb.png');
  assert.equal(SKALE_CREDIT.logoSrc, '/assets/aistudio/logomarca_skale_ef9afbc7.png');

  assert.equal(BRAND_CONFIG.palette.blueInstitutional, '#2060A0');
  assert.equal(BRAND_CONFIG.palette.blueComplementary, '#478BC9');
  assert.equal(BRAND_CONFIG.palette.rose, '#F45E91');
  assert.equal(BRAND_CONFIG.palette.roseCoral, '#FF8F8F');
  assert.equal(BRAND_CONFIG.palette.yellow, '#FFBF32');
  assert.equal(BRAND_CONFIG.palette.turquoise, '#19AAB3');
  assert.equal(BRAND_CONFIG.palette.white, '#FFFFFF');
  assert.equal(BRAND_CONFIG.palette.gray, '#A0A0A0');
  assert.equal(BRAND_CONFIG.palette.skaleRed, '#C20100');
});

test('primary WhatsApp CTA matches exact phone number and prefilled message', () => {
  assert.equal(PRIMARY_ACTION.title, 'Agende sua consulta');
  assert.equal(
    PRIMARY_ACTION.href,
    'https://wa.me/556492442585?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20com%20o%20atendimento%20da%20Dra.%20Nathalia%20Freitas.',
  );
  assert.equal(
    extractWhatsAppMessage(PRIMARY_ACTION.href),
    'Olá, vim pelo instagram e quero falar com o atendimento da Dra. Nathalia Freitas.',
  );
});

test('clinic location links order Rio Verde (Clínica Hormonal) before Santa Helena (Clínica CEMP)', () => {
  assert.equal(CLINIC_LOCATIONS.length, 2);

  assert.equal(CLINIC_LOCATIONS[0].title, 'Atendimento em Rio Verde');
  assert.equal(CLINIC_LOCATIONS[0].clinicName, 'Clínica Hormonal');
  assert.equal(CLINIC_LOCATIONS[0].href, 'https://share.google/2GEl9mvKKwCTymzEw');

  assert.equal(CLINIC_LOCATIONS[1].title, 'Atendimento em Santa Helena');
  assert.equal(CLINIC_LOCATIONS[1].clinicName, 'Clínica CEMP');
  assert.equal(CLINIC_LOCATIONS[1].href, 'https://maps.app.goo.gl/eL7Q4epmg1VTPYgA7');
});

test('Skale Marketing credit preserves exact copy, Instagram link, and institutional red #C20100', () => {
  assert.equal(SKALE_CREDIT.eyebrow, 'Gestão de Tráfego Pago e Marketing por');
  assert.equal(SKALE_CREDIT.ctaLabel, 'Clique aqui e acesse nosso Instagram');
  assert.equal(SKALE_CREDIT.href, 'https://www.instagram.com/skale.business/');
  assert.equal(SKALE_CREDIT.accentHex, '#C20100');
});
