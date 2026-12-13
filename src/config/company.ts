import type { CompanyConfig } from '../types/domain';

export const companyConfig: CompanyConfig = {
  companyName: 'PT Arunika Chemical Trading',
  brandShort: 'ARUNIKA',
  brandSub: 'CHEMICAL TRADING',
  whatsappNumber: import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '628XXXXXXXXXX',
  whatsappDisplay: import.meta.env.PUBLIC_WHATSAPP_DISPLAY ?? '+62 8XX-XXXX-XXXX',
  businessEmail: import.meta.env.PUBLIC_BUSINESS_EMAIL ?? '[OFFICIAL BUSINESS EMAIL]',
  companyAddress: import.meta.env.PUBLIC_COMPANY_ADDRESS ?? '[COMPANY ADDRESS PLACEHOLDER]',
  businessHours: import.meta.env.PUBLIC_BUSINESS_HOURS ?? '[BUSINESS HOURS PLACEHOLDER]',
  legalRegistration: import.meta.env.PUBLIC_LEGAL_REGISTRATION ?? '[NIB / LEGAL REGISTRATION]',
  directorName: import.meta.env.PUBLIC_DIRECTOR_NAME ?? '[Director Name Placeholder]',
  totalDemoCatalogCount: 18,
  itemsPerPage: 6,
};

/**
 * Builds a WhatsApp link with optional pre-filled inquiry text.
 */
export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = companyConfig.whatsappNumber.replace(/[^\dX]/g, '');
  const baseUrl = `https://wa.me/${cleanNumber || '628XXXXXXXXXX'}`;
  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
