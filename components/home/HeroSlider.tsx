"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Play, X, Check, ShoppingBag } from "lucide-react";
import { useStore, formatMoney } from "@/store/useStore";

const PICTURED_HARDWARE = [
  {
    sku: "MJ-001",
    shortTitle: "Meta Quest 3S",
    mobileTitle: "Quest 3S",
    spec: "256GB · XR2 Gen 2",
    priceUsd: 399,
    image: "/images/products/meta-quest-3s.jpg",
    href: "/product/meta-quest-3s-256gb",
  },
  {
    sku: "MJ-002",
    shortTitle: "WH-1000XM5",
    mobileTitle: "WH-1000XM5",
    spec: "8-Mic ANC · 30h battery",
    priceUsd: 329,
    image: "/images/products/sony-wh1000xm5.jpg",
    href: "/product/sony-wh-1000xm5-wireless-headphones",
  },
  {
    sku: "MJ-004",
    shortTitle: "iPhone 16 Pro",
    mobileTitle: "iPhone 16 Pro",
    spec: "256GB · Desert Titanium",
    priceUsd: 1199,
    image: "/images/products/iphone-16-pro-max.jpg",
    href: "/product/iphone-16-pro-max-256gb",
  },
  {
    sku: "MJ-009",
    shortTitle: "AirPods Pro 2",
    mobileTitle: "AirPods Pro 2",
    spec: "USB-C MagSafe · H2 ANC",
    priceUsd: 219,
    image: "/images/products/airpods-pro-2.jpg",
    href: "/product/airpods-pro-2-usb-c",
  },
  {
    sku: "MJ-003",
    shortTitle: "Watch Ultra 2",
    mobileTitle: "Watch Ultra 2",
    spec: "49mm Grade-5 Titanium",
    priceUsd: 749,
    image: "/images/products/apple-watch-ultra-2.jpg",
    href: "/product/apple-watch-ultra-2-titanium",
  },
  {
    sku: "MJ-005",
    shortTitle: "MacBook Pro 14",
    mobileTitle: "MacBook M4",
    spec: "Apple M4 · Space Black",
    priceUsd: 1549,
    image: "/images/products/macbook-pro-14-m4.jpg",
    href: "/product/macbook-pro-14-m4-512gb",
  },
];

export default function HeroSlider() {
  const { currency } = useStore();
  const [videoOpen, setVideoOpen] = useState(false);
  const [reelIndex, setReelIndex] = useState(0);

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videoOpen]);

  return (
    <section className="relative overflow-hidden bg-[#0F0F10] text-[#EDEDED] border-b border-[#EDEDED]/[0.08]">
      {/* Clean matte studio hardware bench on the right half, seamlessly edge-blended into #0F0F10 */}
      <div className="pointer-events-none hidden lg:block absolute inset-0">
        <img
          src="/images/hero-bench.jpg"
          alt="Meta Quest 3S mixed-reality headset and matte black Sony WH-1000XM5 wireless headphones resting on a dark studio bench"
          className="h-full w-full object-cover object-right opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F10] via-[#0F0F10]/85 via-44% to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0F0F10] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0F0F10] via-[#0F0F10]/80 to-transparent" />
      </div>

      {/* Composed First Screen */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:px-8 lg:pt-24 lg:pb-12">
        <div className="max-w-xl">
          {/* Signature detail: 6px Signal Copper live stock dot + quiet mono meta */}
          <p className="inline-flex items-center gap-2 font-mono text-[12px] leading-4 text-[#A1A1A6] tabular-nums">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E05A2B]"
              aria-hidden="true"
            />
            <span>Clifton Block 4 showroom · In stock</span>
          </p>

          {/* Calm editorial headline: weight 500, solid off-white + neutral secondary */}
          <h1 className="mt-4 text-[36px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.05] tracking-[-0.03em] text-[#EDEDED]">
            <span className="block">Audio, phones, and</span>
            <span className="block text-[#A1A1A6]">workstations, shipped sealed</span>
          </h1>

          {/* Plain specific subhead (max 34rem wide, secondary neutral) */}
          <p className="mt-5 max-w-[34rem] text-[16px] sm:text-[18px] leading-[28px] font-normal text-[#A1A1A6]">
            Factory-sealed Sony audio, Meta Quest XR, iPhone 16 Pro Max, and M4
            MacBooks dispatched from Karachi across Pakistan in 2–5 days on Cash
            on Delivery.
          </p>

          {/* Exactly two quiet actions: off-white primary + raised surface secondary */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#EDEDED] px-5 text-[14px] font-medium text-[#0F0F10] shadow-darkInset transition-[background-color,transform] duration-150 ease-unslop hover:bg-white active:scale-[0.98] focus-visible:outline-[#EDEDED]"
            >
              <span>Browse catalog</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex h-11 items-center gap-2.5 rounded-[8px] border border-[#EDEDED]/[0.10] bg-[#19191B] px-4 text-[14px] font-medium text-[#EDEDED] shadow-darkInset transition-[background-color,border-color,transform] duration-150 ease-unslop hover:border-[#EDEDED]/[0.20] hover:bg-[#232325] active:scale-[0.98] focus-visible:outline-[#EDEDED]"
            >
              <Play className="h-4 w-4 text-[#A1A1A6]" strokeWidth={1.5} aria-hidden="true" />
              <span>Inspect showroom stock</span>
            </button>
          </div>
        </div>

        {/* Mobile studio scene stacked cleanly after actions */}
        <div className="mt-8 overflow-hidden rounded-[12px] border border-[#EDEDED]/[0.08] bg-[#141415] lg:hidden">
          <img
            src="/images/hero-bench.jpg"
            alt="Meta Quest 3S mixed-reality headset and matte black Sony WH-1000XM5 wireless headphones on a dark studio bench"
            className="aspect-[16/10] w-full object-cover object-right"
          />
        </div>

        {/* Bottom 6-product shelf rising cleanly inside the hero with real studio thumbnails */}
        <div className="mt-10 lg:mt-16 border-t border-[#EDEDED]/[0.08] pt-6">
          <div className="mb-3 flex items-center justify-between gap-4">
            <span className="truncate font-mono text-[11px] text-[#85858B]">
              <span className="sm:hidden">Clifton stock · 2–5d COD</span>
              <span className="hidden sm:inline">
                Stocked in Clifton, Karachi · Ready for 2–5 day COD
              </span>
            </span>
            <Link
              href="/shop"
              className="shrink-0 whitespace-nowrap font-mono text-[11px] text-[#A1A1A6] transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
            >
              Full catalog (20) →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {PICTURED_HARDWARE.map((item) => (
              <Link
                key={item.sku}
                href={item.href}
                className="group flex items-center gap-2.5 rounded-[12px] border border-[#EDEDED]/[0.08] bg-[#19191B] p-2.5 transition-colors duration-150 ease-unslop hover:border-[#EDEDED]/[0.18] hover:bg-[#232325] focus-visible:outline-[#EDEDED]"
              >
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[8px] bg-[#F4F4F5] p-1">
                  <img
                    src={item.image}
                    alt={item.shortTitle}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] text-[#85858B] tabular-nums">
                    {item.sku}
                  </p>
                  <p className="truncate text-[12px] sm:text-[13px] font-medium text-[#EDEDED]">
                    <span className="sm:hidden">{item.mobileTitle}</span>
                    <span className="hidden sm:inline">{item.shortTitle}</span>
                  </p>
                  <p className="font-mono text-[11px] sm:text-[12px] text-[#A1A1A6] tabular-nums">
                    {formatMoney(item.priceUsd, currency)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Showroom Stock Inspection Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Showroom stock preview"
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-[16px] border border-[#EDEDED]/[0.10] bg-[#141415] p-6 text-[#EDEDED] shadow-floating"
          >
            <div className="flex items-center justify-between border-b border-[#EDEDED]/[0.08] pb-4">
              <div className="flex items-center gap-2 font-mono text-[12px] text-[#A1A1A6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E05A2B]" aria-hidden="true" />
                <span>Clifton Block 4 · Sealed retail units</span>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close preview"
                className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[#A1A1A6] transition-colors duration-150 ease-unslop hover:bg-[#232325] hover:text-[#EDEDED]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-2">
              <div className="aspect-square overflow-hidden rounded-[12px] bg-[#F4F4F5] p-6">
                <img
                  src={PICTURED_HARDWARE[reelIndex].image}
                  alt={PICTURED_HARDWARE[reelIndex].shortTitle}
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <p className="font-mono text-[11px] text-[#85858B] tabular-nums">
                  SKU {PICTURED_HARDWARE[reelIndex].sku}
                </p>
                <h3 className="mt-1 text-[20px] font-medium text-[#EDEDED]">
                  {PICTURED_HARDWARE[reelIndex].shortTitle}
                </h3>
                <p className="mt-1 text-[13px] text-[#A1A1A6]">
                  {PICTURED_HARDWARE[reelIndex].spec}
                </p>
                <p className="mt-4 font-mono text-[20px] font-medium text-[#EDEDED] tabular-nums">
                  {formatMoney(PICTURED_HARDWARE[reelIndex].priceUsd, currency)}
                </p>

                <ul className="mt-4 space-y-2 text-[13px] text-[#A1A1A6]">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#4CC38A]" strokeWidth={1.5} />
                    <span>Manufacturer serial on GST invoice</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#4CC38A]" strokeWidth={1.5} />
                    <span>2–5 day nationwide COD</span>
                  </li>
                </ul>

                <Link
                  href={PICTURED_HARDWARE[reelIndex].href}
                  onClick={() => setVideoOpen(false)}
                  className="mt-6 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#EDEDED] px-4 text-[13px] font-medium text-[#0F0F10] transition-colors duration-150 ease-unslop hover:bg-white"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                  <span>View specifications</span>
                </Link>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 border-t border-[#EDEDED]/[0.08] pt-4">
              {PICTURED_HARDWARE.map((g, i) => (
                <button
                  key={g.sku}
                  type="button"
                  onClick={() => setReelIndex(i)}
                  className={`h-7 rounded-[6px] px-2.5 font-mono text-[11px] transition-colors duration-150 ease-unslop ${
                    i === reelIndex
                      ? "bg-[#232325] text-[#EDEDED]"
                      : "text-[#85858B] hover:text-[#EDEDED]"
                  }`}
                >
                  {g.sku}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
