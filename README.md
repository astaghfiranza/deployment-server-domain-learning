# PT Arunika Chemical Trading — Company Profile & Industrial Catalog

Repositori ini berisi spesifikasi desain lengkap antarmuka web B2B **PT Arunika Chemical Trading** dalam format FigCraft ([arunika-chemical-complete.figcraft](file:///c:/Work/Asta/company-profile-mcp-learning/arunika-chemical-complete.figcraft)). Desain ini dirancang untuk memfasilitasi insinyur proses, operator pabrik, tim HSE, dan tim pengadaan (procurement) industri dalam mengevaluasi katalog bahan kimia teknis, memeriksa dokumen kepatuhan (`TDS`, `MSDS/SDS`, `COA`), serta melakukan konsultasi atau permintaan penawaran (RFQ) secara langsung melalui WhatsApp.

---

## Ringkasan Bisnis & Konteks Proyek

- **Entitas**: PT Arunika Chemical Trading (Distributor B2B bahan kimia industri).
- **Portofolio Produk Utama**:
  1. **Catalysts** — Katalis berbasis alumina dan oksida logam untuk konversi petrokimia, hidrogenasi, dan unit pemulihan sulfur (*hydrodesulfurization*).
  2. **Adsorbents** — *Activated alumina*, *molecular sieve*, *silica gel*, dan karbon aktif untuk dehidrasi gas/cairan serta pemurnian aliran proses.
  3. **Specialty & Industrial Chemicals** — Reagen proses, bahan kimia pengolahan air, dan aditif industri dalam kemasan industri standar.
- **5 Sektor Industri Sasaran**:
  1. **Oil & Gas** (dehidrasi gas alam, penghilangan $\text{H}_2\text{S}$, merkuri, dan $\text{CO}_2$)
  2. **Petrochemical** (pengeringan olefin, konversi katalitik, *guard beds* aromatik)
  3. **Water & Wastewater Treatment** (filtrasi karbon aktif granular, deklorinasi, *chemical dosing*)
  4. **Oleochemical** (katalis hidrogenasi asam lemak, *bleaching earth support*, media dekolorisasi)
  5. **Power Plant** (pendukung resin demineralisasi, kimia boiler, pengeringan minyak trafo/gas)
- **Bahasa**: Bilingual — **English (`EN`)** dan **Bahasa Indonesia (`ID`)**, dengan pengalih bahasa pada header desktop dan *navigation drawer* mobile.
- **Kanal Konversi Utama**: Konsultasi teknis & penawaran komersial langsung via **WhatsApp** (`https://wa.me/628XXXXXXXXXX`), dilengkapi alur daftar **RFQ** pada tampilan tabel katalog.

---

## Struktur Halaman di `arunika-chemical-complete.figcraft`

Dokumen FigCraft terdiri dari **6 halaman** (`pages`) dan **17 aset gambar** tertanam:

| Page ID | Nama Halaman | Frame / Artboard | Keterangan |
| :--- | :--- | :--- | :--- |
| `1` | `01 — Design System & Tokens` | `DS-01` s.d. `DS-05` (1280px) | Fondasi palet warna, tipografi, skala spasi 4px, *grid*, komponen inti, varian state, logo, ikon, dan *feedback states* (toast, skeleton, empty state). |
| `2` | `02 — Homepage` | Desktop 1440px (`EN` & `ID`), Mobile 375px (`EN`), Mobile Navigation Drawer 375px | Halaman utama 8 bagian: Header, Hero + Highlight Card, Core Product Categories, Industries We Serve, Why Choose Arunika (5 pilar), Technical Documentation (TDS/MSDS/COA), CTA Band, dan Corporate Footer. |
| `3` | `03 — Product Catalog` | Desktop Card View (1440px), Mobile Card View (375px), Mobile Adaptive Table & Filters (375px) | Galeri produk 2 kolom (Card View) pada desktop (6 produk per halaman dari 18 entri demo / 3 halaman), serta tampilan kartu dan baris perbandingan adaptif (`Cards \| Table`) pada mobile. |
| `1562` | `04 - Reference` | 10 gambar referensi + `Frame Card References` | Papan referensi visual (*moodboard*) non-produksi. |
| `1757` | `05 — About Us` | Desktop 1440px | Profil perusahaan, Visi & Misi, kutipan Presiden Direktur & pengalaman, Quality & Safety Compliance (COA, TDS/MSDS, Warehousing), Distribution Excellence (Kemasan, Logistik Turnaround, WhatsApp Desk), CTA, dan Footer. |
| `2163` | `06 — Product Detail` | Desktop 1440px | Detail teknis produk (*Activated Alumina 3–5 mm Spherical*): breadcrumb, badge klasifikasi, foto & kemasan, tabel sifat fisika/kimia, aplikasi industri, dan permintaan TDS/MSDS/COA via WhatsApp. |

---

## Alur Pengguna (User Flow) & Interaksi Prototipe

### Alur Navigasi Utama

```mermaid
flowchart LR
    H["02 — Homepage (EN / ID)"] -->|"Klik 'Learn More' pada Category Card"| C["03 — Product Catalog (Card View)"]
    H -->|"Nav Link: Products / Explore Catalog"| C
    H -->|"Nav Link: About Us"| A["05 — About Us"]
    H -->|"Nav Link: Industries & Applications"| IND["Section: Industries We Serve"]
    C <-->|"ViewSwitcher (DS-04) / Mobile Cards-Table"| CT["Adaptive Table Mode (Mobile 375px / Optional Desktop Table)"]
    C -->|"Klik 'Learn More' pada Product Card"| D["06 — Product Detail"]
    CT -->|"Klik 'View Details'"| D
    CT -->|"Klik 'Quote via WhatsApp'"| WA["External: https://wa.me/628XXXXXXXXXX"]
    H & C & A & D -->|"CTA WhatsApp (Header / Hero / Band)"| WA
```

### Interaksi Terpasang di Prototipe FigCraft

1. **Homepage → Product Catalog**: Tombol `Learn More →` (`Button` `Variant=Link`) pada kartu kategori *Catalysts*, *Adsorbents*, dan *Specialty & Industrial Chemicals* (versi `EN` maupun `ID`) bernavigasi langsung ke `Product Catalog — Card View (Desktop 1440px)`.
2. **Product Catalog → Product Detail**: Tombol `Learn More →` pada 6 kartu produk (Desktop Card View) dan 2 kartu produk (Mobile Card View) bernavigasi langsung ke `Product Detail — Desktop 1440px`.
3. **Konversi WhatsApp Global**: Komponen `Button / WhatsApp Primary` dan `Button / WhatsApp Corporate` memicu aksi `openUrl` ke `https://wa.me/628XXXXXXXXXX`.
4. **Micro-Interactions Komponen**:
   - **Checkbox (`Checkbox` ComponentSet)**: 4 varian (`Checked=False/True × State=Default/Hover`) dengan transisi `smartAnimate` (`120ms` hover, `150ms` click, `easeOut`).
   - **Link Button (`Variant=Link`)**: Transisi hover `Default ↔ Hover` (`120ms` `smartAnimate`, `easeOut`).

---

## Ringkasan Design System

### 1. Palet Warna (Rasio 60 / 30 / <10)
- **Canvas & Struktur (60% / 30%)**:
  - `background`: `#FFFFFF` (kanvas utama)
  - `surface`: `#F8FAFC` / `surface-alt`: `#F1F5F9` (kartu, band selang-seling, header tabel)
  - `border`: `#E2E8F0` (garis pemisah, border tabel, stroke kartu)
  - `primary`: `#0F172A` (`primary-hover`: `#1E293B`) — header, footer gelap, heading
  - `body-text`: `#334155` | `muted-text`: `#64748B`
- **Aksen Merek (<10%)**:
  - `accent-blue`: `#0F4C81` (`blue-hover`: `#0A3B66`, `corporate-blue-tint`: `#DBEAFE`, `info-bg`: `#EFF6FF`) — CTA korporat, link, status aktif
  - `accent-green`: `#22C55E` | `whatsapp-green`: `#16A34A` (`whatsapp-green-hover`: `#15803D`, `green-bg`: `#DCFCE7`) — CTA WhatsApp & sorotan teknis
- **Semantik Kepatuhan & Status**:
  - **Warning (`#D97706` / `#FEF3C7`)**: *B3 / Regulated*, *Hygroscopic*, *Moisture Sensitive*, *Special Handling*, *Pending RFQ*.
  - **Danger (`#DC2626` / `#FEE2E2`)**: Klasifikasi *Hazardous* terverifikasi, error validasi form, alert keselamatan kritis.
  - **Success (`#059669` / `#D1FAE5`)**: *Non-Hazardous* terverifikasi, RFQ berhasil/selesai, dokumen TDS/MSDS/COA valid.

### 2. Tipografi
- **UI & Heading**: `Inter` pada file FigCraft (catatan target web pada `DS-02`: `Plus Jakarta Sans`), skala dari `Display/Hero` (`44/52px` SemiBold) hingga `Small/Label` (`12/16px` Medium).
- **Technical Monospace**: `JetBrains Mono` (`12–13px / 18px`) — khusus untuk **CAS Number**, **Product Code**, **Rumus Kimia**, **Berat Molekul**, **Ukuran Mesh**, dan **nilai spesifikasi numerik**.

### 3. Grid, Spasi, Radius & Elevasi
- **Skala Spasi Berbasis 4px**: `4`, `8`, `12`, `16`, `24`, `32`, `48`, `64`, `80` px.
- **Grid Responsif**:
  - Desktop `1440px`: kontainer `1280px`, `12` kolom, gutter `24px`, margin `80px`.
  - Tablet `768px`: kontainer `720px`, `8` kolom, gutter `20px`, margin `24px`.
  - Mobile `375px`: kontainer `343px`, `4` kolom, gutter `16px`, margin `16px`.
- **Border Radius**: `0px` (tabel, divider), `4px` (input, badge, chip), `8px` (kartu, tombol, modal), `999px` (pill).
- **Elevasi**: *Border-first* (`1px solid #E2E8F0`); bayangan `0 4px 12px rgba(15,23,42,0.06)` hanya untuk elemen mengambang (*Drawer*, *Dropdown*, *Modal*).

---

## Inventaris Data Demo & Placeholder

Semua data berikut pada mockup berstatus **Demo Data / Placeholder** dan wajib diganti dengan data resmi sebelum rilis produksi:

- **Kontak & Legal**: `+62 8XX-XXXX-XXXX`, `https://wa.me/628XXXXXXXXXX`, `[OFFICIAL BUSINESS EMAIL]`, `[COMPANY ADDRESS PLACEHOLDER]`, `[BUSINESS HOURS PLACEHOLDER]`, `[NIB / LEGAL REGISTRATION]`, `[Privacy Policy Placeholder]`, `[Terms of Supply Placeholder]`.
- **Kepemimpinan**: `[Director Name Placeholder]` (President Director) beserta metrik demo (`15+ Years`).
- **Dokumen Teknis**: `[REV_PLACEHOLDER]`, `[FILE_SIZE]`, `[LOT_REF_PLACEHOLDER]`.
- **Sampel Katalog (6 dari 18 Entri Demo)**:
  - `ARC-ADS-AL204` — Activated Alumina 3–5 mm Spherical (`CAS 1344-28-1`, Non-Hazardous Demo)
  - `ARC-ADS-MS13X` — Molecular Sieve 13X 10 Å Pore (`CAS 63231-69-6`, Hygroscopic)
  - `ARC-ADS-AC040` — Extruded Activated Carbon 4 mm Pellet (`CAS 7440-44-0`, Non-Hazardous)
  - `ARC-CAT-CM310` — CoMo / Al2O3 Hydrodesulfurization Catalyst (`CAS 1317-33-5`, Special Handling)
  - `ARC-ADS-SG025` — Silica Gel White Desiccant Beads 2–5 mm (`CAS 112926-00-8`, Moisture Sensitive)
  - `ARC-CHM-NA480` — Sodium Hydroxide Solution 48% (`CAS 1310-73-2`, Hazardous Demo)

---

## Catatan Implementasi & Celah Desain (Gaps)

1. **Halaman yang Belum Memiliki Artboard Mobile/Tablet**: `05 — About Us` dan `06 — Product Detail` baru tersedia dalam frame Desktop `1440px`. Implementasi responsif Tablet (`768px`) dan Mobile (`375px`) harus mengikuti aturan grid `DS-03`.
2. **Halaman `Industries & Applications`**: Tautan navigasi tersedia di seluruh header dan mobile drawer, namun saat ini baru tersedia sebagai seksi `D. Industries We Serve` pada Homepage (dapat diimplementasikan sebagai *anchor link* atau halaman terpisah).
3. **Kontrol Filter & Tabel Desktop serta Lokalisasi ID Katalog/About/Detail**: `SearchField / Catalog`, `ViewSwitcher` (`Card View | Table View`), `FilterChip`, `Toast / RFQ Added`, `EmptyState`, dan `LoadingState` sudah tersedia di `DS-04`/`DS-05` dan versi Mobile Catalog (`Adaptive Table`), tetapi belum ditempatkan pada frame Desktop Catalog (`797`); terjemahan `ID` lengkap baru tersedia untuk Homepage.
4. **Panduan Agen AI**: Lihat [AGENTS.md](file:///c:/Work/Asta/company-profile-mcp-learning/AGENTS.md) untuk aturan teknis, token desain, dan batasan implementasi bagi agen coding.
