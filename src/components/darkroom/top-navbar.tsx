"use client";

import { useState } from "react";
import { Volume2, VolumeX, Menu, X } from "lucide-react";
import { darkroomConfig } from "@/config/darkroom-config";
import { cn } from "@/lib/utils";

interface TopNavbarProps {
  activeSection: string;
  soundOn: boolean;
  onToggleSound: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export function TopNavbar({
  activeSection,
  soundOn,
  onToggleSound,
}: TopNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 py-3.5 bg-[#050505]/80 backdrop-blur-lg border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Brand Wordmark */}
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2 font-black text-lg sm:text-xl tracking-tight text-white hover:text-red-400 transition-colors cursor-pointer shrink-0"
        >
          <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
          <span>Venkatesh.</span>
        </button>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer",
                  isActive
                    ? "bg-white/10 text-white font-semibold"
                    : "text-neutral-400 hover:text-white"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Sound Toggle + Hire Me Pill */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className={cn(
              "hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono border transition-all cursor-pointer",
              soundOn
                ? "bg-red-950/70 border-red-500/60 text-red-200"
                : "bg-white/[0.04] border-white/10 text-neutral-400 hover:text-white"
            )}
            aria-label="Toggle studio darkroom sound"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5 text-red-400" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? "Sound" : "Muted"}</span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="px-4 py-1.5 rounded-full bg-[#f5efe6] hover:bg-red-600 text-[#050505] hover:text-white text-xs font-bold tracking-tight transition-all shadow-md cursor-pointer"
          >
            Hire Me
          </button>

          <a
            href={darkroomConfig.brand.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 text-[11px] font-mono text-neutral-200 transition-colors"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-1.5 rounded-lg bg-white/5 border border-white/10 text-neutral-200 cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-1.5 pb-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer",
                activeSection === item.id
                  ? "bg-red-600 text-white font-bold"
                  : "bg-white/5 text-neutral-300"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
