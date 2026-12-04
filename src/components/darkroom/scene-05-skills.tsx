"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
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

  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.0, 1.06]);
  const stripsY = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, -28]);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative w-full overflow-hidden flex flex-col justify-center bg-[#050505] border-t border-white/[0.08] pt-24"
    >
      <div className="relative z-20 w-full space-y-14">
        {/* Top Heading + Dual Infinite Horizontal Tech Stack Marquee */}
        <div className="space-y-8">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-2">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-red-400 font-bold">
              Technical Stack
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Technologies I Work With
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl mx-auto">
              Full-stack expertise across Python microservices, React dashboards, distributed Kafka streaming, AWS/Kubernetes infrastructure, and AI-assisted IDEs.
            </p>
          </div>

          <div className="marquee-container relative w-full overflow-hidden space-y-3 py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />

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

        {/* Full-Bleed Atmospheric Scene: "TOOLS I DEVELOP IDEAS WITH" over Scene 1 Safelight Portrait */}
        <div className="relative min-h-[720px] w-full overflow-hidden flex items-center bg-[#090304] border-t border-red-950/50">
          {/* Scene 1 Safelight Portrait Background with Scroll Parallax & Lite Brightness */}
          <motion.div
            style={{ scale: bgScale }}
            className="absolute inset-0 z-0 will-change-transform"
          >
            <Image
              src={darkroomConfig.scenes.light.image}
              alt="Venkatesh in darkroom under glowing crimson safelight"
              fill
              className="object-cover object-[74%_28%] sm:object-center brightness-[1.24] contrast-[1.06] saturate-[1.08]"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060203]/92 via-[#060203]/62 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/75" />

            {/* Soft Safelight Bulb Ambient Bloom */}
            <div className="pointer-events-none absolute top-[14%] right-[16%] h-80 w-80 rounded-full bg-red-500/25 blur-[95px] mix-blend-screen" />
          </motion.div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Side: Heading + Proficiency Strips (keeps right side clear for the portrait & glowing red bulb) */}
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-amber-300 font-bold">
                  Core Capabilities
                </div>
                <h3 className="text-3xl sm:text-5xl font-black text-[#faf6ef] leading-[1.06] tracking-tight drop-shadow-[0_6px_22px_rgba(0,0,0,0.9)]">
                  {darkroomConfig.scenes.skills.heading}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-200 max-w-xl leading-relaxed">
                  Key proficiency across backend APIs, interactive frontends, database performance, DevOps automation, and AI-powered engineering workflows.
                </p>
              </div>

              <motion.div
                style={{ y: stripsY }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                {darkroomConfig.skills.map((skill, idx) => (
                  <Tilt3D key={skill.id} intensity={4} className="rounded-xl">
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      className="h-full rounded-xl bg-[#0e0507]/80 border border-amber-500/30 hover:border-amber-400/75 p-4 backdrop-blur-md shadow-xl group overflow-hidden transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="font-mono text-xs sm:text-sm font-extrabold text-[#faf6ef] truncate">
                          {skill.label}
                        </h4>
                        <span className="font-mono text-sm font-black text-red-400 tabular-nums shrink-0">
                          {skill.percent}%
                        </span>
                      </div>

                      <div className="h-1.5 w-full rounded-full bg-black/80 border border-white/10 overflow-hidden mb-2.5">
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

            {/* Right Side Open Staging Window so Scene 1 Portrait & Red Bulb Shine Clearly */}
            <div className="hidden lg:block lg:col-span-5 h-full min-h-[380px]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
