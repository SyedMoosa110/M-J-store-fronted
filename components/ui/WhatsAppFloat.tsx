"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getWhatsAppOrderUrl } from "@/data/siteConfig";
import { useStore } from "@/store/useStore";

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const { isCartOpen, isSearchOpen, quickViewProduct } = useStore();
  const [scrolledPastHero, setScrolledPastHero] = useState(pathname !== "/");

  useEffect(() => {
    if (pathname !== "/") {
      setScrolledPastHero(true);
      return;
    }
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (
    isCartOpen ||
    isSearchOpen ||
    quickViewProduct ||
    pathname === "/checkout" ||
    !scrolledPastHero
  ) {
    return null;
  }

  const isPdp = pathname.startsWith("/product/");

  return (
    <a
      href={getWhatsAppOrderUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order via WhatsApp (Karachi desk)"
      className={`fixed right-5 z-30 inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#EDEDED]/[0.12] bg-[#141415] px-3.5 text-[13px] font-medium text-[#EDEDED] shadow-floating transition-[background-color,border-color,transform] duration-150 ease-unslop hover:border-[#EDEDED]/[0.24] hover:bg-[#19191B] active:scale-[0.98] focus-visible:outline-[#E05A2B] ${
        isPdp ? "bottom-20 sm:bottom-6" : "bottom-5 sm:bottom-6"
      }`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E05A2B]" aria-hidden="true" />
      <MessageCircle className="h-4 w-4 text-[#A1A1A6]" strokeWidth={1.5} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp desk</span>
    </a>
  );
}
