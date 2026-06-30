"use client";

import { useEffect, useState } from "react";

type Bullet = {
  id: number;
  x: number;
  y: number;
};

export default function BulletImpact() {
  const [bullets, setBullets] = useState<Bullet[]>([]);

  useEffect(() => {
    const shoot = (e: MouseEvent) => {
      const bullet = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };

      setBullets((prev) => [...prev, bullet]);

      setTimeout(() => {
        setBullets((prev) =>
          prev.filter((b) => b.id !== bullet.id)
        );
      }, 3000);
    };

    window.addEventListener("click", shoot);

    return () => {
      window.removeEventListener("click", shoot);
    };
  }, []);

  return (
    <>
      {bullets.map((bullet) => (
        <div
          key={bullet.id}
          className="fixed z-[9998] pointer-events-none"
          style={{
            left: bullet.x,
            top: bullet.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="h-4 w-4 rounded-full border-2 border-red-500 bg-black"></div>
        </div>
      ))}
    </>
  );
}