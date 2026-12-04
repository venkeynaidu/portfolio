"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Film } from "lucide-react";
import { darkroomConfig } from "@/config/darkroom-config";
import { Tilt3D } from "@/components/darkroom/tilt-3d";

const MARQUEE_ROW_1 = [
  "Python 3.12",
  "Django",
  "Django REST Framework",
  "FastAPI",
  "Laravel",
  "PHP",
  "React.js",
  "JavaScript (ES6+)",
  "HTML5",
  "CSS3",
  "MySQL",
  "Apache Kafka",
  "RESTful APIs",
];

const MARQUEE_ROW_2 = [
  "AWS (IAM)",
  "Docker",
  "Kubernetes",
  "Playwright",
  "Postman",
  "Pip",
  "Apache HTTP",
  "Git",
  "Bitbucket",
  "Jira",
  "Gemini",
  "ChatGPT",
  "Claude",
  "Kimi",
  "Antigravity",
  "Claude Code",
  "VSCode",
  "PyCharm",
];

export function Scene05Skills() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const stripsY = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -35]);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center bg-[#050505] border-t border-white/[0.08] py-24"
    >
      {/* Background: Amber-Red Light Table with Film Strips */}
      <div className="absolute inset-0 z-0">
        <Image
          src={darkroomConfig.scenes.skills.image}
          alt="Darkroom backlit light table with 35mm film strips"
          fill
          className="object-cover object-center opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#070405]/75 to-[#050505]" />
      </div>

      <div className="relative z-20 w-full space-y-14">
        {/* Top Heading + Dual Infinite Horizontal Tech Stack Marquee (matching test.mp4) */}
        <div className="space-y-8">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-2">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-red-400 font-bold">
              {"// TECHNICAL STACK"}
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Technologies I Work With
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl mx-auto">
              Full-stack expertise across Python microservices, React dashboards, distributed Kafka streaming, AWS/Kubernetes infrastructure, and AI-assisted IDEs.
            </p>
          </div>

          {/* Dual Marquee Band */}
          <div className="marquee-container relative w-full overflow-hidden space-y-3 py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />

            {/* Row 1 (Scrolls Left) */}
            <div className="animate-marquee-left gap-3">
              {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((tech, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-red-950/60 border border-white/10 hover:border-red-500/50 text-xs sm:text-sm font-mono font-semibold text-neutral-200 whitespace-nowrap transition-colors shadow-sm"
                >
                  {tech}
                </div>
              ))}
            </div>

            {/* Row 2 (Scrolls Right) */}
            <div className="animate-marquee-right gap-3">
              {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((tech, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.03] hover:bg-amber-950/50 border border-white/10 hover:border-amber-500/50 text-xs sm:text-sm font-mono font-semibold text-neutral-300 whitespace-nowrap transition-colors shadow-sm"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Half: Illuminated Darkroom Light-Table Film Strips */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-amber-300 font-bold">
              <Film className="h-4 w-4 text-red-400" />
              <span>{darkroomConfig.scenes.skills.subLabel}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#faf6ef] leading-tight">
              {darkroomConfig.scenes.skills.heading}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Interactive silver-gelatin film negatives highlighting core proficiency across languages, frameworks, databases, DevOps, and AI developer workflows.
            </p>
          </div>

          <motion.div
            style={{ y: stripsY }}
            className="min-w-0 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          >
            {darkroomConfig.skills.map((skill, idx) => (
              <Tilt3D key={skill.id} intensity={4} className="rounded-xl">
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="h-full rounded-xl bg-[#160b09]/92 border border-amber-600/35 hover:border-amber-400/75 p-4 backdrop-blur-md shadow-xl group overflow-hidden transition-colors"
                >
                  <div className="flex justify-between gap-2 opacity-30 mb-2 pointer-events-none select-none overflow-hidden">
                    {Array.from({ length: 14 }).map((_, sIdx) => (
                      <span
                        key={sIdx}
                        className="h-1.5 w-2 rounded-[1px] bg-amber-200/80 shrink-0"
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-amber-950/90 text-amber-300 border border-amber-600/40 shrink-0">
                        {skill.filmCode}
                      </span>
                      <h4 className="font-mono text-xs sm:text-sm font-extrabold text-[#faf6ef] truncate">
                        {skill.label}
                      </h4>
                    </div>
                    <span className="font-mono text-sm font-black text-red-400 tabular-nums shrink-0">
                      {skill.percent}%
                    </span>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-black/80 border border-white/10 overflow-hidden mb-2">
                    <motion.div
                      initial={{ width: "0%" }}
                      whileInView={{ width: `${skill.percent}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.85, delay: 0.1 + idx * 0.06 }}
                      className="h-full rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-amber-200 shadow-[0_0_14px_rgba(245,158,11,0.75)]"
                    />
                  </div>

                  <div className="font-mono text-[11px] text-neutral-300 leading-relaxed">
                    {skill.tools}
                  </div>
                </motion.div>
              </Tilt3D>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
