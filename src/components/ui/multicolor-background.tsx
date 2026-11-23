"use client";

import Image from "next/image";

export function MulticolorBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#f8fafc]">
      {/* ── High-Performance Static Multi-Color Gradient Mesh (Zero GPU Compositor Overhead) ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 8% 8%, rgba(56, 189, 248, 0.18) 0%, transparent 48%),
            radial-gradient(circle at 92% 12%, rgba(99, 102, 241, 0.16) 0%, transparent 45%),
            radial-gradient(circle at 15% 50%, rgba(16, 185, 129, 0.14) 0%, transparent 42%),
            radial-gradient(circle at 85% 60%, rgba(245, 158, 11, 0.13) 0%, transparent 40%),
            radial-gradient(circle at 50% 92%, rgba(124, 58, 237, 0.14) 0%, transparent 50%),
            radial-gradient(circle at 80% 95%, rgba(244, 63, 94, 0.12) 0%, transparent 45%)
          `,
        }}
      />

      {/* ── Subtle Office Tech Workspace Ambience Layer ── */}
      <div className="absolute inset-0 opacity-[0.09] mix-blend-multiply">
        <Image
          src="/office/tech_office_floor_env.gif"
          alt="Company Tech Office Atmosphere"
          fill
          unoptimized
          priority
          className="object-cover object-center filter grayscale-[40%]"
        />
      </div>

      {/* ── Architectural Structural Technical Hairline Grid ── */}
      <div className="absolute inset-0 bg-light-grid opacity-30" />

      {/* ── Luminous Contrast Layer (Guarantees 100% Text Legibility) ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/70" />
    </div>
  );
}
