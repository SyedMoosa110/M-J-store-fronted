"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useStore, formatMoney } from "@/store/useStore";

const PROMO_CARDS = [
  {
    meta: "Apple · MJ-003",
    title: "Watch Ultra 2 49mm",
    priceUsd: 749,
    href: "/product/apple-watch-ultra-2-titanium",
    image: "/images/products/apple-watch-ultra-2.jpg",
  },
  {
    meta: "Apple · MJ-004",
    title: "iPhone 16 Pro Max",
    priceUsd: 1199,
    href: "/product/iphone-16-pro-max-256gb",
    image: "/images/products/iphone-16-pro-max.jpg",
  },
  {
    meta: "Sony · MJ-002",
    title: "Sony WH-1000XM5",
    priceUsd: 329,
    href: "/product/sony-wh-1000xm5-wireless-headphones",
    image: "/images/products/sony-wh1000xm5.jpg",
  },
];

export default function FeaturedPromoTriplet() {
  const { currency } = useStore();

  return (
    <section className="bg-white pt-12 pb-4">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROMO_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex h-60 w-full items-stretch justify-between overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-[#F4F4F5] p-6 text-[#171717] transition-[border-color,background-color] duration-150 ease-unslop hover:border-[#171717]/[0.20] hover:bg-[#ECECEE]"
            >
              <div className="relative z-10 flex h-full w-[58%] flex-col justify-between">
                <div>
                  <span className="font-mono text-[12px] text-[#737373] tabular-nums">
                    {card.meta}
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-semibold leading-6 tracking-[-0.01em] text-[#171717]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[13px] font-medium text-[#525252] tabular-nums">
                    From {formatMoney(card.priceUsd, currency)}
                  </p>
                </div>

                <div>
                  <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#171717] px-4 text-[12px] font-medium text-white transition-colors duration-150 ease-unslop group-hover:bg-[#C2410C]">
                    <span>Buy Now</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="relative flex w-[42%] shrink-0 items-center justify-center overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-contain object-center transition-transform duration-300 ease-unslop group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
