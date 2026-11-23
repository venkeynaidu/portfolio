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
import { CertificationsSection } from "@/components/certifications-section";
import { EducationAchievements } from "@/components/education-achievements";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { MulticolorBackground } from "@/components/ui/multicolor-background";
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

    // 8 Scene Documentary Mapping:
    // 0: Hero, 1: About, 2: Skills/Workstation, 3: Experience, 4: Projects, 5: Certifications, 6: Achievements, 7: Contact
    const sectionSceneMap: Record<string, number> = {
      hero: 0,
      about: 1,
      skills: 2,
      experience: 3,
      projects: 4,
      certifications: 5,
      achievements: 6,
      contact: 7,
    };

    const sectionIds = [
      "hero",
      "about",
      "skills",
      "experience",
      "projects",
      "certifications",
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
      {/* ── Dynamic Multi-Color Combined Gradient & Office GIF Ambience Background ── */}
      <MulticolorBackground />

      {/* ── Minimalist Luxury Floating Navigation ── */}
      <Navbar />

      {/* ── Interactive Content Storyboard Sections ── */}
      <main className="relative z-10 pointer-events-auto">
        <HeroSection />
        <AboutSection />
        <SkillsInteractive />
        <ExperienceTimeline />
        <ProjectsSection />
        <CertificationsSection />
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
