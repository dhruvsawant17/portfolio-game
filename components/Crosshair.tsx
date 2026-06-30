"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Crosshair() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const down = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 80);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
    };
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[9999]"
      style={{
        left: mouse.x,
        top: mouse.y,
        width: "50px",
        height: "50px",
        marginLeft: "-25px",
        marginTop: "-25px",
        transform: `scale(${clicked ? 0.9 : 1})`,
        transition: "transform 80ms ease",
      }}
    >
      <Image
        src="/images/crosshair/Crosshair.png"
        alt="Crosshair"
        width={50}
        height={50}
        priority
      />
    </div>
  );
}