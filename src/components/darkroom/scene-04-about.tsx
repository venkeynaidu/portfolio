"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Award, Briefcase, MapPin, Sparkles, Pin } from "lucide-react";
import { darkroomConfig } from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const stepMs = Math.max(30, Math.floor(800 / value));
    const timer = setInterval(() => {
      current += 1;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepMs);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

interface Scene04AboutProps {
  onOpenDossier: () => void;
  onOpenCertificates: () => void;
}

export function Scene04About({
  onOpenDossier,
  onOpenCertificates,
}: Scene04AboutProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  return (
    <section
      id="scene-04"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#070405] border-t border-red-950/50 py-24 px-6 sm:px-10"
    >
      {/* Background: Pinned Corkboard Wall (Left shows candid travel/coffee/portrait photos) */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={darkroomConfig.scenes.about.image}
          alt="Darkroom corkboard wall with pinned photos"
          fill
          className="object-cover object-left sm:object-center"
          sizes="100vw"
        />
        {/* Keep left pinned photos bright & crisp, add deep dark gradient on the right for card contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-[#090405]/70 to-[#070405]/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070405] via-transparent to-[#070405]/75" />
      </motion.div>

      <div className="relative z-20 w-full max-w-7xl mx-auto pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Floating Pinned Career Notes (come & go smoothly below pinned images) */}
        <div className="lg:col-span-6 flex flex-col justify-end min-h-[260px] lg:min-h-[460px] space-y-2.5">
          <div className="space-y-2 max-w-md mt-auto">
            {darkroomConfig.scenes.about.pinnedNotes.map((note, idx) => (
              <motion.div
                key={note}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                className="flex items-start gap-2 px-3.5 py-2 rounded-lg bg-[#140a0c]/88 border border-red-900/45 backdrop-blur-md shadow-xl text-xs font-mono text-[#f5efe6]"
              >
                <Pin className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>{note}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: "ABOUT ME / THE STORY SO FAR" Darkroom Card */}
        <motion.div
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="min-w-0 lg:col-span-6"
        >
          <div className="rounded-2xl bg-[#11080a]/92 border border-red-800/45 backdrop-blur-lg p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.9)] space-y-5">
            {/* Card Header with Portrait Thumbnail */}
            <div className="flex items-center gap-4 pb-4 border-b border-white/10">
              <div className="relative h-16 w-16 rounded-xl overflow-hidden border-2 border-red-500/80 shadow-lg shrink-0">
                <Image
                  src={darkroomConfig.brand.portraitImage}
                  alt={darkroomConfig.brand.fullName}
                  fill
                  className="object-cover object-[center_18%]"
                />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-400 font-bold">
                  About Me
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#faf6ef]">
                  {darkroomConfig.scenes.about.storyTitle}
                </h2>
                <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-400 mt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-red-400" />
                  <span>Bangalore, India · 1 Month Notice</span>
                </div>
              </div>
            </div>

            {/* Bio Narrative */}
            <p className="text-sm sm:text-[15px] text-neutral-200 leading-relaxed font-normal">
              {darkroomConfig.scenes.about.bio}
            </p>

            {/* Personal Interests Pills (Exact 5 requested) */}
            <div className="space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                Off the Keyboard &amp; Darkroom Interests
              </div>
              <div className="flex flex-wrap gap-2">
                {darkroomConfig.scenes.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 rounded-full bg-[#faf6ef] text-[#140a0c] font-mono text-xs font-bold shadow-sm"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Animated Counting Stats */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
              {darkroomConfig.scenes.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded-xl bg-black/50 border border-red-900/35 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-black font-mono text-red-400">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[11px] text-neutral-300 font-mono mt-0.5 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Dossier Action Buttons (Work Experience + Trophy + 7 Certificates) */}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  darkroomAudio.playCameraShutter();
                  onOpenDossier();
                }}
                className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-bold shadow-[0_8px_24px_rgba(220,38,38,0.4)] transition-all cursor-pointer"
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>Experience &amp; Trophy</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  darkroomAudio.playCameraShutter();
                  onOpenCertificates();
                }}
                className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#faf6ef] border border-white/15 font-mono text-xs font-bold transition-all cursor-pointer"
              >
                <Award className="h-3.5 w-3.5 text-amber-400" />
                <span>7 Verified Certificates</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
