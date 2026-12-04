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
            text="Workstation & studio systems"
            animateBy="words"
            direction="bottom"
            delay={40}
            stepDuration={0.22}
            blur={4}
            distance={12}
            className="gap-x-[0.25em] text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#171717]"
          />
          <p className="mt-1.5 text-[14px] text-[#525252]">
            Acoustic speakers, Tandem OLED tablets, CNC mechanical keyboards,
            and reference 4K monitors in Karachi stock
          </p>
        </div>

        {/* Asymmetric 5-card grid: 1 dark acoustic anchor + 4 Studio Chalk hardware modules */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-2 lg:h-[560px]">
          {/* Card 1: Tall left dark anchor (4 cols, 2 rows) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#E05A2B"
            intensity={0.14}
            borderGlow={0.4}
            spotlightSize={280}
            className="!rounded-2xl !p-0 !bg-[#19191B] border border-[#EDEDED]/[0.08] lg:col-span-4 lg:row-span-2"
          >
            <Link
              href="/product/sonos-era-300-spatial-speaker"
              className="group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden p-6 text-[#EDEDED] focus-visible:outline-[#EDEDED]"
            >
              <div className="relative z-10">
                <p className="font-mono text-[12px] text-[#A1A1A6] tabular-nums">
                  Sonos · MJ-006
                </p>
                <h3 className="mt-2 text-[24px] font-semibold leading-7 tracking-[-0.02em] text-[#EDEDED]">
                  Sonos Era 300 Spatial Audio
                </h3>
                <p className="mt-2 max-w-xs text-[14px] leading-5 text-[#A1A1A6]">
                  Six Class-D drivers with upward waveguides, Wi-Fi 6, and a
                  hardware mic disconnect switch.
                </p>
              </div>

              <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
                <img
                  src="/images/products/sonos-era-300.jpg"
                  alt="Sonos Era 300 matte black speaker"
                  loading="lazy"
                  className="h-full max-h-[240px] w-full object-contain object-center transition-transform duration-300 ease-unslop group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex items-center justify-between pt-2">
                <span className="font-mono text-[15px] font-medium text-[#EDEDED] tabular-nums">
                  {formatMoney(429, currency)}
                </span>
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#EDEDED] px-4 text-[12px] font-semibold text-[#0F0F10] transition-colors duration-150 ease-unslop group-hover:bg-white">
                  <span>Buy Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </SpotlightCard>

          {/* Card 2: Row 1 wide card (5 cols) */}
          <Link
            href="/product/ipad-pro-13-m4-oled"
            className="group flex min-h-[240px] items-stretch justify-between overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-[#F4F4F5] p-6 text-[#171717] transition-[border-color,background-color] duration-150 ease-unslop hover:border-[#171717]/[0.20] hover:bg-[#ECECEE] lg:col-span-5"
          >
            <div className="flex w-[56%] flex-col justify-between">
              <div>
                <p className="font-mono text-[12px] text-[#737373] tabular-nums">
                  Apple · MJ-008
                </p>
                <h3 className="mt-1 text-[20px] font-semibold leading-6 text-[#171717]">
                  iPad Pro 13-inch (M4)
                </h3>
                <p className="mt-1.5 text-[13px] leading-5 text-[#525252]">
                  5.1mm Tandem OLED XDR display with M4 silicon and Thunderbolt 4
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-4">
                <span className="font-mono text-[15px] font-medium text-[#171717] tabular-nums">
                  {formatMoney(1249, currency)}
                </span>
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#171717] px-4 text-[12px] font-medium text-white transition-colors duration-150 ease-unslop group-hover:bg-[#C2410C]">
                  <span>Buy Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="flex w-[42%] shrink-0 items-center justify-center overflow-hidden">
              <img
                src="/images/products/ipad-pro-m4.jpg"
                alt="iPad Pro 13-inch M4 Space Black"
                loading="lazy"
                className="h-full max-h-[200px] w-full object-contain object-center transition-transform duration-300 ease-unslop group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Card 3: Row 1 compact card (3 cols) */}
          <Link
            href="/product/keychron-q1-max-wireless-keyboard"
            className="group flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-[#F4F4F5] p-6 text-[#171717] transition-[border-color,background-color] duration-150 ease-unslop hover:border-[#171717]/[0.20] hover:bg-[#ECECEE] lg:col-span-3"
          >
            <div>
              <p className="font-mono text-[12px] text-[#737373] tabular-nums">
                Keychron · MJ-012
              </p>
              <h3 className="mt-1 text-[18px] font-semibold leading-6 text-[#171717]">
                Keychron Q1 Max 75%
              </h3>
            </div>

            <div className="my-2 flex flex-1 items-center justify-center overflow-hidden">
              <img
                src="/images/products/keychron-q1-max.jpg"
                alt="Keychron Q1 Max CNC wireless keyboard"
                loading="lazy"
                className="h-full max-h-[115px] w-full object-contain object-center transition-transform duration-300 ease-unslop group-hover:scale-105"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2">
              <span className="font-mono text-[14px] font-medium text-[#171717] tabular-nums">
                {formatMoney(209, currency)}
              </span>
              <span className="inline-flex h-8 items-center gap-1 rounded-full bg-[#171717] px-3.5 text-[12px] font-medium text-white transition-colors duration-150 ease-unslop group-hover:bg-[#C2410C]">
                <span>Buy Now</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Card 4: Row 2 compact card (3 cols) */}
          <Link
            href="/product/logitech-pro-x-superlight-2"
            className="group flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-[#F4F4F5] p-6 text-[#171717] transition-[border-color,background-color] duration-150 ease-unslop hover:border-[#171717]/[0.20] hover:bg-[#ECECEE] lg:col-span-3"
          >
            <div>
              <p className="font-mono text-[12px] text-[#737373] tabular-nums">
                Logitech · MJ-018
              </p>
              <h3 className="mt-1 text-[18px] font-semibold leading-6 text-[#171717]">
                PRO X Superlight 2
              </h3>
            </div>

            <div className="my-2 flex flex-1 items-center justify-center overflow-hidden">
              <img
                src="/images/products/logitech-superlight-2.jpg"
                alt="Logitech PRO X Superlight 2 wireless mouse"
                loading="lazy"
                className="h-full max-h-[115px] w-full object-contain object-center transition-transform duration-300 ease-unslop group-hover:scale-105"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2">
              <span className="font-mono text-[14px] font-medium text-[#171717] tabular-nums">
                {formatMoney(139, currency)}
              </span>
              <span className="inline-flex h-8 items-center gap-1 rounded-full bg-[#171717] px-3.5 text-[12px] font-medium text-white transition-colors duration-150 ease-unslop group-hover:bg-[#C2410C]">
                <span>Buy Now</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Card 5: Row 2 wide card (5 cols) */}
          <Link
            href="/product/lg-ultrafine-32-4k-oled-monitor"
            className="group flex min-h-[240px] items-stretch justify-between overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-[#F4F4F5] p-6 text-[#171717] transition-[border-color,background-color] duration-150 ease-unslop hover:border-[#171717]/[0.20] hover:bg-[#ECECEE] lg:col-span-5"
          >
            <div className="flex w-[56%] flex-col justify-between">
              <div>
                <p className="font-mono text-[12px] text-[#737373] tabular-nums">
                  LG · MJ-014
                </p>
                <h3 className="mt-1 text-[20px] font-semibold leading-6 text-[#171717]">
                  UltraFine 32-inch 4K OLED
                </h3>
                <p className="mt-1.5 text-[13px] leading-5 text-[#525252]">
                  99% DCI-P3 hardware-calibrated panel with 90W USB-C docking
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-4">
                <span className="font-mono text-[15px] font-medium text-[#171717] tabular-nums">
                  {formatMoney(899, currency)}
                </span>
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#171717] px-4 text-[12px] font-medium text-white transition-colors duration-150 ease-unslop group-hover:bg-[#C2410C]">
                  <span>Buy Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="flex w-[42%] shrink-0 items-center justify-center overflow-hidden">
              <img
                src="/images/products/lg-ultrafine-oled.jpg"
                alt="LG UltraFine 32-inch 4K OLED monitor"
                loading="lazy"
                className="h-full max-h-[200px] w-full object-contain object-center transition-transform duration-300 ease-unslop group-hover:scale-105"
              />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
