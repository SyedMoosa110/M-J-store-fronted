"use client";

import React, { useEffect } from "react";
import { Check, X } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function ToastBanner() {
  const { toastMessage, clearToast, isCartOpen } = useStore();

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      clearToast();
    }, 2600);
    return () => clearTimeout(timer);
  }, [toastMessage, clearToast]);

  if (!toastMessage || isCartOpen) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-5 top-24 z-50 flex items-center gap-2.5 rounded-[10px] border border-[#ededed]/[0.10] bg-[#141415] px-3.5 py-2.5 text-[13px] font-medium text-[#ededed] shadow-floating"
    >
      <Check className="h-4 w-4 text-[#4cc38a]" strokeWidth={1.5} />
      <span>{toastMessage}</span>
      <button
        type="button"
        onClick={clearToast}
        aria-label="Dismiss notification"
        className="ml-1 flex h-6 w-6 items-center justify-center rounded-[6px] text-[#85858b] transition-colors duration-150 ease-unslop hover:bg-[#232325] hover:text-[#ededed]"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
