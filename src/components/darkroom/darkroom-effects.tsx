"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Darkroom3DParticles } from "@/components/darkroom/darkroom-3d-particles";

interface DarkroomEffectsProps {
  flashTick: number;
}

export function DarkroomEffects({ flashTick }: DarkroomEffectsProps) {
  return (
    <>
      {/* 3D Perspective Floating Darkroom Dust & Safelight Bokeh Canvas */}
      <Darkroom3DParticles />

      {/* Subtle 35mm Analog Film Grain Overlay */}
      <div className="darkroom-grain pointer-events-none fixed inset-0 z-40 opacity-[0.04]" />

      {/* Camera Flash Transition Overlay */}
      <AnimatePresence>
        {flashTick > 0 && (
          <motion.div
            key={flashTick}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            className="pointer-events-none fixed inset-0 z-[60] bg-gradient-to-br from-white via-red-100 to-transparent mix-blend-screen"
          />
        )}
      </AnimatePresence>
    </>
  );
}
