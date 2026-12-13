export type Locale = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}

export type ProductCategoryId = 'catalysts' | 'adsorbents' | 'specialty';

export type SafetyClassification =
  | 'Non-Hazardous'
  | 'B3 / Regulated'
  | 'Hygroscopic'
  | 'Moisture Sensitive'
  | 'Special Handling'
  | 'Hazardous';

export type SafetyTone = 'success' | 'warning' | 'danger' | 'neutral';

export type IconName =
  | 'flask'
  | 'shield-check'
  | 'truck'
  | 'file-text'
  | 'factory'
  | 'droplet'
  | 'package'
  | 'globe'
  | 'flame'
  | 'check-circle';

export interface ProductSpecRow {
  key: string;
  label: LocalizedText;
  value: string;
  isMono?: boolean;
  isDemo?: boolean;
}

export interface Product {
  code: string;
  slug: string;
  name: LocalizedText;
  category: ProductCategoryId;
  categoryLabel: LocalizedText;
  casNumber: string;
  chemicalFormula: string;
  form: LocalizedText;
  packaging: string[];
  classification: SafetyClassification;
  classificationTone: SafetyTone;
  isDemoData: boolean;
  summary: LocalizedText;
  applications: {
    en: string[];
    id: string[];
  };
  specs: ProductSpecRow[];
  storageNote: LocalizedText;
  mediaPath: string;
  mediaCaption: LocalizedText;
  aspectRatio: '4:3' | '1:1';
}

export interface CategoryOverview {
  id: ProductCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel: LocalizedText;
  imagePath: string;
}

export interface IndustrySector {
  index: string;
  id: string;
  icon: IconName;
  title: LocalizedText;
  description: LocalizedText;
}

export interface OperationalPillar {
  number: string;
  icon: IconName;
  title: LocalizedText;
  description: LocalizedText;
}

export interface TechnicalDocumentType {
  id: 'tds' | 'msds' | 'coa';
  badge: string;
  icon: IconName;
  title: LocalizedText;
  description: LocalizedText;
  metaPlaceholder: string;
}

export interface AboutHighlightCard {
  tag: LocalizedText;
  icon: IconName;
  title: LocalizedText;
  description: LocalizedText;
}

export interface CompanyConfig {
  companyName: string;
  brandShort: string;
  brandSub: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  businessEmail: string;
  companyAddress: string;
  businessHours: string;
  legalRegistration: string;
  directorName: string;
  totalDemoCatalogCount: number;
  itemsPerPage: number;
}
