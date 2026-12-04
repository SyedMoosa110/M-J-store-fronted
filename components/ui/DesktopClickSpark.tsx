"use client";

import React, { useEffect, useState, type ReactNode } from "react";
import ClickSpark from "@/components/react-bits/ClickSpark";

export default function DesktopClickSpark({
  children,
}: {
  children: ReactNode;
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const coarse =
      window.matchMedia?.("(pointer: coarse)").matches ?? false;
    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    setActive(!coarse && !reduced);
  }, []);

  if (!active) {
    return <>{children}</>;
  }

  return (
    <ClickSpark
      sparkColor={["#E05A2B", "#EDEDED"]}
      sparkSize={8}
      sparkRadius={16}
      sparkCount={6}
      duration={340}
      easing="ease-out"
      ring={false}
      layer="front"
    >
      {children}
    </ClickSpark>
  );
}
