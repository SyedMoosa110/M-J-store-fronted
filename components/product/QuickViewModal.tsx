"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { X, Plus, Minus, ShoppingBag, ArrowRight, Heart } from "lucide-react";
import { useStore, formatMoney } from "@/store/useStore";
import { useFocusTrap } from "@/hooks/useFocusTrap";

export default function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    wishlist,
    currency,
  } = useStore();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("Standard");
  const [selectedVariant, setSelectedVariant] = useState("");
  const [quantity, setQuantity] = useState(1);

  useFocusTrap(Boolean(quickViewProduct), closeQuickView, dialogRef, closeBtnRef);

  useEffect(() => {
    if (!quickViewProduct) return;
    setActiveImage(0);
    setSelectedColor(quickViewProduct.colors[0]?.name || "Standard");
    setSelectedVariant(quickViewProduct.variants?.[0] || "");
    setQuantity(1);
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const isWishlisted = wishlist.includes(quickViewProduct.id);
  const isOnSale = Boolean(
    quickViewProduct.oldPrice && quickViewProduct.oldPrice > quickViewProduct.price
  );
  const discountPct =
    isOnSale && quickViewProduct.oldPrice
      ? Math.round(
          ((quickViewProduct.oldPrice - quickViewProduct.price) /
            quickViewProduct.oldPrice) *
            100
        )
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        className="fixed inset-0"
        onClick={closeQuickView}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        tabIndex={-1}
        className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[16px] border border-[#171717]/[0.08] bg-white p-6 shadow-floating outline-none sm:p-8"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#171717]/[0.08] bg-white text-[#525252] transition-colors duration-150 ease-unslop hover:bg-[#f4f4f5] hover:text-[#171717]"
        >
          <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Gallery */}
          <div className="md:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-[12px] border border-[#171717]/[0.08] bg-[#f4f4f5] p-5">
              {isOnSale && (
                <span className="absolute left-3 top-3 z-10 rounded-[6px] border border-[#171717]/[0.08] bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#c2410c] tabular-nums">
                  -{discountPct}%
                </span>
              )}
              <img
                src={
                  quickViewProduct.images[activeImage] ||
                  quickViewProduct.images[0]
                }
                alt={quickViewProduct.title}
                className="h-full w-full object-contain object-center"
              />
            </div>

            {quickViewProduct.images.length > 1 && (
              <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                {quickViewProduct.images.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`Preview angle ${idx + 1}`}
                    className={`h-14 w-14 shrink-0 overflow-hidden rounded-[8px] border bg-[#f4f4f5] transition-opacity duration-150 ease-unslop ${
                      activeImage === idx
                        ? "border-[#171717] opacity-100"
                        : "border-[#171717]/[0.08] opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img src={url} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Variant Picker */}
          <div className="flex flex-col justify-between md:col-span-6">
            <div>
              <p className="font-mono text-[12px] text-[#737373] tabular-nums">
                SKU {quickViewProduct.sku} · {quickViewProduct.warranty} ·{" "}
                {quickViewProduct.dispatchWindow}
              </p>

              <h2
                id="quick-view-title"
                className="mt-2 pr-8 text-[22px] font-medium leading-tight tracking-[-0.02em] text-[#171717]"
              >
                {quickViewProduct.title}
              </h2>

              <div className="mt-3 flex items-baseline gap-2.5 font-mono tabular-nums">
                <span className="text-[22px] font-medium text-[#171717]">
                  {formatMoney(quickViewProduct.price, currency)}
                </span>
                {isOnSale && quickViewProduct.oldPrice && (
                  <span className="text-[14px] text-[#737373] line-through">
                    {formatMoney(quickViewProduct.oldPrice, currency)}
                  </span>
                )}
              </div>

              <p className="mt-3 text-[13px] leading-5 text-[#525252]">
                {quickViewProduct.shortDescription}
              </p>

              {quickViewProduct.colors.length > 0 && (
                <div className="mt-4">
                  <p className="text-[12px] font-medium text-[#171717]">
                    Finish:{" "}
                    <span className="font-normal text-[#525252]">
                      {selectedColor}
                    </span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quickViewProduct.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        aria-pressed={selectedColor === c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`inline-flex h-8 items-center gap-1.5 rounded-[8px] border px-2.5 text-[12px] transition-colors duration-150 ease-unslop ${
                          selectedColor === c.name
                            ? "border-[#171717] bg-[#f4f4f5] font-medium text-[#171717]"
                            : "border-[#171717]/[0.12] bg-white text-[#525252] hover:border-[#171717]/[0.24]"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {quickViewProduct.variants &&
                quickViewProduct.variants.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[12px] font-medium text-[#171717]">
                      Configuration
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {quickViewProduct.variants.map((v) => (
                        <button
                          key={v}
                          type="button"
                          aria-pressed={selectedVariant === v}
                          onClick={() => setSelectedVariant(v)}
                          className={`h-8 rounded-[8px] border px-3 text-[12px] transition-colors duration-150 ease-unslop ${
                            selectedVariant === v
                              ? "border-[#171717] bg-[#171717] font-medium text-white"
                              : "border-[#171717]/[0.12] bg-white text-[#525252] hover:border-[#171717]/[0.24]"
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
            </div>

            <div className="mt-6 space-y-3 border-t border-[#171717]/[0.08] pt-4">
              <div className="flex items-center gap-2">
                <div className="inline-flex h-10 items-center rounded-[8px] border border-[#171717]/[0.12] bg-[#fafafa] p-0.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-[6px] text-[#525252] hover:bg-[#ececee] hover:text-[#171717]"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <span className="w-8 text-center font-mono text-[13px] font-medium text-[#171717] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-[6px] text-[#525252] hover:bg-[#ececee] hover:text-[#171717]"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const prod = quickViewProduct;
                    closeQuickView();
                    addToCart(
                      prod,
                      quantity,
                      selectedColor,
                      selectedVariant || undefined,
                      true
                    );
                  }}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#171717] px-5 text-[13px] font-medium text-white transition-colors duration-150 ease-unslop hover:bg-[#262626] active:scale-[0.98]"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Add to bag</span>
                </button>

                <button
                  type="button"
                  aria-pressed={isWishlisted}
                  aria-label={
                    isWishlisted ? "Remove from saved items" : "Save item"
                  }
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`flex h-10 w-10 items-center justify-center rounded-[8px] border transition-colors duration-150 ease-unslop ${
                    isWishlisted
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-[#171717]/[0.12] bg-white text-[#525252] hover:border-[#171717]/[0.24] hover:text-[#171717]"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-[8px] py-1.5 text-[13px] font-medium text-[#525252] transition-colors duration-150 ease-unslop hover:text-[#171717]"
              >
                <span>View full technical specifications</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
