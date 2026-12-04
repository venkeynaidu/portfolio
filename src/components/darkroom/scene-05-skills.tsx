"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Film } from "lucide-react";
import { darkroomConfig } from "@/config/darkroom-config";
import { Tilt3D } from "@/components/darkroom/tilt-3d";

export function Scene05Skills() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Film strips slide subtly bottom to top as user scrolls
  const stripsY = useTransform(scrollYProgress, [0, 0.5, 1], [55, 0, -45]);

  return (
    <section
      id="scene-05"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#070405] border-t border-red-950/50 py-24 px-6 sm:px-10"
    >
      {/* Background: Amber-Red Light Table with Film Strips & Loupe */}
      <div className="absolute inset-0 z-0">
        <Image
          src={darkroomConfig.scenes.skills.image}
          alt="Darkroom backlit light table with 35mm film strips"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070405]/45 via-[#070405]/70 to-[#070405]/96" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070405] via-transparent to-[#070405]/80" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Visual Spacer (keeps glowing light table + loupe clear on desktop) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-end min-h-[420px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            className="max-w-xs p-4 rounded-xl bg-black/75 border border-amber-500/35 backdrop-blur-md shadow-2xl"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-300 mb-1">
              Light Table Inspection
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Every 35mm strip encodes 6 years of production backend engineering, distributed Kafka messaging, and automated Playwright QA.
            </p>
          </motion.div>
        </div>

        {/* Right Panel: Bottom-to-Top Film Strip Skill Bars */}
        <motion.div
          style={{ y: stripsY }}
          className="min-w-0 lg:col-span-7 space-y-5"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-red-400 font-bold mb-1.5">
              <Film className="h-3.5 w-3.5" />
              <span>{darkroomConfig.scenes.skills.subLabel}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#faf6ef]">
              {darkroomConfig.scenes.skills.heading}
            </h2>
          </div>

          {/* Illuminated 35mm Film Strip Bars */}
          <div className="space-y-3.5">
            {darkroomConfig.skills.map((skill, idx) => (
              <Tilt3D key={skill.id} intensity={4} className="rounded-xl">
                <motion.div
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative rounded-xl bg-[#160b09]/92 border border-amber-600/35 hover:border-amber-400/75 p-4 sm:p-5 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.8)] group overflow-hidden transition-colors"
                >
                  {/* Authentic Top & Bottom Sprocket Perforations */}
                  <div className="flex justify-between gap-2 opacity-30 mb-2 pointer-events-none select-none overflow-hidden">
                    {Array.from({ length: 18 }).map((_, sIdx) => (
                      <span
                        key={sIdx}
                        className="h-1.5 w-2.5 rounded-[1px] bg-amber-200/80 shrink-0"
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-950/90 text-amber-300 border border-amber-600/40">
                        {skill.filmCode}
                      </span>
                      <h3 className="font-mono text-sm sm:text-base font-extrabold text-[#faf6ef] tracking-wide group-hover:text-amber-200 transition-colors">
                        {skill.label}
                      </h3>
                    </div>

                    <span className="font-mono text-base sm:text-lg font-black text-red-400 tabular-nums">
                      {skill.percent}%
                    </span>
                  </div>

                  {/* Illuminated Backlit Skill Bar */}
                  <div className="h-2 w-full rounded-full bg-black/80 border border-white/10 overflow-hidden mb-2.5">
                    <motion.div
                      initial={{ width: "0%" }}
                      whileInView={{ width: `${skill.percent}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.9, delay: 0.15 + idx * 0.08, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.75)]"
                    />
                  </div>

                  <div className="font-mono text-[11px] sm:text-xs text-neutral-300 leading-relaxed">
                    {skill.tools}
                  </div>
                </motion.div>
              </Tilt3D>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
