import React from "react";
import { ShieldCheck, Truck, RefreshCw, Banknote } from "lucide-react";

const VALUE_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Serial-verified stock",
    description: "Factory-sealed retail boxes with GST invoice",
  },
  {
    icon: Truck,
    title: "2–5 day courier",
    description: "Same-day Karachi handover before 17:00 PKT",
  },
  {
    icon: RefreshCw,
    title: "7-day DOA cover",
    description: "Showroom replacement on verified hardware faults",
  },
  {
    icon: Banknote,
    title: "Cash on Delivery",
    description: "Inspect outer tamper seal before paying in PKR",
  },
];

export default function ValuePropsStrip() {
  return (
    <section className="bg-[#141415] text-[#EDEDED] border-b border-[#EDEDED]/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 py-7 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#EDEDED]/[0.08]">
          {VALUE_ITEMS.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className={`flex items-start gap-3.5 ${
                index > 0 ? "lg:pl-8" : ""
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#EDEDED]/[0.08] bg-[#19191B] text-[#85858B]">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[14px] font-medium leading-5 text-[#EDEDED]">
                  {title}
                </h3>
                <p className="mt-0.5 text-[13px] leading-5 text-[#A1A1A6]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
