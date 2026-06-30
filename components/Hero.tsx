"use client";

import { useEffect, useRef, useState } from "react";
import HeroBackground from "./HeroBackground";
import MagneticButton from "./MagneticButton";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  const titleRef = useRef<HTMLHeadingElement>(null);
  const subTitleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);

  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  const lineRef = useRef<HTMLDivElement>(null);

  const [started, setStarted] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateClock();

    const timer = setInterval(updateClock, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(heroRef.current, {
      opacity: 0,
      duration: 0.5,
    })

      .from(leftPanelRef.current, {
        x: -100,
        opacity: 0,
        duration: 0.8,
      })

      .from(
        rightPanelRef.current,
        {
          x: 100,
          opacity: 0,
          duration: 0.8,
        },
        "<"
      )

      .from(titleRef.current, {
        y: 120,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      })

      .from(
        lineRef.current,
        {
          width: 0,
          duration: 0.6,
        },
        "-=0.4"
      )

      .from(
        subTitleRef.current,
        {
          opacity: 0,
          y: 30,
        },
        "-=0.3"
      )

      .from(
        descRef.current,
        {
          opacity: 0,
          y: 20,
        },
        "-=0.2"
      )

      .from(
        buttonRef.current,
        {
          scale: 0,
          ease: "back.out(1.8)",
        },
        "-=0.3"
      );
  }, []);

  const startMission = () => {
    setStarted(true);

    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      <HeroBackground />

      <div
        ref={heroRef}
        className="relative z-20 min-h-screen pt-28 lg:pt-20 flex items-center justify-center"
      >
        {/* LEFT PANEL */}

        <div
          ref={leftPanelRef}
          className="hidden lg:block absolute left-10 top-1/2 -translate-y-1/2 w-72 rounded-xl border border-green-500/20 bg-black/40 backdrop-blur-xl p-8"
        >
          <p className="tracking-[5px] text-green-400 text-sm">
            SYSTEM STATUS
          </p>

          <div className="mt-10 space-y-5 text-sm">
            <div className="flex justify-between">
              <span>AI CORE</span>
              <span className="text-green-400">ONLINE</span>
            </div>

            <div className="flex justify-between">
              <span>GEN AI</span>
              <span className="text-green-400">READY</span>
            </div>

            <div className="flex justify-between">
              <span>DATABASE</span>
              <span className="text-green-400">CONNECTED</span>
            </div>

            <div className="flex justify-between">
              <span>SECURITY</span>
              <span className="text-red-400">ALPHA</span>
            </div>

            <div className="flex justify-between">
              <span>TIME</span>
              <span>{time}</span>
            </div>
          </div>
        </div>

        {/* CENTER */}

        <div className="max-w-5xl text-center px-8">
          <p className="tracking-[8px] uppercase text-green-400 text-sm md:text-base">
            TARGET ACQUIRED
          </p>

          <h1
            ref={titleRef}
            className="mt-8 text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.9]"
          >
            DHRUV
            <br />
            SAWANT
          </h1>

          <div
            ref={lineRef}
            className="mx-auto mt-8 h-1 w-40 bg-red-600"
          />

          <h2
            ref={subTitleRef}
            className="mt-8 text-xl md:text-2xl tracking-[6px] uppercase text-red-500"
          >
            GENERATIVE AI ENGINEER
          </h2>

          <p
            ref={descRef}
            className="mx-auto mt-8 max-w-2xl text-base md:text-lg leading-8 text-gray-300"
          >
            Building intelligent AI products using Large Language Models,
            Machine Learning and modern web technologies.
          </p>
                    <MagneticButton
                      onClick={startMission}
                      className={`mt-16 rounded-lg border-2 px-12 py-4 text-lg font-bold tracking-[4px] uppercase transition-all duration-300 ${
                       started
                        ? "border-green-500 bg-green-600 text-white"
                        : "border-red-600 hover:bg-red-600"
                    }`}
                  >
                    {started ? "MISSION STARTED ✓" : "START MISSION"}
                  </MagneticButton>

          <div className="mt-14 flex justify-center">
            <div className="h-12 w-[2px] bg-green-500 animate-pulse"></div>
          </div>
        </div>

        {/* RIGHT PANEL */}

        <div
          ref={rightPanelRef}
          className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-72 rounded-xl border border-red-500/20 bg-black/40 backdrop-blur-xl p-8"
        >
          <p className="tracking-[5px] text-red-400 text-sm">
            TARGET PROFILE
          </p>

          <div className="mt-10 space-y-5 text-sm">

            <div className="flex justify-between">
              <span>NAME</span>
              <span>DHRUV</span>
            </div>

            <div className="flex justify-between">
              <span>ROLE</span>
              <span>GEN AI</span>
            </div>

            <div className="flex justify-between">
              <span>STATUS</span>
              <span className="text-green-400">
                AVAILABLE
              </span>
            </div>

            <div className="flex justify-between">
              <span>LOCATION</span>
              <span>INDIA</span>
            </div>

            <div className="flex justify-between">
              <span>MISSION</span>
              <span className="text-red-400">
                ACTIVE
              </span>
            </div>

          </div>

          <div className="mt-10">

            <div className="flex justify-between text-xs mb-2">
              <span>MISSION PROGRESS</span>
              <span>96%</span>
            </div>

            <div className="h-2 rounded-full bg-white/10 overflow-hidden">

              <div className="h-full w-[96%] bg-green-400"></div>

            </div>

          </div>

          <div className="mt-10 space-y-3 text-xs text-gray-400">

           <p>&gt; Initializing AI Core...</p>

           <p>&gt; Loading Models...</p>

           <p>&gt; Connecting Systems...</p>

           <p className="text-green-400">
               &gt; All Systems Operational
           </p>

         </div>

        </div>

      </div>

      {/* TOP LEFT */}

      <div className="absolute top-8 left-8 z-30">

        <p className="tracking-[5px] text-green-400 text-sm">
          CLASSIFIED
        </p>

      </div>

      {/* TOP RIGHT */}

      <div className="absolute top-8 right-8 z-30">

        <p className="tracking-[5px] text-red-400 text-sm">
          CLEARANCE : ALPHA
        </p>

      </div>

      {/* BOTTOM LEFT */}

      <div className="absolute bottom-8 left-8 z-30 text-xs text-gray-500">

        STATUS : ONLINE

      </div>

      {/* BOTTOM RIGHT */}

      <div className="absolute bottom-8 right-8 z-30 text-xs text-gray-500">

        BUILD v2.0

      </div>

    </section>
  );
}