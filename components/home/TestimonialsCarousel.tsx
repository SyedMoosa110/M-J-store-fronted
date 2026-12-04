"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { TESTIMONIALS } from "@/data/products";
import BlurText from "@/components/react-bits/BlurText";
import AnimatedContent from "@/components/react-bits/AnimatedContent";

export default function TestimonialsCarousel() {
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const visibleReviews = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(startIndex + offset) % TESTIMONIALS.length]
  );

  return (
    <section className="bg-white py-16 sm:py-20 border-t border-[#171717]/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <BlurText
              as="h2"
              text="Customer dispatch notes"
              animateBy="words"
              direction="bottom"
              delay={40}
              stepDuration={0.22}
              blur={4}
              distance={12}
              className="gap-x-[0.25em] text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#171717]"
            />
            <p className="mt-1.5 text-[14px] text-[#525252]">
              Notes from recent Cash on Delivery and prepaid shipments dispatched
              from Karachi across Pakistan
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/[0.14] bg-white text-[#525252] transition-colors duration-150 ease-unslop hover:bg-[#171717] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/[0.14] bg-white text-[#525252] transition-colors duration-150 ease-unslop hover:bg-[#171717] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        <AnimatedContent
          key={startIndex}
          distance={14}
          duration={0.4}
          stagger={0.05}
          trigger="mount"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#171717]/[0.08] bg-[#FAFAFA] p-6"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[12px] text-[#737373] tabular-nums">
                  <span>{review.rating.toFixed(1)} / 5.0</span>
                  <span className="inline-flex items-center gap-1 text-[#16A34A]">
                    <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Verified delivery</span>
                  </span>
                </div>

                <h3 className="mt-3 text-[16px] font-semibold leading-6 text-[#171717]">
                  {review.title}
                </h3>

                <p className="mt-2 text-[14px] leading-6 text-[#525252]">
                  {review.comment}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#171717]/[0.08] pt-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#171717]/[0.08] bg-white font-mono text-[11px] font-medium text-[#171717]">
                  {review.avatar}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-[#171717]">
                    {review.author}
                  </p>
                  <p className="truncate font-mono text-[11px] text-[#737373] tabular-nums">
                    {review.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
