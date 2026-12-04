export type CategoryName =
  | "Home Appliances"
  | "PC & Laptop"
  | "Kitchen Appliances"
  | "Phone & Tablet"
  | "Accessories";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  legacySlug?: string;
  title: string;
  category: CategoryName;
  subTag: string;
  brand: string;
  price: number; // Base integer USD price
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  warranty: string;
  dispatchWindow: string;
  images: string[];
  colors: ProductColor[];
  variants?: string[];
  hasOptions?: boolean;
  isRecommended?: boolean;
  isBestSeller?: boolean;
  isFeaturedDeal?: boolean;
  inStock: boolean;
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  reviews: ProductReview[];
}

export interface CategoryInfo {
  name: CategoryName;
  slug: string;
  itemCount: number;
  code: string;
  image: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    name: "Home Appliances",
    slug: "Home Appliances",
    itemCount: 4,
    code: "CAT-01",
    image:
      "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "PC & Laptop",
    slug: "PC & Laptop",
    itemCount: 4,
    code: "CAT-02",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Kitchen Appliances",
    slug: "Kitchen Appliances",
    itemCount: 3,
    code: "CAT-03",
    image:
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Phone & Tablet",
    slug: "Phone & Tablet",
    itemCount: 3,
    code: "CAT-04",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Accessories",
    slug: "Accessories",
    itemCount: 6,
    code: "CAT-05",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=85",
  },
];

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: "rev-1",
    author: "Hamza Tariq",
    role: "Lahore",
    rating: 5,
    title: "Sealed retail unit, delivered next afternoon",
    comment:
      "Serial number verified directly on the manufacturer portal. Outer carton had tamper tape intact and courier called 20 minutes before arrival.",
    date: "2 days ago",
    verified: true,
  },
  {
    id: "rev-2",
    author: "Ayesha Siddiqui",
    role: "Islamabad",
    rating: 5,
    title: "Clean warranty invoice and accurate specs",
    comment:
      "Ordered on Cash on Delivery. Received the stamped warranty card inside the sleeve and setup took five minutes.",
    date: "1 week ago",
    verified: true,
  },
  {
    id: "rev-3",
    author: "Usman Farooq",
    role: "Karachi",
    rating: 4,
    title: "Solid hardware and responsive support",
    comment:
      "Asked WhatsApp support to confirm voltage compatibility before ordering. They sent a photo of the actual box label in warehouse stock.",
    date: "2 weeks ago",
    verified: true,
  },
];

export const PRODUCTS: Product[] = [
  // ================= HIGHLY RECOMMENDED (8 ITEMS) =================
  {
    id: "prod-vr-01",
    sku: "MJ-001",
    slug: "meta-quest-3s-256gb",
    legacySlug: "aether-vr01-mixed-reality-headset",
    title: "Meta Quest 3S 256GB",
    category: "Accessories",
    subTag: "Mixed reality",
    brand: "Meta",
    price: 399,
    oldPrice: 449,
    rating: 4.9,
    reviewsCount: 84,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Chalk White", hex: "#e5e5e5" },
      { name: "Matte Graphite", hex: "#232325" },
    ],
    variants: ["128GB", "256GB"],
    hasOptions: true,
    isRecommended: true,
    inStock: true,
    shortDescription:
      "Standalone mixed-reality headset with full-color passthrough, Snapdragon XR2 Gen 2 processor, and Touch Plus controllers.",
    description:
      "Built on the Snapdragon XR2 Gen 2 platform, Quest 3S blends physical room passthrough with high-frame-rate standalone titles and wireless PC VR streaming over Wi-Fi 6E. Ships with two Touch Plus controllers, glasses spacer, and USB-C power adapter.",
    specs: [
      { label: "Processor", value: "Qualcomm Snapdragon XR2 Gen 2, 8GB RAM" },
      { label: "Optics", value: "1832 x 1920 per eye, 90Hz / 120Hz refresh" },
      { label: "Audio", value: "Integrated spatial speakers with 3D positional audio" },
      { label: "Battery", value: "2.5 hours average runtime, 18W USB-C adapter" },
      { label: "Warranty", value: "1-year M&J Store hardware warranty" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-headphones-01",
    sku: "MJ-002",
    slug: "sony-wh-1000xm5-wireless-headphones",
    legacySlug: "soniq-studio-pro-anc-headphones",
    title: "Sony WH-1000XM5 Headphones",
    category: "Accessories",
    subTag: "Over-ear audio",
    brand: "Sony",
    price: 329,
    oldPrice: 399,
    rating: 4.8,
    reviewsCount: 146,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Platinum Silver", hex: "#d4d4d8" },
      { name: "Midnight Blue", hex: "#1e293b" },
    ],
    hasOptions: false,
    isRecommended: true,
    isBestSeller: true,
    inStock: true,
    shortDescription:
      "Closed-back wireless headphones with eight-microphone active noise cancellation, 30mm carbon-fiber drivers, and 30-hour battery.",
    description:
      "Two dedicated audio processors control eight microphones across both earcups to cancel cabin, street, and office hum. Supports multipoint Bluetooth across two devices, LDAC high-bitrate playback, and 3-minute USB-PD quick charging for 3 hours of listening.",
    specs: [
      { label: "Driver", value: "30mm carbon fiber composite dome" },
      { label: "Noise control", value: "Dual-processor V1 + QN1, 8 microphones" },
      { label: "Battery", value: "30 hours (ANC on), 40 hours (ANC off)" },
      { label: "Codecs", value: "SBC, AAC, LDAC, Bluetooth 5.2 Multipoint" },
      { label: "Weight", value: "250g with collapsible carry case" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-watch-01",
    sku: "MJ-003",
    slug: "apple-watch-ultra-2-titanium",
    legacySlug: "chrono-ultra-titanium-smartwatch",
    title: "Apple Watch Ultra 2 49mm",
    category: "Accessories",
    subTag: "Wearables",
    brand: "Apple",
    price: 749,
    oldPrice: 799,
    rating: 4.9,
    reviewsCount: 62,
    warranty: "1 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Natural Titanium", hex: "#a1a1aa" },
      { name: "Black Titanium", hex: "#19191b" },
    ],
    variants: ["Alpine Loop", "Trail Loop", "Ocean Band"],
    hasOptions: true,
    isRecommended: true,
    inStock: true,
    shortDescription:
      "49mm Grade-5 titanium case with flat sapphire crystal, 3000-nit LTPO OLED display, and dual-frequency L1+L5 GPS.",
    description:
      "Designed for outdoor navigation, diving up to 40 meters, and multi-day endurance tracking. Includes customizable Action button, dual-speaker siren, ECG and wrist temperature sensors, and up to 72 hours in Low Power Mode.",
    specs: [
      { label: "Case", value: "49mm Grade-5 titanium, flat sapphire front" },
      { label: "Display", value: "Always-On Retina LTPO2 OLED, 3,000 nits" },
      { label: "Positioning", value: "Precision dual-frequency L1 and L5 GPS" },
      { label: "Water resistance", value: "100m swimproof, EN13319 recreational dive" },
      { label: "Battery", value: "36 hours normal use, 72 hours low power" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-phone-01",
    sku: "MJ-004",
    slug: "iphone-16-pro-max-256gb",
    legacySlug: "nova-x15-pro-max-5g-smartphone",
    title: "iPhone 16 Pro Max",
    category: "Phone & Tablet",
    subTag: "Smartphones",
    brand: "Apple",
    price: 1199,
    rating: 4.9,
    reviewsCount: 118,
    warranty: "1 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Natural Titanium", hex: "#b8b3a8" },
      { name: "Black Titanium", hex: "#1c1c1e" },
      { name: "White Titanium", hex: "#e5e5e7" },
    ],
    variants: ["256GB", "512GB", "1TB"],
    hasOptions: true,
    isRecommended: true,
    isBestSeller: true,
    inStock: true,
    shortDescription:
      "6.9-inch Super Retina XDR OLED, A18 Pro chip, 48MP Fusion + 5x tetraprism telephoto camera, and USB 3 Type-C.",
    description:
      "Factory-unlocked non-active retail unit. Combines a Grade-5 micro-blasted titanium frame with 4K 120fps Dolby Vision capture, four studio-grade microphones for spatial audio recording, and dedicated Camera Control hardware key.",
    specs: [
      { label: "Display", value: "6.9-inch LTPO OLED, 2868 x 1320, 1–120Hz" },
      { label: "Silicon", value: "A18 Pro (3nm), 6-core GPU, 16-core Neural Engine" },
      { label: "Cameras", value: "48MP Main, 48MP Ultra Wide, 12MP 5x Telephoto" },
      { label: "I/O", value: "USB-C (10Gb/s USB 3), MagSafe 25W, Wi-Fi 7" },
      { label: "SIM", value: "Factory unlocked (Physical SIM + eSIM / Dual eSIM)" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-laptop-01",
    sku: "MJ-005",
    slug: "macbook-pro-14-m4-512gb",
    legacySlug: "zenbook-air-m4-studio-laptop",
    title: "MacBook Pro 14-inch (M4)",
    category: "PC & Laptop",
    subTag: "Laptops",
    brand: "Apple",
    price: 1549,
    oldPrice: 1599,
    rating: 4.9,
    reviewsCount: 54,
    warranty: "1 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Space Black", hex: "#232325" },
      { name: "Silver", hex: "#d4d4d8" },
    ],
    variants: ["16GB / 512GB", "24GB / 1TB"],
    hasOptions: true,
    isRecommended: true,
    inStock: true,
    shortDescription:
      "14.2-inch Liquid Retina XDR mini-LED display, 10-core Apple M4 chip, 16GB unified memory, and three Thunderbolt 4 ports.",
    description:
      "Sustained workstation performance with silent low-load acoustics and up to 24 hours of video playback. Features a 1000-nit sustained XDR panel, full-height HDMI 2.1 port, SDXC card reader, and MagSafe 3 charging.",
    specs: [
      { label: "Display", value: "14.2-inch Liquid Retina XDR, 3024 x 1964, 120Hz" },
      { label: "Chip", value: "Apple M4 (10-core CPU, 10-core GPU)" },
      { label: "Memory & storage", value: "16GB unified RAM, 512GB NVMe SSD" },
      { label: "Ports", value: "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3, 3.5mm" },
      { label: "Weight", value: "1.55 kg machined aluminum enclosure" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-speaker-01",
    sku: "MJ-006",
    slug: "sonos-era-300-spatial-speaker",
    legacySlug: "aura-360-smart-acoustic-speaker",
    title: "Sonos Era 300 Speaker",
    category: "Home Appliances",
    subTag: "Home audio",
    brand: "Sonos",
    price: 429,
    oldPrice: 449,
    rating: 4.7,
    reviewsCount: 41,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Matte Black", hex: "#19191b" },
      { name: "Soft White", hex: "#f4f4f5" },
    ],
    hasOptions: false,
    isRecommended: true,
    inStock: true,
    shortDescription:
      "Six-driver Dolby Atmos room speaker with upward and lateral waveguides, Wi-Fi 6, Bluetooth 5.3, and USB-C line-in.",
    description:
      "Projects multi-channel Dolby Atmos mixes from floor to ceiling using four tweeters and two opposing woofers. Includes Trueplay room calibration, capacitive volume slider, and a physical hardware switch on the rear to disconnect microphone power.",
    specs: [
      { label: "Drivers", value: "6 Class-D amplified drivers (4 tweeters, 2 woofers)" },
      { label: "Connectivity", value: "Wi-Fi 6, AirPlay 2, Bluetooth 5.3, USB-C aux" },
      { label: "Dimensions", value: "160 x 260 x 185 mm, 4.47 kg" },
      { label: "Power", value: "100–240V 50/60Hz internal universal supply" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-cam-cc-01",
    sku: "MJ-007",
    slug: "aqara-smart-lock-u200-matter",
    legacySlug: "aqara-camera-hub-g3-2k",
    title: "Aqara Smart Lock U200 Kit",
    category: "Home Appliances",
    subTag: "Home security",
    brand: "Aqara",
    price: 229,
    oldPrice: 269,
    rating: 4.8,
    reviewsCount: 67,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Matte Black", hex: "#19191b" },
      { name: "Silver", hex: "#d4d4d8" },
    ],
    hasOptions: false,
    isRecommended: true,
    inStock: true,
    shortDescription:
      "Matter-over-Thread retrofit smart deadbolt with Apple Home Key, fingerprint keypad, and rechargeable Li-ion battery.",
    description:
      "Mounts over existing cylinders without drilling. Unlocks via Apple Watch or iPhone Home Key tap, wireless IPX5 outdoor PIN/fingerprint keypad, NFC cards, or mechanical emergency key.",
    specs: [
      { label: "Protocols", value: "Matter over Thread, Apple Home Key, Bluetooth 5.1" },
      { label: "Keypad rating", value: "IPX5 weather-resistant wireless fingerprint pad" },
      { label: "Battery", value: "6-month rechargeable Li-ion pack (USB-C)" },
      { label: "Encryption", value: "AES-128 local credential storage" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-tablet-01",
    sku: "MJ-008",
    slug: "ipad-pro-13-m4-oled",
    legacySlug: "slatepad-air-13-oled-tablet",
    title: "iPad Pro 13-inch (M4)",
    category: "Phone & Tablet",
    subTag: "Tablets",
    brand: "Apple",
    price: 1249,
    oldPrice: 1299,
    rating: 4.9,
    reviewsCount: 49,
    warranty: "1 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Space Black", hex: "#19191b" },
      { name: "Silver", hex: "#d4d4d8" },
    ],
    variants: ["256GB Wi-Fi", "512GB Wi-Fi", "512GB Wi-Fi + Cellular"],
    hasOptions: true,
    isRecommended: true,
    inStock: true,
    shortDescription:
      "5.1mm aluminum chassis with Tandem OLED Ultra Retina XDR display, M4 silicon, and Thunderbolt / USB 4 port.",
    description:
      "Dual-layer OLED panels deliver 1000 nits full-screen brightness and 1600 nits HDR peak contrast for color grading, CAD review, and illustration. Compatible with Apple Pencil Pro and Magic Keyboard.",
    specs: [
      { label: "Display", value: "13-inch Tandem OLED, 2752 x 2064, 10–120Hz" },
      { label: "Thickness & weight", value: "5.1 mm, 579 grams" },
      { label: "Chip", value: "Apple M4, hardware-accelerated ProRes & Ray Tracing" },
      { label: "Connector", value: "Thunderbolt / USB 4 (up to 40Gb/s)" },
    ],
    reviews: DEFAULT_REVIEWS,
  },

  // ================= BEST SELLING PRODUCTS =================
  {
    id: "prod-earbuds-01",
    sku: "MJ-009",
    slug: "airpods-pro-2-usb-c",
    legacySlug: "pulsebuds-pro-2-anc-earbuds",
    title: "AirPods Pro 2 (USB-C)",
    category: "Accessories",
    subTag: "In-ear audio",
    brand: "Apple",
    price: 219,
    oldPrice: 249,
    rating: 4.9,
    reviewsCount: 214,
    warranty: "1 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [{ name: "White", hex: "#f4f4f5" }],
    hasOptions: false,
    isBestSeller: true,
    inStock: true,
    shortDescription:
      "H2 active noise cancellation earbuds with Adaptive Audio, touch stem volume swipe, and IP54 MagSafe USB-C charging case.",
    description:
      "Includes four pairs of silicone ear tips (XS, S, M, L), Precision Finding speaker built into the charging case, and Conversation Awareness that automatically lowers media volume when you speak.",
    specs: [
      { label: "Chip", value: "Apple H2 headphone chip + U1 chip in case" },
      { label: "Battery", value: "6 hours single charge, 30 hours with case" },
      { label: "Charging", value: "USB-C, MagSafe, Apple Watch puck, Qi wireless" },
      { label: "Ingress rating", value: "IP54 dust, sweat, and water resistant" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-airfryer-01",
    sku: "MJ-010",
    slug: "nutribullet-smart-touch-blender-1500w",
    legacySlug: "pexal-digital-smart-air-fryer-xxl",
    title: "NutriBullet Smart Touch 1500W",
    category: "Kitchen Appliances",
    subTag: "Kitchen appliances",
    brand: "NutriBullet",
    price: 149,
    oldPrice: 199,
    rating: 4.8,
    reviewsCount: 138,
    warranty: "2 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [{ name: "Matte Gunmetal", hex: "#19191b" }],
    hasOptions: false,
    isBestSeller: true,
    inStock: true,
    shortDescription:
      "1500W high-torque countertop blender with capacitive speed presets, 1.8L vented Tritan pitcher, and stainless extractor blades.",
    description:
      "Four automated blending cycles plus three manual speeds handle frozen fruit, nut butters, and hot puree prep without stalling. Includes locking pitcher lid and two travel cups.",
    specs: [
      { label: "Capacity", value: "1.8L vented BPA-free Tritan pitcher" },
      { label: "Motor", value: "1500W direct-drive base, 220–240V" },
      { label: "Controls", value: "Illuminated capacitive touch panel" },
      { label: "Warranty", value: "2-year official appliance warranty" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-dslr-01",
    sku: "MJ-011",
    slug: "sony-alpha-a7-iv-mirrorless-camera",
    legacySlug: "lumixia-a7-mirrorless-4k-camera",
    title: "Sony Alpha a7 IV Body",
    category: "Accessories",
    subTag: "Cameras",
    brand: "Sony",
    price: 2199,
    oldPrice: 2498,
    rating: 4.9,
    reviewsCount: 58,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [{ name: "Black Magnesium", hex: "#171717" }],
    variants: ["Body Only", "With FE 28-70mm Lens"],
    hasOptions: true,
    isBestSeller: true,
    inStock: true,
    shortDescription:
      "33MP full-frame Exmor R BSI CMOS sensor, BIONZ XR engine, 5.5-stop 5-axis IBIS, and 10-bit 4:2:2 4K 60p internal recording.",
    description:
      "Hybrid stills and cinema body featuring 759 phase-detection AF points, real-time Eye AF for humans, animals, and birds, dual CFexpress Type A / UHS-II SD slots, and full-size HDMI Type-A output.",
    specs: [
      { label: "Sensor", value: "33MP 35mm full-frame Exmor R BSI CMOS" },
      { label: "Video", value: "7K oversampled 4K 30p, 4K 60p 10-bit 4:2:2 S-Log3" },
      { label: "EVF", value: "3.68M-dot Quad-VGA OLED, 120fps" },
      { label: "Media slots", value: "Slot 1: CFexpress A / SD, Slot 2: UHS-II SD" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-keyboard-01",
    sku: "MJ-012",
    slug: "keychron-q1-max-wireless-keyboard",
    legacySlug: "keycraft-k8-wireless-mechanical-keyboard",
    title: "Keychron Q1 Max QMK Keyboard",
    category: "PC & Laptop",
    subTag: "Peripherals",
    brand: "Keychron",
    price: 209,
    oldPrice: 229,
    rating: 4.8,
    reviewsCount: 93,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Carbon Black", hex: "#19191b" },
      { name: "Shell White", hex: "#f4f4f5" },
    ],
    variants: ["Gateron Jupiter Banana", "Gateron Jupiter Brown"],
    hasOptions: true,
    isBestSeller: true,
    inStock: true,
    shortDescription:
      "Full CNC 6063 aluminum 75% mechanical keyboard with 2.4GHz 1000Hz wireless, double-gasket mount, and QMK/VIA web remapping.",
    description:
      "Machined from solid 6063 aluminum with multi-layer IXPE and latex acoustic foam. Ships fully assembled with hot-swappable PCB sockets, KSA double-shot PBT keycaps, macOS/Windows hardware toggle, and programmable aluminum rotary encoder.",
    specs: [
      { label: "Body", value: "CNC 6063 anodized aluminum, 1,724g assembled" },
      { label: "Connectivity", value: "2.4GHz (1000Hz), Bluetooth 5.1, wired USB-C" },
      { label: "Firmware", value: "Open-source QMK + browser-based Keychron Launcher" },
      { label: "Battery", value: "4,000mAh Li-polymer rechargeable" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-router-01",
    sku: "MJ-013",
    slug: "tp-link-archer-be800-wifi-7-router",
    legacySlug: "hypermesh-ax9000-wifi7-router",
    title: "TP-Link Archer BE800 Wi-Fi 7",
    category: "Home Appliances",
    subTag: "Networking",
    brand: "TP-Link",
    price: 449,
    oldPrice: 499,
    rating: 4.7,
    reviewsCount: 37,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [{ name: "Graphite", hex: "#232325" }],
    hasOptions: false,
    isBestSeller: true,
    inStock: true,
    shortDescription:
      "BE19000 tri-band Wi-Fi 7 router with dual 10G SFP+/RJ45 WAN/LAN ports, four 2.5G Ethernet ports, and EasyMesh support.",
    description:
      "Delivers 320MHz 6GHz channels and Multi-Link Operation for low-jitter NAS transfers and multi-floor fiber homes. Includes passive heatsink chassis and WireGuard / OpenVPN server support.",
    specs: [
      { label: "Wireless", value: "Tri-band Wi-Fi 7 (11.5Gbps 6GHz + 5.7Gbps 5GHz)" },
      { label: "Wired I/O", value: "1x 10G RJ45/SFP+ combo, 1x 10G RJ45, 4x 2.5G" },
      { label: "Antennas", value: "8 internal dual-polarized high-gain antennas" },
      { label: "USB", value: "1x USB 3.0 port (Time Machine, SMB, FTP)" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-monitor-01",
    sku: "MJ-014",
    slug: "lg-ultrafine-32-4k-oled-monitor",
    legacySlug: "proview-32-4k-ultrafine-oled-monitor",
    title: "LG UltraFine 32-inch 4K OLED",
    category: "PC & Laptop",
    subTag: "Displays",
    brand: "LG",
    price: 899,
    oldPrice: 1099,
    rating: 4.8,
    reviewsCount: 44,
    warranty: "1 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [{ name: "Matte Black / Silver Stand", hex: "#232325" }],
    hasOptions: false,
    isBestSeller: true,
    inStock: true,
    shortDescription:
      "31.5-inch 4K UHD OLED panel with 99% DCI-P3 coverage, hardware calibration support, and 90W USB-C single-cable docking.",
    description:
      "Pixel-level dimming provides true black reference contrast without haloing for video editors and UI designers. Connects via a single USB-C cable carrying 4K DisplayPort Alt Mode, USB data hub, and 90W laptop charging.",
    specs: [
      { label: "Panel", value: "31.5-inch 3840 x 2160 OLED, 1,000,000:1 contrast" },
      { label: "Color gamut", value: "99% DCI-P3, 99% Adobe RGB, 10-bit depth" },
      { label: "Ports", value: "USB-C (90W PD), 2x DisplayPort 1.4, HDMI, 3x USB-A" },
      { label: "Stand", value: "Height (110mm), tilt, and 90° portrait pivot" },
    ],
    reviews: DEFAULT_REVIEWS,
  },

  // ================= ADDITIONAL CATALOG HARDWARE =================
  {
    id: "prod-espresso-01",
    sku: "MJ-015",
    slug: "breville-barista-touch-impress",
    legacySlug: "barista-touch-pro-espresso-machine",
    title: "Breville Barista Touch Impress",
    category: "Kitchen Appliances",
    subTag: "Coffee equipment",
    brand: "Breville",
    price: 1099,
    oldPrice: 1299,
    rating: 4.8,
    reviewsCount: 31,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Brushed Stainless", hex: "#a1a1aa" },
      { name: "Black Truffle", hex: "#19191b" },
    ],
    hasOptions: false,
    inStock: true,
    shortDescription:
      "Assisted-tamping espresso machine with Baratza hardened steel conical burrs, 3-second ThermoJet heating, and Auto MilQ wand.",
    description:
      "Measures each dose automatically and applies consistent 10kg assisted tamping with a 7-degree barista twist. PID digital temperature control maintains water stability within ±1°C during 9-bar extraction.",
    specs: [
      { label: "Burr grinder", value: "Baratza European precision burrs, 30 grind steps" },
      { label: "Heating system", value: "ThermoJet 3-second instant heat, PID controlled" },
      { label: "Portafilter", value: "54mm stainless steel + single/dual wall baskets" },
      { label: "Voltage", value: "220–240V 50Hz UK/PK plug" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-blender-01",
    sku: "MJ-016",
    slug: "vitamix-ascent-a3500-blender",
    legacySlug: "vortex-smart-vacuum-blender",
    title: "Vitamix Ascent A3500 Blender",
    category: "Kitchen Appliances",
    subTag: "Kitchen appliances",
    brand: "Vitamix",
    price: 549,
    rating: 4.8,
    reviewsCount: 29,
    warranty: "2 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [{ name: "Brushed Stainless Metal", hex: "#52525b" }],
    hasOptions: false,
    inStock: true,
    shortDescription:
      "2.2-HP commercial-grade blender with brushed stainless housing, laser-cut hardened blades, and 2.0L Tritan container.",
    description:
      "Five program settings (Smoothies, Hot Soups, Dips, Frozen Desserts, Self-Cleaning) plus tactile variable 1–10 speed dial and programmable digital countdown timer.",
    specs: [
      { label: "Motor", value: "2.2 peak output horsepower, radial cooling fan" },
      { label: "Blades", value: "Laser-cut aircraft-grade stainless steel (10cm)" },
      { label: "Container", value: "2.0L BPA-free Eastman Tritan with Self-Detect" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-vacuum-01",
    sku: "MJ-017",
    slug: "roborock-s8-maxv-ultra",
    legacySlug: "roboclean-s8-lidar-robot-vacuum",
    title: "Roborock S8 MaxV Ultra",
    category: "Home Appliances",
    subTag: "Floor care",
    brand: "Roborock",
    price: 1099,
    oldPrice: 1299,
    rating: 4.8,
    reviewsCount: 39,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "White", hex: "#f4f4f5" },
      { name: "Black", hex: "#19191b" },
    ],
    hasOptions: false,
    inStock: true,
    shortDescription:
      "10,000Pa LiDAR robot vacuum and sonic mop with FlexiArm corner brush and hot-water self-washing RockDock Ultra.",
    description:
      "Maps multi-level homes with PreciSense LiDAR and RGB obstacle camera, lifts both rollers and mop pad 20mm on carpets, and washes/dries its own mop at 60°C inside the dock.",
    specs: [
      { label: "Suction", value: "10,000Pa HyperForce with DuoRoller Riser brushes" },
      { label: "Dock functions", value: "Auto-empty, 60°C mop wash, heated air dry" },
      { label: "Battery", value: "5,200mAh (up to 180 minutes quiet mode)" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-mouse-01",
    sku: "MJ-018",
    slug: "logitech-pro-x-superlight-2",
    legacySlug: "glidepro-x-superlight-wireless-mouse",
    title: "Logitech PRO X Superlight 2",
    category: "PC & Laptop",
    subTag: "Peripherals",
    brand: "Logitech",
    price: 139,
    oldPrice: 159,
    rating: 4.8,
    reviewsCount: 112,
    warranty: "1 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "White", hex: "#f4f4f5" },
      { name: "Black", hex: "#171717" },
    ],
    hasOptions: false,
    inStock: true,
    shortDescription:
      "60-gram wireless mouse with Lightforce hybrid optical-mechanical switches, HERO 2 44K sensor, and USB-C charging.",
    description:
      "Zero-additive PTFE feet, up to 8000Hz Lightspeed wireless report rate, and 95 hours of constant motion battery life without RGB cutouts or holes.",
    specs: [
      { label: "Weight", value: "60 grams" },
      { label: "Sensor", value: "HERO 2 optical, 100 – 44,000 DPI, 888 IPS" },
      { label: "Battery", value: "95 hours continuous motion, USB-C port" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-phone-02",
    sku: "MJ-019",
    slug: "samsung-galaxy-z-fold6-512gb",
    legacySlug: "nova-fold-z6-5g-foldable",
    title: "Samsung Galaxy Z Fold6",
    category: "Phone & Tablet",
    subTag: "Smartphones",
    brand: "Samsung",
    price: 1649,
    oldPrice: 1899,
    rating: 4.8,
    reviewsCount: 33,
    warranty: "1 yr official",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [
      { name: "Silver Shadow", hex: "#a1a1aa" },
      { name: "Navy", hex: "#1e293b" },
    ],
    variants: ["256GB", "512GB"],
    hasOptions: true,
    inStock: true,
    shortDescription:
      "7.6-inch Dynamic AMOLED 2X inner display, Snapdragon 8 Gen 3 for Galaxy, dual-rail FlexHinge, and PTA-approved official warranty.",
    description:
      "Official Samsung Pakistan warranty unit. Squared Armor Aluminum frame weighs 239g with IP48 dust and water protection, S Pen Fold Edition support, and vapor chamber cooling.",
    specs: [
      { label: "Inner display", value: "7.6-inch QXGA+ 2160 x 1856 LTPO 120Hz, 2600 nits" },
      { label: "Cover display", value: "6.3-inch HD+ Dynamic AMOLED 2X, 120Hz" },
      { label: "Approval", value: "Official PTA-approved Dual SIM + eSIM" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: "prod-drone-01",
    sku: "MJ-020",
    slug: "dji-air-3s-fly-more-combo",
    legacySlug: "skypulse-air-3-4k-cinema-drone",
    title: "DJI Air 3S Fly More Combo",
    category: "Accessories",
    subTag: "Aerial cameras",
    brand: "DJI",
    price: 1399,
    oldPrice: 1549,
    rating: 4.9,
    reviewsCount: 28,
    warranty: "1 yr warranty",
    dispatchWindow: "Ships in 24h",
    images: [
      "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=900&q=85",
    ],
    colors: [{ name: "Grey", hex: "#71717a" }],
    variants: ["RC-N3 Standard", "Fly More Combo (DJI RC 2)"],
    hasOptions: true,
    inStock: true,
    shortDescription:
      "1-inch CMOS 24mm primary camera + 70mm 3x medium tele gimbal, forward LiDAR night obstacle sensing, and 45-minute flight time.",
    description:
      "Fly More Combo includes the DJI RC 2 controller with built-in 700-nit screen, three intelligent flight batteries, charging hub, ND filter set (ND8/32/128), and shoulder bag.",
    specs: [
      { label: "Cameras", value: "50MP 1-inch Wide + 48MP 1/1.3-inch 3x Telephoto" },
      { label: "Video", value: "4K/60fps HDR (14 stops dynamic range), 4K/120fps" },
      { label: "Flight time", value: "Up to 45 minutes per battery, 42GB internal storage" },
    ],
    reviews: DEFAULT_REVIEWS,
  },
];

export const TESTIMONIALS = [
  {
    id: "t-1",
    rating: 5,
    title: "Factory-sealed WH-1000XM5 delivered in Karachi the next day",
    comment:
      "Ordered the Sony WH-1000XM5 and Keychron Q1 Max to Clifton, Karachi. Both boxes arrived double-wrapped with manufacturer tear-strips intact and a stamped warranty invoice.",
    author: "Zainab Malik",
    role: "Karachi · MJ-410829",
    avatar: "ZM",
  },
  {
    id: "t-2",
    rating: 5,
    title: "Transparent PKR pricing and smooth Cash on Delivery",
    comment:
      "Paid Cash on Delivery in Gulshan-e-Iqbal, Karachi for the NutriBullet 1500W. Rider waited while we checked the outer seal, and the 2-year warranty card was stamped inside.",
    author: "Omar Farooq",
    role: "Karachi · MJ-392014",
    avatar: "OF",
  },
  {
    id: "t-3",
    rating: 5,
    title: "MacBook Pro serial verified before dispatch to Islamabad",
    comment:
      "Before shipping my 14-inch MacBook Pro M4 from Karachi, their WhatsApp desk sent a photo of the sealed Apple serial label so I could verify coverage ahead of delivery.",
    author: "Saad Rehman",
    role: "Islamabad · MJ-518203",
    avatar: "SR",
  },
  {
    id: "t-4",
    rating: 5,
    title: "Accurate PKR total and 3-day delivery to Lahore",
    comment:
      "Picked up the Aqara Smart Lock U200 and TP-Link Wi-Fi 7 router. Checkout total matched the courier COD slip to the rupee with zero hidden charges.",
    author: "Bilal Ahmed",
    role: "Lahore · MJ-289401",
    avatar: "BA",
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    caption: "Sony WH-1000XM5 · Matte Black",
    sku: "MJ-002",
    href: "/product/sony-wh-1000xm5-wireless-headphones",
  },
  {
    id: "ig-2",
    image:
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=700&q=85",
    caption: "Meta Quest 3S · 256GB",
    sku: "MJ-001",
    href: "/product/meta-quest-3s-256gb",
  },
  {
    id: "ig-3",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
    caption: "Apple Watch Ultra 2 · 49mm Titanium",
    sku: "MJ-003",
    href: "/product/apple-watch-ultra-2-titanium",
  },
  {
    id: "ig-4",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85",
    caption: "MacBook Pro 14 · M4 Space Black",
    sku: "MJ-005",
    href: "/product/macbook-pro-14-m4-512gb",
  },
  {
    id: "ig-5",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",
    caption: "Sony Alpha a7 IV · Full-Frame Body",
    sku: "MJ-011",
    href: "/product/sony-alpha-a7-iv-mirrorless-camera",
  },
];

export function getRecommendedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isRecommended).slice(0, 8);
}

export function getBestSellingProducts(): Product[] {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);
  if (bestSellers.length >= 8) return bestSellers.slice(0, 8);
  const extras = PRODUCTS.filter((p) => !p.isBestSeller);
  return [...bestSellers, ...extras].slice(0, 8);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug || p.legacySlug === slug);
}
