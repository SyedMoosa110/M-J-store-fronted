"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useStore, formatMoney } from "@/store/useStore";
import SpotlightCard from "@/components/react-bits/SpotlightCard";

const PROMO_CARDS = [
  {
    meta: "Apple · MJ-003",
    title: "Watch Ultra 2 49mm",
    priceUsd: 749,
    href: "/product/apple-watch-ultra-2-titanium",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
  },
  {
    meta: "Apple · MJ-004",
    title: "iPhone 16 Pro Max",
    priceUsd: 1199,
    href: "/product/iphone-16-pro-max-256gb",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=85",
  },
  {
    meta: "Sony · MJ-002",
    title: "WH-1000XM5 Audio",
    priceUsd: 329,
    href: "/product/sony-wh-1000xm5-wireless-headphones",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
  },
];

export default function FeaturedPromoTriplet() {
  const { currency } = useStore();

  return (
    <section className="bg-white pt-12 pb-4">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROMO_CARDS.map((card) => (
            <SpotlightCard
              key={card.title}
              theme="dark"
              spotlightColor="#E05A2B"
              intensity={0.14}
              borderGlow={0.45}
              spotlightSize={260}
              className="!rounded-2xl !p-0 !bg-[#19191B] border border-[#EDEDED]/[0.08]"
            >
              <Link
                href={card.href}
                className="group relative flex h-64 w-full overflow-hidden p-6 text-[#EDEDED] focus-visible:outline-[#EDEDED]"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-50 transition-opacity duration-200 ease-unslop group-hover:opacity-65"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F10]/95 via-[#0F0F10]/75 to-transparent" />

                <div className="relative z-10 flex h-full max-w-[70%] flex-col justify-between">
                  <div>
                    <span className="font-mono text-[12px] text-[#A1A1A6] tabular-nums">
                      {card.meta}
                    </span>
                    <h3 className="mt-1 text-[20px] font-semibold leading-6 tracking-[-0.01em] text-[#EDEDED]">
                      {card.title}
                    </h3>
                    <p className="mt-1 font-mono text-[13px] text-[#A1A1A6] tabular-nums">
                      From {formatMoney(card.priceUsd, currency)}
                    </p>
                  </div>

                  <div>
                    <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#EDEDED]/[0.14] bg-[#232325] px-4 text-[12px] font-medium text-[#EDEDED] transition-colors duration-150 ease-unslop group-hover:bg-[#EDEDED] group-hover:text-[#0F0F10]">
                      <span>Buy Now</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
