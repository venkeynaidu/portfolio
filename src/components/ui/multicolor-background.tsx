"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Building, Palette, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

type BgMode = "combined" | "multicolor" | "office";

export function MulticolorBackground() {
  const [mode, setMode] = useState<BgMode>("combined");
  const [activeOfficeGif, setActiveOfficeGif] = useState<string>("/office/developer-workstation.gif");

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-50 transition-colors duration-500">
      {/* ── Multi-Color Combined Gradient Mesh ───────────────────────────────── */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          mode === "office" ? "opacity-25" : "opacity-100"
        )}
      >
        {/* Dynamic Multi-Color Animated Floating Blobs */}
        {/* Blob 1: Sapphire Sky Blue (Top Left) */}
        <motion.div
          className="absolute -top-24 -left-20 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-sky-400/35 via-blue-500/25 to-cyan-300/30 blur-[90px]"
          animate={{
            x: [0, 40, -20, 0],
            y: [0, 30, -10, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Blob 2: Royal Indigo & Violet Purple (Top Right) */}
        <motion.div
          className="absolute top-10 -right-24 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-indigo-500/30 via-purple-500/25 to-pink-400/20 blur-[100px]"
          animate={{
            x: [0, -35, 20, 0],
            y: [0, 45, -25, 0],
            scale: [1, 0.95, 1.06, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Blob 3: Emerald & Mint Green (Center / Left) */}
        <motion.div
          className="absolute top-[42%] -left-32 w-[520px] h-[520px] rounded-full bg-gradient-to-r from-emerald-400/25 via-teal-400/25 to-sky-400/20 blur-[95px]"
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.05, 0.96, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Blob 4: Warm Sunlit Amber & Sunset Coral (Center / Right) */}
        <motion.div
          className="absolute top-[52%] -right-28 w-[540px] h-[540px] rounded-full bg-gradient-to-tl from-amber-400/30 via-orange-400/20 to-rose-400/25 blur-[100px]"
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 35, -35, 0],
            scale: [1, 0.94, 1.08, 1],
          }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Blob 5: Deep Cobalt & Cyan Glow (Bottom Center) */}
        <motion.div
          className="absolute -bottom-24 left-[20%] w-[620px] h-[620px] rounded-full bg-gradient-to-t from-blue-600/25 via-indigo-400/20 to-teal-300/25 blur-[110px]"
          animate={{
            x: [0, 30, -40, 0],
            y: [0, -25, 30, 0],
            scale: [1, 1.06, 0.94, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ── Office GIF Ambience Layer ────────────────────────────────────────── */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          mode === "multicolor" ? "opacity-0" : mode === "office" ? "opacity-35" : "opacity-15"
        )}
      >
        <Image
          src={activeOfficeGif}
          alt="Office Atmosphere"
          fill
          unoptimized
          className="object-cover object-center filter grayscale-[30%] contrast-[1.15]"
        />
        {/* Soft Multi-Color Tint Gradient on top of GIF */}
        <div className="absolute inset-0 bg-gradient-to-tr from-sky-900/20 via-transparent to-indigo-900/20 mix-blend-overlay" />
      </div>

      {/* ── Architectural Structural Technical Hairline Grid ────────────────── */}
      <div className="absolute inset-0 bg-light-grid opacity-35" />

      {/* ── Luminous Contrast Enhancer (Guarantees 100% Text Readability) ───── */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/70 pointer-events-none" />

      {/* ── Interactive Background Mode Switcher (Bottom Left Floating Pill) ── */}
      <div className="fixed bottom-4 left-4 z-40 pointer-events-auto hidden sm:flex items-center gap-1.5 p-1 rounded-full bg-white/90 border border-slate-200/90 shadow-lg backdrop-blur-md text-xs font-medium text-slate-700">
        <span className="text-[10px] font-mono font-bold text-slate-500 uppercase px-2">Theme</span>
        <button
          onClick={() => setMode("combined")}
          className={cn(
            "px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all",
            mode === "combined"
              ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          )}
        >
          <Sparkles className="h-3 w-3" />
          <span>Combined</span>
        </button>
        <button
          onClick={() => setMode("multicolor")}
          className={cn(
            "px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all",
            mode === "multicolor"
              ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          )}
        >
          <Palette className="h-3 w-3" />
          <span>Multi-Color</span>
        </button>
        <button
          onClick={() => setMode("office")}
          className={cn(
            "px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all",
            mode === "office"
              ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          )}
        >
          <Building className="h-3 w-3" />
          <span>Office GIF</span>
        </button>
      </div>
    </div>
  );
}
