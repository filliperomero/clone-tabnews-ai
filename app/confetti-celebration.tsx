"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function ConfettiCelebration() {
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );

  useEffect(() => {
    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (!size) return null;

  return (
    <Confetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      recycle={false}
    />
  );
}
