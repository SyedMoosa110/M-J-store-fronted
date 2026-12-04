"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  Plus,
  Minus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { Product } from "@/data/products";
import { getWhatsAppOrderUrl } from "@/data/siteConfig";
import { useStore, formatMoney } from "@/store/useStore";
import ProductCard from "@/components/product/ProductCard";
import BlurText from "@/components/react-bits/BlurText";
import GlareHover from "@/components/react-bits/GlareHover";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

type TabKey = "description" | "specs" | "reviews";
const TAB_ORDER: TabKey[] = ["description", "specs", "reviews"];

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlist, currency, showToast } =
    useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || "Standard"
  );
  const [selectedVariant, setSelectedVariant] = useState(() => {
    if (!product.variants || product.variants.length === 0) return "";
    const matched = product.variants.find((v) =>
      product.title.toLowerCase().includes(v.toLowerCase())
    );
    return matched || product.variants[0];
  });
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabKey>("description");

  const [reviews, setReviews] = useState(product.reviews);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewError, setReviewError] = useState("");

  const isWishlisted = wishlist.includes(product.id);
  const isOnSale = Boolean(product.oldPrice && product.oldPrice > product.price);
  const discountPercent =
    isOnSale && product.oldPrice
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  const handleBuyNow = () => {
    addToCart(
      product,
      quantity,
      selectedColor,
      selectedVariant || undefined,
      false
    );
    router.push("/checkout");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) {
      setReviewError("Enter both your name and purchase review details.");
      return;
    }
    setReviewError("");
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: reviewerName.trim(),
        role: "Customer",
        rating: 5,
        title: reviewTitle.trim() || "Verified purchase note",
        comment: reviewComment.trim(),
        date: "Today",
        verified: true,
      },
      ...prev,
    ]);
    setReviewerName("");
    setReviewTitle("");
    setReviewComment("");
    showToast("Review submitted");
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = TAB_ORDER[(idx + 1) % TAB_ORDER.length];
      setActiveTab(next);
      document.getElementById(`tab-${next}`)?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = TAB_ORDER[(idx - 1 + TAB_ORDER.length) % TAB_ORDER.length];
      setActiveTab(prev);
      document.getElementById(`tab-${prev}`)?.focus();
    }
  };

  return (
    <div className="bg-white pb-20 sm:pb-0">
      <div className="border-b border-[#171717]/[0.08] bg-[#fafafa]">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex h-11 max-w-[1440px] items-center gap-2 overflow-x-auto px-6 text-[12px] text-[#737373] lg:px-8"
        >
          <Link href="/" className="hover:text-[#171717]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <Link href="/shop" className="hover:text-[#171717]">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#171717]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className="truncate font-medium text-[#171717]">
            {product.title}
          </span>
        </nav>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-[#f4f4f5]">
              {isOnSale && (
                <span className="absolute left-3.5 top-3.5 z-10 rounded-full border border-[#c2410c]/20 bg-white/95 px-3 py-1 font-mono text-[11px] font-medium text-[#c2410c] tabular-nums">
                  -{discountPercent}%
                </span>
              )}

              <GlareHover
                width="100%"
                height="100%"
                background="transparent"
                borderRadius="16px"
                borderColor="transparent"
                glareColor="#ffffff"
                glareOpacity={0.22}
                glareSize={260}
                transitionDuration={600}
                className="!block h-full w-full"
              >
                <img
                  src={product.images[activeImage] || product.images[0]}
                  alt={`${product.title} view ${activeImage + 1}`}
                  className="h-full w-full object-cover object-center transition-opacity duration-200"
                />
              </GlareHover>
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 flex items-center gap-3 overflow-x-auto pb-1">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-pressed={activeImage === idx}
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View photo ${idx + 1} of ${product.images.length}`}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border bg-[#f4f4f5] transition-all duration-150 ease-unslop ${
                      activeImage === idx
                        ? "border-[#e05a2b] opacity-100 ring-1 ring-[#e05a2b]/30"
                        : "border-[#171717]/[0.08] opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Controls */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-[#737373] tabular-nums">
              <span className="rounded-full border border-[#171717]/[0.08] bg-[#f4f4f5] px-2.5 py-0.5 text-[#171717]">
                SKU {product.sku}
              </span>
              <span>·</span>
              <span>{product.brand}</span>
              <span>·</span>
              <span>{product.warranty}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5 text-[#16a34a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" aria-hidden="true" />
                {product.dispatchWindow}
              </span>
            </div>

            <BlurText
              as="h1"
              key={product.id}
              text={product.title}
              delay={40}
              animateBy="words"
              direction="bottom"
              className="mt-3 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#171717] sm:text-[36px]"
            />

            <div className="mt-2 flex items-center gap-2 text-[13px] text-[#525252]">
              <span className="font-mono font-medium text-[#171717] tabular-nums">
                {product.rating.toFixed(1)} / 5.0
              </span>
              <span>·</span>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("reviews");
                  document
                    .getElementById("pdp-tabs")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="underline underline-offset-4 hover:text-[#c2410c]"
              >
                {reviews.length} verified reviews
              </button>
            </div>

            <div className="mt-6 flex items-baseline gap-3 font-mono tabular-nums">
              <span className="text-[30px] font-medium leading-none text-[#171717]">
                {formatMoney(product.price, currency)}
              </span>
              {isOnSale && product.oldPrice && (
                <>
                  <span className="text-[16px] text-[#737373] line-through">
                    {formatMoney(product.oldPrice, currency)}
                  </span>
                  <span className="text-[12px] font-medium text-[#c2410c]">
                    Save {formatMoney(product.oldPrice - product.price, currency)}
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-[15px] leading-6 text-[#525252]">
              {product.shortDescription}
            </p>

            {product.colors.length > 0 && (
              <div className="mt-6">
                <p className="text-[13px] font-medium text-[#171717]">
                  Finish:{" "}
                  <span className="font-normal text-[#525252]">
                    {selectedColor}
                  </span>
                </p>
                <div role="group" aria-label="Finish options" className="mt-2 flex flex-wrap items-center gap-2">
                  {product.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedColor(color.name)}
                        className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[13px] transition-colors duration-150 ease-unslop ${
                          active
                            ? "border-[#e05a2b] bg-[#e05a2b]/[0.06] font-medium text-[#171717]"
                            : "border-[#171717]/[0.12] bg-white text-[#525252] hover:border-[#171717]/[0.28]"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {product.variants && product.variants.length > 0 && (
              <div className="mt-6">
                <p className="text-[13px] font-medium text-[#171717]">
                  Configuration:{" "}
                  <span className="font-normal text-[#525252]">
                    {selectedVariant}
                  </span>
                </p>
                <div role="group" aria-label="Configuration options" className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedVariant(variant)}
                        className={`h-9 rounded-full border px-4 text-[13px] transition-colors duration-150 ease-unslop ${
                          active
                            ? "border-[#171717] bg-[#171717] font-medium text-white"
                            : "border-[#171717]/[0.12] bg-white text-[#525252] hover:border-[#e05a2b]/60"
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-11 items-center rounded-full border border-[#171717]/[0.12] bg-[#fafafa] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#525252] hover:bg-[#ececee] hover:text-[#171717]"
                >
                  <Minus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <span className="w-9 text-center font-mono text-[14px] font-medium text-[#171717] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#525252] hover:bg-[#ececee] hover:text-[#171717]"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart(
                    product,
                    quantity,
                    selectedColor,
                    selectedVariant || undefined,
                    true
                  )
                }
                className="inline-flex h-11 flex-1 min-w-[160px] items-center justify-center gap-2 rounded-full bg-[#171717] px-6 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 ease-unslop hover:bg-[#e05a2b] active:scale-[0.98]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Add to bag</span>
              </button>

              <button
                type="button"
                aria-pressed={isWishlisted}
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted ? "Remove from saved items" : "Save item"}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-150 ease-unslop ${
                  isWishlisted
                    ? "border-[#e05a2b] bg-[#e05a2b] text-white"
                    : "border-[#171717]/[0.12] bg-white text-[#525252] hover:border-[#e05a2b] hover:text-[#c2410c]"
                }`}
              >
                <Heart
                  className={`h-[18px] w-[18px] ${
                    isWishlisted ? "fill-current" : ""
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#171717]/[0.16] bg-[#fafafa] px-5 text-[14px] font-medium text-[#171717] transition-[background-color,transform] duration-150 ease-unslop hover:border-[#e05a2b] hover:bg-[#f4f4f5] active:scale-[0.98]"
              >
                Buy now (COD / Card)
              </button>
              <a
                href={getWhatsAppOrderUrl(
                  `Assalam-o-Alaikum M&J Store, I want to order ${product.title} (SKU ${product.sku}${selectedVariant ? `, ${selectedVariant}` : ""}, ${selectedColor}, Qty ${quantity}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#171717]/[0.16] bg-white px-5 text-[14px] font-medium text-[#171717] transition-colors duration-150 ease-unslop hover:border-[#e05a2b] hover:text-[#c2410c]"
              >
                <MessageCircle className="h-4 w-4 text-[#e05a2b]" strokeWidth={1.75} aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 rounded-2xl border border-[#171717]/[0.08] bg-[#fafafa] p-4 sm:grid-cols-3 text-[12px] text-[#525252]">
              <div className="flex items-center gap-2">
                <Truck
                  className="h-4 w-4 shrink-0 text-[#c2410c]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>2–5 day nationwide COD</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[#c2410c]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{product.warranty}</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw
                  className="h-4 w-4 shrink-0 text-[#c2410c]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>7-day DOA replacement</span>
              </div>
            </div>
          </div>
        </div>

        {/* Accessible ARIA Tablist */}
        <div id="pdp-tabs" className="mt-16 border-t border-[#171717]/[0.08] pt-10">
          <div
            role="tablist"
            aria-label="Product details"
            className="flex flex-wrap gap-2 border-b border-[#171717]/[0.08] pb-3"
          >
            {[
              { id: "description" as const, label: "Overview" },
              { id: "specs" as const, label: "Technical specifications" },
              { id: "reviews" as const, label: `Reviews (${reviews.length})` },
            ].map((tab, idx) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={active ? 0 : -1}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`h-9 rounded-full px-4 text-[13px] font-medium transition-colors duration-150 ease-unslop ${
                    active
                      ? "bg-[#171717] text-white"
                      : "bg-[#f4f4f5] text-[#525252] hover:text-[#171717]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            {activeTab === "description" && (
              <div
                id="panel-description"
                role="tabpanel"
                aria-labelledby="tab-description"
                className="max-w-3xl space-y-4 text-[15px] leading-7 text-[#525252]"
              >
                <h3 className="text-[18px] font-medium text-[#171717]">
                  Hardware overview &amp; box contents
                </h3>
                <p>{product.description}</p>
                <p>
                  Dispatched from M&amp;J Store Clifton, Karachi inventory ({product.sku})
                  in factory-sealed manufacturer packaging with serial number
                  printed on your warranty invoice (2–5 business days nationwide COD).
                </p>
              </div>
            )}

            {activeTab === "specs" && (
              <div
                id="panel-specs"
                role="tabpanel"
                aria-labelledby="tab-specs"
                className="max-w-3xl overflow-hidden rounded-2xl border border-[#171717]/[0.08]"
              >
                <dl className="divide-y divide-[#171717]/[0.08]">
                  {product.specs.map((spec, idx) => (
                    <div
                      key={spec.label}
                      className={`grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 ${
                        idx % 2 === 0 ? "bg-[#fafafa]" : "bg-white"
                      }`}
                    >
                      <dt className="text-[13px] font-medium text-[#171717]">
                        {spec.label}
                      </dt>
                      <dd className="text-[14px] text-[#525252] sm:col-span-2">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === "reviews" && (
              <div
                id="panel-reviews"
                role="tabpanel"
                aria-labelledby="tab-reviews"
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-7">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-[#171717]/[0.08] bg-[#fafafa] p-5"
                    >
                      <div className="flex items-center justify-between font-mono text-[12px] text-[#737373] tabular-nums">
                        <span>{rev.rating}.0 / 5.0</span>
                        <span>{rev.date}</span>
                      </div>
                      <h4 className="mt-2 text-[15px] font-medium text-[#171717]">
                        {rev.title}
                      </h4>
                      <p className="mt-1 text-[14px] leading-6 text-[#525252]">
                        {rev.comment}
                      </p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-[#525252]">
                        <Check
                          className="h-3.5 w-3.5 text-[#16a34a]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>
                          {rev.author} · {rev.role}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-5">
                  <form
                    onSubmit={handleReviewSubmit}
                    noValidate
                    className="rounded-2xl border border-[#171717]/[0.08] bg-white p-6"
                  >
                    <h4 className="text-[15px] font-medium text-[#171717]">
                      Add a purchase review
                    </h4>
                    <p className="mt-1 text-[13px] text-[#737373]">
                      Share notes on build quality, delivery, or setup
                    </p>

                    {reviewError && (
                      <p role="alert" className="mt-3 text-[12px] font-medium text-[#dc2626]">
                        {reviewError}
                      </p>
                    )}

                    <div className="mt-4 space-y-3">
                      <div>
                        <label
                          htmlFor="review-author"
                          className="block text-[12px] font-medium text-[#171717]"
                        >
                          Name
                        </label>
                        <input
                          id="review-author"
                          type="text"
                          value={reviewerName}
                          onChange={(e) => {
                            setReviewerName(e.target.value);
                            if (reviewError) setReviewError("");
                          }}
                          placeholder="Your name"
                          className="mt-1 h-10 w-full rounded-xl border border-[#171717]/[0.12] px-3 text-[14px] focus:border-[#e05a2b] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="review-title"
                          className="block text-[12px] font-medium text-[#171717]"
                        >
                          Summary (optional)
                        </label>
                        <input
                          id="review-title"
                          type="text"
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          placeholder="Headline"
                          className="mt-1 h-10 w-full rounded-xl border border-[#171717]/[0.12] px-3 text-[14px] focus:border-[#e05a2b] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="review-comment"
                          className="block text-[12px] font-medium text-[#171717]"
                        >
                          Review
                        </label>
                        <textarea
                          id="review-comment"
                          rows={3}
                          value={reviewComment}
                          onChange={(e) => {
                            setReviewComment(e.target.value);
                            if (reviewError) setReviewError("");
                          }}
                          placeholder="Details about the unit and courier experience"
                          className="mt-1 w-full rounded-xl border border-[#171717]/[0.12] p-3 text-[14px] focus:border-[#e05a2b] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="h-10 w-full rounded-full bg-[#171717] px-5 text-[13px] font-medium text-white transition-colors duration-150 ease-unslop hover:bg-[#e05a2b]"
                      >
                        Post review
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-20 border-t border-[#171717]/[0.08] pt-14">
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-[#171717]">
                Related hardware
              </h2>
              <Link
                href="/shop"
                className="inline-flex h-9 items-center rounded-full border border-[#171717]/[0.12] px-4 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#e05a2b] hover:bg-[#f4f4f5]"
              >
                View all
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Bottom Add-to-Bag Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#171717]/[0.08] bg-white/95 px-4 py-3 backdrop-blur-md sm:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] text-[#737373] tabular-nums">
              {product.sku}
            </p>
            <p className="font-mono text-[16px] font-medium text-[#171717] tabular-nums">
              {formatMoney(product.price, currency)}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              addToCart(
                product,
                quantity,
                selectedColor,
                selectedVariant || undefined,
                true
              )
            }
            className="inline-flex h-11 flex-1 max-w-[200px] items-center justify-center gap-2 rounded-full bg-[#171717] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#e05a2b] active:scale-[0.98]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Add to bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
