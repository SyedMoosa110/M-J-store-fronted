"use client";

import React from "react";
import Link from "next/link";
import { Instagram, ArrowUpRight } from "lucide-react";
import { INSTAGRAM_POSTS } from "@/data/products";
import BlurText from "@/components/react-bits/BlurText";

export default function InstagramShopStrip() {
  return (
    <section className="bg-white pt-14 pb-0 border-t border-[#171717]/[0.08]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-6 pb-8 text-center sm:flex-row sm:text-left lg:px-8">
        <div>
          <BlurText
            as="h2"
            text="Instagram Shop"
            animateBy="words"
            direction="bottom"
            delay={45}
            stepDuration={0.3}
            blur={5}
            distance={14}
            className="justify-center sm:justify-start gap-x-[0.25em] text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#171717]"
          />
          <p className="mt-1.5 text-[14px] text-[#525252]">
            Recent units photographed at our Clifton, Karachi desk before
            dispatch ·{" "}
            <span className="font-mono text-[13px] text-[#171717]">
              @mjstore.pk
            </span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-[#171717]/[0.08]">
        {INSTAGRAM_POSTS.map((post, idx) => (
          <Link
            key={post.id}
            href={post.href}
            className={`group relative aspect-square w-full overflow-hidden bg-[#19191B] border-r border-b border-[#171717]/[0.08] last:border-r-0 ${
              idx === 4 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <img
              src={post.image}
              alt={post.caption}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-unslop group-hover:scale-105 group-hover:opacity-75"
            />

            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0F0F10]/90 via-[#0F0F10]/30 to-transparent p-4 opacity-0 transition-opacity duration-200 ease-unslop group-hover:opacity-100">
              <div className="flex justify-end">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDEDED] text-[#0F0F10]">
                  <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[#EDEDED]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#A1A1A6] tabular-nums">
                    {post.sku}
                  </p>
                  <p className="truncate text-[13px] font-medium">
                    {post.caption}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#EDEDED]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
