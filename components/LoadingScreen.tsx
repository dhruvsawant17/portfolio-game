"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [line, setLine] = useState(0);

  const messages = [
    "INITIALIZING...",
    "CONNECTING TO SATELLITE...",
    "LOADING AI MODULES...",
    "VERIFYING SECURITY CLEARANCE...",
    "TARGET IDENTIFIED...",
    "WELCOME DHRUV SAWANT",
  ];

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      i++;
      setLine(i);

      if (i >= messages.length) {
        clearInterval(interval);

        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }
    }, 700);

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">

      <div className="w-full max-w-3xl px-10">

        <h1 className="text-green-400 text-5xl font-black mb-12">
          BLACK OPS TERMINAL
        </h1>

        <div className="space-y-4">

          {messages.slice(0, line).map((msg) => (
            <p
              key={msg}
              className="text-green-400 text-xl font-mono animate-pulse"
            >
              &gt; {msg}
            </p>
          ))}

        </div>

      </div>

    </div>
  );
}