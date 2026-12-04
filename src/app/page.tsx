"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DarkroomLoader } from "@/components/darkroom/darkroom-loader";
import { TopNavbar } from "@/components/darkroom/top-navbar";
import { DarkroomEffects } from "@/components/darkroom/darkroom-effects";
import { Hero360Turntable } from "@/components/darkroom/hero-360-turntable";
import { Scene02Developing } from "@/components/darkroom/scene-02-developing";
import { Scene03Projects } from "@/components/darkroom/scene-03-projects";
import { Scene04About } from "@/components/darkroom/scene-04-about";
import { Scene05Skills } from "@/components/darkroom/scene-05-skills";
import { Scene06Contact } from "@/components/darkroom/scene-06-contact";
import {
  ProjectLightboxModal,
  CareerDossierModal,
  CertificatesGalleryModal,
} from "@/components/darkroom/darkroom-modals";
import {
  DarkroomProject,
  DarkroomCertificate,
} from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TRACKED_SECTIONS = [
  "home",
  "about",
  "expertise",
  "certifications",
  "skills",
  "projects",
  "contact",
];

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [flashTick, setFlashTick] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  const [selectedProject, setSelectedProject] =
    useState<DarkroomProject | null>(null);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [certsOpen, setCertsOpen] = useState(false);
  const [activeCert, setActiveCert] = useState<DarkroomCertificate | null>(
    null
  );

  const lastSectionRef = useRef("home");

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => {
          setActiveSection(id);
          if (lastSectionRef.current !== id) {
            lastSectionRef.current = id;
            setFlashTick((t) => t + 1);
            darkroomAudio.playCameraShutter();
          }
        },
        onEnterBack: () => {
          setActiveSection(id);
          if (lastSectionRef.current !== id) {
            lastSectionRef.current = id;
            setFlashTick((t) => t + 1);
            darkroomAudio.playCameraShutter();
          }
        },
      });
      triggers.push(trigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const handleToggleSound = () => {
    const nextState = darkroomAudio.toggle();
    setSoundOn(nextState);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen w-full max-w-[100vw] bg-[#050505] text-[#f5efe6] overflow-x-clip">
      {/* "Developing... %" Preloader */}
      {!loaded && <DarkroomLoader onComplete={() => setLoaded(true)} />}

      {/* Fixed Minimal Navbar (Venkatesh., Home..Contact, Hire Me) */}
      <TopNavbar
        activeSection={activeSection}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
      />

      {/* 3D Depth Particles, Analog Film Grain & Camera Flash */}
      <DarkroomEffects flashTick={flashTick} />

      {/* Mixed 360° Scroll-Scrubbed Studio Turntable + Darkroom Experience */}
      <main className="relative z-10 w-full overflow-x-clip">
        <Hero360Turntable
          onViewWork={() => scrollTo("projects")}
          onContact={() => scrollTo("contact")}
        />

        <Scene04About
          onOpenDossier={() => setDossierOpen(true)}
          onOpenCertificates={() => {
            setActiveCert(null);
            setCertsOpen(true);
          }}
          onSelectCert={(cert) => {
            setActiveCert(cert);
            setCertsOpen(true);
          }}
        />

        <Scene05Skills />

        <Scene02Developing onOpenProject={(p) => setSelectedProject(p)} />

        <Scene03Projects onOpenProject={(p) => setSelectedProject(p)} />

        <Scene06Contact />
      </main>

      {/* Interactive Lightbox Modals */}
      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      <CareerDossierModal
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        onOpenCert={(cert) => {
          setActiveCert(cert);
          setCertsOpen(true);
        }}
      />

      <CertificatesGalleryModal
        open={certsOpen}
        activeCert={activeCert}
        onSelectCert={(cert) => setActiveCert(cert)}
        onClose={() => {
          setCertsOpen(false);
          setActiveCert(null);
        }}
      />
    </div>
  );
}
