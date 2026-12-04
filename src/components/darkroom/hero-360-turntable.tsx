"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowDown, ArrowRight, Play, Pause } from "lucide-react";
import { darkroomAudio } from "@/lib/darkroom-audio";

interface Hero360TurntableProps {
  onViewWork: () => void;
  onContact: () => void;
}

const TOTAL_FRAMES = 72;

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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const lastDrawnFrameRef = useRef<number>(-1);

  const [phaseIdx, setPhaseIdx] = useState(0);
  const [autoSpin, setAutoSpin] = useState(false);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    targetProgressRef.current = latest;
    if (latest < 0.34) setPhaseIdx(0);
    else if (latest < 0.68) setPhaseIdx(1);
    else setPhaseIdx(2);
  });

  // Preload all 72 ultra-fast WebP frames directly into GPU-ready memory
  useEffect(() => {
    let mounted = true;

    const drawFrame = (index: number) => {
      const canvas = canvasRef.current;
      const img = framesRef.current[index];
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawnFrameRef.current = index;
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      const padded = String(i).padStart(3, "0");
      img.decoding = "async";
      img.onload = () => {
        if (!mounted) return;
        framesRef.current[i] = img;
        // Draw frame 0 immediately on arrival
        if (i === 0 && lastDrawnFrameRef.current === -1) {
          drawFrame(0);
        }
      };
      img.src = `/darkroom/turntable-frames/frame_${padded}.webp`;
    }

    return () => {
      mounted = false;
    };
  }, []);

  // 60fps requestAnimationFrame loop (zero video seek lag or hang!)
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      if (autoSpin) {
        smoothProgressRef.current = (smoothProgressRef.current + 0.0038) % 1;
      } else {
        smoothProgressRef.current +=
          (targetProgressRef.current - smoothProgressRef.current) * 0.22;
      }

      const clamped = Math.min(Math.max(smoothProgressRef.current, 0), 0.9999);
      const targetIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(clamped * (TOTAL_FRAMES - 1)))
      );

      if (targetIdx !== lastDrawnFrameRef.current) {
        const canvas = canvasRef.current;
        // Find nearest loaded frame so even partial preload stays smooth
        let drawIdx = targetIdx;
        if (!framesRef.current[drawIdx]) {
          for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
            if (framesRef.current[targetIdx - offset]) {
              drawIdx = targetIdx - offset;
              break;
            }
            if (framesRef.current[targetIdx + offset]) {
              drawIdx = targetIdx + offset;
              break;
            }
          }
        }
        const img = framesRef.current[drawIdx];
        if (canvas && img && img.complete && img.naturalWidth > 0) {
          const ctx = canvas.getContext("2d");
          if (ctx) {
            if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
              canvas.width = img.naturalWidth;
              canvas.height = img.naturalHeight;
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            lastDrawnFrameRef.current = targetIdx;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpin]);

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const rimLightX = useTransform(scrollYProgress, [0, 0.5, 1], ["-25%", "25%", "-25%"]);
  const activeHeadline = HEADLINES[phaseIdx];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-[220vh] w-full bg-[#050505]"
    >
      {/* Sticky Full-Viewport 360° Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-8 px-5 sm:px-10">
        {/* Studio Deep #050505 Backdrop + Subtle Crimson Rim Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_46%,rgba(127,29,29,0.2),#070506_58%,#050505_85%)]"
        />
        <motion.div
          aria-hidden="true"
          style={{ x: rimLightX }}
          className="pointer-events-none absolute top-[15%] left-1/2 -translate-x-1/2 h-[540px] w-[540px] rounded-full bg-red-600/18 blur-[120px] z-0"
        />

        {/* Seamless 60fps 360° Turntable Canvas (Zero Seek Freeze, Zero Borders) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="relative w-full max-w-[980px] h-[76vh] sm:h-[86vh] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              style={{
                maskImage:
                  "radial-gradient(ellipse 68% 82% at 50% 48%, black 44%, rgba(0,0,0,0.68) 64%, transparent 86%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 82% at 50% 48%, black 44%, rgba(0,0,0,0.68) 64%, transparent 86%)",
              }}
              className="w-full h-full object-contain mix-blend-lighten"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/65" />
          </div>
        </div>

        {/* Top Bar Control (Auto-Rotate Toggle Only) */}
        <div className="relative z-20 max-w-7xl w-full mx-auto flex items-center justify-end pt-2">
          <button
            type="button"
            onClick={() => {
              darkroomAudio.playSwitchClick();
              setAutoSpin((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-950/75 hover:bg-red-900/80 border border-red-700/50 backdrop-blur-md font-mono text-[11px] text-red-100 transition-colors cursor-pointer"
          >
            {autoSpin ? (
              <>
                <Pause className="h-3 w-3 text-amber-300" />
                <span>Scrub on Scroll</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-amber-300" />
                <span>Auto-Rotate 360°</span>
              </>
            )}
          </button>
        </div>

        {/* Hero Typography: Left Kinetic Headlines · Center Open for 360° Person · Right CTAs */}
        <div className="relative z-20 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-6 my-auto">
          <div className="lg:col-span-5 space-y-2 text-center lg:text-left pt-44 sm:pt-56 lg:pt-0">
            <motion.div
              key={`eye-${phaseIdx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.22em] text-red-400 uppercase drop-shadow"
            >
              {activeHeadline.eyebrow}
            </motion.div>

            <motion.h1
              key={`h1-${phaseIdx}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tighter leading-[0.95] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)]"
            >
              {activeHeadline.line1}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#faf6ef] via-red-300 to-red-500">
                {activeHeadline.line2}
              </span>
            </motion.h1>
          </div>

          <div className="hidden lg:block lg:col-span-3" />

          <div className="lg:col-span-4 space-y-4 text-center lg:text-right">
            <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed max-w-sm mx-auto lg:ml-auto lg:mr-0 drop-shadow">
              {activeHeadline.sub}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 pt-1">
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/60 hover:bg-white/15 border border-white/20 text-white text-xs font-bold backdrop-blur-md transition-all cursor-pointer"
              >
                <span>Contact Me</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-neutral-400">
            <ArrowDown className="h-3.5 w-3.5 text-red-500 animate-bounce" />
            <span>Scroll to rotate 360°</span>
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
