"use client";

import { useEffect } from "react";

export default function BulletHoles() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const hole = document.createElement("img");

      hole.src = window.location.origin + "/images/bullet-hole.png";
      console.log(hole.src);
      hole.style.position = "fixed";
      hole.style.left = `${e.clientX - 45}px`;
      hole.style.top = `${e.clientY - 45}px`;

      hole.style.width = "90px";
      hole.style.height = "90px";

      hole.style.pointerEvents = "none";
      hole.style.zIndex = "99999";

      hole.style.transform = `rotate(${Math.random() * 360}deg) scale(0)`;

      hole.style.transition =
        "transform .15s ease-out, opacity .5s ease";

      document.body.appendChild(hole);

      requestAnimationFrame(() => {
        hole.style.transform = `rotate(${Math.random() * 360}deg) scale(1)`;
      });

      setTimeout(() => {
        hole.style.opacity = "0";
      }, 1500);

      setTimeout(() => {
        hole.remove();
      }, 2000);
    };

    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}