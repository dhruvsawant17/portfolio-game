"use client";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-green-500/20 bg-[#030303] py-20">

      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
            linear-gradient(rgba(0,255,120,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,120,.08) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8">

        <div className="flex flex-col lg:flex-row justify-between items-center">

          <div>

            <h2 className="text-4xl font-black text-green-400">
              DHRUV SAWANT
            </h2>

            <p className="mt-4 text-gray-400">
              Generative AI Engineer
            </p>

          </div>

          <div className="flex gap-10 mt-10 lg:mt-0">

            <a
              href="#hero"
              className="hover:text-green-400 transition"
            >
              HOME
            </a>

            <a
              href="#about"
              className="hover:text-green-400 transition"
            >
              ABOUT
            </a>

            <a
              href="#projects"
              className="hover:text-green-400 transition"
            >
              PROJECTS
            </a>

            <a
              href="#contact"
              className="hover:text-green-400 transition"
            >
              CONTACT
            </a>

          </div>

        </div>

        <div className="mt-16 border-t border-green-500/20 pt-8 flex justify-between flex-wrap gap-4">

          <p className="text-gray-500">
            © 2026 Dhruv Sawant
          </p>

          <p className="text-green-400 tracking-[4px]">
            SYSTEM ONLINE
          </p>

        </div>

      </div>

    </footer>
  );
}