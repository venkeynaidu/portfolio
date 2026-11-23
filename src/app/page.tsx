"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { SkillsInteractive } from "@/components/skills-interactive";
import { ProjectsSection } from "@/components/projects-section";
import { EducationAchievements } from "@/components/education-achievements";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { SceneNav } from "@/components/ui/scene-nav";
import { PersistentCanvas } from "@/components/3d/persistent-canvas";
import { CinematicOverlay } from "@/components/ui/cinematic-overlay";
import { PortfolioProvider, usePortfolio } from "@/context/portfolio-context";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function PortfolioHome() {
  const {
    activeScene,
    setActiveScene,
    scrollProgress,
    setScrollProgress,
    activeProjectWorld,
    activeCompanyOffice,
  } = usePortfolio();

  useEffect(() => {
    // Total page scroll progress tracker
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = Math.min(Math.max(window.scrollY / totalScroll, 0), 1);
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // 7 Scene Documentary Mapping:
    // 0: Hero, 1: About, 2: Skills/Workstation, 3: Experience, 4: Projects/World, 5: Achievements, 6: Contact
    const sectionSceneMap: Record<string, number> = {
      hero: 0,
      about: 1,
      skills: 2,
      experience: 3,
      projects: 4,
      achievements: 5,
      contact: 6,
    };

    const sectionIds = [
      "hero",
      "about",
      "skills",
      "experience",
      "projects",
      "achievements",
      "contact",
    ];

    const triggers: ScrollTrigger[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const sceneNum = sectionSceneMap[id] ?? 0;
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => setActiveScene(sceneNum),
          onEnterBack: () => setActiveScene(sceneNum),
        });
        triggers.push(trigger);
      }
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      triggers.forEach((t) => t.kill());
    };
  }, [setActiveScene, setScrollProgress]);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 selection:bg-sky-500 selection:text-white overflow-x-hidden">
      {/* ── Realistic Executive Office Environment Backdrop (Matches Reference Architecture) ── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.22] filter blur-[0.5px] transform scale-[1.02]"
          style={{ backgroundImage: `url('/executive-conference-room.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/40 to-slate-50/80" />
      </div>

      {/* ── Persistent 3D Cinematic Developer Experience Stage (60 FPS Locked) ── */}
      <PersistentCanvas
        sceneIndex={activeScene}
        scrollProgress={scrollProgress}
        activeProjectWorld={activeProjectWorld}
        activeCompanyOffice={activeCompanyOffice}
      />

      {/* ── Documentary Cinematic Film Bars & Lower-Third Chapter Cards ── */}
      <CinematicOverlay />

      {/* ── Precision Custom Mouse Cursor ── */}
      <CustomCursor />

      {/* ── Minimalist Luxury Floating Navigation ── */}
      <Navbar />

      {/* ── Side Scene Navigation & Progress Track ── */}
      <SceneNav activeScene={activeScene} scrollProgress={scrollProgress} />

      {/* ── Interactive Content Storyboard Sections ── */}
      <main className="relative z-10 pointer-events-auto">
        <HeroSection />
        <AboutSection />
        <SkillsInteractive />
        <ExperienceTimeline />
        <ProjectsSection />
        <EducationAchievements />
        <ContactSection />
      </main>

      {/* ── Executive Footer ── */}
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <PortfolioProvider>
      <PortfolioHome />
    </PortfolioProvider>
  );
}
