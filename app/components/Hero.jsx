"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const NeuralMesh = dynamic(() => import("./NeuralMesh"), { ssr: false });

const ROLES = ["AI Engineer", "ML Engineer", "React-Native Developer"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 -left-40 w-96 h-96 rounded-full bg-[#7c3aed]/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-[#22d3ee]/10 blur-[140px]" />
      </div>

      <div className="relative max-w-6xl w-full mx-auto px-6 md:px-10 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: text */}
        <div>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-[#22d3ee] mb-5">
            Rawalpindi, Pakistan
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight">
            Subhan Ahmed
            <br />
            Qureshi
          </h1>

          <div className="h-9 mt-5 overflow-hidden">
            <p
              key={roleIndex}
              className="text-lg sm:text-xl text-white/70 font-mono animate-[fadeSlide_0.5s_ease]"
            >
              {ROLES[roleIndex]}
            </p>
          </div>

          <p className="mt-6 text-white/60 max-w-md leading-relaxed">
            Recent AI graduate building facial-recognition systems, deep-learning
            models, and cross-platform apps — from 82%-accuracy CNN classifiers
            to a missing-children identification system used end-to-end, mobile
            to model.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-[#22d3ee] text-[#050816] font-medium px-6 py-3 rounded-full hover:bg-[#5eead4] transition-colors"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/15 text-white px-6 py-3 rounded-full hover:border-white/40 transition-colors"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 font-mono text-xs text-white/40">
            <span>6+ Projects Shipped</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>CGPA 3.1</span>
          </div>
        </div>

        {/* Right: 3D signature */}
        <div className="relative h-[360px] md:h-[460px]">
          <NeuralMesh className="absolute inset-0" />
        </div>
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}