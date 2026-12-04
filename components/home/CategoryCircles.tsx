"use client";

import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/products";
import BlurText from "@/components/react-bits/BlurText";
import AnimatedContent from "@/components/react-bits/AnimatedContent";

export default function CategoryCircles() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-mono text-[12px] text-[#737373]">
            Five stocked departments · Clifton, Karachi
          </p>
          <div className="mt-2 flex justify-center">
            <BlurText
              as="h2"
              text="Shop by department"
              animateBy="words"
              direction="bottom"
              delay={40}
              stepDuration={0.22}
              blur={4}
              distance={12}
              className="justify-center gap-x-[0.25em] text-[28px] sm:text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171717]"
            />
          </div>
          <p className="mt-2 text-[14px] leading-6 text-[#525252]">
            Explore factory-sealed studio audio, computers, phones, and home
            appliances stocked for nationwide Cash on Delivery
          </p>
        </div>

        {/* 5 Circular Studio Thumbnails */}
        <AnimatedContent
          distance={16}
          duration={0.45}
          stagger={0.05}
          threshold={0.05}
          className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8"
        >
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/shop?category=${encodeURIComponent(cat.slug)}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative h-36 w-36 sm:h-44 sm:w-44 overflow-hidden rounded-full border border-[#171717]/[0.10] bg-[#F4F4F5] p-3 transition-[border-color,background-color] duration-200 ease-unslop group-hover:border-[#C2410C] group-hover:bg-[#ECECEE]">
                <div className="h-full w-full overflow-hidden rounded-full">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-contain object-center transition-transform duration-300 ease-unslop group-hover:scale-105"
                  />
                </div>
              </div>

              <h3 className="mt-4 text-[15px] font-semibold text-[#171717] transition-colors duration-150 ease-unslop group-hover:text-[#C2410C]">
                {cat.name}
              </h3>
              <p className="mt-0.5 font-mono text-[12px] text-[#737373] tabular-nums">
                {cat.itemCount} {cat.itemCount === 1 ? "item" : "items"}
              </p>
            </Link>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
