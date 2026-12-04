"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useStore, formatMoney } from "@/store/useStore";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import BlurText from "@/components/react-bits/BlurText";

export default function BentoPromoMosaic() {
  const { currency } = useStore();

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="mb-8 max-w-xl">
          <BlurText
            as="h2"
            text="Featured hardware systems"
            animateBy="words"
            direction="bottom"
            delay={45}
            stepDuration={0.3}
            blur={5}
            distance={14}
            className="gap-x-[0.25em] text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#171717]"
          />
          <p className="mt-1.5 text-[14px] text-[#525252]">
            Spatial audio, standalone VR, Matter smart locks, and full-frame
            bodies in current Karachi stock
          </p>
        </div>

        {/* Asymmetric 5-card grid wrapped in React Bits SpotlightCard */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-2 lg:h-[560px]">
          {/* Card 1: Tall left card (4 cols, 2 rows) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#E05A2B"
            intensity={0.16}
            borderGlow={0.5}
            spotlightSize={300}
            className="!rounded-2xl !p-0 !bg-[#0F0F10] border border-[#EDEDED]/[0.08] lg:col-span-4 lg:row-span-2"
          >
            <Link
              href="/product/sonos-era-300-spatial-speaker"
              className="group relative flex h-full min-h-[360px] flex-col justify-between p-6 text-[#EDEDED] focus-visible:outline-[#EDEDED]"
            >
              <img
                src="https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=85"
                alt="Sonos Era 300 Dolby Atmos speaker"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-opacity duration-200 ease-unslop group-hover:opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F10]/90 via-[#0F0F10]/45 to-[#0F0F10]/90" />

              <div className="relative z-10">
                <p className="font-mono text-[12px] text-[#A1A1A6] tabular-nums">
                  Sonos · MJ-006
                </p>
                <h3 className="mt-2 text-[24px] font-semibold leading-7 tracking-[-0.02em] text-[#EDEDED]">
                  Smart Sound with Era 300 Atmos
                </h3>
                <p className="mt-2 max-w-xs text-[14px] leading-5 text-[#A1A1A6]">
                  Six Class-D drivers with upward and lateral waveguides, Wi-Fi 6,
                  and hardware mic disconnect.
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-6">
                <span className="font-mono text-[15px] font-medium text-[#EDEDED] tabular-nums">
                  {formatMoney(429, currency)}
                </span>
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#EDEDED] px-4 text-[12px] font-semibold text-[#0F0F10]">
                  <span>Buy Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </SpotlightCard>

          {/* Card 2: Row 1 wide card (5 cols) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#E05A2B"
            intensity={0.14}
            borderGlow={0.45}
            spotlightSize={260}
            className="!rounded-2xl !p-0 !bg-[#19191B] border border-[#EDEDED]/[0.08] lg:col-span-5"
          >
            <Link
              href="/product/meta-quest-3s-256gb"
              className="group relative flex h-full min-h-[240px] flex-col justify-between p-6 text-[#EDEDED] focus-visible:outline-[#EDEDED]"
            >
              <img
                src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=900&q=85"
                alt="Meta Quest 3S mixed reality headset"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-right opacity-55 transition-opacity duration-200 ease-unslop group-hover:opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F10]/95 via-[#0F0F10]/75 to-transparent" />

              <div className="relative z-10 max-w-[72%]">
                <p className="font-mono text-[12px] text-[#A1A1A6] tabular-nums">
                  Meta · MJ-001
                </p>
                <h3 className="mt-1 text-[20px] font-semibold leading-6 text-[#EDEDED]">
                  Quest 3S 256GB mixed reality
                </h3>
                <p className="mt-1 text-[13px] text-[#A1A1A6]">
                  Snapdragon XR2 Gen 2 with Touch Plus controllers
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-3 pt-4">
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#EDEDED]/[0.14] bg-[#232325] px-4 font-mono text-[12px] font-medium text-[#EDEDED] group-hover:bg-[#EDEDED] group-hover:text-[#0F0F10] transition-colors duration-150 ease-unslop tabular-nums">
                  <span>{formatMoney(399, currency)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </SpotlightCard>

          {/* Card 3: Row 1 compact card (3 cols) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#E05A2B"
            intensity={0.14}
            borderGlow={0.45}
            spotlightSize={220}
            className="!rounded-2xl !p-0 !bg-[#19191B] border border-[#EDEDED]/[0.08] lg:col-span-3"
          >
            <Link
              href="/product/aqara-smart-lock-u200-matter"
              className="group relative flex h-full min-h-[240px] flex-col justify-between p-6 text-[#EDEDED] focus-visible:outline-[#EDEDED]"
            >
              <img
                src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=85"
                alt="Aqara Smart Lock U200"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-45 transition-opacity duration-200 ease-unslop group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10]/95 via-[#0F0F10]/65 to-[#0F0F10]/80" />

              <div className="relative z-10">
                <p className="font-mono text-[12px] text-[#A1A1A6] tabular-nums">
                  Aqara · MJ-007
                </p>
                <h3 className="mt-1 text-[18px] font-semibold leading-6 text-[#EDEDED]">
                  Smart Lock U200 Kit
                </h3>
              </div>

              <div className="relative z-10 pt-4">
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#EDEDED]/[0.14] bg-[#232325] px-4 font-mono text-[12px] font-medium text-[#EDEDED] tabular-nums group-hover:bg-[#EDEDED] group-hover:text-[#0F0F10] transition-colors duration-150 ease-unslop">
                  <span>{formatMoney(229, currency)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </SpotlightCard>

          {/* Card 4: Row 2 compact card (3 cols) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#E05A2B"
            intensity={0.14}
            borderGlow={0.45}
            spotlightSize={220}
            className="!rounded-2xl !p-0 !bg-[#19191B] border border-[#EDEDED]/[0.08] lg:col-span-3"
          >
            <Link
              href="/product/iphone-16-pro-max-256gb"
              className="group relative flex h-full min-h-[240px] flex-col justify-between p-6 text-[#EDEDED] focus-visible:outline-[#EDEDED]"
            >
              <img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85"
                alt="iPhone 16 Pro Max"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-45 transition-opacity duration-200 ease-unslop group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10]/95 via-[#0F0F10]/60 to-[#0F0F10]/80" />

              <div className="relative z-10">
                <p className="font-mono text-[12px] text-[#A1A1A6] tabular-nums">
                  Apple · MJ-004
                </p>
                <h3 className="mt-1 text-[18px] font-semibold leading-6 text-[#EDEDED]">
                  iPhone 16 Pro Max
                </h3>
              </div>

              <div className="relative z-10 pt-4">
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#EDEDED]/[0.14] bg-[#232325] px-4 font-mono text-[12px] font-medium text-[#EDEDED] tabular-nums group-hover:bg-[#EDEDED] group-hover:text-[#0F0F10] transition-colors duration-150 ease-unslop">
                  <span>{formatMoney(1199, currency)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </SpotlightCard>

          {/* Card 5: Row 2 wide card (5 cols) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#E05A2B"
            intensity={0.14}
            borderGlow={0.45}
            spotlightSize={260}
            className="!rounded-2xl !p-0 !bg-[#0F0F10] border border-[#EDEDED]/[0.08] lg:col-span-5"
          >
            <Link
              href="/product/sony-alpha-a7-iv-mirrorless-camera"
              className="group relative flex h-full min-h-[240px] flex-col justify-between p-6 text-[#EDEDED] focus-visible:outline-[#EDEDED]"
            >
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85"
                alt="Sony Alpha a7 IV full-frame camera"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-right opacity-55 transition-opacity duration-200 ease-unslop group-hover:opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F10]/95 via-[#0F0F10]/75 to-transparent" />

              <div className="relative z-10 max-w-[72%]">
                <p className="font-mono text-[12px] text-[#A1A1A6] tabular-nums">
                  Sony · MJ-011
                </p>
                <h3 className="mt-1 text-[20px] font-semibold leading-6 text-[#EDEDED]">
                  Alpha a7 IV full-frame body
                </h3>
                <p className="mt-1 text-[13px] text-[#A1A1A6]">
                  33MP BSI CMOS · 10-bit 4:2:2 4K 60p · 5-axis IBIS
                </p>
              </div>

              <div className="relative z-10 pt-4">
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#EDEDED]/[0.14] bg-[#232325] px-4 font-mono text-[12px] font-medium text-[#EDEDED] tabular-nums group-hover:bg-[#EDEDED] group-hover:text-[#0F0F10] transition-colors duration-150 ease-unslop">
                  <span>{formatMoney(2199, currency)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
