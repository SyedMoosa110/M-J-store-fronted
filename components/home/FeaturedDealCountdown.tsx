"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore, formatMoney } from "@/store/useStore";
import Counter from "@/components/react-bits/Counter";

interface TimeLeft {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

export default function FeaturedDealCountdown() {
  const { currency, addToCart } = useStore();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 4,
    hours: 18,
    mins: 42,
    secs: 19,
  });

  const dealProduct = PRODUCTS.find(
    (p) => p.slug === "sony-alpha-a7-iv-mirrorless-camera"
  );

  useEffect(() => {
    const targetTime =
      Date.now() + ((4 * 24 + 18) * 3600 + 42 * 60 + 19) * 1000;

    const updateTimer = () => {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / 1000 / 60) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, mins, secs });
    };

    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#171717]/[0.08] bg-[#F4F4F5] p-6 sm:p-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-[#19191B]">
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85"
                alt="Sony Alpha a7 IV full-frame mirrorless camera body"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full border border-[#171717]/[0.08] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#C2410C] shadow-subtle tabular-nums">
                SALE -12% · Karachi stock
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-6">
            <p className="font-mono text-[12px] text-[#737373] tabular-nums">
              SKU MJ-011 · 1-year warranty · Sealed body + battery + strap
            </p>

            <h2 className="mt-2 text-[28px] sm:text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171717]">
              Sony Alpha a7 IV Body
            </h2>

            <p className="mt-3 max-w-lg text-[14px] sm:text-[15px] leading-6 text-[#525252]">
              33MP full-frame Exmor R BSI CMOS sensor with BIONZ XR processing,
              5.5-stop 5-axis in-body stabilization, and 10-bit 4:2:2 4K 60p
              internal capture.
            </p>

            <div className="mt-5 flex items-baseline gap-3 font-mono tabular-nums">
              <span className="text-[28px] font-medium leading-none text-[#171717]">
                {formatMoney(2199, currency)}
              </span>
              <span className="text-[15px] text-[#737373] line-through">
                {formatMoney(2498, currency)}
              </span>
            </div>

            {/* React Bits rolling digit Counter across the 4 live boxes */}
            <div
              className="mt-6 grid max-w-sm grid-cols-4 gap-2.5"
              aria-label="Weekly deal countdown"
            >
              {[
                { label: "Days", value: timeLeft.days },
                { label: "Hours", value: timeLeft.hours },
                { label: "Mins", value: timeLeft.mins },
                { label: "Secs", value: timeLeft.secs },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center justify-center rounded-2xl border border-[#171717]/[0.08] bg-white py-3.5 px-2"
                >
                  <Counter
                    value={unit.value}
                    minDigits={2}
                    direction="down"
                    duration={0.42}
                    bounce={0.1}
                    motionBlur={false}
                    fontSize={24}
                    fontWeight={600}
                    textColor="#171717"
                    className="font-mono"
                  />
                  <span className="mt-1.5 text-[12px] text-[#737373]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {dealProduct && (
                <button
                  type="button"
                  onClick={() => addToCart(dealProduct, 1)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#171717] px-6 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 ease-unslop hover:bg-[#C2410C] active:scale-[0.98]"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Shop Now</span>
                </button>
              )}

              <Link
                href="/product/sony-alpha-a7-iv-mirrorless-camera"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#171717]/[0.14] bg-white px-6 text-[14px] font-medium text-[#171717] transition-[background-color,transform] duration-150 ease-unslop hover:bg-[#FAFAFA] active:scale-[0.98]"
              >
                <span>View specs</span>
                <ArrowRight className="h-4 w-4 text-[#737373]" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
