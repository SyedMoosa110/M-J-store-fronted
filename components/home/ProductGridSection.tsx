"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product, CATEGORIES } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import BlurText from "@/components/react-bits/BlurText";
import AnimatedContent from "@/components/react-bits/AnimatedContent";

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
            <BlurText
              as="h2"
              text={title}
              animateBy="words"
              direction="bottom"
              delay={45}
              stepDuration={0.3}
              blur={5}
              distance={14}
              className="gap-x-[0.25em] text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#171717]"
            />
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
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#171717]/[0.14] bg-white px-5 text-[13px] font-medium text-[#171717] transition-colors duration-150 ease-unslop hover:bg-[#171717] hover:text-white active:scale-[0.98]"
            >
              <span>View all</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {enableFilterTabs && (
          <div
            role="group"
            aria-label="Filter recommended hardware by department"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {["All", ...CATEGORIES.map((c) => c.name)].map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedDept(dept)}
                  className={`h-8 whitespace-nowrap rounded-full border px-3.5 text-[12px] transition-colors duration-150 ease-unslop ${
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

        {/* Staggered entrance via React Bits AnimatedContent */}
        <AnimatedContent
          key={selectedDept}
          distance={18}
          duration={0.48}
          stagger={0.05}
          threshold={0.06}
          className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4"
        >
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
