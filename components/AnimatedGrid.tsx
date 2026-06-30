"use client";

export default function AnimatedGrid() {
  return (
    <>
      {/* Moving Grid */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="grid-layer"></div>

      </div>

      {/* Noise */}

      <div className="noise-layer"></div>

      {/* Scanlines */}

      <div className="scan-layer"></div>

    </>
  );
}