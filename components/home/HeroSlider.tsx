"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore, formatMoney } from "@/store/useStore";
import { SITE_CONFIG } from "@/data/siteConfig";
import HeroLightRays from "@/components/home/HeroLightRays";
import BlurText from "@/components/react-bits/BlurText";
import ShinyText from "@/components/react-bits/ShinyText";
import Magnet from "@/components/react-bits/Magnet";

const BENCH_ITEMS = [
  {
    sku: "MJ-001",
    name: "Meta Quest 3S 256GB",
    note: "Snapdragon XR2 Gen 2 · 1 yr warranty",
    priceUsd: 399,
    href: "/product/meta-quest-3s-256gb",
  },
  {
    sku: "MJ-002",
    name: "Sony WH-1000XM5",
    note: "8-mic ANC · 30h battery · Carry case",
    priceUsd: 329,
    href: "/product/sony-wh-1000xm5-wireless-headphones",
  },
];

export default function HeroSlider() {
  const { currency } = useStore();

  return (
    <section className="relative overflow-hidden bg-[#0F0F10] text-[#EDEDED] border-b border-[#EDEDED]/[0.08]">
      {/* React Bits WebGL LightRays behind the right hardware subject (dynamic, ssr:false, paused offscreen) */}
      <HeroLightRays />

      {/* Desktop studio scene on the right half, edge-blended into #0F0F10 */}
      <div className="pointer-events-none hidden lg:block absolute inset-0">
        <img
          src="/images/hero-bench.jpg"
          alt="Mixed-reality headset and brushed aluminum over-ear studio headphones resting on a dark graphite bench"
          className="h-full w-full object-cover object-right opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F10] via-[#0F0F10]/85 via-42% to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0F0F10] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0F0F10] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[560px] lg:min-h-[656px] max-w-[1440px] flex-col justify-between px-6 py-12 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-xl lg:my-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EDEDED]/[0.14] bg-[#19191B]/90 px-3.5 py-1.5 font-mono text-[12px] leading-4 tabular-nums">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E05A2B]"
              aria-hidden="true"
            />
            <ShinyText
              text={SITE_CONFIG.warehouseLine}
              color="#A1A1A6"
              shineColor="#EDEDED"
              speed={3.4}
              className="font-mono text-[12px]"
            />
          </div>

          <BlurText
            as="h1"
            text="Audio, optics, and workstations, shipped sealed"
            animateBy="words"
            direction="bottom"
            trigger="load"
            delay={55}
            stepDuration={0.32}
            blur={6}
            distance={22}
            className="mt-5 gap-x-[0.26em] text-[40px] sm:text-[52px] lg:text-[64px] font-semibold leading-[1.04] tracking-[-0.03em] text-[#EDEDED]"
          />

          <p className="mt-5 max-w-[34rem] text-[16px] sm:text-[18px] leading-[28px] font-normal text-[#A1A1A6]">
            Retail hardware dispatched from Clifton, Karachi with verifiable
            serial numbers, stamped warranty invoices, and nationwide Cash on
            Delivery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnet padding={36} magnetStrength={4} maxOffset={8}>
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EDEDED] px-7 text-[14px] font-semibold text-[#0F0F10] transition-[background-color,transform] duration-150 ease-unslop hover:bg-white active:scale-[0.98] focus-visible:outline-[#EDEDED]"
              >
                <span>Browse catalog</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </Magnet>

            <Magnet padding={32} magnetStrength={4} maxOffset={6}>
              <Link
                href="/product/sony-alpha-a7-iv-mirrorless-camera"
                className="inline-flex h-12 items-center rounded-full border border-[#EDEDED]/[0.14] bg-[#19191B] px-7 text-[14px] font-medium text-[#EDEDED] shadow-darkInset transition-[background-color,border-color,transform] duration-150 ease-unslop hover:border-[#E05A2B] hover:bg-[#232325] active:scale-[0.98] focus-visible:outline-[#EDEDED]"
              >
                Weekly hardware deal
              </Link>
            </Magnet>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#EDEDED]/[0.08] bg-[#19191B] lg:hidden">
          <img
            src="/images/hero-bench.jpg"
            alt="Mixed-reality headset and studio headphones on a dark hardware bench"
            className="aspect-[16/10] w-full object-cover object-right"
          />
        </div>

        <div className="mt-8 lg:mt-12 grid grid-cols-1 gap-3 border-t border-[#EDEDED]/[0.08] pt-6 sm:grid-cols-2 lg:max-w-2xl">
          {BENCH_ITEMS.map((item) => (
            <Link
              key={item.sku}
              href={item.href}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-[#EDEDED]/[0.08] bg-[#19191B]/90 px-5 py-3.5 transition-colors duration-150 ease-unslop hover:border-[#E05A2B]/60 hover:bg-[#232325] focus-visible:outline-[#EDEDED]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#85858B] tabular-nums">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#E05A2B]"
                    aria-hidden="true"
                  />
                  <span>Pictured · {item.sku}</span>
                </div>
                <p className="mt-1 truncate text-[14px] font-medium text-[#EDEDED]">
                  {item.name}
                </p>
                <p className="truncate text-[12px] text-[#85858B]">
                  {item.note}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[14px] font-medium text-[#EDEDED] tabular-nums">
                {formatMoney(item.priceUsd, currency)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
