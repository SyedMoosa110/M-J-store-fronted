# M&J Store — Design Notes (`unslop` + React Bits Redesign)

## 1. Phase 0: `unslop` Audit Findings & Fixes

An audit of `app/`, `components/`, `data/`, and `store/` surfaced the following template tells and structural gaps:

1. **Geographic & currency mismatch (generic vs. real store):**
   - *Before:* Pricing defaulted to USD (`$250` threshold, `$399` cards), dispatch copy referenced Lahore only in passing, and there was no direct WhatsApp ordering channel or bilingual Urdu touch for Pakistani shoppers.
   - *Fix:* Switched default currency to **PKR-first** (`Rs 110,900`, free delivery threshold `Rs 69,500`) while keeping live `PKR / USD` switching; updated warehouse & showroom context to **Clifton / Shahrah-e-Faisal, Karachi** with **2–5 day nationwide Cash on Delivery (COD)**, verifiable serial-number warranty, and English + Urdu bilingual micro-labels (`<bdi dir="rtl" lang="ur">` with `Noto Nastaliq Urdu` and `0` letter-spacing).

2. **Uniform card sameness & muted typography scale:**
   - *Before:* The 3-column promo row, 5-column department row, and 5-card bento grid shared nearly identical corner styling and low-contrast display scale.
   - *Fix:* Restored high-contrast **Apple-inspired `rounded-2xl` (`16px`) media containers** and **pill CTAs (`rounded-full`)** as requested by the M&J blueprint, paired with a much stronger editorial scale jump (`Plus Jakarta Sans` display headings up to `64px` with `-0.03em` tracking, plus an oversized `M&J` footer wordmark) and varied card proportions across the 5-card Bento Mosaic.

3. **Typography & font alignment:**
   - *Before:* `Plus Jakarta Sans` had been swapped out, and Urdu text had no dedicated typeface (falling back to system fonts).
   - *Fix:* Set **`Plus Jakarta Sans`** (`400, 500, 600, 700`) for all UI/body/display copy, paired with **`JetBrains Mono`** (`400, 500`) for tabular SKUs and `Rs` / `$` prices, and **`Noto Nastaliq Urdu`** (`400, 600`) for isolated Urdu micro-labels.

4. **Remaining polish & accessibility tells:**
   - *Before:* Hidden `0x0` fallback images or uneven focus contrast on dark sections; missing single focal animation moments per section.
   - *Fix:* Kept `unslop`'s strict rules (no rainbow gradients, no neon purple/cyan washes, no emoji badges, `1.5px` stroke `lucide-react` icons, `tabular-nums`, keyboard focus traps, `prefers-reduced-motion` fallbacks) and added **one restrained React Bits signature moment per section** (instead of scattered motion).

---

## 2. M&J Store Palette (5 Named Tokens)

Chosen specifically to complement matte dark-aluminum, glass, and anodized electronics hardware without purple or acid-green slop:

| Role | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Dark Studio Canvas** | `Obsidian Graphite` | `#0F0F10` | Top utility bar, Hero canvas, ScrollVelocity ticker, Footer |
| **Dark Elevated Card** | `Anodized Slate` | `#19191B` | Bento tiles, 3 promo cards, circular category frames, dark inputs |
| **Light Catalog Surface** | `Studio Chalk` | `#FFFFFF` / `#F4F4F5` | Light catalog sections (`#FFFFFF`) and `rounded-2xl` product image wells (`#F4F4F5`) |
| **Primary Ink** | `Carbon Ink` | `#171717` (light) / `#EDEDED` (dark) | Headings, primary buttons, product titles |
| **Signature Accent** | `Signal Copper` | `#E05A2B` (dark) / `#C2410C` (light) | Active badges, discount tags (`-15%`), live dot indicators, spotlight highlights, WhatsApp CTA ring |

Muted text roles stay strictly neutral (`#525252` / `#737373` on light; `#A1A1A6` / `#85858B` on dark) with `>= 4.5:1` contrast.

---

## 3. Typography & Layout Rules

- **Interface & Display:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`), sentence case everywhere, tight `-0.03em` tracking on `>= 40px` display headings, `0` tracking on small text.
- **Technical Figures & SKUs:** `JetBrains Mono` (`400`, `500`) with `font-variant-numeric: tabular-nums` for `Rs` / `$` prices, countdown digits, and `MJ-XXX` SKU tags.
- **Urdu Micro-Labels:** `Noto Nastaliq Urdu` (`400`, `600`) inside `<bdi dir="rtl" lang="ur">`, `letter-spacing: 0`, `line-height: 1.7`.
- **Typography & Geometry:** Strict `4px` spacing grid; `Plus Jakarta Sans` (`400`, `500`, `600`, `700`), `JetBrains Mono` (`tabular-nums`), and `Noto Nastaliq Urdu`; `rounded-2xl` (`16px`) cards and `rounded-full` pill buttons. Free delivery threshold synced at `$250 = Rs 70,000` (`PKR_RATE = 280`).
- **Cohesive Product Photography (`public/images/`):** Replaced mismatched third-party stock images across all 20 SKUs, 5 category circles, Hero bench, Bento mosaic, Weekly deal, and Clifton showroom desk with 21 brand-accurate bespoke studio hardware renders (`hero-bench.jpg` + `public/images/products/*.jpg`), paired with `Studio Chalk` (`#F4F4F5`) surfaces so hardware cutouts integrate seamlessly without harsh dark rims or colored scrim clashes.
- **Full `unslop` Craft Polish:**
  - Removed heavy outer drop shadows under promo cards, thick black circular category rings, decorative `ClickSpark`, shimmer (`ShinyText`), elastic wobble (`Magnet`), and the vertically stretched hairline `TextPressure` footer glitch.
  - Purged leftover ticker text (`"Await! · Smart Shopping · Shop More, Save More"`), pared promo badges down from 15/20 SKUs to 4 authentic markdowns, corrected the sealed-box warranty card contradiction in testimonials, standardized all 5 Bento tiles onto one price + pill pattern, anchored all footer policy links to dedicated `/contact#shipping`, `#warranty`, `#returns`, `#privacy`, and `#terms` cards, and updated Navbar `"Featured"` to link to `/shop?sort=recommended`.

---

## 4. React Bits Components Used & Where

All source components live in `components/react-bits/` (installed in TS + Tailwind format with `motion` + `gsap`) and follow **one signature focal moment per section** with reduced-motion fallbacks:

| Component | Where Used | Purpose |
| :--- | :--- | :--- |
| `LightRays` | Hero (`HeroLightRays.tsx` -> `HeroSlider.tsx`) | Dynamic `ssr: false` WebGL light rays in Signal Copper + silver-white (`paused` off-screen via `IntersectionObserver`, disabled on mobile / `prefers-reduced-motion`). |
| `ShinyText` | Hero (`HeroSlider.tsx`) | Subtle specular shimmer across the Karachi warehouse eyebrow pill. |
| `BlurText` | Hero `<h1>`, Section `<h2>` headings (`CategoryCircles.tsx`, `ProductGridSection.tsx`, `BentoPromoMosaic.tsx`, `TestimonialsCarousel.tsx`, `InstagramShopStrip.tsx`), `/shop`, `/product/[slug]` | Word-by-word reveal on semantic headings with `aria-label` + `.sr-only` accessibility text and fast crisp reveal (`blur: 6`, `threshold: 0.01`). |
| `Magnet` | Hero CTAs (`HeroSlider.tsx`), Category circles (`CategoryCircles.tsx`) | Tactile magnetic pull on primary pill actions and 5 circular category badges. |
| `SpotlightCard` | `FeaturedPromoTriplet.tsx`, `BentoPromoMosaic.tsx` | Subtle cursor-tracked Signal Copper (`#E05A2B`) radial rim spotlight on dark `Anodized Slate` cards. |
| `GlareHover` | `ProductCard.tsx`, `ProductDetailClient.tsx` gallery | Specular sheen sweep on `rounded-2xl` studio hardware image wells. |
| `AnimatedContent` | `CategoryCircles.tsx`, `ProductGridSection.tsx`, `TestimonialsCarousel.tsx` | Staggered entrance transitions for category grids, product shelves, and testimonial slides. |
| `ScrollVelocity` | `MarqueeTicker.tsx` | Paused-on-hover bilingual English + Urdu marquee ticker (`font-mono` + `Noto Nastaliq Urdu`) with Pause/Resume toggle button. |
| `Counter` | `FeaturedDealCountdown.tsx` | Rolling numeric reels inside the 4 live deal timer boxes (`DAYS : HRS : MIN : SEC`). |
| `ClickSpark` | `DesktopClickSpark.tsx` (`app/layout.tsx`) | Subtle Signal Copper click spark strictly on desktop fine pointers (`(hover: hover) and (pointer: fine)`). |
| `TextPressure` | `Footer.tsx` | Dynamic `ssr: false` oversized `M&J STORE` footer wordmark (`#5A5A64` -> `#EDEDED` on cursor proximity). |

*(Also present in `components/react-bits/FuzzyText.tsx` as a standby asset; omitted from product copy/UI so all copy remains crisp and readable.)*

---

## 5. Phase 4–5 Verification & Final `unslop` Re-Audit

- **Phase 4 E-Commerce Flow Alignment:** Extended the `Obsidian Graphite` / `Signal Copper` / `Studio Chalk` palette, `rounded-2xl` panels, pill CTAs, bilingual `PKR` + Karachi COD notes, and light React Bits polish across `ToastBanner`, `CartDrawer`, `/shop`, `/product/[slug]`, and `/checkout` (kept Checkout inputs calm with a subtle receipt confirmation entrance).
- **Multi-Viewport Browser QA (`1440×900`, `768×1024`, `390×844`):**
  - Verified zero console errors, zero uncaught page errors, zero broken product images, zero horizontal overflow across `/`, `/shop`, `/product/[slug]`, Cart Drawer, and `/checkout`.
  - Confirmed interactive flows end-to-end: `PKR / USD` switcher, live countdown ticking, Search modal, Wishlist badge increment, Shop department/brand/sort & Grid/List filters, and full Add-to-Bag -> Cart Drawer -> `MJ10` promo -> COD Checkout confirmation (`Order confirmed` receipt).
  - Resolved mobile (`390×844`) findings caught in QA: compact mobile utility bar copy (`Free COD Rs 69.5k+`), single-line `M&J Store` header wordmark, stacked mobile 2-column card price + pill action, `ToastBanner` offset away from `CartDrawer` / `WhatsAppFloat`, hidden `WhatsAppFloat` on `/checkout`, matching default variant selection (`256GB`), higher contrast `#5A5A64` footer `TextPressure` wordmark, and `lg:pr-72` clearance above `WhatsAppFloat` in the footer bar.
- **Final `unslop` Re-Audit:** Re-scanned `app/` and `components/` — zero `animate-pulse`, zero `animate-bounce`, zero `blur-3xl`, zero generic placeholder copy or Lahore dispatch leftovers, strict token compliance across light and dark surfaces. Intentional Master Prompt exceptions documented here: `ScrollVelocity` bilingual ticker (includes interactive Pause/Resume button), `TextPressure` oversized footer wordmark, and desktop-only `ClickSpark`.
