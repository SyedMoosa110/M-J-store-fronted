"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const LightRays = dynamic(() => import("@/components/react-bits/LightRays"), {
  ssr: false,
  loading: () => null,
});

export default function HeroLightRays() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const isDesktop =
      window.matchMedia?.("(min-width: 768px)").matches ?? false;
    setEnabled(!reduced && isDesktop);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none hidden md:block absolute inset-0 overflow-hidden"
    >
      {enabled && inView && (
        <LightRays
          raysOrigin="top-right"
          raysColor="#F97316"
          raysSpeed={0.45}
          lightSpread={0.7}
          rayLength={1.75}
          rayDensity={0.9}
          glow={0.45}
          haze={0.22}
          intensity={0.65}
          opacity={0.34}
          followMouse
          mouseInfluence={0.08}
          cursorShadow={false}
          clickPulse={false}
          maxDevicePixelRatio={1.5}
        />
      )}
    </div>
  );
}
