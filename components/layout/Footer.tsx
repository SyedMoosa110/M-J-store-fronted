"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Check,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppOrderUrl } from "@/data/siteConfig";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0F0F10] text-[#A1A1A6] border-t border-[#EDEDED]/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-10 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-lg">
            <h3 className="text-[24px] sm:text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#EDEDED]">
              Restock notices and new hardware arrivals
            </h3>
            <p className="mt-2 text-[14px] leading-5 text-[#A1A1A6]">
              Sent only when sealed retail stock lands in our Karachi warehouse.
            </p>
          </div>

          <div className="w-full max-w-md">
            {subscribed ? (
              <div className="flex h-11 items-center gap-2.5 rounded-[10px] border border-[#4CC38A]/30 bg-[#19191B] px-4 text-[13px] text-[#4CC38A]">
                <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>Saved — you will receive Karachi warehouse updates</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center gap-2 rounded-[10px] border border-[#EDEDED]/[0.10] bg-[#19191B] p-1.5 pl-3.5"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for restock notices
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="h-8 flex-1 bg-transparent text-[14px] text-[#EDEDED] placeholder:text-[#85858B] focus:outline-none focus-visible:outline-[#EDEDED]"
                />
                <button
                  type="submit"
                  className="h-8 shrink-0 rounded-[6px] bg-[#EDEDED] px-4 text-[13px] font-medium text-[#0F0F10] transition-[background-color,transform] duration-150 ease-unslop hover:bg-white active:scale-[0.98] focus-visible:outline-[#EDEDED]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="my-12 h-px w-full bg-[#EDEDED]/[0.08]" />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#EDEDED]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[#EDEDED]/[0.14] bg-[#19191B] font-mono text-[11px] font-medium text-[#EDEDED]">
                MJ
              </span>
              <span className="text-[17px] font-medium leading-none tracking-tight text-[#EDEDED]">
                M&amp;J Store
              </span>
            </Link>
            <p className="text-[13px] leading-5 text-[#A1A1A6]">
              Factory-sealed audio gear, cameras, Apple &amp; Windows workstations,
              and kitchen hardware with official warranty coverage.
            </p>
            <div className="space-y-2 pt-1 text-[13px] text-[#A1A1A6]">
              <p className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#85858B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2 font-mono text-[12px] tabular-nums">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#85858B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>
                  {SITE_CONFIG.phoneDisplay} · {SITE_CONFIG.operatingHours}
                </span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-[13px] font-medium text-[#EDEDED]">
              Information
            </h4>
            <ul className="mt-4 space-y-2 text-[14px]">
              <li>
                <Link
                  href="/contact#showroom"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  About M&amp;J Store
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  Order tracking
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#shipping"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  2–5 day delivery policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#warranty"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  Warranty verification
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#returns"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  7-day DOA replacement
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-medium text-[#EDEDED]">Store</h4>
            <ul className="mt-4 space-y-2 text-[14px]">
              <li>
                <Link
                  href="/shop"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  Full catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  Account &amp; orders
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  Saved items
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  Checkout
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                >
                  Support desk
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-medium text-[#EDEDED]">
              Categories
            </h4>
            <ul className="mt-4 space-y-2 text-[14px]">
              {[
                "Home Appliances",
                "PC & Laptop",
                "Kitchen Appliances",
                "Phone & Tablet",
                "Accessories",
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(cat)}`}
                    className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-medium text-[#EDEDED]">
              Dispatch &amp; payment
            </h4>
            <p className="mt-4 text-[13px] leading-5 text-[#A1A1A6]">
              {SITE_CONFIG.cutoffNote} ·{" "}
              <a
                href={getWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EDEDED] underline underline-offset-4 hover:text-[#E05A2B]"
              >
                Order on WhatsApp
              </a>
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] text-[#A1A1A6]">
              {["COD", "Visa", "Mastercard", "Safepay", "Raast"].map((m) => (
                <span
                  key={m}
                  className="rounded-[6px] border border-[#EDEDED]/[0.08] bg-[#19191B] px-2.5 py-1"
                >
                  {m}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2">
              {[
                { label: "Instagram", icon: Instagram, href: "https://instagram.com/mjstore.pk" },
                { label: "X", icon: Twitter, href: "https://x.com/mjstorepk" },
                { label: "YouTube", icon: Youtube, href: "https://youtube.com/@mjstorepk" },
                { label: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/mjstorepk" },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#EDEDED]/[0.08] bg-[#19191B] text-[#85858B] transition-colors duration-150 ease-unslop hover:border-[#EDEDED]/[0.24] hover:text-[#EDEDED]"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EDEDED]/[0.08] bg-[#0F0F10]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 pt-5 pb-20 text-[12px] text-[#85858B] sm:flex-row sm:py-5 sm:pr-64 lg:px-8 lg:pr-72">
          <p className="tabular-nums">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-[#EDEDED]">M&amp;J Store</span> ·
            Clifton, Karachi ·{" "}
            <bdi dir="rtl" lang="ur" className="font-urdu text-[12px] text-[#A1A1A6]">
              کراچی، پاکستان
            </bdi>
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/contact#privacy"
              className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
            >
              Privacy
            </Link>
            <Link
              href="/contact#terms"
              className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
            >
              Terms
            </Link>
            <Link
              href="/contact#returns"
              className="transition-colors duration-150 ease-unslop hover:text-[#EDEDED]"
            >
              Warranty &amp; returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
