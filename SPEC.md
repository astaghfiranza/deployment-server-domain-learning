# SPEC.md — Spesifikasi Fungsional & Teknis Web App PT Arunika Chemical Trading

Dokumen ini mendefinisikan spesifikasi fungsional, arsitektur informasi, model data, kontrak komponen UI, dan kriteria penerimaan (*acceptance criteria*) untuk implementasi aplikasi web **PT Arunika Chemical Trading** berdasarkan sumber desain [arunika-chemical-complete.figcraft](file:///c:/Work/Asta/company-profile-mcp-learning/arunika-chemical-complete.figcraft).

---

## 1. Tujuan & Ruang Lingkup Produk

- **Nama Aplikasi**: PT Arunika Chemical Trading — Company Profile & Industrial Chemical Catalog.
- **Target Pengguna**: Process Engineer, Plant Operator, HSE Reviewer, dan Tim Procurement B2B.
- **Tujuan Utama**:
  1. Menyajikan kredibilitas korporat, cakupan sektor proses, dan standar kepatuhan (`TDS`, `MSDS/SDS`, `COA`).
  2. Memudahkan pencarian dan peninjauan spesifikasi kimia teknis (CAS number, kode produk, rumus kimia, bentuk fisik, kemasan, status bahaya).
  3. Mengonversi kunjungan menjadi konsultasi teknis atau permintaan penawaran (RFQ) langsung melalui **WhatsApp** (`https://wa.me/<CONFIGURED_NUMBER>`).
- **Di Luar Ruang Lingkup Mockup Saat Ini**: Checkout e-commerce/pembayaran online, portal login pelanggan, dan integrasi ERP real-time.

---

## 2. Peta Rute & Struktur Halaman

| Rute | Sumber Desain (Page / Frame) | Breakpoint di Desain | Status Kesiapan Desain |
| :--- | :--- | :--- | :--- |
| `/` & `/id` | `02 — Homepage` (`310` EN, `496` ID, `679` Mobile, `680` Drawer) | Desktop `1440px`, Mobile `375px` | Lengkap (`EN` & `ID` untuk Desktop; `EN` untuk Mobile + Drawer) |
| `/products` | `03 — Product Catalog` (`797` Desktop Card, `1337` Mobile Card, `1342` Mobile Adaptive Table) | Desktop `1440px`, Mobile `375px` | Card View lengkap; Search/Filter/Adaptive Table tersedia di Mobile & `DS-04` |
| `/products/[code]` | `06 — Product Detail` (`2164`) | Desktop `1440px` | Lengkap di Desktop; Tablet/Mobile diturunkan dari `DS-03` |
| `/about` | `05 — About Us` (`1758`) | Desktop `1440px` | Lengkap di Desktop; Tablet/Mobile diturunkan dari `DS-03` |
| `/#industries` | `02 — Homepage` Section `D. Industries We Serve` (`381` / `567` / `684`) | Desktop `1440px`, Mobile `375px` | Seksi pada Homepage (anchor target dari menu navigasi) |

> **Catatan**: Halaman `04 - Reference` (`1562`) hanya berisi *moodboard* dan referensi kartu; tidak diimplementasikan sebagai halaman produksi.

---

## 3. Spesifikasi Fungsional Per Halaman

### 3.1 Global Chrome: Header, Mobile Drawer & Footer

#### Header Navigation (`71–72px` Desktop / `68px` Mobile)
- **Desktop (`1440px`, container `1280px`, padding `16px 80px`)**:
  - Kiri: `Logo / Horizontal` (`157×39`, `ARUNIKA / CHEMICAL TRADING`).
  - Tengah: 4 tautan navigasi:
    - `EN`: `Home` · `Products` · `Industries & Applications` · `About Us`
    - `ID`: `Beranda` · `Produk` · `Industri & Aplikasi` · `Tentang Kami`
  - Kanan: Pengalih bahasa `EN / ID` + `Button / WhatsApp Primary` (`Contact via WhatsApp` / `Hubungi via WhatsApp`).
- **Mobile (`375px`, tinggi `68px`)**:
  - Kiri: `Logo / Horizontal` (`Mark` + `ARUNIKA`).
  - Kanan: Tombol hamburger `44×44px` membuka `Mobile Navigation Drawer — 375px` (`375×812px`).
- **Mobile Navigation Drawer**:
  - Header drawer: `ARUNIKA · MENU` + tombol tutup `×` (`44×44px`).
  - Daftar link vertikal: `Home (Active)`, `Products Catalog`, `Industries & Applications`, `About Us`.
  - Bagian bawah: `Language: EN (Active) | ID` + `Button / WhatsApp Primary`.

#### Corporate Footer
- **Full Footer (`02 — Homepage`, `05 — About Us`)**:
  - Background gelap (`#0F172A`), padding `48px 80px 32px` (Homepage) dengan gap `40px`.
  - 4 kolom:
    1. Brand (`Logo / Horizontal White`, deskripsi singkat B2B, `[COMPANY ADDRESS PLACEHOLDER]`)
    2. `NAVIGATION` (`Home`, `Product Catalog`, `Industries & Applications`, `About Us`)
    3. `PRODUCT CATEGORIES` (`Catalysts`, `Adsorbents`, `Specialty & Industrial Chemicals`, `Technical Docs (TDS/MSDS/COA)`)
    4. `BUSINESS CONTACT & LEGAL` (`Email`, `WhatsApp`, `Hours`, `Legal / NIB`)
  - Bottom bar: Copyright & disclaimer *Demo Data / Placeholders* + `[Privacy Policy Placeholder] · [Terms of Supply Placeholder]`.
- **Compact Footer (`03 — Product Catalog` `64px`, `06 — Product Detail` `150px`)**:
  - Menampilkan `Logo / Horizontal White` (di Detail), informasi kontak ringkas (`WhatsApp`, `Email`, `Address`), dan disclaimer `Demo Data`.

---

### 3.2 Homepage (`/` dan `/id`)

Terdiri dari 8 band vertikal:
1. **A. Header Navigation**: Sticky/top header dengan active state pada `Home`/`Beranda`.
2. **B. Hero Section (`560px` Desktop / `656px` Mobile)**:
   - Background gambar industri + overlay gradien biru (`HeroBlueGradientOverlay`).
   - Kolom kiri (`852px`): Eyebrow, Headline `Display/Hero` (`44/52px`), Subcopy, 2 CTA (`Button / WhatsApp Primary` label `Request Quote via WhatsApp` / `Minta Penawaran via WhatsApp` + CTA sekunder `Explore Product Catalog` / `Lihat Katalog Produk`), serta Trust Strip (`18+ SKUs · Verified Media`, `TDS · MSDS · COA · Full Compliance Docs`, `Direct WA · Fast Technical Desk` pada EN; spec strip pada ID).
   - Kolom kanan (`380×218px`, padding `28px`, gap `14px`): `Hero Highlight Card` (`SPECIFICATION-VERIFIED SUPPLY` / `Process-Ready Industrial Media` + 3 item centang).
3. **C. Core Product Categories (`922px` Desktop)**:
   - Header seksi + tombol `Browse Full Catalog ->` / `Lihat Katalog Lengkap ->`.
   - 3 kartu horizontal (`1280×222px`): `Catalysts`, `Adsorbents`, `Specialty & Industrial Chemicals`.
   - Setiap kartu memiliki tombol `Learn More →` (`Button Variant=Link`) yang mengarah ke `/products` (disarankan membawa query `?category=...`).
4. **D. Industries We Serve (`392px` Desktop)**:
   - Grid 5 kolom sejajar (`243.2×176px` per kartu, padding `20px`, gap `8px`) dengan ikon (`Flame`, `Factory`, `Droplet`, `Flask`, `Globe`):
     - `01 / SECTOR` Oil & Gas
     - `02 / SECTOR` Petrochemical
     - `03 / SECTOR` Water & Wastewater Treatment
     - `04 / SECTOR` Oleochemical
     - `05 / SECTOR` Power Plant
5. **E. Why Choose Arunika (`428px` Desktop)**:
   - Grid 5 kolom sejajar (`243.2×212px` per kartu, padding `20px`, gap `8px`):
     - `01` Reliable Supply Chain (`Globe`)
     - `02` Technical Documentation (`FileText`)
     - `03` Quality Assurance (`ShieldCheck`)
     - `04` Industrial Distribution (`Truck`)
     - `05` Technical Product Support (`CheckCircle`)
6. **F. Technical Documentation (`456px` Desktop EN / `408px` ID)**:
   - 3 kartu sejajar (`410.67×240px` EN, padding `24px`, gap `12px`): `TDS · PDF`, `MSDS / SDS · PDF`, `COA · BATCH PDF` dengan metadata placeholder (`[REV_PLACEHOLDER]`, `[FILE_SIZE]`, `[LOT_REF_PLACEHOLDER]`).
7. **G. Final Conversion CTA Band (`370px` Desktop, padding `48px 80px`)**:
   - Ajakan penawaran & konsultasi teknis + 2 tombol (`Contact via WhatsApp` + `Browse Product Catalog`).
8. **H. Corporate Footer**: 4 kolom + bottom legal bar.

---

### 3.3 Product Catalog (`/products`)

#### Header & Compliance Strip (`198px`, padding `32px 80px`, gap `20px`)
- Breadcrumb: `Home / Products / Industrial Chemical Catalog`.
- Judul (`H1`, `32/40px`): `Industrial Chemical Product Gallery` + lencana `DEMO DATA · SAMPLE SPECIFICATIONS ONLY`.
- **Packaging & Compliance Strip**: 4 pill horizontal (`38px` tinggi) dengan ikon `Package` / `ShieldCheck`:
  - `Steel / HDPE Drum`
  - `Jumbo Bag (FIBC)`
  - `25 kg Sack & 1000 L IBC`
  - `TDS · MSDS · COA Available`

#### Kontrol Pencarian, Filter & Mode Tampilan
- **Desktop (`797`)**:
  - Workspace (`padding: 32px 80px 48px`) menampilkan `Results Toolbar` (`6 Core Industrial Products · Technical Gallery`), grid 2 kolom × 3 baris kartu horizontal (`628×282px`, gambar `280×280px` + body `346×280px`), dan baris paginasi (`Page 1 of 3 · 18 total demo entries`, tombol `Previous`, `1`, `2`, `3`, `Next`).
  - Integrasi komponen sistem (`DS-04`/`DS-05`): tempatkan `SearchField / Catalog`, `ViewSwitcher` (`Card View | Table View`), `FilterChip / Active`, `EmptyState / Catalog`, dan `LoadingState / Skeleton` pada toolbar workspace agar fitur filter desktop setara dengan mobile.
- **Mobile (`1337` & `1342`)**:
  - `Search & Controls Band`: Breadcrumb `Home / Products`, judul `Product Catalog (Demo)`, input pencarian `44px` (`Search name, chemical, code, or CAS...`), active filter chips (`Adsorbents ×`, `Gas Purification ×`), dan jumlah hasil (`Showing 6 of 18 demo products`).
  - **Card Mode (`1337`)**: Kartu vertikal (`343px` lebar, gambar `341×180px`, body + `Learn More →`).
  - **Adaptive Table Mode (`1342`)**: Header mode `ARUNIKA · CATALOG (TABLE MODE)` + toggle `Cards | Table`. Tiap item tampil sebagai *Adaptive Comparison Row* (`343px` lebar) berisi kode & CAS monospace (`ARC-ADS-AL204 · CAS 1344-28-1`), badge klasifikasi, nama produk, metadata ringkas (`Category | Form | Packaging`), tombol `View Details`, dan tombol `Quote via WhatsApp`.

#### Dataset Produk Demo (Halaman 1 dari 3 — 6 dari 18 Entri)

| Kode Produk | Nama Produk | Kategori | CAS Number | Bentuk | Kemasan | Klasifikasi (Demo) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ARC-ADS-AL204` | Activated Alumina 3–5 mm Spherical | Adsorbents | `1344-28-1` | Sphere | Jumbo Bag (FIBC), Drum | `Non-Hazardous` |
| `ARC-ADS-MS13X` | Molecular Sieve 13X (10 Å Pore) | Adsorbents | `63231-69-6` | Pellet | Drum, Jumbo Bag | `Hygroscopic` |
| `ARC-ADS-AC040` | Extruded Activated Carbon 4 mm Pellet | Adsorbents | `7440-44-0` | Pellet | 25 kg Bag, Jumbo Bag | `Non-Hazardous` |
| `ARC-CAT-CM310` | CoMo / Al2O3 Hydrodesulfurization Catalyst | Catalysts | `1317-33-5` | Pellet | Steel Drum | `Special Handling` |
| `ARC-ADS-SG025` | Silica Gel White Desiccant Beads 2–5 mm | Adsorbents | `112926-00-8` | Sphere | 25 kg Bag, Drum | `Moisture Sensitive` |
| `ARC-CHM-NA480` | Sodium Hydroxide Solution 48% (Industrial) | Specialty | `1310-73-2` | Liquid | IBC Tank, Drum | `Hazardous (Demo)` |

> **Catatan**: 12 entri demo tersisa (halaman 2 dan 3) belum dirinci pada mockup; jika ditambahkan saat implementasi, wajib ditandai sebagai `Demo Data` dan tidak boleh mengarang status hazard tanpa dasar SDS.

---

### 3.4 Product Detail (`/products/[code]`)

Referensi frame `2164` (*Activated Alumina 3–5 mm Spherical*):
1. **Mini Hero (`290px`, padding `40px 80px 44px`, gap `14px`)**:
   - Breadcrumb: `Home / Products / Adsorbents / Activated Alumina 3–5 mm Spherical`.
   - Badge Row: Category + Code pill (`ADSORBENTS · ARC-ADS-AL204`) + Safety/Hazard badge (`Non-Hazardous (Demo)`).
   - Product Title (`H1`) & Ringkasan 1–2 kalimat.
   - CTA: `Button / WhatsApp Primary` (`Inquire via WhatsApp`).
2. **Product Information Workspace (`660px`, horizontal, gap `40px`, padding `48px 80px 64px`)**:
   - **Kolom Kiri (`460px` lebar)**:
     - `Product Media Frame` (`458×377px`, padding `14px`, gap `12px`): Foto produk (`4:3`) + caption monospace (`SAMPLE MEDIA · ACTIVATED ALUMINA SPHERICAL BEADS (3–5 MM)`).
     - `Packaging & Handling Overview` (`458×141px`, padding `20px`, gap `10px`): Standar kemasan dan instruksi penyimpanan.
   - **Kolom Kanan (`780px` lebar)**:
     - `Specs Block` (`780×320px`, gap `12px`): Eyebrow `TECHNICAL SPECIFICATIONS (DEMO DATA)`, judul `Physical & Chemical Properties`, tabel 6 baris kunci-nilai (nilai teknis memakai `JetBrains Mono`):
       1. `CAS Number`: `1344-28-1`
       2. `Chemical Formula`: `Al2O3 (Activated Aluminum Oxide)`
       3. `Physical Form & Size`: `Spherical Bead · 3–5 mm`
       4. `Surface Area (BET)`: `≥ 320 m²/g (Demo)`
       5. `Crush Strength`: `≥ 120 N (Demo)`
       6. `Bulk Density`: `720–760 kg/m³ (Demo)`
     - `Applications Block` (`780×68px`, gap `12px`): Judul `Industrial Applications` + 3 chip aplikasi (`Natural Gas & Air Dehydration`, `Liquid Hydrocarbon Drying`, `HF & Acidic Impurity Removal`).
     - `Docs Block` (`780×112px`, padding `20px`, gap `8px`): Judul `Technical Documentation (TDS · MSDS · COA)` + deskripsi cara meminta TDS/MSDS/COA resmi via WhatsApp.

---

### 3.5 About Us (`/about`)

Referensi frame `1758` (`1440×2730px`):
1. **Company Overview Hero (`459px`)**: Copy kiri (`800px`) + `Overview Media Frame` kanan (`480×331px`: `FacilityPhoto` `476×280px` + `MediaBar` `INDUSTRIAL SUPPLY & TECHNICAL COORDINATION` + badge `VERIFIED B2B`).
2. **Vision & Mission Split Section (`364px`)**: Kartu kontainer `1280×300px` (padding `40px 48px`, gap `40px`), foto `340×220px` + copy `804px`.
3. **Board & Director Quote Section (`426px`)**: Kartu `1280×362px` (padding `0 48px`, gap `48px`), `Director Portrait Frame` (`300×360px`) + kutipan Presiden Direktur (`[Director Name Placeholder]`) + 3 metrik ringkas (`15+ Years`, `Multi-Sector`, `Technical-First`).
4. **Quality & Safety Compliance (`444px`)**: Grid 3 kartu (`410.67×222px`):
   - `01 · BATCH TRACEABILITY` — Specification & COA Verification
   - `02 · HSE & GHS ALIGNMENT` — Complete TDS & MSDS/SDS Access
   - `03 · SAFE STORAGE & HANDLING` — Segregated Industrial Warehousing
5. **Distribution Excellence (`442px`)**: Grid 3 kartu (`410.67×222px`):
   - `01 · PACKAGING FLEXIBILITY` — Standardized Industrial Formats
   - `02 · SCHEDULED FULFILLMENT` — Turnaround & Replenishment Logistics
   - `03 · RESPONSIVE SERVICE` — Direct WhatsApp Commercial Desk
6. **WhatsApp Conversion CTA Band (`252px`)** + **Corporate Footer (`271px`)**.

---

## 4. Model Data & Kontrak Konfigurasi

### 4.1 Skema Data Produk (TypeScript Reference)

```ts
export type ProductCategory = 'Catalysts' | 'Adsorbents' | 'Specialty';
export type SafetyClassification =
  | 'Non-Hazardous'
  | 'B3 / Regulated'
  | 'Hygroscopic'
  | 'Moisture Sensitive'
  | 'Special Handling'
  | 'Hazardous';

export interface ProductSpecRow {
  labelEn: string;
  labelId: string;
  value: string;       // Dirender dengan font monospace bila nilai teknis/numerik
  isDemo?: boolean;
}

export interface Product {
  code: string;        // Contoh: "ARC-ADS-AL204" (Invariant EN/ID)
  slug: string;        // Contoh: "activated-alumina-3-5mm"
  nameEn: string;
  nameId: string;
  category: ProductCategory;
  casNumber: string;   // Contoh: "1344-28-1" (Invariant EN/ID)
  chemicalFormula?: string;
  formEn: string;
  formId: string;
  packaging: string[]; // Contoh: ["Jumbo Bag (FIBC)", "Steel / HDPE Drum"]
  classification: SafetyClassification;
  isDemoData: boolean;
  summaryEn: string;
  summaryId: string;
  applicationsEn: string[];
  applicationsId: string[];
  specs: ProductSpecRow[];
  storageNoteEn: string;
  storageNoteId: string;
  mediaUrl: string;
  mediaCaption: string;
}
```

### 4.2 Eksternalisasi Konfigurasi Perusahaan

Seluruh placeholder wajib dieksternalisasi ke `config/company.ts` atau environment variables (`NEXT_PUBLIC_*` / `VITE_*`):
- `whatsappNumber` (default placeholder: `628XXXXXXXXXX`)
- `whatsappDisplay` (`+62 8XX-XXXX-XXXX`)
- `businessEmail` (`[OFFICIAL BUSINESS EMAIL]`)
- `companyAddress` (`[COMPANY ADDRESS PLACEHOLDER]`)
- `businessHours` (`[BUSINESS HOURS PLACEHOLDER]`)
- `legalRegistration` (`[NIB / LEGAL REGISTRATION]`)

---

## 5. Spesifikasi Komponen UI (`DS-04` & `DS-05`)

1. **Button (`ComponentSet`)**:
   - Varian: `Primary` (`152×41`), `Secondary` (`156×41`), `Outline` (`125×43`), `Ghost` (`113×41`), `Link` (`103×33`, *smartAnimate* hover `120ms easeOut`).
   - State: `Default`, `Hover`, `Disabled`.
   - WhatsApp Buttons: `Button / WhatsApp Primary` (`212×37`) & `Button / WhatsApp Corporate` (`259×37`) dengan `Icon / WhatsApp` (`16×16`).
2. **Form Controls & Validation States**:
   - Semua input teks wajib mendukung 5 state: `Default`, `Focus`, `Error` (border merah `#DC2626` + pesan error), `Disabled`, dan `Success` (pesan `Verified format`).
   - `Checkbox`: 4 state (`Checked=False/True × State=Default/Hover`) dengan transisi `120ms–150ms`.
3. **Badges & Monospace Spec Tags**:
   - `Badge / Non-Hazardous` (Success `#059669` / `#D1FAE5`), `Badge / B3 Regulated` & `Badge / Hygroscopic` (Warning `#D97706` / `#FEF3C7`), `Badge / Hazardous` (Danger `#DC2626` / `#FEE2E2`), `Badge / Category`.
   - `SpecTag / CAS`, `SpecTag / ProductCode`, `SpecTag / FormulaMesh` wajib menggunakan `JetBrains Mono`.
4. **Catalog Composite Controls**:
   - `SearchField / Catalog` (`738×49`, hint `CAS / Code / Name`), `ViewSwitcher` (`195×42`), `FilterChip / Active` (`167×33`), `Breadcrumb / Default`, `Pagination / Default`, `DocumentCard / Default` (`529×88`), `Toast / RFQ Added` (`529×40`), `EmptyState / Catalog`, dan `LoadingState / Skeleton`.

---

## 6. Persyaratan Non-Fungsional & Kepatuhan

1. **Aksesibilitas & Target Sentuh**:
   - Ukuran target sentuh interaktif pada mobile minimal `44×44px` (mengikuti tombol hamburger & close drawer `44×44px`).
   - Kontras teks memenuhi standar WCAG AA (`#0F172A` / `#334155` di atas `#FFFFFF` / `#F8FAFC`).
2. **Integritas Data & Keselamatan Kimia**:
   - Dilarang menampilkan label `Hazardous`, `Non-Hazardous`, atau `B3` sebagai klaim produksi tanpa dukungan dokumen SDS/MSDS resmi.
   - Selama data belum final, banner/lencana `DEMO DATA` harus tetap terlihat.
3. **Konsistensi Visual (Design Tokens)**:
   - Rasio warna 60% putih, 30% slate, <10% aksen biru/hijau.
   - Elevasi *border-first* (`1px solid #E2E8F0`); bayangan hanya untuk elemen overlay.
   - Tipografi monospace (`JetBrains Mono`) **hanya** untuk kode, CAS, rumus kimia, dan angka spesifikasi.

---

## 7. Kriteria Penerimaan (Acceptance Criteria)

- [ ] Seluruh halaman (`/`, `/id`, `/products`, `/products/[code]`, `/about`) dapat diakses tanpa broken link dan sesuai token `DS-01`–`DS-03`.
- [ ] Toggle `EN` / `ID` mengganti seluruh salinan antarmuka, sementara CAS number, rumus kimia, dan kode produk (`ARC-*`) tetap invarian.
- [ ] Pencarian katalog dapat mencocokkan nama produk, kategori, kode produk, dan CAS number secara *case-insensitive*; hasil kosong menampilkan `EmptyState / Catalog` dengan tombol `Reset All Filters` dan `Submit Sourcing Inquiry`.
- [ ] Seluruh CTA WhatsApp membuka URL `https://wa.me/<CONFIGURED_NUMBER>` dengan aman (`rel="noopener noreferrer"`) dan menyertakan konteks halaman/produk bila dikonfigurasi.
- [ ] Tampilan Mobile (`375px`) dan Tablet (`768px`) berfungsi tanpa *horizontal overflow*, termasuk pada `About Us` dan `Product Detail`.
- [ ] Seluruh placeholder kontak, legal, dan nama direksi terpusat di konfigurasi dan tidak menyamar sebagai data produksi.
