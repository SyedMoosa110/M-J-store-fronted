"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product, CATEGORIES } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

interface ProductGridSectionProps {
  title: string;
  subtitle: string;
  viewAllHref?: string;
  products: Product[];
  allCatalogProducts?: Product[];
  enableFilterTabs?: boolean;
}

export default function ProductGridSection({
  title,
  subtitle,
  viewAllHref = "/shop",
  products,
  allCatalogProducts,
  enableFilterTabs = false,
}: ProductGridSectionProps) {
  const [selectedDept, setSelectedDept] = useState<string>("All");

  const visibleProducts = useMemo(() => {
    if (!enableFilterTabs || selectedDept === "All") {
      return products.slice(0, 8);
    }
    const source = allCatalogProducts || products;
    return source.filter((p) => p.category === selectedDept).slice(0, 8);
  }, [enableFilterTabs, selectedDept, products, allCatalogProducts]);

  return (
    <section className="bg-white py-16 sm:py-20 border-t border-[#171717]/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[28px] sm:text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-[#171717]">
              {title}
            </h2>
            <p className="mt-1.5 text-[14px] leading-5 text-[#525252]">
              {subtitle}
            </p>
          </div>

          <div>
            <Link
              href={
                enableFilterTabs && selectedDept !== "All"
                  ? `/shop?category=${encodeURIComponent(selectedDept)}`
                  : viewAllHref
              }
              className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[#171717]/[0.12] bg-white px-4 text-[13px] font-medium text-[#171717] transition-colors duration-150 ease-unslop hover:bg-[#F4F4F5] active:scale-[0.98]"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4 text-[#737373]" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {enableFilterTabs && (
          <div
            role="group"
            aria-label="Filter recommended hardware by department"
            className="mt-6 flex flex-wrap items-center gap-1.5"
          >
            {["All", ...CATEGORIES.map((c) => c.name)].map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedDept(dept)}
                  className={`h-8 whitespace-nowrap rounded-[8px] border px-3 text-[13px] transition-colors duration-150 ease-unslop ${
                    active
                      ? "border-[#171717] bg-[#171717] font-medium text-white"
                      : "border-[#171717]/[0.10] bg-[#FAFAFA] text-[#525252] hover:border-[#171717]/[0.24] hover:text-[#171717]"
                  }`}
                >
                  {dept === "All" ? "All departments" : dept}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
