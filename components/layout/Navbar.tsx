"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useStore } from "@/store/useStore";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { cart, wishlist, openCart, openSearch } = useStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setPagesDropdownOpen(false);
  }, [pathname]);

  // Global Cmd/Ctrl + K search shortcut & Escape handler for dropdown
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape") {
        setPagesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setPagesDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [openSearch]);

  const cartCount = mounted
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;
  const wishlistCount = mounted ? wishlist.length : 0;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070A10]/95 backdrop-blur-md border-b border-white/[0.08]">
      {/* Accessible contextual status announcement for screen readers */}
      <span className="sr-only" role="status" aria-atomic="true">
        {mounted
          ? `${cartCount} ${cartCount === 1 ? "item" : "items"} in bag`
          : ""}
      </span>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 lg:px-8">
        {/* Left: Mobile toggle + Orange Brand Icon + Dual-line Wordmark */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-[8px] text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:bg-white/[0.08] hover:text-white focus-visible:outline-[#F97316]"
          >
            {mobileMenuOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[6px] text-white focus-visible:outline-[#F97316]"
          >
            <span className="relative flex h-9 w-7 shrink-0 items-center justify-center rounded-[7px] border-2 border-[#F97316] bg-[#F97316]/10 text-[#F97316]">
              <span className="absolute top-1 h-0.5 w-2 rounded-full bg-[#F97316]/80" aria-hidden="true" />
              <span className="mt-1 font-mono text-[9px] font-bold tracking-tighter text-[#F97316]">
                MJ
              </span>
            </span>
            <span className="flex flex-col">
              <span className="whitespace-nowrap text-[17px] sm:text-[19px] font-bold leading-none tracking-tight text-white">
                M&amp;J Store
              </span>
              <span className="hidden sm:inline-block mt-1 font-mono text-[9px] tracking-[0.16em] uppercase text-[#94A3B8]">
                Tech &amp; Accessories
              </span>
            </span>
          </Link>
        </div>

        {/* Center: Primary navigation with active orange underline */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8 text-[14px]">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`relative py-2 transition-colors duration-150 ease-unslop focus-visible:outline-[#F97316] ${
              pathname === "/"
                ? "font-semibold text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-[#F97316]"
                : "text-[#CBD5E1] hover:text-white"
            }`}
          >
            Home
          </Link>
          <Link
            href="/shop"
            aria-current={pathname === "/shop" ? "page" : undefined}
            className={`relative py-2 transition-colors duration-150 ease-unslop focus-visible:outline-[#F97316] ${
              pathname === "/shop"
                ? "font-semibold text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-[#F97316]"
                : "text-[#CBD5E1] hover:text-white"
            }`}
          >
            Shop
          </Link>
          <Link
            href="/shop?sort=recommended"
            aria-current={pathname === "/shop" ? undefined : undefined}
            className="rounded-[6px] px-1 py-1 text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:text-[#ededed] focus-visible:outline-[#ededed]"
          >
            Featured
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setPagesDropdownOpen(true)}
            onMouseLeave={() => setPagesDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={pagesDropdownOpen}
              aria-haspopup="menu"
              onClick={() => setPagesDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-[6px] px-1 py-2 text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:text-[#ededed] focus-visible:outline-[#ededed]"
            >
              <span>Pages</span>
              <ChevronDown
                className={`h-4 w-4 text-[#85858b] transition-transform duration-150 ease-unslop ${
                  pagesDropdownOpen ? "rotate-180 text-[#ededed]" : ""
                }`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

            {pagesDropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full w-52 pt-1"
              >
                <div className="rounded-[12px] border border-[#ededed]/[0.08] bg-[#19191b] p-1 shadow-floating">
                  {[
                    { href: "/shop", label: "All categories" },
                    { href: "/wishlist", label: "Saved items" },
                    { href: "/checkout", label: "Checkout" },
                    { href: "/track-order", label: "Track order" },
                    { href: "/account", label: "Account" },
                  ].map((item) => (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="flex h-9 items-center rounded-[8px] px-3 text-[14px] text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:bg-[#232325] hover:text-[#ededed] focus-visible:outline-[#ededed]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`rounded-[6px] px-1 py-1 transition-colors duration-150 ease-unslop focus-visible:outline-[#ededed] ${
              pathname === "/contact"
                ? "font-medium text-[#ededed]"
                : "text-[#a1a1a6] hover:text-[#ededed]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right: Search (with Cmd+K shortcut), Account, Saved, Bag */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search hardware catalog (Ctrl+K)"
            className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-transparent px-2.5 text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:border-[#ededed]/[0.08] hover:bg-[#232325] hover:text-[#ededed] focus-visible:outline-[#ededed]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            <kbd className="hidden md:inline-flex items-center rounded-[4px] border border-[#ededed]/[0.10] bg-[#19191b] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[#85858b]">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/account"
            aria-label="Account and order history"
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-[8px] text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:bg-[#232325] hover:text-[#ededed] focus-visible:outline-[#ededed]"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <Link
            href="/wishlist"
            aria-label={`Saved items (${wishlistCount})`}
            className="inline-flex h-9 items-center gap-1.5 rounded-[8px] px-2.5 text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:bg-[#232325] hover:text-[#ededed] focus-visible:outline-[#ededed]"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="font-mono text-[12px] text-[#ededed] tabular-nums">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag, ${cartCount} ${
              cartCount === 1 ? "item" : "items"
            }`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#CBD5E1] transition-colors duration-150 ease-unslop hover:bg-white/[0.08] hover:text-white active:scale-[0.98] focus-visible:outline-[#F97316]"
          >
            <ShoppingBag
              className="h-[19px] w-[19px]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F97316] px-1 font-mono text-[10px] font-bold leading-none text-white tabular-nums">
              {cartCount}
            </span>
          </button>

          <Link
            href="/shop"
            className="hidden md:inline-flex h-9 items-center justify-center rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 text-[13px] font-semibold text-white shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition-[transform,filter] duration-150 hover:brightness-110 active:scale-[0.98]"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Mobile navigation list (44px touch target rows on mobile) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#ededed]/[0.08] bg-[#141415] px-6 py-4"
        >
          <div className="flex flex-col gap-1 text-[14px]">
            {[
              { href: "/", label: "Home" },
              { href: "/shop", label: "Shop all hardware" },
              {
                href: "/product/sony-wh-1000xm5-wireless-headphones",
                label: "Sony WH-1000XM5",
              },
              {
                href: "/wishlist",
                label: `Saved items (${wishlistCount})`,
              },
              { href: "/track-order", label: "Track order" },
              { href: "/account", label: "Account" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex h-11 items-center rounded-[8px] px-3 text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:bg-[#232325] hover:text-[#ededed] focus-visible:outline-[#ededed]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
