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
    <header className="sticky top-0 z-40 w-full bg-[#141415]/95 backdrop-blur-md border-b border-[#ededed]/[0.08]">
      {/* Accessible contextual status announcement for screen readers */}
      <span className="sr-only" role="status" aria-atomic="true">
        {mounted
          ? `${cartCount} ${cartCount === 1 ? "item" : "items"} in bag`
          : ""}
      </span>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 lg:px-8">
        {/* Left: Mobile toggle + Flat wordmark */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-[8px] text-[#a1a1a6] transition-colors duration-150 ease-unslop hover:bg-[#232325] hover:text-[#ededed] focus-visible:outline-[#ededed]"
          >
            {mobileMenuOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[6px] text-[#ededed] focus-visible:outline-[#ededed]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[#ededed]/[0.14] bg-[#19191b] font-mono text-[11px] font-medium tracking-normal text-[#ededed]">
              MJ
            </span>
            <span className="whitespace-nowrap text-[16px] sm:text-[17px] font-semibold leading-none tracking-tight text-[#ededed]">
              M&amp;J Store
            </span>
          </Link>
        </div>

        {/* Center: Primary navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8 text-[14px]">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`rounded-[6px] px-1 py-1 transition-colors duration-150 ease-unslop focus-visible:outline-[#ededed] ${
              pathname === "/"
                ? "font-medium text-[#ededed]"
                : "text-[#a1a1a6] hover:text-[#ededed]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/shop"
            aria-current={pathname === "/shop" ? "page" : undefined}
            className={`rounded-[6px] px-1 py-1 transition-colors duration-150 ease-unslop focus-visible:outline-[#ededed] ${
              pathname === "/shop"
                ? "font-medium text-[#ededed]"
                : "text-[#a1a1a6] hover:text-[#ededed]"
            }`}
          >
            Shop
          </Link>
          <Link
            href="/product/sony-wh-1000xm5-wireless-headphones"
            aria-current={pathname.startsWith("/product") ? "page" : undefined}
            className={`rounded-[6px] px-1 py-1 transition-colors duration-150 ease-unslop focus-visible:outline-[#ededed] ${
              pathname.startsWith("/product")
                ? "font-medium text-[#ededed]"
                : "text-[#a1a1a6] hover:text-[#ededed]"
            }`}
          >
            Products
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
            className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[#ededed]/[0.08] bg-[#232325] px-3 text-[#ededed] shadow-darkInset transition-colors duration-150 ease-unslop hover:bg-[#2b2b2e] active:scale-[0.98] focus-visible:outline-[#ededed]"
          >
            <ShoppingBag
              className="h-[18px] w-[18px] text-[#a1a1a6]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] font-medium tabular-nums">
              {cartCount}
            </span>
            {cartCount > 0 && (
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#e05a2b]"
                aria-hidden="true"
              />
            )}
          </button>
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
