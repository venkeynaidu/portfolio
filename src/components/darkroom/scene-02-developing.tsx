"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Layers } from "lucide-react";
import { darkroomConfig, DarkroomProject } from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";

interface Scene02DevelopingProps {
  onOpenProject: (project: DarkroomProject) => void;
}

export function Scene02Developing({ onOpenProject }: Scene02DevelopingProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven developing effect: rising out of chemical tray + zoom push-in
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.0, 1.08]);
  const printRiseY = useTransform(scrollYProgress, [0.1, 0.5], [70, 0]);
  const printOpacity = useTransform(scrollYProgress, [0.05, 0.38], [0.25, 1]);
  const cardSlideX = useTransform(scrollYProgress, [0.12, 0.48], [60, 0]);

  const featured = darkroomConfig.featuredProject;

  return (
    <section
      id="scene-02"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#070405] border-t border-red-950/50"
    >
      {/* Background: Lifting Wet Print out of Tray */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={darkroomConfig.scenes.developing.image}
          alt="Lifting a developing print out of the darkroom tray"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Deep Crimson Vignette & Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070405] via-[#070405]/45 to-[#070405]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070405]/85 via-transparent to-[#070405]/90" />
      </motion.div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-24 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Statement: Arrives as a print developing out of blank sheet */}
        <motion.div
          style={{ y: printRiseY, opacity: printOpacity }}
          className="min-w-0 lg:col-span-6 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/75 border border-red-800/60 font-mono text-[11px] uppercase tracking-[0.2em] text-red-300">
            <Layers className="h-3.5 w-3.5 text-red-500" />
            <span>Scene 02 // Chemical Developer Tray</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.06] text-[#faf6ef] drop-shadow-[0_8px_24px_rgba(0,0,0,0.9)]">
            {darkroomConfig.scenes.developing.statementLine1}
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-300 to-amber-200">
              {darkroomConfig.scenes.developing.statementLine2}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 max-w-lg leading-relaxed bg-black/55 backdrop-blur-sm p-4 rounded-xl border border-white/10">
            From raw defense workflow specifications to distributed Apache Kafka microservices, PostgreSQL/MySQL schema optimization, and Kubernetes rollouts — every layer is exposed cleanly and tested end-to-end.
          </p>
        </motion.div>

        {/* Right Card: Developing an Idea · Featured Project Card */}
        <motion.div
          style={{ x: cardSlideX }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="min-w-0 lg:col-span-6 flex justify-end"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#110709]/92 border border-red-800/55 backdrop-blur-md shadow-[0_24px_70px_rgba(0,0,0,0.9)] overflow-hidden group">
            {/* Mockup Preview Strip */}
            <div className="relative h-48 sm:h-56 w-full bg-black overflow-hidden border-b border-red-900/40">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 500px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#110709] via-transparent to-black/30" />
              <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600/90 text-white font-mono text-[10px] font-bold tracking-widest uppercase shadow-lg">
                <Sparkles className="h-3 w-3" />
                <span>DEVELOPING AN IDEA · FEATURED</span>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-5 sm:p-6 space-y-4">
              <div>
                <div className="font-mono text-[11px] text-red-400 font-semibold">
                  {featured.client} · {featured.period}
                </div>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#faf6ef] mt-1">
                  {featured.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {featured.summary}
              </p>

              {/* Stack Chips */}
              <div className="flex flex-wrap gap-1.5">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.06] text-neutral-200 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-1 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    darkroomAudio.playCameraShutter();
                    onOpenProject(featured);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#faf6ef] hover:bg-red-600 text-[#12080a] hover:text-white font-mono text-xs font-bold transition-all shadow-lg cursor-pointer"
                >
                  <span>View project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <span className="font-mono text-[11px] text-neutral-400">
                  MicroGenesis · Defense Lab
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
