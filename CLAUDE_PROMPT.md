# Master Prompt for Claude — Build M&J Store (Exact Elexy UI/UX)

Copy everything inside the prompt box below and send it to Claude along with `MJ_Store_UI_UX_Blueprint.md` (and optionally the Pinterest image):

---

You are an elite Senior Frontend Architect and UI/UX Engineer. I have attached the complete UI/UX specification document (`MJ_Store_UI_UX_Blueprint.md`) for **M&J Store**, modeled pixel-for-pixel after the **Elexy — Modern Electronics & Gadget Storefront** aesthetic.

Your task is to build the **complete, production-ready, fully functional e-commerce web application** following every single design token, layout rule, and section in the attached blueprint **100% faithfully — do NOT skip, merge, or stub out any section with placeholders or TODOs.**

### 1. Tech Stack Requirements
- **Framework:** Next.js (App Router, TypeScript) + Tailwind CSS
- **Typography:** Google Font `Plus Jakarta Sans` (`400, 500, 600, 700`)
- **Icons & Motion:** `lucide-react` icons + smooth CSS/Framer Motion micro-interactions
- **State Management:** Persistent Cart & Wishlist state (`localStorage` backed Context or Zustand)

### 2. Strict Visual & UI/UX Fidelity ("As-It-Is" Design Rules)
- **High-Contrast Rhythm:** Alternate seamlessly between deep studio charcoal (`#0D0F12` – `#14171C`) and crisp Apple-style light sections (`#FFFFFF` page background with `#F4F5F7` rounded product card containers).
- **Shapes:** `rounded-2xl` (`16px`) on all product image boxes and Bento promo cards; `rounded-full` (`9999px`) on all Pill CTAs (`Buy Now`, `Explore More`, `View All`, `Shop Now`, `Subscribe`, and `SALE` badges).
- **Product Card Micro-Interactions:**
  - Soft `#F4F5F7` image container, top-left white `SALE` pill on discounted items, top-right subtle Wishlist heart toggle (`♡`) on hover.
  - Smooth `scale-105` image zoom on hover.
  - Muted category tag (`12px`), semibold title, price (with strikethrough old price where applicable), star rating (`★ 4.8`), and interactive `+ Add to cart` / `+ Select option` action.
- **No Broken Images:** Populate a rich, realistic catalog of **16+ Electronics & Smart Gadget products** (VR Headset, Smartwatches, Flagship Smartphones, Studio Headphones, Security Cameras, Routers, MacBook/Tablets, Air Fryer, Smart Speakers) using curated, working high-resolution product URLs (Unsplash) styled cleanly on `#F4F5F7` / dark studio radial-glow cards.

### 3. Build All 14 Homepage Sections in Exact Order
1. **Top Utility Bar (`#0D0F12`):** Promo message left; Track Order, Currency (`PKR` / `USD` switcher), and Language selector right.
2. **Sticky Integrated Navbar:** `M&J Store` wordmark left; centered links (`Home`, `Shop`, `Products`, `Pages`, `Contact`); right icons for Search Modal, Account, Wishlist (with live count badge), and Slide-Out Cart Drawer (with live count badge).
3. **Dark Split Hero Slider (`#0D0F12`):** Left uppercase tracked eyebrow (`DISCOUNT UP TO 75% - HURRY UP`), bold 2-line display heading (`Next generation Virtual reality`), subtitle, dual pill CTAs (solid white `Buy Now` + dark outlined `Explore More`); Right studio-lit flagship gadget with radial cyan/slate glow, oversized ghost watermark text (`VR01`), and working slide navigation.
4. **3-Column Value Proposition Strip (`#FFFFFF`):** Free Shipping, Flexible Payment, Earn Points with minimal icons.
5. **3-Column Dark Featured Promo Cards:** Smartwatches, Smartphones, and Studio Headphones dark `rounded-2xl` cards with top-left copy + `Buy Now` links.
6. **"Choose your Category" Section:** Centered header + **5 Circular (`rounded-full`) dark studio thumbnails** (`Home Appliances`, `PC & Laptop`, `Kitchen Appliances`, `Phone & Tablet`, `Accessories`) with item counts underneath, clickable to filter `/shop`.
7. **"Highly Recommended" Product Grid:** Section header + outlined `View All` pill button + **4×2 (8-card) responsive grid**.
8. **Dark Infinite Marquee Ticker (`#0D0F12`):** Smooth infinite horizontal scroll: `Await! ✦ Smart Shopping! ✦ Shop More, Save More! ✦ Unbelievable Discounts! ✦`.
9. **Asymmetric 5-Card Bento Promo Mosaic:** Left 1/3 tall vertical card (`row-span-2`, `"Smart Sound with Smart System"`); Right 2/3 2-row mosaic (Row 1: wide VR card + square CC Camera card; Row 2: narrow Smartphone card + wide DSLR Camera card), each with studio dark gradients and `Buy Now` pill/link.
10. **"Best Selling Products" Grid:** Header + `View All` pill button + **4×2 (8-card) grid**.
11. **Featured Deal Split Banner + Live Countdown Timer:** Left large studio Air Fryer image (`rounded-2xl`); Right centered `"Pexal Air Fryer"` details, `Shop Now` pill button, and live ticking **4-box Countdown (`Days | Hours | Mins | Secs`)**.
12. **"Our Client's Happiness" Testimonials:** Header + working `<` `>` carousel controls + **3-column review cards** with 5 stars, bold quote title, review text, and verified buyer info.
13. **"Instagram Shop" Strip:** Centered header + **5-column edge-to-edge square gallery** with hover Instagram overlay.
14. **Dark Footer (`#0D0F12`):** Top newsletter row with pill email input + white `Subscribe` pill button; divider; 5-column footer links + social icons + copyright bar.

### 4. Complete Inner E-Commerce Pages & Flows
- **Slide-Out Cart Drawer:** Opens from right without page reload; quantity `+/-`, remove item, free-shipping progress bar, subtotal, and `Proceed to Checkout` button.
- **Shop / Collection Page (`/shop`):** Working Category filter, Price range filter, Search query filter, and Sort dropdown (`Featured`, `Price: Low to High`, `Price: High to Low`, `Top Rated`).
- **Product Detail Page (`/product/[slug]`):** Image gallery with thumbnails, color/variant pills, quantity selector, `Add to Cart` + `Buy Now`, Wishlist toggle, and Description/Specs/Reviews tabs.
- **Checkout Page (`/checkout`):** Clean shipping form, Order Summary, and Payment Method selector (**Cash on Delivery (COD)** + Card UI) with an Order Confirmation success state.

### 5. Execution Instructions
- Write clean, modular, strongly-typed components (`components/layout`, `components/home`, `components/product`, `components/cart`, `data/products.ts`).
- Ensure full mobile, tablet, and desktop responsiveness.
- Verify the build compiles cleanly with zero TypeScript or runtime errors. Start building immediately step-by-step until the entire application is complete.
