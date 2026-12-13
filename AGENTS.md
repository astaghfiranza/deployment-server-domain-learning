# AGENTS.md — Engineering & Design Implementation Guide

This file provides authoritative instructions for AI coding agents working in this repository to build, extend, or audit the **PT Arunika Chemical Trading** B2B company profile and industrial chemical catalog web application based on [arunika-chemical-complete.figcraft](file:///c:/Work/Asta/company-profile-mcp-learning/arunika-chemical-complete.figcraft).

---

## 1. Repository Context & Source of Truth

- **Source Design File**: [arunika-chemical-complete.figcraft](file:///c:/Work/Asta/company-profile-mcp-learning/arunika-chemical-complete.figcraft) (ZIP archive containing `document.json`, `thumbnail.png`, and `images/*`).
- **Project Overview**: See [README.md](file:///c:/Work/Asta/company-profile-mcp-learning/README.md).
- **Business Domain**: Industrial B2B chemical distributor supplying **Catalysts**, **Adsorbents**, and **Specialty & Industrial Chemicals** to **Oil & Gas**, **Petrochemical**, **Water & Wastewater Treatment**, **Oleochemical**, and **Power Plant** sectors.
- **Primary Conversion Goal**: Direct commercial and technical inquiries via **WhatsApp** (`https://wa.me/...`), supported by structured compliance documentation (`TDS`, `MSDS/SDS`, `COA`) and an optional multi-item RFQ flow defined in `DS-05` (`Toast / RFQ Added`).

---

## 2. Information Architecture & Page Flows

### Pages in Scope
1. **Home (`/`, `/id`)** — Source: `02 — Homepage`
   - 8 vertical bands: Sticky/Top Header (`71–72px`), Hero Section + Highlight Card, Core Product Categories (3 horizontal cards), Industries We Serve (5 sector cards), Why Choose Arunika (5 operational pillars), Technical Documentation (`TDS`, `MSDS/SDS`, `COA`), Final Conversion CTA Band, Corporate Footer.
   - Must support **bilingual toggle (`EN` / `ID`)** across header, body copy, and footer.
2. **Product Catalog (`/products`)** — Source: `03 — Product Catalog`
   - Breadcrumb (`Home / Products / Industrial Chemical Catalog`), Page Title + Demo Data Notice, Packaging & Compliance Strip (`Steel / HDPE Drum`, `Jumbo Bag (FIBC)`, `25 kg Sack & 1000 L IBC`, `TDS · MSDS · COA Available`).
   - **Desktop Card View (`1440px`)**: 2-column horizontal product cards (6 items per page, 18 total demo entries, pagination `1..3`).
   - **Mobile Catalog (`375px`)**: Includes `SearchField`, active `FilterChip` pills (`Adsorbents ×`, `Gas Purification ×`), stacked cards, and an Adaptive Comparison Row mode (`Product Catalog — Mobile 375px (Adaptive Table & Filters)`) with `Cards | Table` toggle and `View Details` / `Quote via WhatsApp` buttons.
   - **Optional Desktop Table / ViewSwitcher (`DS-04`)**: `ViewSwitcher` (`Card View` / `Table View`) and `SearchField / Catalog` exist in `DS-04` and can be integrated cleanly on desktop if a procurement comparison table view is enabled.
3. **Product Detail (`/products/[slug-or-code]`)** — Source: `06 — Product Detail`
   - Mini Hero: Breadcrumb (`Home / Products / Category / Product`), Category + Code pill (e.g., `ADSORBENTS · ARC-ADS-AL204`), Safety/Hazard badge, Product Title, Summary, `Inquire via WhatsApp` CTA.
   - 2-Column Information Workspace:
     - Left (`460px`): Product Media (`4:3` / `458×377`) + `Packaging & Handling Overview` card.
     - Right (`780px`): `Physical & Chemical Properties` spec table (CAS Number, Chemical Formula, Physical Form & Size, Surface Area BET, Crush Strength, Bulk Density), `Industrial Applications` chips, and `Technical Documentation (TDS · MSDS · COA)` WhatsApp request panel.
4. **About Us (`/about`)** — Source: `05 — About Us`
   - Company Overview Hero + Facility Media Frame, Vision & Mission Split Card, Board & Director Quote Card (with 3 stat blocks: `15+ Years`, `Multi-Sector`, `Technical-First`), Quality & Safety Compliance (3 cards), Distribution Excellence (3 cards), WhatsApp Conversion CTA Band, Corporate Footer.
5. **Industries & Applications (`/#industries` or `/industries`)**
   - Header/Mobile Drawer link target. Currently modeled as Section D on `02 — Homepage`. Implement either smooth-scroll anchor `/#industries` or a dedicated route consistent with the 5 sectors.
6. **Non-Production Reference (`04 - Reference`)**
   - **IGNORE** for implementation; contains moodboard screenshots and card layout references only.

### Required Navigation & Interaction Flows
- **Category Card → Catalog**: Clicking `Learn More →` on any category card on Homepage navigates to `/products` (ideally pre-filtered by that category).
- **Catalog Item → Product Detail**: Clicking `Learn More →` (Card View) or `View Details` (Mobile Adaptive Row) navigates to the product's detail page.
- **WhatsApp CTAs**: All `Button / WhatsApp Primary` and `Button / WhatsApp Corporate` actions open `https://wa.me/<NUMBER>` (pre-filled context text per product or page is encouraged when configured).
- **Catalog Filtering & Feedback States (from `DS-04` & `DS-05`)**:
  - Search supports product name, chemical name, synonym, product code (`ARC-*`), and CAS number.
  - Render `LoadingState / Skeleton` while fetching/filtering, `EmptyState / Catalog` (with `Reset All Filters` and `Submit Sourcing Inquiry`) on zero matches, and `Toast / RFQ Added` when adding items to RFQ.

---

## 3. Design System Tokens (Strict Adherence)

Do **not** invent arbitrary colors, fonts, or shadows. Map directly to these tokens from `DS-01`–`DS-03`:

### Color Tokens
- **60% Canvas / 30% Structure / <10% Accent Rule**: Keep pages clean, bright, and industrial.
- `primary`: `#0F172A` (`primary-hover`: `#1E293B`)
- `accent-blue`: `#0F4C81` (`blue-hover`: `#0A3B66`, `corporate-blue-tint`: `#DBEAFE`, `info-bg`: `#EFF6FF`)
- `accent-green`: `#22C55E`
- `whatsapp-green`: `#16A34A` (`whatsapp-green-hover`: `#15803D`, `green-bg`: `#DCFCE7`)
- `background`: `#FFFFFF`
- `surface`: `#F8FAFC` | `surface-alt`: `#F1F5F9`
- `border`: `#E2E8F0`
- `body-text`: `#334155` | `muted-text`: `#64748B`
- `warning`: `#D97706` (`warning-bg`: `#FEF3C7`)
- `danger`: `#DC2626` (`danger-bg`: `#FEE2E2`)
- `success`: `#059669` (`success-bg`: `#D1FAE5`)

### Typography
- **Primary Sans**: `Plus Jakarta Sans` (web target specified in `DS-02`) with `Inter` fallback.
  - `Display/Hero`: `44px / 52px`, SemiBold (`600`)
  - `H1/Page Title`: `32px / 40px`, SemiBold (`600`)
  - `H2/Section Heading`: `24px / 32px`, SemiBold (`600`)
  - `H3/Card Title`: `18px / 26px`, SemiBold (`600`)
  - `Body/Large`: `16px / 24px`, Regular (`400`)
  - `Body/Default`: `14px / 22px`, Regular (`400`)
  - `Body/Medium`: `14px / 20px`, Medium (`500`)
  - `Small/Label`: `12px / 16px`, Medium (`500`)
- **Technical Monospace**: `JetBrains Mono`
  - `Mono/Spec Value`: `13px / 18px`, Medium (`500`)
  - `Mono/Spec Tag`: `12px / 16px`, Regular (`400`)
  - **Strict Rule**: Reserve `JetBrains Mono` for CAS numbers, product codes, chemical formulas, molecular weights, mesh sizes, and quantitative specification values.

### Spacing, Radii, Grid & Elevation
- **Spacing Scale (4px base)**: `4`, `8`, `12`, `16`, `24`, `32`, `48`, `64`, `80` px.
- **Radii**: `0px` (tables, dividers), `4px` (inputs, badges, chips), `8px` (cards, buttons, modals), `999px` (pills).
- **Elevation**: **Border-first** (`1px solid #E2E8F0`). Use shadow `0 4px 12px rgba(15, 23, 42, 0.06)` **strictly** for floating overlays (Mobile Drawer, Dropdowns, Modals).
- **Breakpoints & Containers**:
  - Desktop `1440px`: `1280px` max container, `12` cols, `24px` gutter, `80px` margin.
  - Tablet `768px`: `720px` container, `8` cols, `20px` gutter, `24px` margin.
  - Mobile `375px`: `343px` container, `4` cols, `16px` gutter, `16px` margin.
- **Image Aspect Ratios**: `16:9` (Hero / Facility), `4:3` (Product / Category / Warehouse), `1:1` (Packaging / Pellet Macro).

---

## 4. Safety, Compliance & Data Integrity Rules

Agents MUST follow these non-negotiable domain rules embedded in `DS-01` and page mockups:

1. **Never Fabricate or Infer Hazard Classifications**:
   - **Danger (`#DC2626`)** is strictly for verified *Hazardous* classifications, critical safety alerts, validation errors, or urgent/failed RFQ states.
   - **Warning (`#D97706`)** is strictly for *B3 / Regulated*, *Hygroscopic*, *Moisture Sensitive*, *Special Handling Required*, or *Pending RFQ*.
   - **Success (`#059669`)** is strictly for verified *Non-Hazardous*, completed RFQs, and valid `TDS/MSDS/COA` status.
   - Never assign a chemical hazard badge unless backed by verified SDS/MSDS data.
2. **Preserve Demo & Placeholder Boundaries**:
   - All mockup product specs (`18` demo entries, `6` showcased), contact endpoints (`+62 8XX-XXXX-XXXX`, `https://wa.me/628XXXXXXXXXX`, `[OFFICIAL BUSINESS EMAIL]`, `[COMPANY ADDRESS PLACEHOLDER]`, `[BUSINESS HOURS PLACEHOLDER]`, `[NIB / LEGAL REGISTRATION]`), legal links, and `[Director Name Placeholder]` are placeholders.
   - Never hardcode fake real-looking phone numbers, NIB numbers, or safety ratings as production facts. Externalize contact/company metadata into environment variables or a centralized config file so they can be replaced cleanly before launch.
3. **Bilingual Parity (`EN` / `ID`)**:
   - The FigCraft file currently provides full `ID` copy only on `02 — Homepage`. When implementing `03 — Product Catalog`, `05 — About Us`, and `06 — Product Detail`, provide complete `en` and `id` translation dictionaries without breaking technical monospace identifiers (CAS numbers, chemical formulas, product codes remain invariant across locales).

---

## 5. Known Design Gaps to Resolve During Implementation

When generating code from this design, handle these incomplete mockup areas intentionally using the existing design system (`DS-01`–`DS-05`):
1. **Responsive `About Us` & `Product Detail`**: Only Desktop (`1440px`) artboards exist. Derive `768px` and `375px` layouts using `DS-03` grid rules and the Mobile Header/Drawer from `02 — Homepage`.
2. **Desktop Catalog Search, Filter & ViewSwitcher Bar**: `SearchField / Catalog` (`DS-04`), `ViewSwitcher` (`DS-04`), `FilterChip / Active` (`DS-04`), `Checkbox` (`DS-04`), and `EmptyState` / `LoadingState` (`DS-05`) are designed as system components and shown on Mobile Catalog, but omitted in the Desktop Catalog frame (`797`). Integrate them cleanly above or alongside `Catalog Results Area`.
3. **Remaining 12 Demo Catalog Entries**: Only 6 products are explicitly detailed (`ARC-ADS-AL204`, `ARC-ADS-MS13X`, `ARC-ADS-AC040`, `ARC-CAT-CM310`, `ARC-ADS-SG025`, `ARC-CHM-NA480`), while pagination indicates `Page 1 of 3 · 18 total demo entries`. Keep `6` items/page pagination functional and mark any additional sample items clearly as demo data if seeded.
4. **Input Validation States**: Implement all 5 form states (`Default`, `Focus`, `Error`, `Disabled`, `Success`) from `DS-04` for any search, RFQ, or inquiry forms.
