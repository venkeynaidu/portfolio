"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eye, FolderOpen, ArrowUpRight, RotateCw, CheckCircle2 } from "lucide-react";
import { darkroomConfig, DarkroomProject } from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";
import { Tilt3D } from "@/components/darkroom/tilt-3d";
import { cn } from "@/lib/utils";

interface Scene03ProjectsProps {
  onOpenProject: (project: DarkroomProject) => void;
}

export function Scene03Projects({ onOpenProject }: Scene03ProjectsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const wallY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const toggleFlip = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    darkroomAudio.playSwitchClick();
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center bg-[#070405] border-t border-red-950/50 py-24 px-4 sm:px-8"
    >
      {/* Background: Brick Darkroom Drying Line */}
      <motion.div
        style={{ y: wallY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={darkroomConfig.scenes.projects.image}
          alt="Darkroom drying wire under crimson spotlight"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070405]/85 via-[#070405]/35 to-[#070405]/95" />
      </motion.div>

      <div className="relative z-20 w-full max-w-7xl mx-auto space-y-10">
        {/* Scene Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto pt-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-400">
            Scene 03 // 3D Clipped On The Line
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#faf6ef] mt-1.5">
            {darkroomConfig.scenes.projects.heading}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 mt-2">
            {darkroomConfig.scenes.projects.subheading}
          </p>
        </motion.div>

        {/* Horizontal Drying Wire & 3 Interactive 3D Flip Photographic Prints */}
        <div className="relative pt-8">
          <div className="hidden lg:block absolute top-11 left-4 right-4 h-6 pointer-events-none">
            <svg
              viewBox="0 0 1200 40"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <path
                d="M 0 12 Q 600 34 1200 12"
                stroke="rgba(229, 212, 192, 0.55)"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start pt-4">
            {darkroomConfig.clippedProjects.map((project, idx) => {
              const tiltAngles = [-2.0, 1.2, -1.6];
              const dropOffsets = ["lg:mt-0", "lg:mt-3", "lg:mt-1"];
              const isFlipped = !!flippedIds[project.id];

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 45, rotate: idx % 2 === 0 ? -4 : 4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: tiltAngles[idx] }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.14 }}
                  className={cn("relative flex flex-col items-center group", dropOffsets[idx])}
                >
                  {/* Title Above Print */}
                  <div className="text-center mb-4 px-2">
                    <span className="font-mono text-xs font-bold text-red-400 block">
                      {project.num}
                    </span>
                    <h3 className="font-mono text-sm sm:text-base font-extrabold tracking-wide text-[#faf6ef] uppercase">
                      {project.shortTitle}
                    </h3>
                    <div className="font-mono text-[10px] tracking-[0.16em] text-neutral-400 uppercase mt-0.5">
                      {project.category}
                    </div>
                  </div>

                  {/* Clothespin Clip */}
                  <div className="relative z-30 -mb-3 flex flex-col items-center pointer-events-none">
                    <div className="w-5 h-10 rounded-t-sm rounded-b-md bg-gradient-to-b from-[#d6b384] via-[#b88f5a] to-[#7c582b] border border-amber-950/60 shadow-[0_6px_12px_rgba(0,0,0,0.85)] flex flex-col items-center justify-center">
                      <div className="w-full h-1 bg-zinc-700/80 my-1" />
                    </div>
                  </div>

                  {/* 3D Tilt + 180° Flip Card Container */}
                  <Tilt3D intensity={9} glare={!isFlipped} className="w-full max-w-[335px]">
                    <div className="perspective-1200 w-full">
                      <div
                        className={cn(
                          "relative w-full transition-transform duration-700 preserve-3d",
                          isFlipped ? "rotate-y-180" : ""
                        )}
                      >
                        {/* ── FRONT FACE: Photographic Print Mockup ── */}
                        <div className="backface-hidden w-full bg-[#f4ede2] p-2.5 pb-4 rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.92)] border border-white/40">
                          <div
                            onClick={() => {
                              darkroomAudio.playCameraShutter();
                              onOpenProject(project);
                            }}
                            className="relative aspect-[3/4] w-full bg-[#09090b] overflow-hidden cursor-pointer"
                          >
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              className="object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                              sizes="(max-width: 768px) 100vw, 335px"
                            />

                            <div className="absolute inset-0 bg-red-950/15 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />

                            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/95 via-black/75 to-transparent flex items-center justify-between">
                              <span className="font-mono text-[10px] text-neutral-300 truncate max-w-[60%]">
                                {project.client}
                              </span>
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-600 text-white font-mono text-[10px] font-bold">
                                <Eye className="h-3 w-3" />
                                Inspect
                              </span>
                            </div>
                          </div>

                          {/* Print Footer Margin + 3D Flip Trigger */}
                          <div className="pt-2.5 px-1 flex items-center justify-between gap-2 text-[#1c1315]">
                            <span className="font-mono text-[10px] font-bold tracking-tight truncate">
                              {project.company}
                            </span>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => toggleFlip(project.id, e)}
                                className="px-2 py-0.5 rounded bg-[#1c1315] hover:bg-red-700 text-[#faf6ef] font-mono text-[10px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                                title="Flip print 180° in 3D to read resume deliverables"
                              >
                                <RotateCw className="h-2.5 w-2.5" />
                                <span>3D Flip</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* ── BACK FACE: Resume Stamp & Deliverables ── */}
                        <div className="backface-hidden rotate-y-180 absolute inset-0 w-full h-full bg-[#f4ede2] text-[#170c0d] p-4 rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.92)] border border-white/40 flex flex-col justify-between overflow-y-auto">
                          <div className="space-y-3">
                            <div className="border-b border-[#dfd4c1] pb-2 flex items-start justify-between gap-2">
                              <div>
                                <span className="font-mono text-[10px] font-bold text-red-700 uppercase">
                                  PRINT #{project.num} · {project.period}
                                </span>
                                <h4 className="font-black text-sm text-[#170c0d] leading-snug">
                                  {project.title}
                                </h4>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => toggleFlip(project.id, e)}
                                className="px-2 py-1 rounded bg-[#1c1315] hover:bg-red-700 text-white font-mono text-[10px] font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                              >
                                <RotateCw className="h-2.5 w-2.5" />
                                Front
                              </button>
                            </div>

                            <p className="text-[11px] text-[#3a2a2c] leading-relaxed font-medium">
                              {project.summary}
                            </p>

                            <ul className="space-y-1.5">
                              {project.highlights.map((h, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-1.5 text-[11px] text-[#291d1f] leading-snug"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 text-red-700 shrink-0 mt-0.5" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap gap-1 pt-1">
                              {project.tags.map((t) => (
                                <span
                                  key={t}
                                  className="px-1.5 py-0.5 rounded bg-white border border-[#d6c9b4] font-mono text-[9px] font-bold text-[#3a2a2c]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              darkroomAudio.playCameraShutter();
                              onOpenProject(project);
                            }}
                            className="mt-3 w-full py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white font-mono text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <span>Open Full Lightbox</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Tilt3D>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Access Additional Career Archive Prints */}
        <div className="pt-4 flex justify-center">
          <button
            type="button"
            onClick={() => {
              darkroomAudio.playCameraShutter();
              onOpenProject(darkroomConfig.archiveProjects[0]);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/75 hover:bg-red-950/85 border border-red-800/45 text-xs font-mono text-red-200 transition-all cursor-pointer shadow-xl"
          >
            <FolderOpen className="h-3.5 w-3.5 text-red-400" />
            <span>Open Archive Prints (+3 More: VCS Air-Gapped AI, Cartel &amp; Catholica)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
