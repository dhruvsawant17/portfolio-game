"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "about", "skills", "projects", "contact"];

    const onScroll = () => {
      let current = "hero";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (section) {
          const top = section.offsetTop - 120;

          if (window.scrollY >= top) {
            current = id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (id: string) =>
    `transition duration-300 ${
      active === id
        ? "text-green-400"
        : "text-gray-400 hover:text-white"
    }`;

  return (
    <nav className="fixed top-4 left-0 max-w-7xl left-1/2 -translate-x-1/2 rounded-2xl z-50 backdrop-blur-md bg-black/50 border-b border-green-500/20">

      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">

        <a
          href="#hero"
          className="text-2xl font-black tracking-[6px] text-green-400"
        >
          DS
        </a>

        <div className="hidden md:flex gap-10 uppercase tracking-[3px] text-sm">

          <a href="#about" className={linkClass("about")}>
            About
          </a>

          <a href="#skills" className={linkClass("skills")}>
            Skills
          </a>

          <a href="#projects" className={linkClass("projects")}>
            Projects
          </a>

          <a href="#contact" className={linkClass("contact")}>
            Contact
          </a>

        </div>

        <a
          href="#contact"
          className="border border-red-600 px-5 py-2 rounded-md hover:bg-red-600 transition"
        >
          HIRE ME
        </a>

      </div>

    </nav>
  );
}