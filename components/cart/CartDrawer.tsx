"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import {
  useStore,
  formatMoney,
  FREE_SHIPPING_THRESHOLD_USD,
} from "@/store/useStore";
import { useFocusTrap } from "@/hooks/useFocusTrap";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    currency,
  } = useStore();

  const drawerRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(isCartOpen, closeCart, drawerRef, closeBtnRef);

  if (!isCartOpen) return null;

  const subtotalUsd = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_USD - subtotalUsd
  );
  const progressRatio = Math.min(1, subtotalUsd / FREE_SHIPPING_THRESHOLD_USD);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 transition-opacity duration-200"
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        tabIndex={-1}
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#171717]/[0.08] bg-white shadow-floating outline-none"
      >
        <div className="flex h-16 items-center justify-between border-b border-[#171717]/[0.08] px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              className="h-[18px] w-[18px] text-[#525252]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h2 id="cart-drawer-title" className="text-[16px] font-medium text-[#171717]">
              Shopping bag
            </h2>
            <span className="font-mono text-[12px] text-[#737373] tabular-nums">
              ({totalItems})
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#525252] transition-colors duration-150 ease-unslop hover:bg-[#f4f4f5] hover:text-[#171717]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-[#171717]/[0.08] bg-[#fafafa] px-6 py-3">
          <p className="text-[12px] text-[#525252] tabular-nums">
            {remainingForFreeShipping === 0 ? (
              <span>
                Qualifies for{" "}
                <span className="font-medium text-[#16a34a]">
                  free insured courier delivery
                </span>
              </span>
            ) : (
              <span>
                Add{" "}
                <span className="font-mono font-medium text-[#c2410c]">
                  {formatMoney(remainingForFreeShipping, currency)}
                </span>{" "}
                more for free insured shipping
              </span>
            )}
          </p>
          <div
            role="progressbar"
            aria-label="Free shipping progress"
            aria-valuenow={Math.round(progressRatio * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ececee]"
          >
            <div
              className={`h-full w-full origin-left transition-transform duration-300 ease-unslop ${
                remainingForFreeShipping === 0 ? "bg-[#16a34a]" : "bg-[#e05a2b]"
              }`}
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#171717]/[0.08] bg-[#f4f4f5] text-[#c2410c]">
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-[16px] font-medium text-[#171717]">
                Your bag is empty
              </h3>
              <p className="mt-1 max-w-xs text-[13px] text-[#737373]">
                Browse audio gear, cameras, laptops, and home hardware — shipped in
                2–5 business days from Clifton, Karachi
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#171717] px-6 text-[14px] font-medium text-white transition-colors duration-150 ease-unslop hover:bg-[#e05a2b] active:scale-[0.98]"
              >
                <span>Browse catalog</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3 rounded-2xl border border-[#171717]/[0.08] bg-white p-3 transition-colors duration-150 hover:border-[#171717]/[0.16]"
                >
                  <Link
                    href={`/product/${item.product.slug}`}
                    onClick={closeCart}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f4f4f5]"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={closeCart}
                          className="line-clamp-1 text-[14px] font-medium text-[#171717] hover:text-[#c2410c]"
                        >
                          {item.product.title}
                        </Link>
                        <p className="mt-0.5 text-[12px] text-[#737373]">
                          {item.selectedColor}
                          {item.selectedVariant
                            ? ` · ${item.selectedVariant}`
                            : ""}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.product.title} from bag`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#737373] transition-colors duration-150 ease-unslop hover:bg-[#f4f4f5] hover:text-[#dc2626]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex h-9 items-center rounded-full border border-[#171717]/[0.10] bg-[#fafafa] p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.product.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-[#525252] hover:bg-[#ececee] hover:text-[#171717]"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center font-mono text-[12px] font-medium text-[#171717] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.product.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-[#525252] hover:bg-[#ececee] hover:text-[#171717]"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-mono text-[14px] font-medium text-[#171717] tabular-nums">
                        {formatMoney(
                          item.product.price * item.quantity,
                          currency
                        )}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#171717]/[0.08] bg-[#fafafa] p-6">
            <div className="space-y-2 text-[14px]">
              <div className="flex items-center justify-between text-[#525252]">
                <span>Insured courier</span>
                <span className="font-mono text-[13px] text-[#171717] tabular-nums">
                  {remainingForFreeShipping === 0 ? "Free" : formatMoney(15, currency)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[15px] font-medium text-[#171717]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatMoney(subtotalUsd, currency)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 ease-unslop hover:bg-[#e05a2b] active:scale-[0.98]"
              >
                <span>Proceed to checkout</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="h-10 w-full rounded-full border border-[#171717]/[0.12] bg-white px-5 text-[13px] font-medium text-[#171717] transition-colors duration-150 ease-unslop hover:bg-[#f4f4f5]"
              >
                Continue shopping
              </button>
            </div>

            <p className="mt-3 text-center font-mono text-[11px] text-[#737373]">
              2–5 day nationwide COD from Karachi ·{" "}
              <bdi dir="rtl" lang="ur" className="font-urdu text-[13px]">
                ادائیگی موقع پر
              </bdi>
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
