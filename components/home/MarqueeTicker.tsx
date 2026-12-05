import React from "react";

const SPECIFICATIONS_STRIP = [
  { label: "Showroom", value: "Showroom 14, Clifton Block 4, Karachi" },
  { label: "Dispatch", value: "Same-day Karachi · 2–5d nationwide COD" },
  { label: "Invoice", value: "Manufacturer serial printed on GST bill" },
  { label: "Support", value: "+92 300 842 9910 · Mon–Sat 11:00–21:00" },
];

export default function MarqueeTicker() {
  return (
    <section
      aria-label="Showroom and dispatch details"
      className="bg-[#0F0F10] py-6 text-[#EDEDED] border-y border-[#EDEDED]/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#EDEDED]/[0.08]">
          {SPECIFICATIONS_STRIP.map((item, idx) => (
            <div key={item.label} className={idx > 0 ? "lg:pl-6" : ""}>
              <dt className="font-mono text-[11px] text-[#85858B]">
                {item.label}
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-[#EDEDED] tabular-nums">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
