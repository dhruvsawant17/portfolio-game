"use client";

import { useEffect, useRef } from "react";

export default function MouseSpotlight() {
  const spotlight = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!spotlight.current) return;

      spotlight.current.style.left = `${e.clientX}px`;
      spotlight.current.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={spotlight}
      className="pointer-events-none fixed z-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(0,255,136,0.18) 0%, rgba(0,255,136,0.08) 35%, transparent 75%)",
        filter: "blur(60px)",
        transition: "left 0.08s linear, top 0.08s linear",
      }}
    />
  );
}