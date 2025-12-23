"use client";

import { useState, useEffect } from "react";

export default function Snowfall() {
  const [snowflakes, setSnowflakes] = useState<
    Array<{
      id: number;
      left: number;
      fontSize: number;
      duration: number;
      delay: number;
      animationName: string;
    }>
  >([]);

  useEffect(() => {
    // Generate snowflakes only on the client side
    const flakes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      fontSize: Math.random() * 10 + 10,
      duration: Math.random() * 3 + 5,
      delay: Math.random() * 5,
      animationName: i % 2 === 0 ? "snowfall" : "snowfall-delayed",
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute text-white opacity-70"
          style={{
            left: `${flake.left}%`,
            top: "-10vh",
            fontSize: `${flake.fontSize}px`,
            animationName: flake.animationName,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            animationIterationCount: "infinite",
            animationTimingFunction: "linear",
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
}
