import type { Product } from '../types/domain';

/**
 * Static demo product catalog (no database).
 * All specifications and hazard badges are explicitly marked as Demo Data.
 * Never assign production hazard ratings without verified SDS/MSDS documentation.
 */
export const demoProducts: Product[] = [
  {
    code: 'ARC-ADS-AL204',
    slug: 'activated-alumina-3-5mm',
    name: {
      en: 'Activated Alumina 3–5 mm Spherical',
      id: 'Activated Alumina 3–5 mm Sferis',
    },
    category: 'adsorbents',
    categoryLabel: {
      en: 'Adsorbents',
      id: 'Adsorben',
    },
    casNumber: '1344-28-1',
    chemicalFormula: 'Al2O3',
    form: {
      en: 'Sphere',
      id: 'Sferis (Sphere)',
    },
    packaging: ['Jumbo Bag (FIBC)', 'Steel / HDPE Drum'],
    classification: 'Non-Hazardous',
    classificationTone: 'success',
    isDemoData: true,
    summary: {
      en: 'High-crush-strength porous aluminum oxide spheres engineered for deep natural gas dehydration, liquid hydrocarbon drying, and acidic impurity removal.',
      id: 'Bola aluminium oksida berpori dengan kuat tekan tinggi untuk dehidrasi gas alam mendalam, pengeringan hidrokarbon cair, dan penghilangan pengotor asam.',
    },
    applications: {
      en: [
        'Natural Gas & Air Dehydration',
        'Liquid Hydrocarbon Drying',
        'HF & Acidic Impurity Removal',
      ],
      id: [
        'Dehidrasi Gas Alam & Udara',
        'Pengeringan Hidrokarbon Cair',
        'Penghilangan HF & Pengotor Asam',
      ],
    },
    specs: [
      {
        key: 'cas_number',
        label: { en: 'CAS Number', id: 'Nomor CAS' },
        value: '1344-28-1',
        isMono: true,
      },
      {
        key: 'chemical_formula',
        label: { en: 'Chemical Formula', id: 'Rumus Kimia' },
        value: 'Al2O3 (Activated Aluminum Oxide)',
        isMono: true,
      },
      {
        key: 'physical_form',
        label: { en: 'Physical Form & Size', id: 'Bentuk Fisik & Ukuran' },
        value: 'Spherical Bead · 3–5 mm',
        isMono: true,
      },
      {
        key: 'surface_area',
        label: { en: 'Surface Area (BET)', id: 'Luas Permukaan (BET)' },
        value: '≥ 320 m²/g (Demo)',
        isMono: true,
        isDemo: true,
      },
      {
        key: 'crush_strength',
        label: { en: 'Crush Strength', id: 'Kuat Tekan (Crush Strength)' },
        value: '≥ 120 N (Demo)',
        isMono: true,
        isDemo: true,
      },
      {
        key: 'bulk_density',
        label: { en: 'Bulk Density', id: 'Densitas Curah (Bulk Density)' },
        value: '720–760 kg/m³ (Demo)',
        isMono: true,
        isDemo: true,
      },
    ],
    storageNote: {
      en: 'Keep sealed in dry, ventilated warehouse away from moisture.',
      id: 'Simpan tertutup rapat di gudang kering dan berventilasi, jauh dari kelembapan.',
    },
    mediaPath: '/images/product-alumina.jpg',
    mediaCaption: {
      en: 'SAMPLE MEDIA · ACTIVATED ALUMINA SPHERICAL BEADS (3–5 MM)',
      id: 'MEDIA SAMPEL · BUTIRAN SFERIS ACTIVATED ALUMINA (3–5 MM)',
    },
    aspectRatio: '4:3',
  },
  {
    code: 'ARC-ADS-MS13X',
    slug: 'molecular-sieve-13x',
    name: {
      en: 'Molecular Sieve 13X (10 Å Pore)',
      id: 'Molecular Sieve 13X (Pori 10 Å)',
    },
    category: 'adsorbents',
    categoryLabel: {
      en: 'Adsorbents',
      id: 'Adsorben',
    },
    casNumber: '63231-69-6',
    chemicalFormula: 'Na86[(AlO2)86(SiO2)106]·xH2O',
    form: {
      en: 'Pellet',
      id: 'Pelet (Pellet)',
    },
    packaging: ['Steel / HDPE Drum', 'Jumbo Bag (FIBC)'],
    classification: 'Hygroscopic',
    classificationTone: 'warning',
    isDemoData: true,
    summary: {
      en: 'Alkali aluminosilicate adsorbent designed for simultaneous CO2, H2O, and sulfur mercaptan removal in gas streams.',
      id: 'Adsorben alkali aluminosilikat untuk penghilangan simultan CO2, H2O, dan sulfur merkaptan pada aliran gas proses.',
    },
    applications: {
      en: [
        'Air Separation Unit (ASU) Pre-purification',
        'CO2 & H2O Co-adsorption',
        'Natural Gas Sweetening & Desulfurization',
      ],
      id: [
        'Pra-pemurnian Unit Pemisahan Udara (ASU)',
        'Ko-adsorpsi CO2 & H2O',
        'Pemurnian & Desulfurisasi Gas Alam',
      ],
    },
    specs: [
      {
        key: 'cas_number',
        label: { en: 'CAS Number', id: 'Nomor CAS' },
        value: '63231-69-6',
        isMono: true,
      },
      {
        key: 'chemical_formula',
        label: { en: 'Chemical Formula', id: 'Rumus Kimia' },
        value: 'NaX Aluminosilicate (10 Å)',
        isMono: true,
      },
      {
        key: 'physical_form',
        label: { en: 'Physical Form & Size', id: 'Bentuk Fisik & Ukuran' },
        value: 'Extruded Pellet · 1.6 / 3.2 mm',
        isMono: true,
      },
      {
        key: 'bulk_density',
        label: { en: 'Bulk Density', id: 'Densitas Curah (Bulk Density)' },
        value: '640–680 kg/m³ (Demo)',
        isMono: true,
        isDemo: true,
      },
    ],
    storageNote: {
      en: 'Hygroscopic media; store in hermetically sealed steel drums with moisture barrier.',
      id: 'Media higroskopis; simpan dalam drum baja tertutup kedap dengan pelindung kelembapan.',
    },
    mediaPath: '/images/product-molecular-sieve.jpg',
    mediaCaption: {
      en: 'SAMPLE MEDIA · MOLECULAR SIEVE 13X EXTRUDED PELLETS',
      id: 'MEDIA SAMPEL · PELET EKSTRUSI MOLECULAR SIEVE 13X',
    },
    aspectRatio: '4:3',
  },
  {
    code: 'ARC-ADS-AC040',
    slug: 'extruded-activated-carbon-4mm',
    name: {
      en: 'Extruded Activated Carbon 4 mm Pellet',
      id: 'Karbon Aktif Ekstrusi Pelet 4 mm',
    },
    category: 'adsorbents',
    categoryLabel: {
      en: 'Adsorbents',
      id: 'Adsorben',
    },
    casNumber: '7440-44-0',
    chemicalFormula: 'C (Activated Carbon)',
    form: {
      en: 'Pellet',
      id: 'Pelet (Pellet)',
    },
    packaging: ['25 kg Sack', 'Jumbo Bag (FIBC)'],
    classification: 'Non-Hazardous',
    classificationTone: 'success',
    isDemoData: true,
    summary: {
      en: 'Coal-based cylindrical activated carbon for vapor-phase VOC capture, H2S scrubbing, and gas purification.',
      id: 'Karbon aktif silindris berbasis batu bara untuk penangkapan VOC fase uap, scrubbing H2S, dan pemurnian gas.',
    },
    applications: {
      en: [
        'Vapor-Phase VOC Capture',
        'H2S & Odor Scrubbing',
        'Biogas & Industrial Gas Purification',
      ],
      id: [
        'Penangkapan VOC Fase Uap',
        'Scrubbing H2S & Pengendalian Bau',
        'Pemurnian Biogas & Gas Industri',
      ],
    },
    specs: [
      {
        key: 'cas_number',
        label: { en: 'CAS Number', id: 'Nomor CAS' },
        value: '7440-44-0',
        isMono: true,
      },
      {
        key: 'chemical_formula',
        label: { en: 'Chemical Composition', id: 'Komposisi Kimia' },
        value: 'C (Coal-Based Activated Carbon)',
        isMono: true,
      },
      {
        key: 'physical_form',
        label: { en: 'Physical Form & Size', id: 'Bentuk Fisik & Ukuran' },
        value: 'Cylindrical Pellet · 4.0 mm',
        isMono: true,
      },
      {
        key: 'iodine_number',
        label: { en: 'Iodine Number', id: 'Bilangan Iodin' },
        value: '≥ 950 mg/g (Demo)',
        isMono: true,
        isDemo: true,
      },
    ],
    storageNote: {
      en: 'Store in dry covered warehouse away from strong oxidizers and ignition sources.',
      id: 'Simpan di gudang tertutup yang kering, jauh dari oksidator kuat dan sumber api.',
    },
    mediaPath: '/images/product-activated-carbon.jpg',
    mediaCaption: {
      en: 'SAMPLE MEDIA · EXTRUDED ACTIVATED CARBON 4 MM PELLETS',
      id: 'MEDIA SAMPEL · PELET KARBON AKTIF EKSTRUSI 4 MM',
    },
    aspectRatio: '4:3',
  },
  {
    code: 'ARC-CAT-CM310',
    slug: 'como-al2o3-hds-catalyst',
    name: {
      en: 'CoMo / Al2O3 Hydrodesulfurization Catalyst',
      id: 'Katalis Hidrodesulfurisasi CoMo / Al2O3',
    },
    category: 'catalysts',
    categoryLabel: {
      en: 'Catalysts',
      id: 'Katalis',
    },
    casNumber: '1317-33-5',
    chemicalFormula: 'CoO-MoO3 / Al2O3',
    form: {
      en: 'Pellet',
      id: 'Pelet Trilobe',
    },
    packaging: ['Steel Drum'],
    classification: 'Special Handling',
    classificationTone: 'warning',
    isDemoData: true,
    summary: {
      en: 'Cobalt-molybdenum supported alumina trilobe catalyst for sulfur removal in refinery and gas streams.',
      id: 'Katalis trilobe kobalt-molibdenum pada penyangga alumina untuk penghilangan sulfur pada aliran kilang dan gas.',
    },
    applications: {
      en: [
        'Refinery Hydrodesulfurization (HDS)',
        'Synthesis Gas Sulfur Conversion',
        'Naphtha & Distillate Hydrotreating',
      ],
      id: [
        'Hidrodesulfurisasi Kilang (HDS)',
        'Konversi Sulfur Gas Sintesis',
        'Hydrotreating Nafta & Distilat',
      ],
    },
    specs: [
      {
        key: 'cas_number',
        label: { en: 'CAS Number', id: 'Nomor CAS' },
        value: '1317-33-5',
        isMono: true,
      },
      {
        key: 'chemical_formula',
        label: { en: 'Active Phase / Support', id: 'Fasa Aktif / Penyangga' },
        value: 'CoO-MoO3 / γ-Al2O3',
        isMono: true,
      },
      {
        key: 'physical_form',
        label: { en: 'Physical Form & Geometry', id: 'Bentuk Fisik & Geometri' },
        value: 'Trilobe Extrudate · 1.6 mm',
        isMono: true,
      },
      {
        key: 'surface_area',
        label: { en: 'Surface Area (BET)', id: 'Luas Permukaan (BET)' },
        value: '≥ 220 m²/g (Demo)',
        isMono: true,
        isDemo: true,
      },
    ],
    storageNote: {
      en: 'Special Handling Required: store in sealed steel drums with moisture & dust protection per SDS.',
      id: 'Memerlukan Penanganan Khusus: simpan dalam drum baja tersegel dengan perlindungan kelembapan & debu sesuai SDS.',
    },
    mediaPath: '/images/hero-facility.jpg',
    mediaCaption: {
      en: 'SAMPLE MEDIA · HYDRODESULFURIZATION CATALYST APPLICATION',
      id: 'MEDIA SAMPEL · APLIKASI KATALIS HIDRODESULFURISASI',
    },
    aspectRatio: '4:3',
  },
  {
    code: 'ARC-ADS-SG025',
    slug: 'silica-gel-white-2-5mm',
    name: {
      en: 'Silica Gel White Desiccant Beads 2–5 mm',
      id: 'Silica Gel Putih Butiran Desikan 2–5 mm',
    },
    category: 'adsorbents',
    categoryLabel: {
      en: 'Adsorbents',
      id: 'Adsorben',
    },
    casNumber: '112926-00-8',
    chemicalFormula: 'SiO2·nH2O',
    form: {
      en: 'Sphere',
      id: 'Sferis (Beads)',
    },
    packaging: ['25 kg Sack', 'Steel / HDPE Drum'],
    classification: 'Moisture Sensitive',
    classificationTone: 'warning',
    isDemoData: true,
    summary: {
      en: 'Indicator-free amorphous silicon dioxide desiccant spheres for air drying, instrument gas, and moisture control.',
      id: 'Butiran desikan silikon dioksida amorf bebas indikator untuk pengeringan udara, gas instrumen, dan kontrol kelembapan.',
    },
    applications: {
      en: [
        'Compressed Air & Instrument Gas Drying',
        'Transformer Breather Moisture Control',
        'Industrial Packaging Dehydration',
      ],
      id: [
        'Pengeringan Udara Terkompresi & Gas Instrumen',
        'Kontrol Kelembapan Breather Trafo',
        'Dehidrasi Kemasan Industri',
      ],
    },
    specs: [
      {
        key: 'cas_number',
        label: { en: 'CAS Number', id: 'Nomor CAS' },
        value: '112926-00-8',
        isMono: true,
      },
      {
        key: 'chemical_formula',
        label: { en: 'Chemical Formula', id: 'Rumus Kimia' },
        value: 'SiO2·nH2O (Amorphous)',
        isMono: true,
      },
      {
        key: 'physical_form',
        label: { en: 'Physical Form & Size', id: 'Bentuk Fisik & Ukuran' },
        value: 'Spherical Bead · 2–5 mm',
        isMono: true,
      },
      {
        key: 'adsorption_capacity',
        label: { en: 'Moisture Adsorption (RH 90%)', id: 'Kapasitas Adsorpsi (RH 90%)' },
        value: '≥ 34% wt (Demo)',
        isMono: true,
        isDemo: true,
      },
    ],
    storageNote: {
      en: 'Moisture Sensitive: keep liner sealed inside dry warehouse before charging into dryer vessels.',
      id: 'Sensitif Kelembapan: jaga liner tetap tersegel di gudang kering sebelum pengisian ke bejana pengering.',
    },
    mediaPath: '/images/product-silica-gel.jpg',
    mediaCaption: {
      en: 'SAMPLE MEDIA · SILICA GEL WHITE DESICCANT BEADS (2–5 MM)',
      id: 'MEDIA SAMPEL · BUTIRAN DESIKAN SILICA GEL PUTIH (2–5 MM)',
    },
    aspectRatio: '4:3',
  },
  {
    code: 'ARC-CHM-NA480',
    slug: 'sodium-hydroxide-48-industrial',
    name: {
      en: 'Sodium Hydroxide Solution 48% (Industrial)',
      id: 'Larutan Natrium Hidroksida 48% (Industri)',
    },
    category: 'specialty',
    categoryLabel: {
      en: 'Specialty & Industrial Chemicals',
      id: 'Bahan Kimia Khusus & Industri',
    },
    casNumber: '1310-73-2',
    chemicalFormula: 'NaOH (aq) 48%',
    form: {
      en: 'Liquid',
      id: 'Cair (Liquid)',
    },
    packaging: ['1000 L IBC Tank', 'HDPE Drum'],
    classification: 'Hazardous',
    classificationTone: 'danger',
    isDemoData: true,
    summary: {
      en: 'Aqueous caustic soda reagent for industrial pH neutralization, scrubber dosing, and boiler water treatment.',
      id: 'Reagen soda kaustik cair untuk netralisasi pH industri, dosing scrubber, dan pengolahan air boiler.',
    },
    applications: {
      en: [
        'Industrial Effluent pH Neutralization',
        'Acid Gas Scrubber Dosing',
        'Boiler & Demineralization Regeneration',
      ],
      id: [
        'Netralisasi pH Air Limbah Industri',
        'Dosing Scrubber Gas Asam',
        'Regenerasi Resin Demineralisasi & Boiler',
      ],
    },
    specs: [
      {
        key: 'cas_number',
        label: { en: 'CAS Number', id: 'Nomor CAS' },
        value: '1310-73-2',
        isMono: true,
      },
      {
        key: 'chemical_formula',
        label: { en: 'Chemical Formula', id: 'Rumus Kimia' },
        value: 'NaOH (48% w/w Aqueous)',
        isMono: true,
      },
      {
        key: 'physical_form',
        label: { en: 'Physical Form', id: 'Bentuk Fisik' },
        value: 'Clear Corrosive Liquid',
        isMono: true,
      },
      {
        key: 'specific_gravity',
        label: { en: 'Specific Gravity (20 °C)', id: 'Berat Jenis (20 °C)' },
        value: '1.50–1.52 (Demo)',
        isMono: true,
        isDemo: true,
      },
    ],
    storageNote: {
      en: 'Corrosive / Hazardous (Demo): store in alkali-resistant HDPE/IBC containment with PPE & eyewash compliance.',
      id: 'Korosif / Berbahaya (Demo): simpan dalam kontainer HDPE/IBC tahan alkali dengan kepatuhan APD & eyewash.',
    },
    mediaPath: '/images/product-specialty-naoh.jpg',
    mediaCaption: {
      en: 'SAMPLE MEDIA · INDUSTRIAL LIQUID REAGENT PACKAGING',
      id: 'MEDIA SAMPEL · KEMASAN REAGEN CAIR INDUSTRI',
    },
    aspectRatio: '4:3',
  },
];

export function getProductByCode(code: string): Product | undefined {
  return demoProducts.find((p) => p.code.toLowerCase() === code.toLowerCase());
}
