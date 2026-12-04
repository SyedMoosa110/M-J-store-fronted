"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore, formatMoney } from "@/store/useStore";

interface StoredOrder {
  orderId: string;
  customerName: string;
  city: string;
  paymentMethod: string;
  totalUsd: number;
  itemCount: number;
  createdAt: string;
}

export default function AccountPage() {
  const { wishlist, currency } = useStore();
  const [orders, setOrders] = useState<StoredOrder[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("mj-store-orders");
      if (raw) setOrders(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const totalSpentUsd = orders.reduce((s, o) => s + o.totalUsd, 0);

  return (
    <div className="bg-white">
      <div className="bg-[#0F0F10] text-[#ededed] border-b border-[#ededed]/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-8">
          <p className="font-mono text-[12px] text-[#85858b]">
            Customer profile
          </p>
          <h1 className="mt-2 text-[28px] sm:text-[36px] font-medium tracking-[-0.02em]">
            Account &amp; order history
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-8">
        {/* Stat cards: numbers only per unslop rule (label, big figure, context) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[12px] border border-[#171717]/[0.08] bg-[#fafafa] p-6">
            <p className="text-[13px] text-[#737373]">Orders placed</p>
            <p className="mt-2 font-mono text-[30px] font-medium leading-none text-[#171717] tabular-nums">
              {orders.length}
            </p>
            <p className="mt-2 text-[12px] text-[#525252]">
              Stored in this browser session
            </p>
          </div>

          <Link
            href="/wishlist"
            className="rounded-[12px] border border-[#171717]/[0.08] bg-[#fafafa] p-6 transition-colors duration-150 ease-unslop hover:bg-[#f4f4f5]"
          >
            <p className="text-[13px] text-[#737373]">Saved models</p>
            <p className="mt-2 font-mono text-[30px] font-medium leading-none text-[#171717] tabular-nums">
              {wishlist.length}
            </p>
            <p className="mt-2 text-[12px] text-[#525252]">View saved list →</p>
          </Link>

          <div className="rounded-[12px] border border-[#171717]/[0.08] bg-[#fafafa] p-6">
            <p className="text-[13px] text-[#737373]">Cumulative spend</p>
            <p className="mt-2 font-mono text-[30px] font-medium leading-none text-[#171717] tabular-nums">
              {formatMoney(totalSpentUsd, currency)}
            </p>
            <p className="mt-2 font-mono text-[12px] text-[#737373]">
              Code MJ10 active for 10% off
            </p>
          </div>
        </div>

        {/* Orders table / list */}
        <div className="mt-12">
          <h2 className="text-[18px] font-medium text-[#171717]">
            Dispatched &amp; pending orders
          </h2>

          {orders.length === 0 ? (
            <div className="mt-4 rounded-[12px] border border-[#171717]/[0.08] bg-[#fafafa] p-8 text-center">
              <p className="text-[14px] font-medium text-[#171717]">
                No orders recorded yet
              </p>
              <p className="mt-1 text-[13px] text-[#525252]">
                Completed checkouts appear here with direct courier tracking
              </p>
              <Link
                href="/shop"
                className="mt-5 inline-flex h-9 items-center gap-2 rounded-[8px] bg-[#171717] px-4 text-[13px] font-medium text-white"
              >
                <span>Browse catalog</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          ) : (
            <div className="mt-4 overflow-hidden rounded-[12px] border border-[#171717]/[0.08]">
              <div className="divide-y divide-[#171717]/[0.08]">
                {orders.map((order) => (
                  <div
                    key={order.orderId}
                    className="flex flex-wrap items-center justify-between gap-4 bg-white px-5 py-4 hover:bg-[#fafafa]"
                  >
                    <div>
                      <p className="font-mono text-[14px] font-medium text-[#171717] tabular-nums">
                        {order.orderId}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#737373] tabular-nums">
                        {order.createdAt} · {order.itemCount} items ·{" "}
                        {order.city}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[14px] font-medium text-[#171717] tabular-nums">
                        {formatMoney(order.totalUsd, currency)}
                      </span>
                      <Link
                        href={`/track-order?id=${order.orderId}`}
                        className="inline-flex h-8 items-center rounded-[6px] border border-[#171717]/[0.12] bg-white px-3 text-[12px] font-medium text-[#171717] hover:bg-[#f4f4f5]"
                      >
                        Track
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
