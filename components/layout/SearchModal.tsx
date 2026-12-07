"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore, formatMoney } from "@/store/useStore";
import { useFocusTrap } from "@/hooks/useFocusTrap";

const QUICK_TERMS = [
  "Sony",
  "Quest 3S",
  "MacBook",
  "Watch Ultra",
  "Keychron",
  "Aqara",
];

export default function SearchModal() {
  const router = useRouter();
  const { isSearchOpen, closeSearch, currency } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(isSearchOpen, closeSearch, dialogRef, inputRef);

  useEffect(() => {
    if (!isSearchOpen) {
      setQuery("");
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.subTag.toLowerCase().includes(trimmed) ||
          p.brand.toLowerCase().includes(trimmed) ||
          p.sku.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : PRODUCTS.slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    router.push(`/shop${trimmed ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-16 sm:pt-24">
      <div className="fixed inset-0" onClick={closeSearch} aria-hidden="true" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-label"
        tabIndex={-1}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[16px] border border-[#171717]/[0.08] bg-white shadow-floating outline-none"
      >
        <h2 id="search-modal-label" className="sr-only">
          Search hardware catalog
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex h-14 items-center border-b border-[#171717]/[0.08] px-5"
        >
          <Search
            className="h-[18px] w-[18px] shrink-0 text-[#737373]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <label htmlFor="global-search-input" className="sr-only">
            Search products or SKU
          </label>
          <input
            id="global-search-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or SKU"
            className="mx-3 flex-1 bg-transparent text-[15px] text-[#171717] placeholder:text-[#737373] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="mr-2 rounded-[6px] px-2 py-1 text-[12px] text-[#525252] hover:bg-[#f4f4f5]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="flex h-9 w-9 items-center justify-center rounded-[8px] text-[#525252] transition-colors duration-150 ease-unslop hover:bg-[#f4f4f5] hover:text-[#171717]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </form>

        <div className="border-b border-[#171717]/[0.08] bg-[#fafafa] px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] text-[#737373]">Quick search</span>
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                aria-pressed={query.toLowerCase() === term.toLowerCase()}
                onClick={() => {
                  setQuery(term);
                  inputRef.current?.focus();
                }}
                className={`rounded-[6px] border px-2.5 py-1 text-[12px] transition-colors duration-150 ease-unslop ${
                  query.toLowerCase() === term.toLowerCase()
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-[#171717]/[0.08] bg-white text-[#525252] hover:border-[#171717]/[0.20] hover:text-[#171717]"
                }`}
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-5">
          <p className="mb-3 text-[12px] text-[#737373]" aria-live="polite">
            {trimmed
              ? `Matching items (${results.length})`
              : "In-stock hardware"}
          </p>

          {results.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-[14px] font-medium text-[#171717]">
                No items matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[13px] text-[#737373]">
                Search by brand, category, or SKU code such as MJ-002
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-3 rounded-[10px] border border-[#171717]/[0.08] p-2 transition-colors duration-150 ease-unslop hover:bg-[#f4f4f5]"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[6px] bg-[#f4f4f5] p-1">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] text-[#737373] tabular-nums">
                      {product.sku} · {product.brand}
                    </p>
                    <p className="truncate text-[14px] font-medium text-[#171717]">
                      {product.title}
                    </p>
                    <p className="font-mono text-[13px] text-[#525252] tabular-nums">
                      {formatMoney(product.price, currency)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#171717]/[0.08] bg-[#fafafa] px-5 py-3">
          <div className="flex items-center gap-2 text-[12px] text-[#737373]">
            <kbd className="rounded-[4px] border border-[#171717]/[0.12] bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#525252]">
              Enter
            </kbd>
            <span>to view full catalog</span>
            <kbd className="ml-2 rounded-[4px] border border-[#171717]/[0.12] bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#525252]">
              Esc
            </kbd>
            <span>to close</span>
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1 text-[13px] font-medium text-[#171717] transition-colors duration-150 ease-unslop hover:bg-[#ececee]"
          >
            <span>Browse all</span>
            <ArrowRight className="h-4 w-4 text-[#737373]" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
