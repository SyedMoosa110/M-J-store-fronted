"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import ScrollVelocity from "@/components/react-bits/ScrollVelocity";

const TICKER_LINE =
  "Clifton Block 4 Showroom, Karachi · Same-Day Local Courier · Nationwide 2–5 Day COD · Serial-Verified Retail Units";

export default function MarqueeTicker() {
  const [manualPaused, setManualPaused] = useState(false);

  return (
    <section
      aria-label="Store fulfillment guarantees"
      className="relative overflow-hidden bg-[#0F0F10] py-4 text-[#EDEDED] border-y border-[#EDEDED]/[0.08]"
    >
      <div className="pr-14">
        <ScrollVelocity
          texts={[TICKER_LINE]}
          velocity={manualPaused ? 0 : 42}
          numCopies={4}
          pauseOnHover
          fadeEdges
          gap={32}
          fontSize={13}
          fontWeight={500}
          color="#EDEDED"
          scrollerClassName="!font-mono !tracking-normal !drop-shadow-none !leading-none"
        />
      </div>

      <button
        type="button"
        onClick={() => setManualPaused((p) => !p)}
        aria-pressed={manualPaused}
        aria-label={
          manualPaused
            ? "Resume fulfillment ticker"
            : "Pause fulfillment ticker"
        }
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#EDEDED]/[0.14] bg-[#19191B] text-[#A1A1A6] transition-colors duration-150 ease-unslop hover:border-[#E05A2B] hover:text-[#EDEDED] focus-visible:outline-[#EDEDED]"
      >
        {manualPaused ? (
          <Play className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        )}
      </button>
    </section>
  );
}
