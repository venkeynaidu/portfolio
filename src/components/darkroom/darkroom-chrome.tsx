"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, MessageSquare, FileText } from "lucide-react";
import { darkroomConfig } from "@/config/darkroom-config";
import { Darkroom3DParticles } from "@/components/darkroom/darkroom-3d-particles";
import { cn } from "@/lib/utils";

interface DarkroomChromeProps {
  activeScene: number;
  flashTick: number;
  soundOn: boolean;
  onToggleSound: () => void;
  onJumpToScene: (index: number) => void;
}

const SCENE_LABELS = [
  "01 · Light On",
  "02 · Developing",
  "03 · Projects",
  "04 · About",
  "05 · Skills",
  "06 · Contact",
];

export function DarkroomChrome({
  activeScene,
  flashTick,
  soundOn,
  onToggleSound,
  onJumpToScene,
}: DarkroomChromeProps) {
  return (
    <>
      {/* 3D Perspective Floating Darkroom Dust & Safelight Bokeh Canvas */}
      <Darkroom3DParticles />

      {/* Subtle 35mm Analog Film Grain Overlay */}
      <div className="darkroom-grain pointer-events-none fixed inset-0 z-40 opacity-[0.045]" />

      {/* Camera Flash Transition Overlay */}
      <AnimatePresence>
        {flashTick > 0 && (
          <motion.div
            key={flashTick}
            initial={{ opacity: 0.42 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: "easeOut" }}
            className="pointer-events-none fixed inset-0 z-[60] bg-gradient-to-br from-white via-red-100 to-transparent mix-blend-screen"
          />
        )}
      </AnimatePresence>

      {/* Persistent Top-Left Name Badge (Never Covered by Content) */}
      <div className="fixed top-3.5 left-3.5 sm:top-6 sm:left-8 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onJumpToScene(0)}
          className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 border border-red-900/50 backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.6)] hover:border-red-500/70 transition-all cursor-pointer"
        >
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-red-500 shadow-[0_0_8px_#ef4444]" />
          </span>
          <span className="font-mono text-[11px] sm:text-sm font-bold tracking-[0.14em] sm:tracking-[0.18em] text-[#faf6ef] group-hover:text-red-300 transition-colors">
            {darkroomConfig.brand.topLeftName}
          </span>
        </button>
      </div>

      {/* Top-Right Sound & "Let's talk" Buttons — Scene 1 Only (per Darkroom Guide Rule) */}
      <AnimatePresence>
        {activeScene === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="fixed top-3.5 right-3.5 sm:top-6 sm:right-8 z-50 flex items-center gap-1.5 sm:gap-2.5"
          >
            <button
              type="button"
              onClick={onToggleSound}
              className={cn(
                "flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-semibold border backdrop-blur-md transition-all cursor-pointer shadow-lg",
                soundOn
                  ? "bg-red-950/85 border-red-500/70 text-red-200 shadow-[0_0_20px_rgba(220,38,38,0.35)]"
                  : "bg-black/80 border-white/15 text-neutral-300 hover:border-red-500/50 hover:text-white"
              )}
              aria-label="Toggle darkroom sound"
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5 text-red-400 shrink-0" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
              )}
              <span className="hidden sm:inline">{soundOn ? "Sound on" : "Sound off"}</span>
              <span className="sm:hidden">{soundOn ? "On" : "Sound"}</span>
            </button>

            <button
              type="button"
              onClick={() => onJumpToScene(5)}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold bg-[#f5efe6] text-[#110809] hover:bg-red-500 hover:text-white border border-white/20 shadow-[0_6px_22px_rgba(0,0,0,0.5)] transition-all cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Let&apos;s talk</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Bottom Film-Strip Scene Scrubber Indicator */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 border border-white/10 backdrop-blur-md shadow-2xl">
        {SCENE_LABELS.map((label, idx) => {
          const isCurrent = activeScene === idx;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onJumpToScene(idx)}
              className={cn(
                "px-2.5 py-1 rounded-full font-mono text-[11px] transition-all cursor-pointer whitespace-nowrap",
                isCurrent
                  ? "bg-red-600 text-white font-bold shadow-[0_0_12px_rgba(220,38,38,0.65)]"
                  : "text-neutral-400 hover:text-[#faf6ef] hover:bg-white/5"
              )}
            >
              {label}
            </button>
          );
        })}
        <a
          href={darkroomConfig.brand.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1 pl-2.5 border-l border-white/15 flex items-center gap-1 font-mono text-[11px] text-amber-300 hover:text-amber-200 transition-colors"
          title="Download Resume PDF"
        >
          <FileText className="h-3 w-3" />
          <span>Resume</span>
        </a>
      </div>
    </>
  );
}
