"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePortfolio } from "@/context/portfolio-context";
import { getExperienceForOffice, getProjectsForWorld } from "@/lib/world-mapping";

interface Chapter {
  key: string;
  number: string;
  title: string;
  subtitle: string;
}

const SCENE_CHAPTERS: Record<number, Omit<Chapter, "key">> = {
  0: { number: "01", title: "Executive Introduction", subtitle: "Garaga Venkatesh · Senior Full Stack Engineer (6+ Years)" },
  1: { number: "02", title: "Engineering Profile", subtitle: "Air-gapped defense, high-throughput ERPs & system architecture" },
  2: { number: "03", title: "Technical Workstation", subtitle: "Python (Django/FastAPI), React.js, Kafka, Kubernetes & Cloud" },
  3: { number: "04", title: "Professional Experience", subtitle: "MicroGenesis CADSoft (ADA) · Tulasi Tech · Arowana Consulting" },
  4: { number: "05", title: "Industry 3D Exhibition", subtitle: "Dedicated realistic environments for each enterprise production system" },
  5: { number: "06", title: "Milestones & Credentials", subtitle: "B.Tech ECE (JNTUK 70%), ADA Air-Gapped Clearance & 100% Release Record" },
  6: { number: "07", title: "Executive Connect", subtitle: "Available on 1 Month Notice · Bengaluru, India & Global Remote" },
};

const WORLD_LABELS: Record<string, string> = {
  poultry: "Poultry Farm ERP · Hatching Logistics, Biometrics & Feeding",
  beverage: "Beverage Production & Bottling · Radico Khaitan / SBL Systems",
  defence: "ADA Defense Operations · Air-Gapped AI Video & Whisper MoM",
  ecommerce: "Digital Retail Platform · High-Concurrency Checkout & Delivery",
  hardware: "Embedded IoT Lab · Multi-Axis Servo Robotics & Telemetry",
  community: "Catholica Platform · Verified Community Portal & RBAC Security",
};

export function CinematicOverlay() {
  const { activeScene, activeProjectWorld, activeCompanyOffice } = usePortfolio();
  const [showChapter, setShowChapter] = useState(false);
  const [opened, setOpened] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const chapter: Chapter = useMemo(() => {
    if (activeScene === 3) {
      const exp = getExperienceForOffice(activeCompanyOffice);
      return {
        key: `office-${activeCompanyOffice}`,
        number: "04",
        title: exp?.company ?? "Professional Experience",
        subtitle: exp ? `${exp.role} · ${exp.period}` : "",
      };
    }
    if (activeScene === 4) {
      const projects = getProjectsForWorld(activeProjectWorld);
      return {
        key: `world-${activeProjectWorld}`,
        number: "05",
        title: projects.map((p) => p.title.split(" (")[0]).join(" & "),
        subtitle: WORLD_LABELS[activeProjectWorld] ?? "Interactive 3D Production System",
      };
    }
    const c = SCENE_CHAPTERS[activeScene] ?? SCENE_CHAPTERS[0];
    return { key: `scene-${activeScene}`, ...c };
  }, [activeScene, activeProjectWorld, activeCompanyOffice]);

  useEffect(() => {
    const t = setTimeout(() => setOpened(true), 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setShowChapter(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShowChapter(false), 3400);
    return () => clearTimeout(timer.current);
  }, [chapter.key]);

  return (
    <div className="pointer-events-none fixed inset-0 z-30" aria-hidden>
      {/* Subtle fade-in on mount */}
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ opacity: 1 }}
        animate={{ opacity: opened ? 0 : 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Documentary Cinematic Accent Bars (Warm Charcoal & Gold Hairline) */}
      <motion.div
        className="absolute inset-x-0 top-0 bg-slate-900/90 border-b border-sky-400/30"
        animate={{ height: showChapter ? "2.5vh" : "0vh" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 bg-slate-900/90 border-t border-sky-400/30"
        animate={{ height: showChapter ? "2.5vh" : "0vh" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />

      {/* Lower-Third Chapter Card with High-Contrast Luxury Corporate Styling */}
      <AnimatePresence mode="wait">
        {showChapter && (
          <motion.div
            key={chapter.key}
            className="absolute left-4 sm:left-12 bottom-[5vh] max-w-[min(620px,calc(100vw-2rem))] p-4 sm:p-5 rounded-2xl bg-white/95 border border-slate-200/90 backdrop-blur-md shadow-2xl shadow-slate-900/10 pointer-events-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="block h-1.5 w-6 rounded-full bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600" />
              <span className="text-[11px] tracking-widest uppercase text-sky-700 font-mono font-extrabold">
                Scene {chapter.number} // Cinematic Documentary
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-black text-slate-900 leading-tight tracking-tight">
              {chapter.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 font-medium">
              {chapter.subtitle}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
