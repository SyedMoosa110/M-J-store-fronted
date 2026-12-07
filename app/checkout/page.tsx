"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  CreditCard,
  Banknote,
  Wallet,
  ArrowLeft,
  ShoppingBag,
  AlertCircle,
} from "lucide-react";
import {
  useStore,
  formatMoney,
  FREE_SHIPPING_THRESHOLD_USD,
} from "@/store/useStore";

type PaymentMethod = "cod" | "card" | "wallet";

interface CompletedOrder {
  orderId: string;
  customerName: string;
  email: string;
  city: string;
  paymentMethod: PaymentMethod;
  totalUsd: number;
  itemCount: number;
  createdAt: string;
}

type FieldErrors = Partial<
  Record<
    | "fullName"
    | "email"
    | "phone"
    | "address"
    | "city"
    | "cardNumber"
    | "cardExpiry"
    | "cardCvc",
    string
  >
>;

export default function CheckoutPage() {
  const { cart, clearCart, currency } = useStore();
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [notes, setNotes] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [promoCode, setPromoCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(
    null
  );

  const subtotalUsd = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingUsd =
    subtotalUsd === 0 || subtotalUsd >= FREE_SHIPPING_THRESHOLD_USD ? 0 : 15;
  const discountUsd = discountApplied ? Math.round(subtotalUsd * 0.1) : 0;
  const finalTotalUsd = Math.max(0, subtotalUsd + shippingUsd - discountUsd);

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "MJ10") {
      setDiscountApplied(true);
      setPromoError("");
    } else if (promoCode.trim()) {
      setPromoError("Unknown code. Try MJ10 for 10% off.");
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const nextErrors: FieldErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = "Enter the recipient full name";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Enter a valid contact phone number";
    }
    if (!address.trim()) {
      nextErrors.address = "Enter a street address for courier delivery";
    }
    if (!city.trim()) {
      nextErrors.city = "Enter a delivery city";
    }
    if (paymentMethod === "card") {
      if (cardNumber.replace(/\D/g, "").length < 12) {
        nextErrors.cardNumber = "Enter a valid 16-digit card number";
      }
      if (!/^\d{2}\s*\/\s*\d{2}$/.test(cardExpiry.trim())) {
        nextErrors.cardExpiry = "Enter expiry as MM / YY";
      }
      if (!/^\d{3,4}$/.test(cardCvc.trim())) {
        nextErrors.cardCvc = "Enter 3 or 4 digit security code";
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setErrors({});
    const orderId = `MJ-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalItems = cart.reduce((s, item) => s + item.quantity, 0);

    const newOrder: CompletedOrder = {
      orderId,
      customerName: fullName.trim(),
      email: email.trim(),
      city: city.trim(),
      paymentMethod,
      totalUsd: finalTotalUsd,
      itemCount: totalItems,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    try {
      const existingRaw = localStorage.getItem("mj-store-orders");
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(
        "mj-store-orders",
        JSON.stringify([newOrder, ...existing])
      );
    } catch {
      // ignore storage errors
    }

    setCompletedOrder(newOrder);
    clearCart();
  };

  if (completedOrder) {
    return (
      <div className="bg-white py-16 sm:py-24">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-lg px-6"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#16a34a]/25 bg-[#16a34a]/10 text-[#16a34a]">
            <Check className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </div>

          <p className="mt-4 font-mono text-[12px] text-[#c2410c] tabular-nums">
            Order confirmed · {completedOrder.orderId}
          </p>

          <h1 className="mt-2 text-[28px] sm:text-[32px] font-medium tracking-[-0.02em] text-[#171717]">
            Receipt for {completedOrder.customerName}
          </h1>

          <p className="mt-2 text-[14px] leading-6 text-[#525252]">
            Clifton, Karachi warehouse dispatch sheet generated and emailed to{" "}
            <span className="font-medium text-[#171717]">
              {completedOrder.email}
            </span>
            . Delivery in 2–5 business days.
          </p>

          <div className="mt-6 rounded-[12px] border border-[#171717]/[0.08] bg-[#fafafa] p-5 text-[14px]">
            <div className="flex justify-between py-1.5">
              <span className="text-[#737373]">Order ID</span>
              <span className="font-mono font-medium text-[#171717] tabular-nums">
                {completedOrder.orderId}
              </span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#737373]">City</span>
              <span className="font-medium text-[#171717]">
                {completedOrder.city}
              </span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#737373]">Payment</span>
              <span className="font-medium text-[#171717]">
                {completedOrder.paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : completedOrder.paymentMethod === "card"
                  ? "Credit / Debit card"
                  : "Raast / Mobile wallet"}
              </span>
            </div>
            <div className="mt-2 flex justify-between border-t border-[#171717]/[0.08] pt-3 text-[15px] font-medium text-[#171717]">
              <span>Total</span>
              <span className="font-mono tabular-nums">
                {formatMoney(completedOrder.totalUsd, currency)}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/track-order?id=${completedOrder.orderId}`}
              className="inline-flex h-11 items-center rounded-[8px] bg-[#171717] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#262626]"
            >
              Track shipment
            </Link>
            <Link
              href="/shop"
              className="inline-flex h-11 items-center rounded-[8px] border border-[#171717]/[0.12] bg-white px-5 text-[14px] font-medium text-[#171717] hover:bg-[#f4f4f5]"
            >
              Return to shop
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-white py-20 text-center">
        <div className="mx-auto max-w-md px-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#171717]/[0.08] bg-[#f4f4f5] text-[#525252]">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-[22px] font-medium text-[#171717]">
            No items in checkout
          </h1>
          <p className="mt-1 text-[14px] text-[#525252]">
            Add hardware from the catalog before proceeding to dispatch details
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex h-10 items-center rounded-[8px] bg-[#171717] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#262626]"
          >
            Browse catalog
          </Link>
        </div>
      </div>
    );
  }

  const fieldIdMap: Record<keyof FieldErrors, string> = {
    fullName: "checkout-name",
    email: "checkout-email",
    phone: "checkout-phone",
    address: "checkout-address",
    city: "checkout-city",
    cardNumber: "checkout-card-number",
    cardExpiry: "checkout-card-expiry",
    cardCvc: "checkout-card-cvc",
  };

  const errorEntries = Object.entries(errors) as [keyof FieldErrors, string][];

  return (
    <div className="bg-white">
      <div className="border-b border-[#ededed]/[0.08] bg-[#0F0F10] text-[#ededed]">
        <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[13px] text-[#a1a1a6] hover:text-[#ededed] focus-visible:outline-[#ededed]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to catalog</span>
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-[28px] font-medium tracking-[-0.02em] sm:text-[34px]">
              Checkout
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#ededed]/[0.12] bg-[#19191b] px-2.5 py-1 font-mono text-[11px] text-[#a1a1a6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e05a2b]" aria-hidden="true" />
              <span>Clifton, Karachi · 2–5 day COD</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-8">
        {/* Focusable Error Summary (WCAG 3.3.1 / UI UX Pro Max Form Accessibility) */}
        {errorEntries.length > 0 && (
          <div
            ref={errorSummaryRef}
            role="alert"
            tabIndex={-1}
            aria-labelledby="checkout-error-summary-title"
            className="mb-8 rounded-[12px] border border-[#dc2626]/30 bg-[#dc2626]/[0.04] p-5 outline-none"
          >
            <div className="flex items-center gap-2 text-[15px] font-medium text-[#dc2626]">
              <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <h2 id="checkout-error-summary-title">
                Please fix {errorEntries.length}{" "}
                {errorEntries.length === 1 ? "field" : "fields"} before placing
                your order
              </h2>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-6 text-[13px] text-[#171717]">
              {errorEntries.map(([key, msg]) => (
                <li key={key}>
                  <a
                    href={`#${fieldIdMap[key]}`}
                    className="underline underline-offset-4 hover:text-[#dc2626]"
                  >
                    {msg}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <form
          onSubmit={handlePlaceOrder}
          noValidate
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          {/* Left: Shipping & Payment */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-[12px] border border-[#171717]/[0.08] bg-white p-6">
              <h2 className="text-[16px] font-medium text-[#171717]">
                1. Delivery address
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-name"
                    className="block text-[13px] font-medium text-[#171717]"
                  >
                    Full name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "checkout-name-err" : undefined
                    }
                    onChange={(e) => {
                      setFullName(e.target.value);
                      clearFieldError("fullName");
                    }}
                    placeholder="Recipient name"
                    className={`mt-1.5 h-10 w-full rounded-[8px] border px-3 text-[14px] focus:outline-none ${
                      errors.fullName
                        ? "border-[#dc2626]"
                        : "border-[#171717]/[0.12] focus:border-[#171717]"
                    }`}
                  />
                  {errors.fullName && (
                    <p id="checkout-name-err" className="mt-1 text-[12px] text-[#dc2626]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-[13px] font-medium text-[#171717]"
                  >
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "checkout-email-err" : undefined
                    }
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError("email");
                    }}
                    placeholder="name@domain.com"
                    className={`mt-1.5 h-10 w-full rounded-[8px] border px-3 text-[14px] focus:outline-none ${
                      errors.email
                        ? "border-[#dc2626]"
                        : "border-[#171717]/[0.12] focus:border-[#171717]"
                    }`}
                  />
                  {errors.email && (
                    <p id="checkout-email-err" className="mt-1 text-[12px] text-[#dc2626]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-[13px] font-medium text-[#171717]"
                  >
                    Phone number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "checkout-phone-err" : undefined
                    }
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearFieldError("phone");
                    }}
                    placeholder="+92 300 1234567"
                    className={`mt-1.5 h-10 w-full rounded-[8px] border px-3 font-mono text-[14px] focus:outline-none ${
                      errors.phone
                        ? "border-[#dc2626]"
                        : "border-[#171717]/[0.12] focus:border-[#171717]"
                    }`}
                  />
                  {errors.phone && (
                    <p id="checkout-phone-err" className="mt-1 text-[12px] text-[#dc2626]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-address"
                    className="block text-[13px] font-medium text-[#171717]"
                  >
                    Street address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    autoComplete="street-address"
                    value={address}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={
                      errors.address ? "checkout-address-err" : undefined
                    }
                    onChange={(e) => {
                      setAddress(e.target.value);
                      clearFieldError("address");
                    }}
                    placeholder="House, street, sector or block"
                    className={`mt-1.5 h-10 w-full rounded-[8px] border px-3 text-[14px] focus:outline-none ${
                      errors.address
                        ? "border-[#dc2626]"
                        : "border-[#171717]/[0.12] focus:border-[#171717]"
                    }`}
                  />
                  {errors.address && (
                    <p id="checkout-address-err" className="mt-1 text-[12px] text-[#dc2626]">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-[13px] font-medium text-[#171717]"
                  >
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    autoComplete="address-level2"
                    value={city}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={
                      errors.city ? "checkout-city-err" : undefined
                    }
                    onChange={(e) => {
                      setCity(e.target.value);
                      clearFieldError("city");
                    }}
                    placeholder="Karachi"
                    className={`mt-1.5 h-10 w-full rounded-[8px] border px-3 text-[14px] focus:outline-none ${
                      errors.city
                        ? "border-[#dc2626]"
                        : "border-[#171717]/[0.12] focus:border-[#171717]"
                    }`}
                  />
                  {errors.city && (
                    <p id="checkout-city-err" className="mt-1 text-[12px] text-[#dc2626]">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-postal"
                    className="block text-[13px] font-medium text-[#171717]"
                  >
                    Postal code (optional)
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    autoComplete="postal-code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="75600"
                    className="mt-1.5 h-10 w-full rounded-[8px] border border-[#171717]/[0.12] px-3 font-mono text-[14px] focus:border-[#171717] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-notes"
                    className="block text-[13px] font-medium text-[#171717]"
                  >
                    Courier instructions (optional)
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Reception desk, gate instructions, or call-ahead note"
                    className="mt-1.5 w-full rounded-[8px] border border-[#171717]/[0.12] p-3 text-[14px] focus:border-[#171717] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-[#171717]/[0.08] bg-white p-6">
              <h2 className="text-[16px] font-medium text-[#171717]">
                2. Payment method
              </h2>

              <div className="mt-4 space-y-3">
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-[10px] border p-4 transition-colors duration-150 ease-unslop ${
                    paymentMethod === "cod"
                      ? "border-[#171717] bg-[#fafafa]"
                      : "border-[#171717]/[0.10] hover:border-[#171717]/[0.20]"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="mt-1 accent-[#171717]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-medium text-[#171717]">
                        Cash on Delivery (COD)
                      </span>
                      <Banknote
                        className="h-[18px] w-[18px] text-[#737373]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-[13px] text-[#525252]">
                      Pay the courier in cash after verifying the outer tamper
                      seal
                    </p>
                  </div>
                </label>

                <div
                  className={`rounded-[10px] border p-4 transition-colors duration-150 ease-unslop ${
                    paymentMethod === "card"
                      ? "border-[#171717] bg-[#fafafa]"
                      : "border-[#171717]/[0.10] hover:border-[#171717]/[0.20]"
                  }`}
                >
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                      className="mt-1 accent-[#171717]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[14px] font-medium text-[#171717]">
                          Credit or debit card
                        </span>
                        <CreditCard
                          className="h-[18px] w-[18px] text-[#737373]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-[13px] text-[#525252]">
                        Visa and Mastercard via 3D-Secure gateway
                      </p>
                    </div>
                  </label>

                  {paymentMethod === "card" && (
                    <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#171717]/[0.08] pt-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="checkout-card-number"
                          className="block text-[12px] font-medium text-[#171717]"
                        >
                          Card number
                        </label>
                        <input
                          id="checkout-card-number"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          value={cardNumber}
                          aria-invalid={Boolean(errors.cardNumber)}
                          onChange={(e) => {
                            setCardNumber(e.target.value);
                            clearFieldError("cardNumber");
                          }}
                          placeholder="4242 4242 4242 4242"
                          className={`mt-1 h-10 w-full rounded-[8px] border bg-white px-3 font-mono text-[14px] focus:outline-none ${
                            errors.cardNumber
                              ? "border-[#dc2626]"
                              : "border-[#171717]/[0.12] focus:border-[#171717]"
                          }`}
                        />
                        {errors.cardNumber && (
                          <p className="mt-1 text-[12px] text-[#dc2626]">
                            {errors.cardNumber}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-card-expiry"
                          className="block text-[12px] font-medium text-[#171717]"
                        >
                          Expiry
                        </label>
                        <input
                          id="checkout-card-expiry"
                          type="text"
                          autoComplete="cc-exp"
                          value={cardExpiry}
                          aria-invalid={Boolean(errors.cardExpiry)}
                          onChange={(e) => {
                            setCardExpiry(e.target.value);
                            clearFieldError("cardExpiry");
                          }}
                          placeholder="MM / YY"
                          className={`mt-1 h-10 w-full rounded-[8px] border bg-white px-3 font-mono text-[14px] focus:outline-none ${
                            errors.cardExpiry
                              ? "border-[#dc2626]"
                              : "border-[#171717]/[0.12] focus:border-[#171717]"
                          }`}
                        />
                        {errors.cardExpiry && (
                          <p className="mt-1 text-[12px] text-[#dc2626]">
                            {errors.cardExpiry}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-card-cvc"
                          className="block text-[12px] font-medium text-[#171717]"
                        >
                          Security code (CVC)
                        </label>
                        <input
                          id="checkout-card-cvc"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          value={cardCvc}
                          aria-invalid={Boolean(errors.cardCvc)}
                          onChange={(e) => {
                            setCardCvc(e.target.value);
                            clearFieldError("cardCvc");
                          }}
                          placeholder="123"
                          className={`mt-1 h-10 w-full rounded-[8px] border bg-white px-3 font-mono text-[14px] focus:outline-none ${
                            errors.cardCvc
                              ? "border-[#dc2626]"
                              : "border-[#171717]/[0.12] focus:border-[#171717]"
                          }`}
                        />
                        {errors.cardCvc && (
                          <p className="mt-1 text-[12px] text-[#dc2626]">
                            {errors.cardCvc}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-[10px] border p-4 transition-colors duration-150 ease-unslop ${
                    paymentMethod === "wallet"
                      ? "border-[#171717] bg-[#fafafa]"
                      : "border-[#171717]/[0.10] hover:border-[#171717]/[0.20]"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "wallet"}
                    onChange={() => setPaymentMethod("wallet")}
                    className="mt-1 accent-[#171717]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-medium text-[#171717]">
                        Raast / JazzCash / EasyPaisa
                      </span>
                      <Wallet
                        className="h-[18px] w-[18px] text-[#737373]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-[13px] text-[#525252]">
                      Instant transfer reference generated on confirmation
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Order summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-[12px] border border-[#171717]/[0.08] bg-[#fafafa] p-6">
              <h2 className="text-[16px] font-medium text-[#171717]">
                Order summary ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>

              <ul className="mt-4 max-h-72 space-y-2.5 overflow-y-auto">
                {cart.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-center gap-3 rounded-[10px] border border-[#171717]/[0.08] bg-white p-2.5"
                  >
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[6px] bg-[#f4f4f5] p-1">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-[#171717]">
                        {item.product.title}
                      </p>
                      <p className="font-mono text-[11px] text-[#737373] tabular-nums">
                        {item.product.sku} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="font-mono text-[13px] font-medium text-[#171717] tabular-nums">
                      {formatMoney(
                        item.product.price * item.quantity,
                        currency
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-[#171717]/[0.08] pt-4">
                <label
                  htmlFor="checkout-promo"
                  className="block text-[12px] font-medium text-[#171717]"
                >
                  Discount code
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="checkout-promo"
                    type="text"
                    value={promoCode}
                    onChange={(e) => {
                      setPromoCode(e.target.value);
                      if (promoError) setPromoError("");
                    }}
                    placeholder="MJ10"
                    className="h-9 flex-1 rounded-[8px] border border-[#171717]/[0.12] bg-white px-3 font-mono text-[12px] focus:border-[#171717] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="h-9 rounded-[8px] border border-[#171717]/[0.14] bg-white px-4 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#171717]/[0.28] hover:bg-[#f4f4f5]"
                  >
                    Apply
                  </button>
                </div>
                {discountApplied && (
                  <p className="mt-2 font-mono text-[12px] text-[#16a34a]">
                    Code MJ10 applied (-10%)
                  </p>
                )}
                {promoError && (
                  <p className="mt-2 text-[12px] text-[#dc2626]">
                    {promoError}
                  </p>
                )}
              </div>

              <div className="mt-4 space-y-2 border-t border-[#171717]/[0.08] pt-4 text-[14px]">
                <div className="flex justify-between text-[#525252]">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#171717] tabular-nums">
                    {formatMoney(subtotalUsd, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-[#525252]">
                  <span>Insured courier</span>
                  <span className="font-mono text-[#171717] tabular-nums">
                    {shippingUsd === 0
                      ? "Free"
                      : formatMoney(shippingUsd, currency)}
                  </span>
                </div>
                {discountUsd > 0 && (
                  <div className="flex justify-between text-[#16a34a]">
                    <span>Discount (MJ10)</span>
                    <span className="font-mono tabular-nums">
                      -{formatMoney(discountUsd, currency)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#171717]/[0.08] pt-3 text-[16px] font-medium text-[#171717]">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">
                    {formatMoney(finalTotalUsd, currency)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 h-11 w-full rounded-[8px] bg-[#171717] text-[14px] font-medium text-white transition-[background-color,transform] duration-150 ease-unslop hover:bg-[#262626] active:scale-[0.98] tabular-nums"
              >
                Place order · {formatMoney(finalTotalUsd, currency)}
              </button>

              <p className="mt-3 text-center font-mono text-[11px] text-[#737373]">
                Karachi dispatch · 2–5 day COD ·{" "}
                <bdi dir="rtl" lang="ur" className="font-urdu text-[13px]">
                  ادائیگی موقع پر
                </bdi>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
