# M&J Store — Design & Architecture Notes (`unslop` Human-Crafted System)

## 1. Product Direction & Local Grounding

M&J Store is an electronics and hardware storefront operating out of **Clifton Block 4, Karachi** with **2–5 business day nationwide Cash on Delivery (COD)** across Pakistan.

- **PKR-first multi-currency store:** Defaults to `PKR` (`PKR_RATE = 280`, free insured delivery threshold `$250 = Rs 70,000`) with instant `PKR / USD` switching in the top utility bar.
- **Karachi showroom workflow:** Pre-dispatch serial verification, factory-sealed manufacturer warranty invoicing, `MJ10` (`-10%`) promo code support, order tracking (`/track-order`), and direct WhatsApp ordering (`SITE_CONFIG`).
- **Bilingual micro-labels:** Selective Urdu dispatch notes wrapped in `<bdi dir="rtl" lang="ur">` rendered with `Noto Nastaliq Urdu` (`letter-spacing: 0`, `line-height: 1.7`).

---

## 2. Color Ramp & Surface Architecture

A single cool-neutral Graphite ramp paired with `Studio Chalk` catalog wells and a restrained `Signal Copper` indicator accent — zero purple/indigo washes, zero gradient buttons, and zero neon glow shadows:

| Role | Token Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Dark Base Canvas** | `Obsidian Graphite` | `#0F0F10` | Top utility bar, Hero canvas, route headers, showroom spec strip, Footer |
| **Dark Elevated Surface** | `Graphite Chrome` | `#141415` / `#19191B` | Navbar (`#141415`), Hero shelf cards, Bento mosaic cards, promo triplet, toast banner |
| **Light Catalog Surface** | `Studio Chalk` | `#FFFFFF` / `#FAFAFA` / `#F4F4F5` | Catalog background (`#FFFFFF`), subtle cards (`#FAFAFA`), and hardware image wells (`#F4F4F5`) |
| **Primary Ink** | `Carbon Ink` | `#171717` (light) / `#EDEDED` (dark) | Headings, primary buttons (`hover:bg-[#262626]`), active filter states, prices |
| **Signal Accent** | `Signal Copper` | `#E05A2B` (dark) / `#C2410C` (light) | `6px` status dots, authentic markdown badges (`4` SKUs), and error/sale indicators |

- **Borders over heavy shadows:** Structural separation relies on `8%`–`12%` neutral hairlines (`border-[#171717]/[0.08]` on light, `border-[#EDEDED]/[0.08]` on dark).

---

## 3. Typography & Nested Radius Scale

- **Typefaces & Weights:**
  - `Plus Jakarta Sans` restricted to weights `400` (`font-normal`) and `500` (`font-medium`) across all headings, buttons, and body copy. Sentence case throughout; tight display tracking (`-0.02em` to `-0.03em`) only on large headings.
  - `JetBrains Mono` (`400`, `500`) with `tabular-nums` for all `Rs` / `$` prices, `MJ-001`–`MJ-020` SKUs, quantities, countdown boxes, and order references.
  - `Noto Nastaliq Urdu` for isolated RTL micro-copy.
- **Nested Radius Hierarchy (Zero Pill Overload):**
  - `4px`–`6px`: Keycaps (`⌘K`, `Esc`), inline discount/status tags, inner segmented buttons, and mini thumbnails.
  - `8px`: Primary & secondary buttons, form inputs, `<select>` controls, filter rows, and tab buttons.
  - `10px`–`14px`: Product image wells (`12px`), Bento/catalog cards (`12px`–`14px`), checkout & review panels (`12px`), and toast notifications (`10px`).
  - `16px`: Modal dialogs (`SearchModal`, `QuickViewModal`).
  - `rounded-full`: Reserved strictly for `6px` live status dots and `12px` hardware finish color swatches.

---

## 4. Bespoke Studio Photography (`public/images/`)

- **`public/images/hero-bench.jpg`:** Matte dark studio bench photograph featuring the Meta Quest 3S and Sony WH-1000XM5 without artificial laser streaks, bokeh, or baked-in text.
- **`public/images/products/*.jpg` (`20` SKUs):** Uniform `1:1` studio hardware renders on `#F4F4F5` `Studio Chalk` backgrounds for every catalog item in `data/products.ts`, framed with `object-contain` so hardware edges are never clipped across cards, quick-view modals, list rows, search results, cart items, or checkout summaries.

---

## 5. Performance & Accessibility Summary

- **Lean First-Load Bundle:** Removing continuous WebGL shaders (`LightRays`), global pointer listeners (`ClickSpark`), elastic wrappers (`Magnet`), looping marquees (`ScrollVelocity`), and variable-font cursor trackers (`TextPressure`) reduced Homepage First Load JS from `250 kB` to `126 kB`.
- **Accessibility:** Keyboard focus traps (`useFocusTrap`) on `SearchModal`, `CartDrawer`, `QuickViewModal`, Hero stock modal, and mobile `/shop` filter drawer; WCAG 3.3.1 focusable error summary on `/checkout`; ARIA `tablist` keyboard navigation on `/product/[slug]`; `1.5px` stroke `lucide-react` icons; `prefers-reduced-motion` support.
