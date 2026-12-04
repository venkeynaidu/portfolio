"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { darkroomConfig } from "@/config/darkroom-config";

interface DarkroomLoaderProps {
  onComplete: () => void;
}

const PRELOAD_ASSETS = [
  darkroomConfig.brand.portraitImage,
  darkroomConfig.scenes.light.image,
  darkroomConfig.scenes.developing.image,
  darkroomConfig.scenes.projects.image,
  darkroomConfig.scenes.about.image,
  darkroomConfig.scenes.skills.image,
  darkroomConfig.scenes.contact.image,
  darkroomConfig.featuredProject.image,
  ...darkroomConfig.clippedProjects.map((p) => p.image),
];

export function DarkroomLoader({ onComplete }: DarkroomLoaderProps) {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let mounted = true;
    const uniqueAssets = Array.from(new Set(PRELOAD_ASSETS));
    const totalCount = uniqueAssets.length + (darkroomConfig.brand.turntableVideo ? 1 : 0);
    let loaded = 0;

    const finishLoading = () => {
      if (!mounted) return;
      setPercent(100);
      setTimeout(() => {
        if (!mounted) return;
        setVisible(false);
        setTimeout(() => {
          if (mounted) onComplete();
        }, 450);
      }, 280);
    };

    const markOneLoaded = () => {
      loaded += 1;
      if (loaded >= totalCount) {
        finishLoading();
      }
    };

    // Smooth visual progress tick + real asset preloading
    const stepTimer = setInterval(() => {
      if (!mounted) return;
      setPercent((prev) => {
        const target = Math.round((loaded / totalCount) * 100);
        if (prev < Math.max(target, 92)) {
          return Math.min(prev + 4, 96);
        }
        return prev;
      });
    }, 55);

    uniqueAssets.forEach((src) => {
      const img = new window.Image();
      img.onload = markOneLoaded;
      img.onerror = markOneLoaded;
      img.src = src;
    });

    if (darkroomConfig.brand.turntableVideo) {
      const vid = document.createElement("video");
      vid.preload = "auto";
      vid.muted = true;
      vid.src = darkroomConfig.brand.turntableVideo;
      vid.onloadeddata = markOneLoaded;
      vid.onerror = markOneLoaded;
    }

    // Guarantee loader never gets stuck even on slow mobile networks
    const failsafe = setTimeout(finishLoading, 2400);

    return () => {
      mounted = false;
      clearInterval(stepTimer);
      clearTimeout(failsafe);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060304] text-[#f5efe6] px-6 select-none"
        >
          {/* Glowing Darkroom Red Safelight Ambient Orb */}
          <div className="relative flex flex-col items-center">
            <div className="relative mb-7 flex items-center justify-center">
              <div className="h-20 w-20 rounded-full bg-red-600/25 blur-2xl animate-pulse" />
              <div className="absolute h-8 w-8 rounded-full bg-gradient-to-b from-red-400 to-red-700 shadow-[0_0_40px_12px_rgba(220,38,38,0.55)] border border-red-300/40" />
            </div>

            <div className="font-mono text-xs uppercase tracking-[0.28em] text-red-400/90 mb-2">
              35mm Silver Gelatin Exposure
            </div>

            <div className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#faf6ef] tabular-nums">
              Developing… {percent}%
            </div>

            {/* Tray Liquid Progress Bar */}
            <div className="mt-5 w-64 sm:w-80 h-1.5 rounded-full bg-red-950/60 border border-red-900/50 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-red-700 via-red-500 to-amber-300 shadow-[0_0_14px_rgba(239,68,68,0.8)]"
                initial={{ width: "0%" }}
                animate={{ width: `${percent}%` }}
                transition={{ duration: 0.15, ease: "linear" }}
              />
            </div>

            <div className="mt-3 font-mono text-[11px] text-neutral-500">
              Preparing darkroom safelights · {darkroomConfig.brand.fullName}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
