"use client";

import React from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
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
    <div className="bg-[#0F0F10] border-b border-[#EDEDED]/[0.08] text-[#A1A1A6] text-[12px] leading-4">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-8">
        <p className="flex items-center gap-2 truncate tabular-nums">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E05A2B]"
            aria-hidden="true"
          />
          <span className="truncate sm:hidden">
            Free COD over {currency === "PKR" ? "Rs 70,000" : "$250"}
          </span>
          <span className="hidden truncate sm:inline">
            Free insured courier across Pakistan over{" "}
            <span className="font-mono font-medium text-[#EDEDED]">
              {currency === "PKR" ? "Rs 70,000" : "$250"}
            </span>
            <span className="hidden lg:inline text-[#85858B]">
              {" "}
              · Dispatched in 24h from Clifton, Karachi
            </span>
          </span>
        </p>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/track-order"
            className="hidden md:inline-block rounded-[6px] px-2 py-0.5 text-[#A1A1A6] transition-colors duration-150 ease-unslop hover:text-[#EDEDED] focus-visible:outline-[#EDEDED]"
          >
            Track order
          </Link>

          <span
            className="hidden md:inline-block h-3 w-px bg-[#EDEDED]/[0.08]"
            aria-hidden="true"
          />

          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center rounded-[6px] border border-[#EDEDED]/[0.08] bg-[#19191B] p-0.5 font-mono text-[11px] tabular-nums"
          >
            {(["PKR", "USD"] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={currency === code}
                onClick={() => setCurrency(code)}
                className={`rounded-[4px] px-2 py-0.5 font-medium transition-colors duration-150 ease-unslop focus-visible:outline-[#EDEDED] ${
                  currency === code
                    ? "bg-[#EDEDED] text-[#0F0F10]"
                    : "text-[#85858B] hover:text-[#EDEDED]"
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
            className="hidden sm:inline-flex items-center gap-1.5 rounded-[6px] px-1.5 py-0.5 text-[#A1A1A6] transition-colors duration-150 ease-unslop hover:text-[#EDEDED] focus-visible:outline-[#EDEDED]"
          >
            <Globe className="h-3.5 w-3.5 text-[#85858B]" strokeWidth={1.5} aria-hidden="true" />
            <span>{language}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
