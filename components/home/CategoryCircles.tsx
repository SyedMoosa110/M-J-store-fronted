"use client";

import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/products";
import BlurText from "@/components/react-bits/BlurText";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import Magnet from "@/components/react-bits/Magnet";

export default function CategoryCircles() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-mono text-[12px] text-[#737373]">
            Five stocked departments · Karachi warehouse
          </p>
          <div className="mt-2 flex justify-center">
            <BlurText
              as="h2"
              text="Choose your Category"
              animateBy="words"
              direction="bottom"
              delay={50}
              stepDuration={0.3}
              blur={5}
              distance={16}
              className="justify-center gap-x-[0.25em] text-[28px] sm:text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171717]"
            />
          </div>
          <p className="mt-2 text-[14px] leading-6 text-[#525252]">
            Filter factory-sealed studio audio, computers, phones, and home
            appliances ready for 2–5 day nationwide COD
          </p>
        </div>

        {/* 5 Circular Dark Studio Thumbnails with GSAP Stagger + Subtle Magnet */}
        <AnimatedContent
          distance={20}
          duration={0.55}
          stagger={0.07}
          threshold={0.1}
          className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8"
        >
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/shop?category=${encodeURIComponent(cat.slug)}`}
              className="group flex flex-col items-center text-center"
            >
              <Magnet padding={24} magnetStrength={5} maxOffset={6}>
                <div className="relative h-36 w-36 sm:h-44 sm:w-44 overflow-hidden rounded-full border border-[#171717]/[0.10] bg-[#19191B] p-1.5 transition-[border-color,transform] duration-200 ease-unslop group-hover:border-[#E05A2B]">
                  <div className="h-full w-full overflow-hidden rounded-full">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center opacity-90 transition-transform duration-300 ease-unslop group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                </div>
              </Magnet>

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
