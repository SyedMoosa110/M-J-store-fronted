"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Plus, Eye } from "lucide-react";
import { Product } from "@/data/products";
import { useStore, formatMoney } from "@/store/useStore";
import GlareHover from "@/components/react-bits/GlareHover";

interface ProductCardProps {
  product: Product;
}

const FALLBACK_STUDIO_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="600" height="600" fill="#F4F4F5"/><rect x="210" y="210" width="180" height="180" rx="24" fill="#E4E4E7"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="monospace" font-size="16" fill="#737373">M&amp;J Hardware</text></svg>`
  );

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const [imgSrc, setImgSrc] = useState(product.images[0] || FALLBACK_STUDIO_SVG);
  const { addToCart, toggleWishlist, wishlist, currency, openQuickView } =
    useStore();

  const isWishlisted = wishlist.includes(product.id);
  const isOnSale = Boolean(product.oldPrice && product.oldPrice > product.price);
  const discountPct =
    isOnSale && product.oldPrice
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  const handleActionClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.hasOptions) {
      router.push(`/product/${product.slug}`);
    } else {
      addToCart(product, 1);
    }
  };

  return (
    <article className="group flex h-full flex-col">
      {/* Studio Chalk rounded-2xl (16px) container + subtle GlareHover */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-[#F4F4F5] transition-colors duration-150 ease-unslop group-hover:border-[#171717]/[0.18] group-hover:bg-[#ECECEE]">
        <GlareHover
          width="100%"
          height="100%"
          borderRadius="16px"
          borderColor="transparent"
          glareColor="#ffffff"
          glareOpacity={0.22}
          variant="sheen"
          mode="hover"
          rimGlint={false}
          className="!block h-full w-full"
        >
          <Link
            href={`/product/${product.slug}`}
            className="block h-full w-full"
            aria-label={`View ${product.title}`}
          >
            <img
              src={imgSrc}
              alt={product.title}
              onError={() => setImgSrc(FALLBACK_STUDIO_SVG)}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-unslop group-hover:scale-[1.03]"
            />
          </Link>
        </GlareHover>

        {/* Top-left white pill badge on discounted items */}
        {isOnSale && (
          <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-[#171717]/[0.08] bg-white px-3 py-1 font-mono text-[11px] font-medium leading-none text-[#C2410C] shadow-subtle tabular-nums">
            -{discountPct}%
          </span>
        )}

        {/* Top-right Save + Quick View */}
        <div
          className={`absolute right-3 top-3 z-10 flex flex-col gap-1.5 transition-opacity duration-150 ease-unslop ${
            isWishlisted
              ? "opacity-100"
              : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
          }`}
        >
          <button
            type="button"
            aria-pressed={isWishlisted}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={
              isWishlisted
                ? `Remove ${product.title} from saved items`
                : `Save ${product.title}`
            }
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-150 ease-unslop ${
              isWishlisted
                ? "border-[#171717] bg-[#171717] text-white"
                : "border-[#171717]/[0.08] bg-white/95 text-[#525252] hover:text-[#171717]"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product);
            }}
            aria-label={`Quick view ${product.title}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/[0.08] bg-white/95 text-[#525252] transition-colors duration-150 ease-unslop hover:text-[#171717]"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Product meta & PKR-first pricing with aligned footer row */}
      <div className="mt-3.5 flex flex-1 flex-col gap-1">
        <div className="flex items-center justify-between gap-2 text-[12px] leading-4 text-[#737373]">
          <span className="truncate">{product.subTag}</span>
          <span className="shrink-0 font-mono tabular-nums">{product.sku}</span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-1 rounded-md text-[15px] font-semibold leading-5 text-[#171717] transition-colors duration-150 ease-unslop hover:text-[#C2410C]"
        >
          {product.title}
        </Link>

        <div className="mt-auto pt-2 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-mono tabular-nums">
            <span className="whitespace-nowrap text-[14px] font-medium text-[#171717]">
              {formatMoney(product.price, currency)}
            </span>
            {isOnSale && product.oldPrice && (
              <span className="whitespace-nowrap text-[12px] text-[#737373] line-through">
                {formatMoney(product.oldPrice, currency)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleActionClick}
            className="inline-flex h-8 w-full shrink-0 items-center justify-center gap-1 rounded-full border border-[#171717]/[0.12] bg-[#FAFAFA] px-3 text-[12px] font-medium text-[#171717] transition-[background-color,border-color,transform] duration-150 ease-unslop hover:border-[#171717] hover:bg-[#171717] hover:text-white active:scale-[0.98] sm:w-auto"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span className="whitespace-nowrap">
              {product.hasOptions ? "Options" : "Add"}
            </span>
          </button>
        </div>

        <div className="mt-1.5 flex h-4 items-center gap-1.5">
          {product.colors.length > 1 ? (
            <div
              className="flex items-center gap-1.5"
              aria-label={`Available finishes: ${product.colors
                .map((c) => c.name)
                .join(", ")}`}
            >
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-2.5 w-2.5 rounded-full border border-[#171717]/20"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          ) : (
            <span className="font-mono text-[11px] text-[#737373]">
              {product.colors[0]?.name}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
