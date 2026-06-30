"use client";

import { useEffect } from "react";

export default function ClickEffects() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // FLASH
      const flash = document.createElement("div");

      flash.style.position = "fixed";
      flash.style.left = `${e.clientX}px`;
      flash.style.top = `${e.clientY}px`;
      flash.style.width = "20px";
      flash.style.height = "20px";
      flash.style.borderRadius = "50%";
      flash.style.background = "#fff";
      flash.style.boxShadow =
        "0 0 25px #fff,0 0 50px #ffcc00,0 0 80px #ff6600";
      flash.style.transform = "translate(-50%,-50%) scale(0)";
      flash.style.pointerEvents = "none";
      flash.style.zIndex = "999999";
      flash.style.transition = "all .15s ease-out";

      document.body.appendChild(flash);

      requestAnimationFrame(() => {
        flash.style.transform = "translate(-50%,-50%) scale(4)";
        flash.style.opacity = "0";
      });

      setTimeout(() => flash.remove(), 200);

      // SHOCKWAVE
      const ring = document.createElement("div");

      ring.style.position = "fixed";
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      ring.style.width = "10px";
      ring.style.height = "10px";
      ring.style.border = "2px solid rgba(255,255,255,.8)";
      ring.style.borderRadius = "50%";
      ring.style.pointerEvents = "none";
      ring.style.transform = "translate(-50%,-50%) scale(0)";
      ring.style.transition = "all .4s ease-out";
      ring.style.zIndex = "999998";

      document.body.appendChild(ring);

      requestAnimationFrame(() => {
        ring.style.width = "120px";
        ring.style.height = "120px";
        ring.style.opacity = "0";
        ring.style.transform = "translate(-50%,-50%) scale(1)";
      });

      setTimeout(() => ring.remove(), 450);

      // SPARKS
      for (let i = 0; i < 10; i++) {
        const spark = document.createElement("div");

        spark.style.position = "fixed";
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.width = "4px";
        spark.style.height = "4px";
        spark.style.borderRadius = "50%";
        spark.style.background = "#ffd700";
        spark.style.pointerEvents = "none";
        spark.style.zIndex = "999999";

        document.body.appendChild(spark);

        const angle = Math.random() * Math.PI * 2;
        const distance = 40 + Math.random() * 60;

        spark.animate(
          [
            {
              transform: "translate(-50%,-50%)",
              opacity: 1,
            },
            {
              transform: `translate(calc(-50% + ${
                Math.cos(angle) * distance
              }px), calc(-50% + ${Math.sin(angle) * distance}px))`,
              opacity: 0,
            },
          ],
          {
            duration: 400,
            easing: "ease-out",
          }
        );

        setTimeout(() => spark.remove(), 400);
      }

      // SCREEN SHAKE
      document.body.animate(
        [
          { transform: "translate(0px,0px)" },
          { transform: "translate(-2px,2px)" },
          { transform: "translate(2px,-2px)" },
          { transform: "translate(-2px,0px)" },
          { transform: "translate(0px,0px)" },
        ],
        {
          duration: 80,
        }
      );
    };

    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}