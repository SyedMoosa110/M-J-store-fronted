import React from "react";
import { Truck, Banknote, ShieldCheck } from "lucide-react";

const VALUE_ITEMS = [
  {
    icon: Truck,
    title: "2–5 day delivery nationwide",
    urdu: "مفت ڈیلیوری",
    description:
      "Same-day Karachi rider handover before 17:00 PKT; free insured delivery across Pakistan over Rs 69,500",
  },
  {
    icon: Banknote,
    title: "Cash on Delivery & Raast",
    urdu: "ادائیگی موقع پر",
    description:
      "Inspect the outer tamper seal at your doorstep and pay in PKR, or pay online via Visa, Mastercard, or Raast",
  },
  {
    icon: ShieldCheck,
    title: "Verified serial warranty",
    urdu: "اصل وارنٹی",
    description:
      "Every unit ships from Clifton, Karachi with its manufacturer serial number stamped on your warranty invoice",
  },
];

export default function ValuePropsStrip() {
  return (
    <section className="bg-white border-b border-[#171717]/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:divide-x md:divide-[#171717]/[0.08]">
          {VALUE_ITEMS.map(({ icon: Icon, title, urdu, description }, index) => (
            <div
              key={title}
              className={`flex items-start gap-4 ${
                index > 0 ? "md:pl-8" : ""
              }`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#171717]/[0.08] bg-[#F4F4F5] text-[#171717]">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="text-[15px] font-semibold leading-5 text-[#171717]">
                    {title}
                  </h3>
                  <bdi
                    dir="rtl"
                    lang="ur"
                    className="font-urdu text-[13px] text-[#C2410C]"
                  >
                    {urdu}
                  </bdi>
                </div>
                <p className="mt-1 text-[13px] leading-5 text-[#525252]">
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
