"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Lightbulb,
  FileText,
  Mail,
} from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/darkroom/brand-icons";
import { darkroomConfig } from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";
import { cn } from "@/lib/utils";

interface Scene01LightProps {
  onNextScene: () => void;
  onJumpToContact: () => void;
}

export function Scene01Light({ onNextScene }: Scene01LightProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [lampOn, setLampOn] = useState(true);
  const [isFlickering, setIsFlickering] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Smooth slow push-in camera movement & fade as visitor scrolls down
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.55, 0.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const triggerLampFlicker = () => {
    darkroomAudio.playSwitchClick();
    if (isFlickering) return;
    setIsFlickering(true);
    setLampOn(false);
    setTimeout(() => setLampOn(true), 220);
    setTimeout(() => setLampOn(false), 360);
    setTimeout(() => setLampOn(true), 520);
    setTimeout(() => setLampOn(false), 640);
    setTimeout(() => {
      setLampOn(true);
      setIsFlickering(false);
    }, 820);
  };

  useEffect(() => {
    const t1 = setTimeout(() => setLampOn(false), 450);
    const t2 = setTimeout(() => setLampOn(true), 600);
    const t3 = setTimeout(() => setLampOn(false), 720);
    const t4 = setTimeout(() => setLampOn(true), 880);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  };

  return (
    <section
      id="scene-01"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#0d0507] perspective-1200"
    >
      {/* Background Darkroom Portrait Frame — Brighter Crimson Illumination + 3D Camera Depth */}
      <motion.div
        style={{
          scale: bgScale,
          opacity: bgOpacity,
          transform: `perspective(1200px) rotateY(${(tilt.x * 2.4).toFixed(2)}deg) rotateX(${(-tilt.y * 2).toFixed(2)}deg) translate3d(${(-tilt.x * 14).toFixed(1)}px, ${(-tilt.y * 10).toFixed(1)}px, 0)`,
        }}
        className="absolute inset-0 z-0 will-change-transform transition-transform duration-300 ease-out"
      >
        <Image
          src={darkroomConfig.scenes.light.image}
          alt="Garaga Venkatesh in photography darkroom under bright crimson safelight"
          fill
          priority
          className={cn(
            "object-cover object-[72%_center] sm:object-center transition-all duration-150",
            lampOn
              ? "brightness-[1.34] contrast-[1.06] saturate-[1.12]"
              : "brightness-[0.22] contrast-125"
          )}
          sizes="100vw"
        />
        {/* Lighter Left-Only Scrim so his Face, Bottles, Film Strips & Red Wall Stay Bright */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090304]/85 via-[#090304]/38 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070405]/90 via-transparent to-[#070405]/25" />

        {/* Warm Crimson + Soft Amber Safelight Blooms */}
        <div
          className={cn(
            "pointer-events-none absolute top-[15%] right-[16%] h-96 w-96 rounded-full bg-red-500/35 blur-[95px] transition-opacity duration-200 mix-blend-screen",
            lampOn ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "pointer-events-none absolute top-[28%] right-[24%] h-64 w-64 rounded-full bg-amber-400/20 blur-[80px] transition-opacity duration-200 mix-blend-screen",
            lampOn ? "opacity-100" : "opacity-0"
          )}
        />
      </motion.div>

      {/* Interactive Safelight Bulb Switch Hotspot */}
      <button
        type="button"
        onClick={triggerLampFlicker}
        title="Click to flicker & switch darkroom safelight"
        className="hidden md:flex absolute top-[22%] right-[16%] z-20 h-24 w-24 rounded-full items-center justify-center group cursor-pointer focus:outline-none"
        aria-label="Pull red darkroom lamp"
      >
        <span className="h-20 w-20 rounded-full border border-red-300/30 group-hover:border-red-300/80 group-hover:scale-110 transition-all duration-300" />
        <span className="absolute -bottom-6 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-black/80 border border-red-900/50 text-[10px] font-mono text-red-200 opacity-0 group-hover:opacity-100 transition-opacity">
          Pull Safelight
        </span>
      </button>

      {/* Foreground Content — Left Column (3D Floating Text Layer) */}
      <motion.div
        style={{
          y: contentY,
          transform: `perspective(1200px) translate3d(${(tilt.x * 10).toFixed(1)}px, ${(tilt.y * 8).toFixed(1)}px, 20px)`,
        }}
        className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-10 pt-24 pb-20 grid grid-cols-1 lg:grid-cols-12 items-center transition-transform duration-300 ease-out"
      >
        <div className="min-w-0 w-full lg:col-span-7 space-y-5">
          {/* Scene Badge + Interactive Lamp Flicker Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/85 border border-red-500/55 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.2em] text-red-100 shadow-lg backdrop-blur-sm max-w-full">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse shrink-0" />
              <span className="truncate">{darkroomConfig.brand.darkroomTitle}</span>
            </span>

            <button
              type="button"
              onClick={triggerLampFlicker}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-black/75 hover:bg-red-950/85 border border-white/20 hover:border-red-400/70 text-[10px] sm:text-[11px] font-mono text-neutral-200 hover:text-red-100 transition-all cursor-pointer"
            >
              <Lightbulb className={cn("h-3 w-3", lampOn ? "text-amber-300" : "text-neutral-500")} />
              <span>{isFlickering ? "Flickering..." : "Flicker Lamp"}</span>
            </button>
          </motion.div>

          {/* Line-by-line Title Entrance */}
          <div className="space-y-2 py-1">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="text-4xl sm:text-7xl lg:text-[5.25rem] font-black tracking-tighter leading-[1.03] text-[#faf6ef] drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] break-words"
            >
              GARAGA
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-amber-200">
                VENKATESH
              </span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="font-mono text-xs sm:text-sm tracking-[0.16em] sm:tracking-[0.22em] uppercase text-red-200 font-bold"
          >
            {darkroomConfig.brand.role}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="space-y-1.5 max-w-xl"
          >
            <p className="text-base sm:text-xl text-[#faf6ef] font-medium leading-relaxed drop-shadow-md">
              {darkroomConfig.brand.tagline}
            </p>
            <p className="text-xs sm:text-sm text-neutral-200 font-mono leading-relaxed">
              {darkroomConfig.brand.subTagline}
            </p>
          </motion.div>

          {/* Quick Professional Links Scope (LinkedIn, GitHub, Gmail, Resume) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.5 }}
            className="pt-2 flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            <a
              href={darkroomConfig.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/75 hover:bg-red-950/85 border border-white/20 hover:border-red-400/70 text-xs font-mono text-neutral-100 hover:text-white transition-all shadow-lg"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-red-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={darkroomConfig.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/75 hover:bg-red-950/85 border border-white/20 hover:border-red-400/70 text-xs font-mono text-neutral-100 hover:text-white transition-all shadow-lg"
            >
              <GithubIcon className="h-3.5 w-3.5 text-red-400" />
              <span>GitHub</span>
            </a>

            <a
              href={darkroomConfig.contact.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/75 hover:bg-red-950/85 border border-white/20 hover:border-red-400/70 text-xs font-mono text-neutral-100 hover:text-white transition-all shadow-lg"
            >
              <Mail className="h-3.5 w-3.5 text-red-400" />
              <span>Gmail</span>
            </a>

            <a
              href={darkroomConfig.brand.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 border border-red-400/60 text-xs font-mono font-bold text-white transition-all shadow-[0_0_24px_rgba(239,68,68,0.5)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume PDF</span>
            </a>
          </motion.div>

          {/* Scroll Prompt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="pt-4"
          >
            <button
              type="button"
              onClick={onNextScene}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-300 hover:text-red-300 transition-colors cursor-pointer group"
            >
              <span>Scroll down — enter the tray</span>
              <ArrowDown className="h-4 w-4 text-red-400 animate-bounce" />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
