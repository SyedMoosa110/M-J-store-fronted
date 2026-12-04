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
      <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-8">
        <p className="flex items-center gap-2 truncate text-[#A1A1A6] tabular-nums">
          <span
            className="hidden sm:inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#E05A2B]"
            aria-hidden="true"
          />
          <span className="truncate sm:hidden">
            Free COD{" "}
            <span className="font-mono font-medium text-[#EDEDED]">
              {currency === "PKR" ? "Rs 69.5k+" : "$250+"}
            </span>
          </span>
          <span className="hidden truncate sm:inline">
            Free Shipping{" "}
            <bdi
              dir="rtl"
              lang="ur"
              className="hidden md:inline font-urdu text-[12px] text-[#EDEDED] mx-1"
            >
              مفت ڈیلیوری
            </bdi>
            over{" "}
            <span className="font-mono font-medium text-[#EDEDED]">
              {currency === "PKR" ? "Rs 69,500" : "$250"}
            </span>
            <span className="hidden lg:inline text-[#85858B]">
              {" "}
              · 2–5 day nationwide COD from Karachi
            </span>
          </span>
        </p>

        <div className="flex shrink-0 items-center gap-4">
          <Link
            href="/track-order"
            className="hidden sm:inline-block rounded-full px-2 py-0.5 text-[#A1A1A6] transition-colors duration-150 ease-unslop hover:text-[#EDEDED] focus-visible:outline-[#EDEDED]"
          >
            Track order
          </Link>

          <span
            className="hidden sm:inline-block h-3 w-px bg-[#EDEDED]/[0.08]"
            aria-hidden="true"
          />

          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center rounded-full border border-[#EDEDED]/[0.10] bg-[#19191B] p-0.5 font-mono text-[11px] tabular-nums"
          >
            {(["PKR", "USD"] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={currency === code}
                onClick={() => setCurrency(code)}
                className={`rounded-full px-2.5 py-0.5 font-medium transition-colors duration-150 ease-unslop focus-visible:outline-[#EDEDED] ${
                  currency === code
                    ? "bg-[#EDEDED] text-[#0F0F10]"
                    : "text-[#85858B] hover:text-[#EDEDED]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <span className="h-3 w-px bg-[#EDEDED]/[0.08]" aria-hidden="true" />

          <button
            type="button"
            onClick={cycleLanguage}
            aria-label={`Switch display language (current: ${language})`}
            className="inline-flex items-center gap-1.5 rounded-full px-1.5 py-0.5 text-[#A1A1A6] transition-colors duration-150 ease-unslop hover:text-[#EDEDED] focus-visible:outline-[#EDEDED]"
          >
            <Globe
              className="h-3.5 w-3.5 text-[#85858B]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{language}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
