"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eye, FolderOpen, ArrowUpRight } from "lucide-react";
import { darkroomConfig, DarkroomProject } from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";
import { cn } from "@/lib/utils";

interface Scene03ProjectsProps {
  onOpenProject: (project: DarkroomProject) => void;
}

export function Scene03Projects({ onOpenProject }: Scene03ProjectsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const wallY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      id="scene-03"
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
        {/* Scene Heading (Safely below top-left name) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto pt-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-400">
            Scene 03 // Clipped On The Line
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#faf6ef] mt-1.5">
            {darkroomConfig.scenes.projects.heading}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 mt-2">
            {darkroomConfig.scenes.projects.subheading}
          </p>
        </motion.div>

        {/* Horizontal Drying Wire & 3 Clipped Photographic Prints */}
        <div className="relative pt-8">
          {/* Curved Realistic String/Wire on Desktop */}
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

          {/* 3 Clipped Prints Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start pt-4">
            {darkroomConfig.clippedProjects.map((project, idx) => {
              const tiltAngles = ["-2.2deg", "1.4deg", "-1.8deg"];
              const dropOffsets = ["lg:mt-0", "lg:mt-3", "lg:mt-1"];

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 45, rotate: idx % 2 === 0 ? -4 : 4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: parseFloat(tiltAngles[idx]) }}
                  whileHover={{
                    y: -8,
                    rotate: 0,
                    scale: 1.03,
                    transition: { duration: 0.25 },
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.14 }}
                  className={cn("relative flex flex-col items-center group", dropOffsets[idx])}
                >
                  {/* Title Above the Print (while developing) */}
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

                  {/* Realistic Darkroom Clothespin Clip */}
                  <div className="relative z-30 -mb-3 flex flex-col items-center pointer-events-none">
                    <div className="w-5 h-10 rounded-t-sm rounded-b-md bg-gradient-to-b from-[#d6b384] via-[#b88f5a] to-[#7c582b] border border-amber-950/60 shadow-[0_6px_12px_rgba(0,0,0,0.85)] flex flex-col items-center justify-center">
                      <div className="w-full h-1 bg-zinc-700/80 my-1" />
                    </div>
                  </div>

                  {/* Clipped Photographic Print Paper */}
                  <button
                    type="button"
                    onClick={() => {
                      darkroomAudio.playCameraShutter();
                      onOpenProject(project);
                    }}
                    className="w-full max-w-[330px] text-left bg-[#f4ede2] p-2.5 pb-4 rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.92)] border border-white/40 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow group-hover:shadow-[0_28px_70px_rgba(220,38,38,0.3)]"
                  >
                    {/* Wet Photographic Image Container */}
                    <div className="relative aspect-[3/4] w-full bg-[#09090b] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 330px"
                      />

                      {/* Subtle Darkroom Red Tint that develops to Crisp UI on Hover */}
                      <div className="absolute inset-0 bg-red-950/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />

                      {/* Bottom Overlay CTA inside Print */}
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/95 via-black/75 to-transparent flex items-center justify-between">
                        <span className="font-mono text-[10px] text-neutral-300 truncate max-w-[65%]">
                          {project.client}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-600 text-white font-mono text-[10px] font-bold">
                          <Eye className="h-3 w-3" />
                          Inspect
                        </span>
                      </div>
                    </div>

                    {/* Handwritten/Typed Print Margin Caption */}
                    <div className="pt-2.5 px-1 flex items-center justify-between text-[#1c1315]">
                      <span className="font-mono text-[11px] font-bold tracking-tight truncate">
                        {project.company}
                      </span>
                      <span className="font-mono text-[10px] text-[#7a3136] font-semibold flex items-center gap-0.5 shrink-0">
                        Open <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Access Additional Career Archive Prints (VCS Air-Gapped AI, Cartel, Catholica) */}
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
