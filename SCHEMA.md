# SCHEMA.md — Skema Data Statis (Tanpa Database)

Dokumen ini mendefinisikan struktur data statis yang *type-safe* untuk aplikasi web **PT Arunika Chemical Trading** (Astro SSG + TypeScript). **Aplikasi ini tidak menggunakan database**; seluruh katalog produk, sektor industri, pilar operasional, dokumentasi teknis, dan kamus lokalisasi (`EN` / `ID`) disimpan sebagai modul TypeScript lokal di `src/data/`, `src/config/`, dan `src/i18n/`.

---

## 1. Prinsip Arsitektur Data

1. **Zero Database / Build-Time Static Generation**:
   - Halaman dinamis seperti `/products/[code]` dan `/id/products/[code]` dibangkitkan saat *build time* via `getStaticPaths()` dari `src/data/products.ts`.
   - Pencarian, filter kategori/kemasan, perpindahan tampilan (`Card` / `Table`), dan pengurutan katalog berjalan *client-side* di atas dataset statis yang sudah tervalidasi saat kompilasi.
2. **Invarian Teknis Lintas Bahasa (`EN` / `ID`)**:
   - Nilai `code` (`ARC-*`), `casNumber`, `chemicalFormula`, serta satuan/nilai spesifikasi numerik (`m²/g`, `N`, `kg/m³`, `mm`, `Å`) **tidak pernah diterjemahkan** agar konsisten untuk engineering dan procurement.
3. **Integritas Keselamatan & Batas Demo Data**:
   - Setiap entri demo wajib menyertakan `isDemoData: true` dan `classificationNotice`.
   - Nilai `classification` (`Non-Hazardous`, `Hygroscopic`, `Moisture Sensitive`, `Special Handling`, `B3 / Regulated`, `Hazardous`) dipetakan ke token semantik (`success`, `warning`, `danger`) dan tidak boleh diklaim sebagai status produksi tanpa verifikasi dokumen SDS/MSDS resmi.
4. **Eksternalisasi Placeholder**:
   - Seluruh kontak (`whatsappNumber`, `whatsappDisplay`, `businessEmail`), alamat, jam operasional, legalitas (`NIB`), dan nama direksi dipusatkan pada `src/config/company.ts` yang membaca variabel lingkungan `PUBLIC_*`.

---

## 2. Entitas & Kontrak Tipe (`src/types/domain.ts`)

### 2.1 `Locale` & `LocalizedText`
```ts
export type Locale = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}
```

### 2.2 `Product` & Spesifikasi Kimia
```ts
export type ProductCategoryId = 'catalysts' | 'adsorbents' | 'specialty';

export type SafetyClassification =
  | 'Non-Hazardous'
  | 'B3 / Regulated'
  | 'Hygroscopic'
  | 'Moisture Sensitive'
  | 'Special Handling'
  | 'Hazardous';

export type SafetyTone = 'success' | 'warning' | 'danger' | 'neutral';

export interface ProductSpecRow {
  key: string;             // Identifier stabil, mis. "cas_number"
  label: LocalizedText;    // Label baris tabel spesifikasi
  value: string;           // Nilai teknis (dirender dengan JetBrains Mono)
  isMono?: boolean;        // Default true untuk CAS, rumus, dimensi, dan angka
  isDemo?: boolean;
}

export interface Product {
  code: string;            // Primary key statis, mis. "ARC-ADS-AL204"
  slug: string;            // URL-friendly slug opsional
  name: LocalizedText;
  category: ProductCategoryId;
  categoryLabel: LocalizedText;
  casNumber: string;       // Invarian, mis. "1344-28-1"
  chemicalFormula: string; // Invarian, mis. "Al2O3"
  form: LocalizedText;     // Contoh: "Sphere" / "Bola (Sphere)"
  packaging: string[];     // Contoh: ["Jumbo Bag (FIBC)", "Steel / HDPE Drum"]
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
  mediaPath: string;       // Path relatif di public/images/, mis. "/images/prod-alumina.jpg"
  mediaCaption: LocalizedText;
  aspectRatio: '4:3' | '1:1';
}
```

### 2.3 Kategori, Sektor Industri, Pilar & Dokumen Teknis
```ts
export interface CategoryOverview {
  id: ProductCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel: LocalizedText;
  imagePath: string;
  href: {
    en: string;
    id: string;
  };
}

export interface IndustrySector {
  index: string;           // "01" .. "05"
  id: string;
  icon: 'flame' | 'factory' | 'droplet' | 'flask' | 'globe';
  title: LocalizedText;
  description: LocalizedText;
}

export interface OperationalPillar {
  number: string;          // "01" .. "05"
  icon: 'globe' | 'file-text' | 'shield-check' | 'truck' | 'check-circle';
  title: LocalizedText;
  description: LocalizedText;
}

export interface TechnicalDocumentType {
  id: 'tds' | 'msds' | 'coa';
  badge: string;           // "TDS · PDF" | "MSDS / SDS · PDF" | "COA · BATCH PDF"
  icon: 'file-text' | 'shield-check' | 'check-circle';
  title: LocalizedText;
  description: LocalizedText;
  metaPlaceholder: string; // "[REV_PLACEHOLDER] · [FILE_SIZE] · Sample Preview"
}
```

### 2.4 Konfigurasi Perusahaan (`CompanyConfig`)
```ts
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
  totalDemoCatalogCount: number; // 18 sesuai desain paginasi Page 1 of 3
  itemsPerPage: number;          // 6 item per halaman
}
```

---

## 3. Pemetaan Dataset Saat Ini (`src/data/products.ts`)

| `code` | `casNumber` | `category` | `classification` | `classificationTone` | `mediaPath` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ARC-ADS-AL204` | `1344-28-1` | `adsorbents` | `Non-Hazardous` | `success` | `/images/product-alumina.jpg` |
| `ARC-ADS-MS13X` | `63231-69-6` | `adsorbents` | `Hygroscopic` | `warning` | `/images/product-molecular-sieve.jpg` |
| `ARC-ADS-AC040` | `7440-44-0` | `adsorbents` | `Non-Hazardous` | `success` | `/images/product-activated-carbon.jpg` |
| `ARC-CAT-CM310` | `1317-33-5` | `catalysts` | `Special Handling` | `warning` | `/images/hero-facility.jpg` |
| `ARC-ADS-SG025` | `112926-00-8` | `adsorbents` | `Moisture Sensitive` | `warning` | `/images/product-silica-gel.jpg` |
| `ARC-CHM-NA480` | `1310-73-2` | `specialty` | `Hazardous` | `danger` | `/images/product-specialty-naoh.jpg` |

> **Catatan Paginasi Demo**: Desain katalog menampilkan 6 produk inti pada halaman 1 dari 3 (`18 total demo entries`). `totalDemoCatalogCount` pada `CompanyConfig` bernilai `18` agar konsisten dengan indikator paginasi di mockup, sementara daftar produk aktif di `src/data/products.ts` berisi 6 entri terverifikasi tanpa mengarang 12 entri tambahan.
