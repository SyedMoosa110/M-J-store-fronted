"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/store/useStore";
import ProductCard from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { wishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleMoveAllToCart = () => {
    savedProducts.forEach((product, idx) => {
      addToCart(
        product,
        1,
        product.colors[0]?.name,
        product.variants?.[0],
        idx === savedProducts.length - 1
      );
    });
  };

  return (
    <div className="bg-white">
      <div className="bg-[#141415] text-[#ededed] border-b border-[#ededed]/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-8">
          <p className="font-mono text-[12px] text-[#85858b] tabular-nums">
            Saved list · {savedProducts.length} items
          </p>
          <h1 className="mt-2 text-[28px] sm:text-[36px] font-medium tracking-[-0.02em]">
            Saved hardware
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-8">
        {savedProducts.length === 0 ? (
          <div className="mx-auto max-w-md rounded-[12px] border border-[#171717]/[0.08] bg-[#fafafa] px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[10px] border border-[#171717]/[0.08] bg-white text-[#737373]">
              <Heart className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <h2 className="mt-4 text-[18px] font-medium text-[#171717]">
              No saved hardware yet
            </h2>
            <p className="mt-1 text-[14px] text-[#525252]">
              Save models while browsing the catalog to compare specs and stock
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#171717] px-5 text-[14px] font-medium text-white hover:bg-[#262626]"
            >
              <span>Browse catalog</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[14px] text-[#525252] tabular-nums">
                {savedProducts.length} saved{" "}
                {savedProducts.length === 1 ? "model" : "models"}
              </p>
              <button
                type="button"
                onClick={handleMoveAllToCart}
                className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#171717] px-4 text-[13px] font-medium text-white transition-colors duration-150 ease-unslop hover:bg-[#262626]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                <span>Add all to bag</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
