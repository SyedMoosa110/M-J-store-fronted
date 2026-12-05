import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/products";

export default function CategoryCircles() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[12px] text-[#737373]">
              Five stocked departments · Clifton, Karachi
            </p>
            <h2 className="mt-1.5 text-[28px] sm:text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-[#171717]">
              Shop by department
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-5 text-[#525252]">
            Factory-sealed studio audio, workstations, phones, and home
            appliances stocked for nationwide Cash on Delivery
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/shop?category=${encodeURIComponent(cat.slug)}`}
              className="group flex flex-col justify-between rounded-[14px] border border-[#171717]/[0.08] bg-[#FAFAFA] p-5 transition-colors duration-150 ease-unslop hover:border-[#171717]/[0.18] hover:bg-[#F4F4F5]"
            >
              <div className="aspect-square w-full overflow-hidden rounded-[10px] bg-[#F4F4F5] p-4">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-contain object-center"
                />
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-medium text-[#171717] transition-colors duration-150 ease-unslop group-hover:text-[#C2410C]">
                  {cat.name}
                </h3>
                <span className="font-mono text-[12px] text-[#737373] tabular-nums">
                  {cat.itemCount}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
