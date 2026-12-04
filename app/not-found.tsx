import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-6 py-20 text-center">
      <p className="font-mono text-[12px] text-[#737373]">404 · Not found</p>
      <h1 className="mt-2 text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] text-[#171717]">
        This page or SKU is unavailable
      </h1>
      <p className="mt-2 max-w-md text-[14px] text-[#525252]">
        The URL may have changed or the model is no longer in current stock
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-[8px] bg-[#171717] px-5 text-[14px] font-medium text-white hover:bg-[#262626]"
        >
          Home
        </Link>
        <Link
          href="/shop"
          className="inline-flex h-10 items-center rounded-[8px] border border-[#171717]/[0.12] px-5 text-[14px] font-medium text-[#171717] hover:bg-[#f4f4f5]"
        >
          Browse catalog
        </Link>
      </div>
    </div>
  );
}
