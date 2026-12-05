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
      className={`fixed right-5 z-30 inline-flex h-11 items-center gap-2 rounded-full border border-[#ededed]/[0.14] bg-[#0F0F10] px-4 text-[13px] font-medium text-[#EDEDED] shadow-floating transition-[background-color,border-color,transform] duration-150 ease-unslop hover:border-[#F97316] hover:bg-[#19191B] active:scale-[0.98] focus-visible:outline-[#F97316] ${
        isPdp ? "bottom-20 sm:bottom-6" : "bottom-5 sm:bottom-6"
      }`}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-[#F97316]" />
      </span>
      <MessageCircle className="h-4 w-4 text-[#EDEDED]" strokeWidth={1.5} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Desk</span>
    </a>
  );
}
