# Sethupathy Goldcorp — Competitive Comparison & Roadmap

A factual benchmark comparing the current **Sethupathy Goldcorp** web application against **GRT Jewellers**, **Kalyan Jewellers (+ Candere)**, and **Manappuram Finance**, reflecting every implemented feature and remaining physical-asset/storefront steps.

---

## 1. Side-by-Side Feature Matrix

| Capability / UX Area | Sethupathy Goldcorp (Current App) | GRT Jewellers (`grtjewels.com`) | Kalyan Jewellers & Candere | Manappuram Finance (`manappuram.com`) |
| :--- | :--- | :--- | :--- | :--- |
| **Visual Aesthetic & Motion** | Editorial luxury UI (`Instrument Serif` + `Figtree` + `Noto Sans Tamil` + `JetBrains Mono`), Dark/Light themes, Liquid Glass cards, WebGL GLSL gold shader, Lenis smooth scroll | Traditional retail e-commerce layout, banner-driven | Brand-legacy editorial hub (`kalyanjewellers.net`) + standard e-commerce catalog (`candere.com`) | Utility-first corporate fintech UI built for quick loan forms |
| **3D & Product Inspection** | Interactive 3D configurator (`Vault3D`: 24K Bar, 22K Coin, Pavé Ring, Studded Bangle, Multi-tier Gem; Yellow/Rose/White Gold + Diamond/Ruby/Emerald/Sapphire + 3 lighting moods + projected 3D hotspots + `GLTFLoader`/`DRACOLoader` support) + in-frame 2.4× `MacroImage` loupe | High-res static product photos | 3D/AR **Virtual Try-On (VTO)** and metal/diamond customization on Candere product pages | Static imagery only |
| **Live Daily Gold/Silver Rate** | Visible **Coimbatore Rate Bar** (`RateBar`: 24K, 22K, Silver) synced into all 5 calculators via `useRates` (`/api/rates` 12h Vercel edge cache → static `/rates.json` updated by daily 9:45 AM IST cron → `content.js` fallback), plus WhatsApp `"GOLD"` / `"SILV"` counter quote | Prominent **22K & 24K daily rates** with regional/showroom selection | Prominent **22K & 24K gold rate tracker** segmented by Indian cities & GCC regions | Uses market benchmark inside per-gram loan calculator |
| **Gold Selling & Purity Proof** | Interactive **1-min XRF Spectrometer Simulator** (`XrfScanner`), **BIS 916 & HUID Stamp Decoder** (`HuidDecoder`), `ValueCalculator` (with presets + Recharts breakdown), `XrfCompare` (XRF vs. traditional buyers), and `TrustBand` (4 assurances + 3 regional walk-in scenarios + BIS/Mettler/XRF strip) | Focuses on new jewellery retail & exchange policies | Focuses on BIS hallmark & lifetime exchange policies | Focuses on pledged lending, not outright gold buying |
| **Gold Loan & Loan Release** | `LoanEstimator` (with 3-item KYC checklist), `ReleaseEstimator`, `ReleaseCompare` (1–24 month compounding interest vs. release-today slider), and `EmiVsLoanCompare` (EMI Buyback vs. Gold Loan table) across Coimbatore, Tirupur, Pollachi & Mettupalayam | Not a gold-loan lender | Not a gold-loan lender | **Online Gold Loan (OGL)** 24/7 repayment, **EMI Pro** vs. bullet schemes, per-gram/eligibility calculators, **Doorstep appraisal**, transit/storage insurance |
| **Chits & Digital Gold** | `ChitPlanner` (11–18 mo buildup chart) & `DigiGoldPlanner` (visual 24K 999 coin stack from 1g, ₹0 wastage), both with printable/copyable pre-visit slips | **Golden Eleven Flexi Plan** (11-mo, online instalment lookup/payment) & **InstaGold** (from ₹100) | Gold purchase plans & online jewellery checkout | Not applicable |
| **Showroom Catalog & Filtering** | Filterable `ShowroomCatalog` on `/jewellery` & `/sethupathy-jewellers` (*All · Temple & Bridal · Bangles & Jhumkas · Diamonds · 24K Coins*) with 2.4× `MacroImage` zoom, purity badges & WhatsApp enquiry | Full SKU catalog + online checkout | **Muhurat** regional bridal curations (e.g. Tamil Nadu temple/bridal) + granular Candere filters (karat, weight, price, stones) | Scheme comparison tables |
| **Lead Capture & Booking** | `BookingModal` (IST live status + **Book counter visit** & 1-field **Quick phone callback** → WhatsApp), sticky `MobileBar` (`Call · Today’s rate · Book / Call`), `EstimateActions` (**Copy slip** + single-page A4 **Print / Save PDF** pre-visit slip), Copy mobile/email buttons & `mailto:` + WhatsApp form on `/contact` | Online scheme payment portal & branch locator | Store locator, cart checkout, callback / enquiry | Low-friction **"Request a Call Back"** & **"Apply Online"** lead capture |
| **Language & Localization** | **Bilingual `EN \| தமிழ்`** switcher across navigation, Home, 3D viewer, XRF lab, showroom showcase, all calculators, booking modal, and page heroes/forms *(long-form FAQ & Privacy Policy remain English)* | Primarily English | English + regional *Muhurat* cultural curation | English + regional customer support |

---

## 2. Where Sethupathy Goldcorp Leads

1. **Luxury Craft & Visual Differentiation:** Combines a custom GLSL liquid-gold shader backdrop, editorial serif + Tamil typography, dual dark/light Liquid Glass theming, and 60fps scroll choreography.
2. **All-in-One Interactive Financial Transparency:**
   * `XrfScanner` & `HuidDecoder` explain *non-destructive* alloy testing and BIS 916/HUID verification visually.
   * `ReleaseCompare` quantifies the exact rupee interest saved by releasing a bank pledge today, and `EmiVsLoanCompare` helps visitors choose between EMI Buyback and a Gold Loan.
   * All core services (`/gold`, `/emi-buyback`, `/gold-loan-takeover`, `/gold-loan`, `/jewellery`, `/jewellery-chits`, `/digi-gold`) include dedicated calculators with **Copy** and **Print / Save PDF** pre-visit slips.
3. **Interactive 3D Inspection (`Vault3D`):** Showcases bullion, coins, pavé solitaire rings, diamond-cut bangles, and loose gemstones with live finish, stone, lighting, and hotspot controls—plus `GLTFLoader`/`DRACOLoader` support for custom `.glb` showroom models.
4. **Local Coimbatore / Tamil Nadu Readiness:** Bilingual `EN | தமிழ்` UX, daily cached rate pipeline, 1-field callback, and sticky mobile action bar.

---

## 3. Competitive Gap Checklist (Completion Status)

| Priority | Gap in Initial Build | Status | Implemented / Next Step |
| :---: | :--- | :---: | :--- |
| **P0** | **No visible Coimbatore daily gold/silver rate** | **Done** | Added `RateBar`, `/api/rates` (12h Vercel edge cache), static `/rates.json`, daily GitHub Actions cron (`update-rates.yml`), and `useRates` synced across all 5 calculators. |
| **P0** | **Zero social proof or assurance/certification strip** | **Done** | Added `TrustBand` (4 calibrated assurances, 3 regional scenarios across Coimbatore/Tirupur/Pollachi/Mettupalayam, BIS/Mettler/XRF strip + Google Maps link). *(Real Google review quotes can be added to `content.js` when provided.)* |
| **P1** | **Contact form uses `mailto:` & mobile lacks a quick-action dock** | **Done** | Added 1-field **Quick phone callback** tab in `BookingModal`, Copy mobile/email buttons in `/contact`, and sticky `MobileBar` (`Call · Today's rate · Book / Call`). |
| **P1** | **English-only copy (`EN`)** | **Done** | Added **`EN \| தமிழ்`** switcher (`useLang`, `ta.js`, `Noto Sans Tamil`) across Nav, Home, 3D Viewer, XRF Lab, Showroom Showcase, Calculators, and page heroes/forms. |
| **P1** | **No filterable showroom collection on `/jewellery`** | **Done** | Added `ShowroomCatalog` (*All · Temple & Bridal · Bangles & Jhumkas · Diamonds · 24K Coins*) with `MacroImage` 2.4× zoom, bilingual support & WhatsApp enquiry on `/jewellery` and `/sethupathy-jewellers`. |
| **P2** | **No BIS Hallmark / HUID explainer or EMI-vs-Loan helper** | **Done** | `HuidDecoder` (`BIS · 916 · HUID · XRF`) is live on `/gold` & `/jewellery`; `EmiVsLoanCompare` decision table is live on `/emi-buyback`. |
| **P2** | **No downloadable/shareable pre-visit slip** | **Done** | Added `EstimateActions` (portal-based **Copy slip** + single-page A4 **Print / Save PDF** slip with KYC checklist) across all 6 calculators (`Tools.jsx`, `ServiceTools.jsx`). |
| **P2** | **Procedural 3D & harvested web images** | **Loader Ready** | `Vault3D` supports lazy-loaded `GLTFLoader` + `DRACOLoader` (`glbUrl` prop) for showroom `.glb` CAD scans; actual store photos & `.glb` files can be placed in `public/img/` and `public/models/` when supplied by the showroom. |

---

## 4. Current Codebase Reference

* **Interactive Financial Tools & Slips:** [Tools.jsx](src/components/Tools.jsx) · [ServiceTools.jsx](src/components/ServiceTools.jsx) · [EstimateActions.jsx](src/components/EstimateActions.jsx)
* **3D Configurator, Macro Zoom & XRF Lab:** [Vault3D.jsx](src/components/Vault3D.jsx) · [MacroImage.jsx](src/components/MacroImage.jsx) · [XrfScanner.jsx](src/components/XrfScanner.jsx)
* **Trust, Showroom Showcase & Comparisons:** [TrustFeatures.jsx](src/components/TrustFeatures.jsx) · [ShowroomCatalog.jsx](src/components/ShowroomCatalog.jsx) · [Sections.jsx](src/components/Sections.jsx)
* **Booking, Mobile Bar & Live IST Status:** [BookingModal.jsx](src/components/BookingModal.jsx) · [Chrome.jsx](src/components/Chrome.jsx) · [Nav.jsx](src/components/Nav.jsx)
* **Daily Live Rates Pipeline:** [rates.js](api/rates.js) · [rates.json](public/rates.json) · [update-rates.yml](.github/workflows/update-rates.yml) · [useRates.js](src/hooks/useRates.js)
* **Bilingual Content & Localization:** [content.js](src/data/content.js) · [ta.js](src/data/ta.js) · [useLang.js](src/hooks/useLang.js)
* **SEO & Routing:** [RouteMeta.jsx](src/components/RouteMeta.jsx) · [App.jsx](src/App.jsx)
