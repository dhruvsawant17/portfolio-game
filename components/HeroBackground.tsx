"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import AnimatedGrid from "./AnimatedGrid";

export default function HeroBackground() {
  const radarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.to(radarRef.current, {
      rotation: 360,
      duration: 8,
      repeat: -1,
      ease: "none",
      transformOrigin: "top center",
    });
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Base */}
      <div className="absolute inset-0 bg-[#040404]" />

      <AnimatedGrid />

      {/* Radar Circles */}

      {[900,700,500,300].map((size)=>(
        <div
          key={size}
          className="absolute border border-green-500/10 rounded-full"
          style={{
            width:size,
            height:size,
            left:"50%",
            top:"50%",
            transform:"translate(-50%,-50%)"
          }}
        />
      ))}

      {/* Radar Beam */}

      <div
        ref={radarRef}
        className="absolute left-1/2 top-1/2 h-[900px] w-[6px]"
        style={{
          transform:"translate(-50%,-50%)",
          background:
          "linear-gradient(to bottom,rgba(0,255,120,.9),transparent)"
        }}
      />

      {/* Cross */}

      <div className="absolute left-1/2 top-0 h-full w-px bg-green-500/10"/>

      <div className="absolute top-1/2 left-0 w-full h-px bg-green-500/10"/>

      {/* Ambient */}

      <div className="absolute -left-48 top-20 h-[700px] w-[700px] rounded-full bg-red-600 opacity-10 blur-[220px]"/>

      <div className="absolute right-[-150px] bottom-[-150px] h-[700px] w-[700px] rounded-full bg-green-500 opacity-10 blur-[250px]"/>

      {/* Noise */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
          "radial-gradient(circle,#ffffff 1px,transparent 1px)",
          backgroundSize:"25px 25px"
        }}
      />

      {/* Scanlines */}

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
          "repeating-linear-gradient(to bottom,transparent 0px,transparent 3px,rgba(255,255,255,.2) 4px)"
        }}
      />

      {/* Vignette */}

      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_35%,rgba(0,0,0,.97)_100%)]"/>

    </div>
  );
}