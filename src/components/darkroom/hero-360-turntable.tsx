"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowDown, ArrowRight, Rotate3d, Lightbulb } from "lucide-react";
import { darkroomConfig } from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";
import { cn } from "@/lib/utils";

interface Hero360TurntableProps {
  onViewWork: () => void;
  onContact: () => void;
}

const HEADLINES = [
  {
    eyebrow: "HI, I'M VENKATESH",
    line1: "CREATIVE",
    line2: "DEVELOPER",
    sub: "6+ years architecting enterprise Python, Django, FastAPI & React.js platforms.",
  },
  {
    eyebrow: "BACKEND · MICROSERVICES · KAFKA",
    line1: "FULL STACK",
    line2: "DEVELOPER",
    sub: "Event-driven REST APIs, real-time Apache Kafka messaging & automated Playwright QA.",
  },
  {
    eyebrow: "ADA DEFENSE · INDUSTRIAL ERPs",
    line1: "SCALABLE",
    line2: "SYSTEMS",
    sub: "Docker, Kubernetes & AWS (IAM) cloud-native deployments built for mission reliability.",
  },
];

export function Hero360Turntable({ onViewWork, onContact }: Hero360TurntableProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [angleDeg, setAngleDeg] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [dragSpinOffset, setDragSpinOffset] = useState(0);
  const [safelightBoost, setSafelightBoost] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Scroll scrubs smoothly from 0 deg to 360 deg across the sticky hero track
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const deg = Math.round(latest * 360);
    setAngleDeg(deg);
    if (latest < 0.34) setPhaseIdx(0);
    else if (latest < 0.68) setPhaseIdx(1);
    else setPhaseIdx(2);
  });

  // Smooth transforms synced to scroll
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const rimLightX = useTransform(scrollYProgress, [0, 0.5, 1], ["-35%", "55%", "-35%"]);

  const totalRotation = angleDeg + dragSpinOffset;
  const activeHeadline = HEADLINES[phaseIdx];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-[220vh] w-full bg-[#050505]"
    >
      {/* Sticky Viewport Stage (Pinned while visitor scrubs through 360° orbit) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-8 px-5 sm:px-10">
        {/* Studio Radial Spotlight & Dynamic Crimson Rim Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_45%,rgba(127,29,29,0.22),rgba(12,10,12,0.85)_55%,#050505_85%)]"
        />
        <motion.div
          aria-hidden="true"
          style={{ x: rimLightX }}
          className={cn(
            "pointer-events-none absolute top-[12%] left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full blur-[110px] transition-opacity duration-300 z-0",
            safelightBoost ? "bg-red-600/20 opacity-100" : "bg-amber-500/10 opacity-45"
          )}
        />

        {/* Ambient Studio Floor Pedestal Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[320px] sm:w-[460px] h-20 rounded-[100%] border border-red-500/20 bg-gradient-to-t from-red-950/25 to-transparent blur-[2px] z-0"
        />

        {/* Top Scrubbing Status Pill */}
        <div className="relative z-20 max-w-7xl w-full mx-auto flex items-center justify-between gap-2 pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] sm:text-[11px] text-neutral-300">
            <Rotate3d className="h-3.5 w-3.5 text-red-400" />
            <span>360° STUDIO ORBIT · {totalRotation % 360}°</span>
          </div>

          <button
            type="button"
            onClick={() => {
              darkroomAudio.playSwitchClick();
              setSafelightBoost((s) => !s);
              setDragSpinOffset((d) => d + 90);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/60 hover:bg-red-900/70 border border-red-700/50 font-mono text-[10px] sm:text-[11px] text-red-200 transition-colors cursor-pointer"
          >
            <Lightbulb className="h-3 w-3 text-amber-300" />
            <span>Rotate +90° &amp; Rim Light</span>
          </button>
        </div>

        {/* Main Hero Composition: Left Kinetic Typography · Center 360° Rotating Portrait · Right CTAs */}
        <div className="relative z-20 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6 my-auto">
          {/* Left Column: Kinetic Swapping Headlines (matching reference video!) */}
          <div className="lg:col-span-4 space-y-2 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              key={`eye-${phaseIdx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.22em] text-red-400 uppercase"
            >
              {activeHeadline.eyebrow}
            </motion.div>

            <motion.h1
              key={`h1-${phaseIdx}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tighter leading-[0.96] text-white"
            >
              {activeHeadline.line1}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#faf6ef] via-red-300 to-red-500">
                {activeHeadline.line2}
              </span>
            </motion.h1>
          </div>

          {/* Center Column: Interactive 360° Scroll-Driven Studio Turntable Showcase */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2">
            <div className="perspective-1200 relative w-[240px] sm:w-[300px] md:w-[330px] aspect-[3/4]">
              {/* Rotating 3D Studio Turntable Prism */}
              <div
                style={{
                  transform: `rotateY(${totalRotation}deg)`,
                  transformStyle: "preserve-3d",
                }}
                className="relative w-full h-full transition-transform duration-150 ease-out will-change-transform"
              >
                {/* FRONT STUDIO FACE (0°): Clear Daylight Burgundy-Shirt Portrait + Rim Lighting */}
                <div className="backface-hidden absolute inset-0 rounded-2xl overflow-hidden border border-white/15 bg-[#0b0708] shadow-[0_30px_90px_rgba(220,38,38,0.28)]">
                  <Image
                    src={darkroomConfig.brand.portraitImage}
                    alt="Garaga Venkatesh - Studio Portrait"
                    fill
                    priority
                    className="object-cover object-[center_12%] brightness-[1.08] contrast-[1.06]"
                    sizes="340px"
                  />
                  {/* Studio #050505 Rim Vignette */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_48%,#050505_100%)] pointer-events-none" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-red-400/25 rounded-2xl pointer-events-none" />

                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3 py-1.5 rounded-xl bg-black/75 border border-white/10 backdrop-blur-md">
                    <span className="font-mono text-[10px] text-neutral-200 font-bold">
                      GARAGA VENKATESH
                    </span>
                    <span className="font-mono text-[10px] text-red-400">
                      {totalRotation % 360}°
                    </span>
                  </div>
                </div>

                {/* BACK DARKROOM FACE (180°): Red Safelight Portrait revealed seamlessly during 360° rotation! */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl overflow-hidden border border-red-700/50 bg-[#0d0507] shadow-[0_30px_90px_rgba(220,38,38,0.35)]">
                  <Image
                    src={darkroomConfig.scenes.light.image}
                    alt="Garaga Venkatesh - Darkroom Safelight Studio View"
                    fill
                    priority
                    className="object-cover object-[72%_center] brightness-[1.28] contrast-[1.06]"
                    sizes="340px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25 pointer-events-none" />
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3 py-1.5 rounded-xl bg-red-950/85 border border-red-500/40 backdrop-blur-md">
                    <span className="font-mono text-[10px] text-red-100 font-bold">
                      DARKROOM EDITION
                    </span>
                    <span className="font-mono text-[10px] text-amber-300">
                      6+ YRS · K8S · KAFKA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Precision Spec Copy + Pill Action Buttons */}
          <div className="lg:col-span-4 space-y-4 text-center lg:text-left order-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              {"// DEVELOPING SCALABLE ARCHITECTURES"}
            </div>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-sm mx-auto lg:mx-0">
              {activeHeadline.sub}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <button
                type="button"
                onClick={onViewWork}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#050505] hover:bg-red-500 hover:text-white text-xs font-bold transition-all shadow-lg cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onContact}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-all cursor-pointer"
              >
                <span>Contact Me</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Scrub Bar: "↓ SCROLL TO SCRUB TIMELINE" */}
        <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-neutral-400">
            <ArrowDown className="h-3.5 w-3.5 text-red-500 animate-bounce" />
            <span>Scroll to scrub 360° timeline</span>
          </div>

          <div className="w-48 sm:w-64 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-gradient-to-r from-red-600 via-red-400 to-amber-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
