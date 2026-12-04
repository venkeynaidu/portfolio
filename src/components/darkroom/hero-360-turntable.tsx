"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowDown, ArrowRight, Rotate3d, Play, Pause } from "lucide-react";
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
  const videoRef = useRef<HTMLVideoElement>(null);

  const [angleDeg, setAngleDeg] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [autoSpin, setAutoSpin] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Track exact scroll progress for smooth video frame scrubbing & kinetic typography
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    targetProgressRef.current = latest;
    const deg = Math.round(latest * 360);
    setAngleDeg(deg);
    if (latest < 0.34) setPhaseIdx(0);
    else if (latest < 0.68) setPhaseIdx(1);
    else setPhaseIdx(2);
  });

  // High-precision rAF frame-by-frame scrubber (prevents scroll jumpiness)
  useEffect(() => {
    let rafId = 0;

    const syncFrame = () => {
      const video = videoRef.current;
      if (video && video.readyState >= 2 && video.duration > 0) {
        if (!autoSpin) {
          // Smooth exponential interpolation between current scrub and target scroll progress
          smoothProgressRef.current +=
            (targetProgressRef.current - smoothProgressRef.current) * 0.18;

          const clamped = Math.min(Math.max(smoothProgressRef.current, 0), 0.995);
          const nextTime = clamped * video.duration;

          if (Math.abs(video.currentTime - nextTime) > 0.016) {
            video.currentTime = nextTime;
          }
        }
      }
      rafId = requestAnimationFrame(syncFrame);
    };

    rafId = requestAnimationFrame(syncFrame);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpin]);

  // Toggle between scroll-driven scrub & continuous smooth loop preview
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (autoSpin) {
      video.playbackRate = 0.85;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [autoSpin]);

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const rimLightX = useTransform(scrollYProgress, [0, 0.5, 1], ["-25%", "25%", "-25%"]);
  const activeHeadline = HEADLINES[phaseIdx];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-[240vh] w-full bg-[#050505]"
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

        {/* Centered Full-Studio Seamless 360° Turntable Video (Zero Rectangular Borders or Watermark!) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="relative w-full max-w-[1160px] h-[78vh] sm:h-[88vh] flex items-center justify-center">
            <video
              ref={videoRef}
              src={darkroomConfig.brand.turntableVideo}
              muted
              loop
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
              style={{
                maskImage:
                  "radial-gradient(ellipse 56% 78% at 50% 48%, black 38%, rgba(0,0,0,0.65) 56%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 56% 78% at 50% 48%, black 38%, rgba(0,0,0,0.65) 56%, transparent 78%)",
              }}
              className={cn(
                "w-full h-full object-cover object-[50%_18%] scale-[1.06] mix-blend-lighten transition-opacity duration-500",
                videoReady ? "opacity-100" : "opacity-0"
              )}
            />
            {/* Soft Studio Top & Bottom Fade Into #050505 */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/85 via-transparent to-[#050505]/85 hidden lg:block" />
          </div>
        </div>

        {/* Top Bar Status & Interactive 360° Auto-Orbit Switch */}
        <div className="relative z-20 max-w-7xl w-full mx-auto flex items-center justify-between gap-2 pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-md font-mono text-[10px] sm:text-[11px] text-neutral-300">
            <Rotate3d className="h-3.5 w-3.5 text-red-400" />
            <span>360° STUDIO ORBIT · {autoSpin ? "AUTO-LOOP" : `${angleDeg}°`}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              darkroomAudio.playSwitchClick();
              setAutoSpin((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/75 hover:bg-red-900/80 border border-red-700/50 backdrop-blur-md font-mono text-[10px] sm:text-[11px] text-red-100 transition-colors cursor-pointer"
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

        {/* Main Hero Composition: Left Kinetic Headlines · Center Open for 360° Person · Right CTAs */}
        <div className="relative z-20 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-6 my-auto">
          {/* Left Column: Kinetic Swapping Headlines (test.mp4 layout) */}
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

          {/* Center 3-column spacer keeping 360° rotating portrait completely unobstructed */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column: Spec Copy + View My Work / Contact Me */}
          <div className="lg:col-span-4 space-y-4 text-center lg:text-right">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              {"// DEVELOPING SCALABLE ARCHITECTURES"}
            </div>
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

        {/* Bottom Scrub Bar */}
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
