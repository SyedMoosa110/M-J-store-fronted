"use client";

import React from "react";
import { ShieldCheck, Truck, RefreshCw, Lock } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const VALUE_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description: "Top Brands & Sealed Units",
  },
  {
    icon: Truck,
    title: "Fast & Free Shipping",
    description: "All Over Pakistan (2–5 Days)",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "7-Day DOA Replacement",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "100% Safe COD & Checkout",
  },
];

export default function ValuePropsStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#0B0F17] text-white border-t border-white/[0.08] border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 py-7 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.10]">
          {VALUE_ITEMS.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className={`flex items-center gap-4 ${
                index > 0 ? "lg:pl-8" : ""
              }`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[15px] font-bold leading-5 text-white">
                  {title}
                </h3>
                <p className="mt-1 text-[12px] leading-4 text-[#94A3B8]">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
