"use client";

import React from "react";
import Link from "next/link";
import { Truck, Globe } from "lucide-react";
import { useStore, CurrencyCode } from "@/store/useStore";

const LANGUAGES = ["English", "اردو", "العربية"];

export default function TopUtilityBar() {
  const { currency, setCurrency, language, setLanguage } = useStore();

  const cycleLanguage = () => {
    const idx = LANGUAGES.indexOf(language);
    const next = LANGUAGES[(idx + 1) % LANGUAGES.length];
    setLanguage(next);
  };

  return (
    <div className="bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EA580C] text-white text-[12px] leading-4">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-8">
        <p className="flex items-center gap-2 truncate font-medium text-white tabular-nums">
          <Truck className="h-3.5 w-3.5 shrink-0 text-white" strokeWidth={1.75} aria-hidden="true" />
          <span className="truncate sm:hidden">
            Free Shipping Across Pakistan · Fast COD
          </span>
          <span className="hidden truncate sm:inline">
            Free Shipping Across Pakistan{" "}
            <span className="mx-2 opacity-60">|</span>
            <span>
              Order Today, Get Fast Dispatch ({currency === "PKR" ? "Free over Rs 70,000" : "Free over $250"})
            </span>
          </span>
        </p>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/track-order"
            className="hidden md:inline-block rounded-full px-2 py-0.5 font-medium text-white/95 transition-colors hover:text-white focus-visible:outline-white"
          >
            Track Order
          </Link>

          <span
            className="hidden md:inline-block h-3 w-px bg-white/30"
            aria-hidden="true"
          />

          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center rounded-full bg-black/25 p-0.5 font-mono text-[11px] tabular-nums"
          >
            {(["PKR", "USD"] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={currency === code}
                onClick={() => setCurrency(code)}
                className={`rounded-full px-2.5 py-0.5 font-semibold transition-colors duration-150 focus-visible:outline-white ${
                  currency === code
                    ? "bg-white text-[#C2410C]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={cycleLanguage}
            aria-label={`Switch display language (current: ${language})`}
            className="hidden sm:inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-medium text-white/95 transition-colors hover:text-white focus-visible:outline-white"
          >
            <Globe className="h-3.5 w-3.5 text-white/90" strokeWidth={1.75} aria-hidden="true" />
            <span>{language}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
