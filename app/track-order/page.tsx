"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PackageCheck, Truck, ShieldCheck, MapPin, Search } from "lucide-react";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";
  const [orderInput, setOrderInput] = useState(initialId || "MJ-849210");
  const [trackedId, setTrackedId] = useState(initialId || "MJ-849210");

  useEffect(() => {
    if (initialId) {
      setOrderInput(initialId);
      setTrackedId(initialId);
    }
  }, [initialId]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderInput.trim()) return;
    setTrackedId(orderInput.trim().toUpperCase());
  };

  const steps = [
    {
      title: "Order logged",
      desc: "Allocation reserved in M&J Clifton, Karachi warehouse",
      done: true,
      icon: PackageCheck,
    },
    {
      title: "Serial & seal check",
      desc: "Manufacturer serial recorded on warranty invoice",
      done: true,
      icon: ShieldCheck,
    },
    {
      title: "Handed to insured courier",
      desc: "2–5 day nationwide COD & express dispatch from Karachi",
      done: true,
      icon: Truck,
    },
    {
      title: "Out for delivery",
      desc: "Courier calls recipient 20 minutes before arrival",
      done: false,
      icon: MapPin,
    },
  ];

  return (
    <div className="bg-white">
      <div className="bg-[#0F0F10] text-[#ededed] border-b border-[#ededed]/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-8">
          <p className="font-mono text-[12px] text-[#85858b]">
            Courier dispatch lookup
          </p>
          <h1 className="mt-2 text-[28px] sm:text-[36px] font-medium tracking-[-0.02em]">
            Track order
          </h1>
          <p className="mt-2 max-w-xl text-[14px] text-[#a1a1a6]">
            Enter the MJ order number from your checkout receipt
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-6 py-14">
        <form onSubmit={handleTrack} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={orderInput}
              onChange={(e) => setOrderInput(e.target.value)}
              placeholder="MJ-849210"
              className="h-11 w-full rounded-[8px] border border-[#171717]/[0.12] bg-[#fafafa] pl-10 pr-4 font-mono text-[14px] text-[#171717] focus:border-[#171717] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-[8px] bg-[#171717] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#262626]"
          >
            Check status
          </button>
        </form>

        {trackedId && (
          <div className="mt-8 rounded-[12px] border border-[#171717]/[0.08] bg-[#fafafa] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/[0.08] pb-4">
              <div>
                <p className="text-[12px] text-[#737373]">Order reference</p>
                <h2 className="mt-0.5 font-mono text-[18px] font-medium text-[#171717] tabular-nums">
                  {trackedId}
                </h2>
              </div>
              <span className="rounded-[6px] border border-[#16a34a]/25 bg-[#16a34a]/10 px-2.5 py-1 font-mono text-[12px] text-[#16a34a]">
                In transit · On schedule
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {steps.map(({ title, desc, done, icon: Icon }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border ${
                      done
                        ? "border-[#171717] bg-[#171717] text-white"
                        : "border-[#171717]/[0.12] bg-white text-[#737373]"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3
                      className={`text-[14px] font-medium ${
                        done ? "text-[#171717]" : "text-[#737373]"
                      }`}
                    >
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#525252]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-[14px] text-[#737373]">
          Loading tracker
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
