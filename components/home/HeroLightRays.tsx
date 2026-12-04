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
          raysColor="#E8A87C"
          raysSpeed={0.35}
          lightSpread={0.75}
          rayLength={1.6}
          rayDensity={0.85}
          glow={0.35}
          haze={0.2}
          intensity={0.55}
          opacity={0.28}
          followMouse
          mouseInfluence={0.06}
          cursorShadow={false}
          clickPulse={false}
          maxDevicePixelRatio={1.5}
        />
      )}
    </div>
  );
}
