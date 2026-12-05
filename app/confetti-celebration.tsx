"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Load react-confetti in its own chunk so it stays out of the initial bundle.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

type Size = { width: number; height: number };

export default function ConfettiCelebration() {
  const [size, setSize] = useState<Size | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (!size || done) return null;

  return (
    <Confetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setDone(true)}
    />
  );
}
