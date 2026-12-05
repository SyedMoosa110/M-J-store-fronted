"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  Star,
  X,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useStore, formatMoney } from "@/store/useStore";
import HeroLightRays from "@/components/home/HeroLightRays";
import ShinyText from "@/components/react-bits/ShinyText";
import Magnet from "@/components/react-bits/Magnet";

interface FloatingThumb {
  sku: string;
  label: string;
  priceUsd: number;
  image: string;
  href: string;
  positionClass: string;
  floatDelay: number;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  line1: string;
  line2: string;
  subtitle: string;
  scriptLine1: string;
  scriptLine2: string;
  podiumImage: string;
  podiumAlt: string;
  primaryHref: string;
  thumbs: FloatingThumb[];
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "mobile-gear",
    eyebrow: "PREMIUM MOBILE & TECH ACCESSORIES",
    line1: "Better Gear.",
    line2: "Bigger Possibilities.",
    subtitle:
      "From MagSafe cases and GaN fast chargers to flagship ANC earbuds — find everything you need to keep your gear safe, powered, and stylish.",
    scriptLine1: "Stay Connected",
    scriptLine2: "Always",
    podiumImage: "/images/hero-podium-mobile.jpg",
    podiumAlt:
      "Titanium iPhone 16 Pro Max in MagSafe case, AirPods Pro 2, GaN fast charger, tempered glass, and braided USB-C cables on a glowing dark marble podium",
    primaryHref: "/shop?category=Phone%20%26%20Tablet",
    thumbs: [
      {
        sku: "MJ-004",
        label: "iPhone 16 Pro",
        priceUsd: 1199,
        image: "/images/products/iphone-16-pro-max.jpg",
        href: "/product/iphone-16-pro-max-256gb",
        positionClass: "left-4 top-5",
        floatDelay: 0,
      },
      {
        sku: "MJ-009",
        label: "AirPods Pro 2",
        priceUsd: 219,
        image: "/images/products/airpods-pro-2.jpg",
        href: "/product/airpods-pro-2-usb-c",
        positionClass: "left-4 top-[42%]",
        floatDelay: 0.7,
      },
      {
        sku: "MJ-003",
        label: "Watch Ultra 2",
        priceUsd: 749,
        image: "/images/products/apple-watch-ultra-2.jpg",
        href: "/product/apple-watch-ultra-2-titanium",
        positionClass: "left-4 bottom-5",
        floatDelay: 1.4,
      },
    ],
  },
  {
    id: "studio-audio",
    eyebrow: "STUDIO AUDIO & MIXED REALITY",
    line1: "Pure Sound.",
    line2: "Zero Compromise.",
    subtitle:
      "Factory-sealed flagship headphones, standalone XR headsets, and creator cameras dispatched from Clifton, Karachi with nationwide COD.",
    scriptLine1: "Crafted For",
    scriptLine2: "Creators",
    podiumImage: "/images/hero-bench.jpg",
    podiumAlt:
      "Meta Quest 3S mixed-reality headset and matte black Sony WH-1000XM5 wireless headphones on a dark anodized studio bench",
    primaryHref: "/shop?category=Accessories",
    thumbs: [
      {
        sku: "MJ-001",
        label: "Meta Quest 3S",
        priceUsd: 399,
        image: "/images/products/meta-quest-3s.jpg",
        href: "/product/meta-quest-3s-256gb",
        positionClass: "left-4 top-5",
        floatDelay: 0.2,
      },
      {
        sku: "MJ-002",
        label: "WH-1000XM5",
        priceUsd: 329,
        image: "/images/products/sony-wh1000xm5.jpg",
        href: "/product/sony-wh-1000xm5-wireless-headphones",
        positionClass: "left-4 top-[42%]",
        floatDelay: 0.9,
      },
      {
        sku: "MJ-011",
        label: "Alpha a7 IV",
        priceUsd: 2199,
        image: "/images/products/sony-a7-iv.jpg",
        href: "/product/sony-alpha-a7-iv-mirrorless-camera",
        positionClass: "left-4 bottom-5",
        floatDelay: 1.5,
      },
    ],
  },
];

const SHOWCASE_GALLERY = [
  {
    sku: "MJ-004",
    shortTitle: "iPhone 16 Pro",
    title: "iPhone 16 Pro Max",
    tag: "Desert Titanium · Official Warranty",
    priceUsd: 1199,
    image: "/images/products/iphone-16-pro-max.jpg",
    href: "/product/iphone-16-pro-max-256gb",
  },
  {
    sku: "MJ-009",
    shortTitle: "AirPods Pro 2",
    title: "AirPods Pro 2 (USB-C)",
    tag: "MagSafe Case · H2 ANC",
    priceUsd: 219,
    image: "/images/products/airpods-pro-2.jpg",
    href: "/product/airpods-pro-2-usb-c",
  },
  {
    sku: "MJ-003",
    shortTitle: "Watch Ultra 2",
    title: "Apple Watch Ultra 2",
    tag: "49mm Grade-5 Titanium",
    priceUsd: 749,
    image: "/images/products/apple-watch-ultra-2.jpg",
    href: "/product/apple-watch-ultra-2-titanium",
  },
  {
    sku: "MJ-002",
    shortTitle: "WH-1000XM5",
    title: "Sony WH-1000XM5",
    tag: "8-Mic Studio ANC · 30h",
    priceUsd: 329,
    image: "/images/products/sony-wh1000xm5.jpg",
    href: "/product/sony-wh-1000xm5-wireless-headphones",
  },
  {
    sku: "MJ-005",
    shortTitle: "MacBook Pro M4",
    title: "MacBook Pro 14 (M4)",
    tag: "Space Black · Liquid Retina XDR",
    priceUsd: 1549,
    image: "/images/products/macbook-pro-14-m4.jpg",
    href: "/product/macbook-pro-14-m4-512gb",
  },
  {
    sku: "MJ-001",
    shortTitle: "Meta Quest 3S",
    title: "Meta Quest 3S 256GB",
    tag: "Snapdragon XR2 Gen 2",
    priceUsd: 399,
    image: "/images/products/meta-quest-3s.jpg",
    href: "/product/meta-quest-3s-256gb",
  },
];

const PARTICLES = [
  { left: "54%", top: "22%", size: 5, dur: 4.4, delay: 0.1 },
  { left: "62%", top: "16%", size: 3, dur: 5.2, delay: 0.8 },
  { left: "71%", top: "28%", size: 6, dur: 4.8, delay: 1.4 },
  { left: "83%", top: "34%", size: 4, dur: 5.6, delay: 0.4 },
  { left: "58%", top: "64%", size: 5, dur: 4.9, delay: 1.1 },
  { left: "76%", top: "72%", size: 4, dur: 5.4, delay: 1.9 },
  { left: "90%", top: "52%", size: 3, dur: 4.2, delay: 0.6 },
];

export default function HeroSlider() {
  const { currency } = useStore();
  const shouldReduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [reelIndex, setReelIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle interactive pointer parallax for the right podium stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 22 });
  const stageX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const stageY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  useEffect(() => {
    if (isPaused || videoOpen || shouldReduceMotion) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(id);
  }, [isPaused, videoOpen, shouldReduceMotion]);

  useEffect(() => {
    if (!videoOpen) return;
    const id = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % SHOWCASE_GALLERY.length);
    }, 2600);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [videoOpen]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsPaused(false);
  };

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section
      ref={sectionRef}
      onPointerEnter={() => setIsPaused(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#070A10] text-white"
    >
      {/* Ambient WebGL LightRays + warm amber atmospheric glow */}
      <HeroLightRays />

      {/* Deep midnight radial glow & diagonal neon laser streaks matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-[#EA580C]/18 blur-[120px]" />
        <div className="absolute right-[18%] bottom-[-80px] h-[260px] w-[520px] rounded-full bg-[#F97316]/20 blur-[90px]" />

        {/* Animated diagonal orange laser beam 1 */}
        <motion.div
          initial={false}
          animate={
            shouldReduceMotion
              ? { opacity: 0.55 }
              : { opacity: [0.35, 0.85, 0.35] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden lg:block absolute right-[28%] -top-24 h-[140%] w-[2px] rotate-[34deg] bg-gradient-to-b from-transparent via-[#FB923C] to-transparent shadow-[0_0_18px_2px_rgba(249,115,22,0.8)]"
        />

        {/* Animated diagonal orange laser beam 2 */}
        <motion.div
          initial={false}
          animate={
            shouldReduceMotion
              ? { opacity: 0.4 }
              : { opacity: [0.2, 0.65, 0.2] }
          }
          transition={{
            duration: 5.5,
            delay: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="hidden lg:block absolute right-[6%] top-12 h-[120%] w-[2px] rotate-[34deg] bg-gradient-to-b from-transparent via-[#F97316] to-transparent shadow-[0_0_14px_1px_rgba(234,88,12,0.7)]"
        />

        {/* Floating warm bokeh sparks */}
        {!shouldReduceMotion &&
          PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -18, 0],
                opacity: [0.2, 0.85, 0.2],
                scale: [0.9, 1.25, 0.9],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden md:block absolute rounded-full bg-[#FDBA74] shadow-[0_0_10px_rgba(251,146,60,0.9)]"
            />
          ))}
      </div>

      {/* Main Hero Grid Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-9 pb-10 sm:pt-12 sm:pb-12 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Eyebrow + Punchy 2-Line Headline + Subtitle + CTAs + 50k Trust Avatars */}
          <div className="lg:col-span-6">
            <div className="relative">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <div
                    key={s.id}
                    aria-hidden={!isActive}
                    className={`transition-[opacity,transform] duration-500 ease-out ${
                      isActive
                        ? "relative opacity-100 translate-y-0"
                        : "pointer-events-none absolute inset-0 opacity-0 translate-y-3"
                    }`}
                  >
                    {/* Tracked Orange Eyebrow */}
                    <div className="inline-flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full bg-[#F97316] shadow-[0_0_10px_#F97316]"
                        aria-hidden="true"
                      />
                      <ShinyText
                        text={s.eyebrow}
                        color="#FB923C"
                        shineColor="#FFF7ED"
                        speed={3.2}
                        className="text-[12px] sm:text-[13px] font-bold tracking-[0.16em] uppercase"
                      />
                    </div>

                    {/* Bold White + Vibrant Orange Two-Line Lockup */}
                    {isActive ? (
                      <h1 className="mt-3.5 text-[36px] sm:text-[48px] lg:text-[50px] xl:text-[56px] font-extrabold leading-[1.06] tracking-[-0.03em]">
                        <span className="block text-white">{s.line1}</span>
                        <span className="mt-1 block sm:whitespace-nowrap bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] bg-clip-text text-transparent">
                          {s.line2}
                        </span>
                      </h1>
                    ) : (
                      <div className="mt-3.5 text-[36px] sm:text-[48px] lg:text-[50px] xl:text-[56px] font-extrabold leading-[1.06] tracking-[-0.03em]">
                        <span className="block text-white">{s.line1}</span>
                        <span className="mt-1 block sm:whitespace-nowrap bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] bg-clip-text text-transparent">
                          {s.line2}
                        </span>
                      </div>
                    )}

                    {/* Clean Descriptive Subcopy */}
                    <p className="mt-4 max-w-[32rem] text-[15px] sm:text-[16px] leading-[25px] text-[#CBD5E1]">
                      {s.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Primary Orange CTA + Circular Play Watch Video CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Magnet padding={24} magnetStrength={4} maxOffset={5}>
                <Link
                  href={slide.primaryHref}
                  className="group inline-flex h-12 items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-7 text-[15px] font-bold text-white shadow-[0_10px_28px_-6px_rgba(249,115,22,0.65)] transition-[transform,filter,box-shadow] duration-200 hover:brightness-110 hover:shadow-[0_14px_34px_-6px_rgba(249,115,22,0.8)] active:scale-[0.98]"
                >
                  <span>Shop Now</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </Link>
              </Magnet>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="group inline-flex h-12 items-center gap-3 rounded-full pr-4 text-[14px] font-semibold text-white transition-colors hover:text-[#FB923C]"
              >
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/[0.06] transition-[border-color,background-color,transform] duration-200 group-hover:scale-105 group-hover:border-[#F97316] group-hover:bg-[#F97316]/20">
                  <Play
                    className="ml-0.5 h-4 w-4 fill-white text-white transition-colors group-hover:fill-[#FB923C] group-hover:text-[#FB923C]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span>Watch Video</span>
              </button>
            </div>

            {/* Social Proof Row: Overlapping Real Customer Portraits + 5 Orange Stars */}
            <div className="mt-7 flex flex-wrap items-center gap-4 pt-1">
              <div className="flex items-center -space-x-3">
                <img
                  src="/images/avatars/avatar-2.jpg"
                  alt="Zainab from Karachi"
                  className="h-11 w-11 rounded-full border-2 border-[#070A10] bg-[#19191B] object-cover ring-1 ring-white/20"
                />
                <img
                  src="/images/avatars/avatar-1.jpg"
                  alt="Hamza from Lahore"
                  className="h-11 w-11 rounded-full border-2 border-[#070A10] bg-[#19191B] object-cover ring-1 ring-white/20"
                />
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#070A10] bg-gradient-to-br from-[#F97316] to-[#C2410C] font-mono text-[11px] font-bold text-white ring-1 ring-white/20">
                  50k+
                </div>
              </div>

              <div>
                <p className="text-[13px] sm:text-[14px] font-semibold text-white">
                  Trusted by 50,000+ Customers
                </p>
                <div className="mt-0.5 flex items-center gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#F97316]"
                    aria-label="Rated 5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="h-3.5 w-3.5 fill-[#F97316] text-[#F97316]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#94A3B8]">
                    Across Pakistan
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Slide Switcher Pills */}
            <div
              className="mt-6 flex items-center gap-2"
              role="tablist"
              aria-label="Hero showcase scenes"
            >
              {HERO_SLIDES.map((s, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${s.eyebrow.toLowerCase()}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active
                        ? "w-9 bg-[#F97316]"
                        : "w-2.5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                );
              })}
              <span className="ml-2 font-mono text-[11px] text-[#94A3B8]">
                0{activeSlide + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Glowing Podium Stage + Floating Product Cards + 6-Card Showcase Strip */}
          <div className="relative lg:col-span-6">
            <motion.div
              style={shouldReduceMotion ? undefined : { x: stageX, y: stageY }}
              className="relative mx-auto w-full"
            >
              {/* Main Podium Hero Scene Frame (contains all floating overlays strictly inside its bounds) */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/[0.10] bg-[#090D15] shadow-[0_24px_80px_-16px_rgba(234,88,12,0.34)]">
                {/* Stacked Crossfade Podium Images — deterministic opacity, never gets stuck */}
                {HERO_SLIDES.map((s, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <img
                      key={s.id}
                      src={s.podiumImage}
                      alt={s.podiumAlt}
                      className={`absolute inset-0 h-full w-full object-cover object-right transition-[opacity,transform] duration-700 ease-out ${
                        isActive
                          ? "opacity-100 scale-100"
                          : "pointer-events-none opacity-0 scale-105"
                      }`}
                    />
                  );
                })}

                {/* Seamless left & bottom edge vignette so left floating cards & script badge read crisply */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070A10]/90 via-[#070A10]/25 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#070A10]/65 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070A10]/90 to-transparent"
                />

                {/* Handwritten Script Callout ("Stay Connected Always") placed cleanly in calm upper-center dark sky */}
                <div className="pointer-events-none absolute left-4 top-3 z-20 sm:left-[34%] sm:top-4 select-none">
                  <p className=" -rotate-6 font-script text-[22px] sm:text-[29px] font-bold leading-[0.95] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
                    {slide.scriptLine1}
                    <br />
                    <span>{slide.scriptLine2}</span>
                  </p>
                  <svg
                    viewBox="0 0 120 16"
                    fill="none"
                    aria-hidden="true"
                    className="mt-0.5 h-3 w-20 sm:w-24 -rotate-6 text-[#F97316]"
                  >
                    <path
                      d="M4 12C34 5 78 3 116 7"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22 14C52 10 86 9 110 11"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Floating Interactive Mini Product Cards docked strictly along the calm left negative space */}
                {slide.thumbs.map((thumb) => (
                  <motion.div
                    key={`${slide.id}-${thumb.sku}`}
                    animate={
                      shouldReduceMotion ? undefined : { y: [0, -5, 0] }
                    }
                    transition={{
                      duration: 3.6,
                      delay: thumb.floatDelay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`hidden sm:block absolute z-20 ${thumb.positionClass}`}
                  >
                    <Link
                      href={thumb.href}
                      className="group flex items-center gap-2 rounded-2xl border border-white/15 bg-[#0B101B]/88 p-1.5 pr-3 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.6)] transition-[border-color,transform,background-color] duration-200 hover:scale-[1.03] hover:border-[#F97316] hover:bg-[#131B2C]"
                    >
                      <div className="h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-[#F4F4F5] p-1">
                        <img
                          src={thumb.image}
                          alt={thumb.label}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="whitespace-nowrap text-[11px] font-semibold text-white group-hover:text-[#FB923C]">
                          {thumb.label}
                        </p>
                        <p className="font-mono text-[10px] font-semibold text-[#FB923C] tabular-nums">
                          {formatMoney(thumb.priceUsd, currency)}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}

                {/* Pulsing Neon Podium Rim Underglow */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    shouldReduceMotion
                      ? { opacity: 0.55 }
                      : { opacity: [0.35, 0.75, 0.35], scaleX: [0.96, 1.03, 0.96] }
                  }
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute bottom-2 right-[8%] h-6 w-[62%] rounded-full bg-[#F97316]/45 blur-xl"
                />
              </div>
            </motion.div>

            {/* Rich 6-Image Hardware Showcase Strip right beneath the stage (no mid-word ellipses) */}
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {SHOWCASE_GALLERY.map((item) => (
                <Link
                  key={item.sku}
                  href={item.href}
                  className="group flex flex-col items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.04] px-1.5 py-2 text-center transition-[border-color,background-color,transform] duration-200 hover:-translate-y-1 hover:border-[#F97316]/70 hover:bg-white/[0.08]"
                >
                  <div className="h-11 w-11 overflow-hidden rounded-lg bg-[#F4F4F5] p-1">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                  </div>
                  <span className="mt-1.5 line-clamp-1 w-full text-[10.5px] font-medium leading-tight text-[#E2E8F0] group-hover:text-white">
                    {item.shortTitle}
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] font-semibold text-[#FB923C] tabular-nums">
                    {formatMoney(item.priceUsd, currency)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive "Watch Video" Hardware Showcase Reel Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="M&J Store Hardware Showcase Reel"
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B0F17] p-6 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#FB923C]">
                <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                <span>Clifton Showroom — Live Sealed Stock Reel</span>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close showcase reel"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F97316]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-2">
              <div className="aspect-square overflow-hidden rounded-2xl bg-[#F4F4F5] p-6">
                <img
                  key={SHOWCASE_GALLERY[reelIndex].sku}
                  src={SHOWCASE_GALLERY[reelIndex].image}
                  alt={SHOWCASE_GALLERY[reelIndex].title}
                  className="h-full w-full object-contain transition-opacity duration-300"
                />
              </div>

              <div>
                <span className="font-mono text-[11px] text-[#FB923C]">
                  SKU {SHOWCASE_GALLERY[reelIndex].sku} · IN STOCK
                </span>
                <h3 className="mt-1 text-[22px] font-bold text-white">
                  {SHOWCASE_GALLERY[reelIndex].title}
                </h3>
                <p className="mt-1 text-[13px] text-[#94A3B8]">
                  {SHOWCASE_GALLERY[reelIndex].tag}
                </p>
                <p className="mt-4 font-mono text-[20px] font-bold text-[#FB923C] tabular-nums">
                  {formatMoney(SHOWCASE_GALLERY[reelIndex].priceUsd, currency)}
                </p>

                <ul className="mt-4 space-y-2 text-[12px] text-[#CBD5E1]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#F97316]" />
                    <span>Factory-sealed box · Serial on GST invoice</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#F97316]" />
                    <span>2–5 day nationwide Cash on Delivery</span>
                  </li>
                </ul>

                <Link
                  href={SHOWCASE_GALLERY[reelIndex].href}
                  onClick={() => setVideoOpen(false)}
                  className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 text-[14px] font-bold text-white hover:brightness-110"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  <span>View Product</span>
                </Link>
              </div>
            </div>

            {/* Reel Progress Dots */}
            <div className="mt-5 flex items-center justify-center gap-1.5">
              {SHOWCASE_GALLERY.map((g, i) => (
                <button
                  key={g.sku}
                  type="button"
                  aria-label={`Preview ${g.title}`}
                  onClick={() => setReelIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === reelIndex ? "w-8 bg-[#F97316]" : "w-2 bg-white/25"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
