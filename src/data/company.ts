import type {
  AboutHighlightCard,
  CategoryOverview,
  IndustrySector,
  OperationalPillar,
  TechnicalDocumentType,
} from '../types/domain';

export const coreCategories: CategoryOverview[] = [
  {
    id: 'catalysts',
    title: {
      en: 'Catalysts',
      id: 'Katalis (Catalysts)',
    },
    description: {
      en: 'Alumina-supported and metal-oxide process catalysts for petrochemical conversion, hydrogenation, and sulfur recovery units.',
      id: 'Katalis berbasis alumina dan oksida logam untuk unit konversi petrokimia, hidrogenasi, serta pemulihan sulfur industri.',
    },
    ctaLabel: {
      en: 'Learn More →',
      id: 'Pelajari Lebih Lanjut →',
    },
    imagePath: '/images/product-molecular-sieve.jpg',
  },
  {
    id: 'adsorbents',
    title: {
      en: 'Adsorbents',
      id: 'Adsorben (Adsorbents)',
    },
    description: {
      en: 'Activated alumina, molecular sieves, silica gel, and activated carbon engineered for dehydration, impurity capture, and gas purification.',
      id: 'Activated alumina, molecular sieve, silica gel, dan karbon aktif untuk dehidrasi gas, pemurnian aliran proses, serta penangkapan pengotor.',
    },
    ctaLabel: {
      en: 'Learn More →',
      id: 'Pelajari Lebih Lanjut →',
    },
    imagePath: '/images/product-alumina.jpg',
  },
  {
    id: 'specialty',
    title: {
      en: 'Specialty & Industrial Chemicals',
      id: 'Bahan Kimia Khusus & Industri',
    },
    description: {
      en: 'Process reagents, water treatment chemicals, and industrial additives supplied in standardized bulk and drum packaging.',
      id: 'Reagen proses, bahan kimia pengolahan air, dan aditif industri dalam kemasan drum baja, IBC tank, maupun jumbo bag terstandar.',
    },
    ctaLabel: {
      en: 'Learn More →',
      id: 'Pelajari Lebih Lanjut →',
    },
    imagePath: '/images/product-specialty-naoh.jpg',
  },
];

export const industrySectors: IndustrySector[] = [
  {
    index: '01',
    id: 'oil-gas',
    icon: 'flame',
    title: {
      en: 'Oil & Gas',
      id: 'Minyak & Gas Bumi',
    },
    description: {
      en: 'Natural gas dehydration, H2S sulfur removal, and mercury/CO2 purification beds.',
      id: 'Dehidrasi gas alam, penghilangan sulfur H2S, serta bed pemurnian merkuri dan CO2.',
    },
  },
  {
    index: '02',
    id: 'petrochemical',
    icon: 'factory',
    title: {
      en: 'Petrochemical',
      id: 'Petrokimia',
    },
    description: {
      en: 'Olefin drying, catalytic conversion media, and aromatic stream guard beds.',
      id: 'Pengeringan olefin, media konversi katalitik, serta bed pelindung aliran aromatik.',
    },
  },
  {
    index: '03',
    id: 'water-treatment',
    icon: 'droplet',
    title: {
      en: 'Water & Wastewater Treatment',
      id: 'Pengolahan Air & Limbah',
    },
    description: {
      en: 'Granular activated carbon filtration, dechlorination, and chemical dosing reagents.',
      id: 'Filtrasi karbon aktif granular, deklorinasi, dan reagen dosis pengolahan air industri.',
    },
  },
  {
    index: '04',
    id: 'oleochemical',
    icon: 'flask',
    title: {
      en: 'Oleochemical',
      id: 'Oleokimia',
    },
    description: {
      en: 'Fatty acid hydrogenation catalysts, bleaching earth support, and decolorization media.',
      id: 'Katalis hidrogenasi asam lemak, pendukung bleaching earth, serta media dekolorisasi.',
    },
  },
  {
    index: '05',
    id: 'power-plant',
    icon: 'globe',
    title: {
      en: 'Power Plant',
      id: 'Pembangkit Listrik',
    },
    description: {
      en: 'Demineralization resin support, boiler treatment chemicals, and transformer/gas drying.',
      id: 'Media pendukung resin demineralisasi, kimia boiler, dan pengeringan minyak trafo.',
    },
  },
];

export const operationalPillars: OperationalPillar[] = [
  {
    number: '01',
    icon: 'globe',
    title: {
      en: 'Reliable Supply Chain',
      id: 'Rantai Pasok Andal',
    },
    description: {
      en: 'Structured sourcing coordination designed to support continuous industrial plant turnarounds and scheduled replenishment.',
      id: 'Koordinasi pengadaan terstruktur untuk mendukung jadwal turnaround pabrik dan pengisian ulang berkala.',
    },
  },
  {
    number: '02',
    icon: 'file-text',
    title: {
      en: 'Technical Documentation',
      id: 'Dokumentasi Teknis',
    },
    description: {
      en: 'Organized access to Technical Data Sheets (TDS), Safety Data Sheets (MSDS/SDS), and Certificates of Analysis (COA).',
      id: 'Akses terorganisir untuk Technical Data Sheet (TDS), Safety Data Sheet (MSDS/SDS), dan Certificate of Analysis (COA).',
    },
  },
  {
    number: '03',
    icon: 'shield-check',
    title: {
      en: 'Quality Assurance',
      id: 'Jaminan Mutu Batch',
    },
    description: {
      en: 'Batch specification alignment against customer engineering tolerances, mesh grading, and moisture requirements.',
      id: 'Penyelarasan spesifikasi batch terhadap toleransi rekayasa pelanggan, ukuran mesh, dan batas kadar air.',
    },
  },
  {
    number: '04',
    icon: 'truck',
    title: {
      en: 'Industrial Distribution',
      id: 'Distribusi Industri',
    },
    description: {
      en: 'Standardized industrial packaging across steel drums, jumbo bags, 25 kg sacks, and IBC totes.',
      id: 'Kemasan industri terstandar meliputi drum baja, jumbo bag, karung 25 kg, dan IBC tote.',
    },
  },
  {
    number: '05',
    icon: 'check-circle',
    title: {
      en: 'Technical Product Support',
      id: 'Dukungan Teknis Produk',
    },
    description: {
      en: 'Direct commercial and technical coordination for product grade selection and multi-line RFQ evaluation.',
      id: 'Koordinasi komersial dan teknis langsung untuk pemilihan grade serta evaluasi RFQ multi-produk.',
    },
  },
];

export const technicalDocuments: TechnicalDocumentType[] = [
  {
    id: 'tds',
    badge: 'TDS · PDF',
    icon: 'file-text',
    title: {
      en: 'Technical Data Sheet (TDS)',
      id: 'Lembar Data Teknis (TDS)',
    },
    description: {
      en: 'Physical properties, chemical composition, particle geometry, crush strength, and operating conditions.',
      id: 'Sifat fisika, komposisi kimia, geometri partikel, kuat tekan, dan kondisi operasi proses.',
    },
    metaPlaceholder: '[REV_PLACEHOLDER] · [FILE_SIZE] · Sample Preview',
  },
  {
    id: 'msds',
    badge: 'MSDS / SDS · PDF',
    icon: 'shield-check',
    title: {
      en: 'Material Safety Data Sheet (MSDS/SDS)',
      id: 'Lembar Data Keselamatan (MSDS/SDS)',
    },
    description: {
      en: 'Hazard identification, PPE requirements, storage stability, and regulatory transport handling guidance.',
      id: 'Identifikasi bahaya, persyaratan APD, stabilitas penyimpanan, dan panduan penanganan regulasi.',
    },
    metaPlaceholder: '[REV_PLACEHOLDER] · [FILE_SIZE] · Sample Preview',
  },
  {
    id: 'coa',
    badge: 'COA · BATCH PDF',
    icon: 'check-circle',
    title: {
      en: 'Certificate of Analysis (COA)',
      id: 'Sertifikat Analisis (COA)',
    },
    description: {
      en: 'Lot-specific analytical test results verifying purity, moisture content, and particle size tolerances.',
      id: 'Hasil uji analitik spesifik per lot untuk verifikasi kemurnian, kadar air, dan distribusi ukuran partikel.',
    },
    metaPlaceholder: '[LOT_REF_PLACEHOLDER] · [FILE_SIZE] · Upon Dispatch',
  },
];

export const qualitySafetyCards: AboutHighlightCard[] = [
  {
    tag: { en: '01 · BATCH TRACEABILITY', id: '01 · KETERTELUSURAN BATCH' },
    icon: 'shield-check',
    title: { en: 'Specification & COA Verification', id: 'Verifikasi Spesifikasi & COA' },
    description: {
      en: 'Every batch is verified against target purity, moisture content, particle size, and crush strength with lot-specific Certificate of Analysis (COA).',
      id: 'Setiap batch diverifikasi terhadap target kemurnian, kadar air, ukuran partikel, dan kuat tekan dengan Certificate of Analysis (COA) per lot.',
    },
  },
  {
    tag: { en: '02 · HSE & GHS ALIGNMENT', id: '02 · KESELARASAN HSE & GHS' },
    icon: 'file-text',
    title: { en: 'Complete TDS & MSDS/SDS Access', id: 'Akses Lengkap TDS & MSDS/SDS' },
    description: {
      en: 'Structured Technical Data Sheets and Material Safety Data Sheets provided for engineering review, HSE clearance, and B3/non-hazardous classification.',
      id: 'Technical Data Sheet dan Material Safety Data Sheet terstruktur tersedia untuk tinjauan engineering, izin HSE, dan klasifikasi B3/non-B3.',
    },
  },
  {
    tag: { en: '03 · SAFE STORAGE & HANDLING', id: '03 · PENYIMPANAN & PENANGANAN AMAN' },
    icon: 'package',
    title: { en: 'Segregated Industrial Warehousing', id: 'Pergudangan Industri Tersegregasi' },
    description: {
      en: 'Controlled storage protocols for hygroscopic molecular sieves, metal-oxide catalysts, and corrosive liquid reagents to preserve product integrity.',
      id: 'Protokol penyimpanan terkendali untuk molecular sieve higroskopis, katalis oksida logam, dan reagen cair korosif guna menjaga integritas produk.',
    },
  },
];

export const distributionCards: AboutHighlightCard[] = [
  {
    tag: { en: '01 · PACKAGING FLEXIBILITY', id: '01 · FLEKSIBILITAS KEMASAN' },
    icon: 'package',
    title: { en: 'Standardized Industrial Formats', id: 'Format Kemasan Industri Terstandar' },
    description: {
      en: 'Available in Steel/HDPE Drums, Jumbo Bags (FIBC), 25 kg Sacks, and 1000 L IBC Tanks tailored to plant unloading equipment.',
      id: 'Tersedia dalam Drum Baja/HDPE, Jumbo Bag (FIBC), Karung 25 kg, dan IBC Tank 1000 L yang disesuaikan dengan fasilitas bongkar muat pabrik.',
    },
  },
  {
    tag: { en: '02 · SCHEDULED FULFILLMENT', id: '02 · PENGIRIMAN TERJADWAL' },
    icon: 'truck',
    title: { en: 'Turnaround & Replenishment Logistics', id: 'Logistik Turnaround & Pengisian Ulang' },
    description: {
      en: 'Coordinated dispatch planning for scheduled plant turnarounds, catalyst change-outs, and recurring industrial chemical replenishment.',
      id: 'Perencanaan pengiriman terkoordinasi untuk jadwal turnaround pabrik, penggantian katalis, dan pasokan kimia industri berkala.',
    },
  },
  {
    tag: { en: '03 · RESPONSIVE SERVICE', id: '03 · LAYANAN RESPONSIF' },
    icon: 'check-circle',
    title: { en: 'Direct WhatsApp Commercial Desk', id: 'Meja Komersial WhatsApp Langsung' },
    description: {
      en: 'Single-channel direct communication via WhatsApp for stock checks, lead-time estimates, and technical specification alignment.',
      id: 'Komunikasi langsung satu kanal via WhatsApp untuk pengecekan stok, estimasi lead time, dan penyelarasan spesifikasi teknis.',
    },
  },
];
