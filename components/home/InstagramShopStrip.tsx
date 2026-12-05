import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INSTAGRAM_POSTS } from "@/data/products";

export default function InstagramShopStrip() {
  return (
    <section className="bg-white py-16 sm:py-20 border-t border-[#171717]/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[28px] sm:text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-[#171717]">
              Clifton showroom desk
            </h2>
            <p className="mt-1.5 text-[14px] text-[#525252]">
              Sealed stock inspected before courier handover from Clifton Block 4
            </p>
          </div>
          <span className="font-mono text-[12px] text-[#737373]">
            @mjstore.pk
          </span>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <Link
              key={post.id}
              href={post.href}
              className={`group flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#171717]/[0.08] bg-[#FAFAFA] p-4 transition-colors duration-150 ease-unslop hover:border-[#171717]/[0.18] hover:bg-[#F4F4F5] ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <div className="aspect-square w-full overflow-hidden rounded-[8px] bg-[#F4F4F5] p-3">
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="h-full w-full object-contain object-center"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#737373] tabular-nums">
                    {post.sku}
                  </p>
                  <p className="truncate text-[13px] font-medium text-[#171717]">
                    {post.caption}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#737373] transition-colors duration-150 ease-unslop group-hover:text-[#171717]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
