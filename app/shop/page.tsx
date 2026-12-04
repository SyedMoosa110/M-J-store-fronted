"use client";

import React, { useState, useEffect, useMemo, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronRight,
  RotateCcw,
  LayoutGrid,
  List,
  Plus,
} from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import BlurText from "@/components/react-bits/BlurText";
import { useStore, formatMoney } from "@/store/useStore";
import { useFocusTrap } from "@/hooks/useFocusTrap";

type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "top-rated"
  | "recommended";

type ViewMode = "grid" | "list";

const MAX_CATALOG_PRICE = 2400;

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { currency, addToCart, openQuickView } = useStore();

  const initialCategory = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";
  const initialSort = (searchParams.get("sort") as SortOption) || "featured";

  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [onlySale, setOnlySale] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(
    mobileFiltersOpen,
    () => setMobileFiltersOpen(false),
    mobileDrawerRef,
    mobileCloseBtnRef
  );

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "All");
    setSearchQuery(searchParams.get("q") || "");
    const urlSort = searchParams.get("sort") as SortOption;
    if (urlSort) setSortBy(urlSort);
  }, [searchParams]);

  const brands = useMemo(() => {
    const set = new Set(PRODUCTS.map((p) => p.brand));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== "All" && product.brand !== selectedBrand) {
        return false;
      }
      if (product.price > maxPrice) {
        return false;
      }
      if (onlySale && (!product.oldPrice || product.oldPrice <= product.price)) {
        return false;
      }
      if (
        q &&
        !product.title.toLowerCase().includes(q) &&
        !product.category.toLowerCase().includes(q) &&
        !product.subTag.toLowerCase().includes(q) &&
        !product.brand.toLowerCase().includes(q) &&
        !product.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "top-rated") {
      sorted.sort(
        (a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount
      );
    } else if (sortBy === "recommended") {
      sorted.sort(
        (a, b) =>
          Number(Boolean(b.isRecommended)) - Number(Boolean(a.isRecommended))
      );
    }

    return sorted;
  }, [
    selectedCategory,
    selectedBrand,
    maxPrice,
    onlySale,
    searchQuery,
    sortBy,
  ]);

  const resetAllFilters = () => {
    setSelectedCategory("All");
    setSelectedBrand("All");
    setMaxPrice(MAX_CATALOG_PRICE);
    setOnlySale(false);
    setSearchQuery("");
    setSortBy("featured");
    router.replace("/shop");
  };

  const activeChips: { key: string; label: string; onClear: () => void }[] = [];
  if (selectedCategory !== "All") {
    activeChips.push({
      key: "category",
      label: `Department: ${selectedCategory}`,
      onClear: () => setSelectedCategory("All"),
    });
  }
  if (selectedBrand !== "All") {
    activeChips.push({
      key: "brand",
      label: `Brand: ${selectedBrand}`,
      onClear: () => setSelectedBrand("All"),
    });
  }
  if (maxPrice < MAX_CATALOG_PRICE) {
    activeChips.push({
      key: "price",
      label: `Up to ${formatMoney(maxPrice, currency)}`,
      onClear: () => setMaxPrice(MAX_CATALOG_PRICE),
    });
  }
  if (onlySale) {
    activeChips.push({
      key: "sale",
      label: "Discounted stock",
      onClear: () => setOnlySale(false),
    });
  }
  if (searchQuery.trim() !== "") {
    activeChips.push({
      key: "query",
      label: `Query: "${searchQuery.trim()}"`,
      onClear: () => setSearchQuery(""),
    });
  }

  const FilterPanel = (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="shop-search"
          className="block text-[13px] font-medium text-[#171717]"
        >
          Search
        </label>
        <div className="relative mt-2">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            id="shop-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Model or SKU"
            className="h-9 w-full rounded-full border border-[#171717]/[0.12] bg-[#fafafa] pl-9 pr-8 text-[14px] text-[#171717] placeholder:text-[#737373] focus:border-[#e05a2b] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#171717]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-[13px] font-medium text-[#171717]">Department</h3>
        <ul className="mt-2 space-y-1">
          {["All", ...CATEGORIES.map((c) => c.name)].map((cat) => {
            const count =
              cat === "All"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <li key={cat}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex h-9 w-full items-center justify-between rounded-full px-3.5 text-[14px] transition-colors duration-150 ease-unslop ${
                    active
                      ? "bg-[#171717] font-medium text-white"
                      : "text-[#525252] hover:bg-[#fafafa] hover:text-[#171717]"
                  }`}
                >
                  <span>{cat === "All" ? "All hardware" : cat}</span>
                  <span
                    className={`font-mono text-[12px] tabular-nums ${
                      active ? "text-[#e05a2b]" : "text-[#737373]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <div className="flex items-center justify-between text-[13px]">
          <label htmlFor="shop-price-range" className="font-medium text-[#171717]">
            Price ceiling
          </label>
          <span className="font-mono text-[12px] text-[#c2410c] tabular-nums">
            {formatMoney(maxPrice, currency)}
          </span>
        </div>
        <input
          id="shop-price-range"
          type="range"
          min={100}
          max={MAX_CATALOG_PRICE}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#ececee] accent-[#e05a2b]"
        />
        <div className="mt-2 flex justify-between font-mono text-[11px] text-[#737373] tabular-nums">
          <span>{formatMoney(100, currency)}</span>
          <span>{formatMoney(MAX_CATALOG_PRICE, currency)}</span>
        </div>
      </div>

      <div>
        <h3 className="text-[13px] font-medium text-[#171717]">Manufacturer</h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {brands.map((brand) => {
            const active = selectedBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedBrand(brand)}
                className={`rounded-full border px-3 py-1 text-[12px] transition-colors duration-150 ease-unslop ${
                  active
                    ? "border-[#171717] bg-[#171717] font-medium text-white"
                    : "border-[#171717]/[0.10] bg-white text-[#525252] hover:border-[#e05a2b]/60 hover:text-[#171717]"
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[#171717]/[0.08] bg-[#fafafa] p-3.5">
        <label className="flex cursor-pointer items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-medium text-[#171717]">
              Discounted stock
            </p>
            <p className="text-[12px] text-[#737373]">
              Show markdown allocations only
            </p>
          </div>
          <input
            type="checkbox"
            checked={onlySale}
            onChange={(e) => setOnlySale(e.target.checked)}
            className="h-4 w-4 rounded-[4px] border-[#171717]/20 accent-[#e05a2b]"
          />
        </label>
      </div>

      {activeChips.length > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-[#171717]/[0.12] bg-white px-4 text-[13px] font-medium text-[#171717] transition-colors duration-150 ease-unslop hover:border-[#e05a2b]/50 hover:bg-[#f4f4f5]"
        >
          <RotateCcw className="h-4 w-4 text-[#c2410c]" strokeWidth={1.5} aria-hidden="true" />
          <span>Reset filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-white">
      <section className="border-b border-[#ededed]/[0.08] bg-[#0F0F10] text-[#ededed]">
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#85858b]">
            <Link href="/" className="hover:text-[#ededed] focus-visible:outline-[#ededed]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-[#ededed]">Shop</span>
            {selectedCategory !== "All" && (
              <>
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[#ededed]">{selectedCategory}</span>
              </>
            )}
          </nav>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e05a2b]/35 bg-[#e05a2b]/10 px-3 py-1 font-mono text-[11px] text-[#ff936d]">
              Karachi Warehouse Stock
            </span>
            <bdi dir="rtl" lang="ur" className="font-urdu text-[15px] leading-relaxed text-[#a1a1a6]">
              اصل وارنٹی · ملک بھر میں کیش آن ڈیلیوری
            </bdi>
          </div>

          <BlurText
            as="h1"
            key={selectedCategory}
            text={selectedCategory === "All" ? "Hardware catalog" : selectedCategory}
            delay={45}
            animateBy="words"
            direction="bottom"
            className="mt-3 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#ededed] sm:text-[36px]"
          />
          <p className="mt-2 max-w-xl text-[14px] text-[#a1a1a6]">
            Factory-sealed audio, optical, computer, and home hardware dispatched
            across Pakistan in 2–5 business days from Clifton, Karachi
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-8">
        {/* Controls bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-[#171717]/[0.12] px-4 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#e05a2b]/60 lg:hidden"
            >
              <SlidersHorizontal
                className="h-4 w-4 text-[#737373]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>Filters</span>
              {activeChips.length > 0 && (
                <span className="font-mono text-[11px] text-[#737373]">
                  ({activeChips.length})
                </span>
              )}
            </button>

            <p className="text-[13px] text-[#525252] tabular-nums" aria-live="polite">
              Showing{" "}
              <span className="font-mono font-medium text-[#171717]">
                {filteredProducts.length}
              </span>{" "}
              of <span className="font-mono">{PRODUCTS.length}</span> items
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Grid vs Spec List View Toggle */}
            <div
              role="group"
              aria-label="Catalog view layout"
              className="hidden sm:inline-flex items-center rounded-full border border-[#171717]/[0.12] bg-[#fafafa] p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                aria-label="Grid view"
                onClick={() => setViewMode("grid")}
                className={`flex h-7 w-8 items-center justify-center rounded-full transition-colors duration-150 ease-unslop ${
                  viewMode === "grid"
                    ? "bg-white text-[#171717] shadow-subtle"
                    : "text-[#737373] hover:text-[#171717]"
                }`}
              >
                <LayoutGrid className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "list"}
                aria-label="Compact specification list view"
                onClick={() => setViewMode("list")}
                className={`flex h-7 w-8 items-center justify-center rounded-full transition-colors duration-150 ease-unslop ${
                  viewMode === "list"
                    ? "bg-white text-[#171717] shadow-subtle"
                    : "text-[#737373] hover:text-[#171717]"
                }`}
              >
                <List className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-[13px] text-[#737373]">
                Sort
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-9 rounded-full border border-[#171717]/[0.12] bg-white px-4 text-[13px] font-medium text-[#171717] focus:border-[#e05a2b] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
                <option value="top-rated">Highest rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips Bar */}
        {activeChips.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onClear}
                aria-label={`Remove filter ${chip.label}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#171717]/[0.12] bg-[#fafafa] px-3 text-[12px] text-[#171717] transition-colors duration-150 ease-unslop hover:border-[#e05a2b]/60 hover:bg-[#f4f4f5]"
              >
                <span className="whitespace-nowrap">{chip.label}</span>
                <X className="h-3.5 w-3.5 text-[#c2410c]" strokeWidth={1.5} aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-2 py-1 text-[12px] text-[#737373] underline underline-offset-4 hover:text-[#c2410c]"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside aria-label="Catalog filters" className="hidden lg:block lg:col-span-3">
            {FilterPanel}
          </aside>

          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#171717]/[0.08] bg-[#fafafa] px-6 py-20 text-center">
                <h3 className="text-[18px] font-medium text-[#171717]">
                  No matching items in stock
                </h3>
                <p className="mt-1 max-w-md text-[14px] text-[#525252]">
                  Raise the price ceiling, clear search terms, or switch
                  departments
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-6 h-10 rounded-full bg-[#171717] px-6 text-[14px] font-medium text-white transition-colors duration-150 ease-unslop hover:bg-[#e05a2b]"
                >
                  Clear filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              /* Spec-dense comparison list view */
              <div className="divide-y divide-[#171717]/[0.08] overflow-hidden rounded-2xl border border-[#171717]/[0.08]">
                {filteredProducts.map((product) => {
                  const isOnSale = Boolean(
                    product.oldPrice && product.oldPrice > product.price
                  );
                  return (
                    <div
                      key={product.id}
                      className="flex flex-col gap-4 bg-white p-4 transition-colors duration-150 ease-unslop hover:bg-[#fafafa] sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <Link
                          href={`/product/${product.slug}`}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#171717]/[0.08] bg-[#f4f4f5]"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-[#737373] tabular-nums">
                            {product.sku} · {product.brand} · {product.warranty}
                          </p>
                          <Link
                            href={`/product/${product.slug}`}
                            className="mt-0.5 block truncate text-[15px] font-medium text-[#171717] hover:text-[#c2410c]"
                          >
                            {product.title}
                          </Link>
                          <p className="mt-1 line-clamp-2 text-[13px] text-[#525252]">
                            {product.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <div className="flex items-baseline gap-2 font-mono tabular-nums">
                          <span className="text-[16px] font-medium text-[#171717]">
                            {formatMoney(product.price, currency)}
                          </span>
                          {isOnSale && product.oldPrice && (
                            <span className="text-[12px] text-[#737373] line-through">
                              {formatMoney(product.oldPrice, currency)}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openQuickView(product)}
                            className="h-8 rounded-full border border-[#171717]/[0.12] bg-white px-3.5 text-[12px] font-medium text-[#171717] hover:bg-[#f4f4f5]"
                          >
                            Quick view
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              product.hasOptions
                                ? router.push(`/product/${product.slug}`)
                                : addToCart(product, 1)
                            }
                            className="inline-flex h-8 items-center gap-1 rounded-full bg-[#171717] px-3.5 text-[12px] font-medium text-white transition-colors hover:bg-[#e05a2b]"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            <span>{product.hasOptions ? "Options" : "Add"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer with full focus trap */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filters-title"
            tabIndex={-1}
            className="relative z-10 h-full w-[280px] max-w-[85vw] overflow-y-auto bg-white p-6 shadow-floating outline-none"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#171717]/[0.08] pb-4">
              <h2 id="mobile-filters-title" className="text-[15px] font-medium text-[#171717]">
                Filters
              </h2>
              <button
                ref={mobileCloseBtnRef}
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#525252] hover:bg-[#f4f4f5]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-6 py-24 text-center text-[14px] text-[#737373]">
          Loading catalog
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
