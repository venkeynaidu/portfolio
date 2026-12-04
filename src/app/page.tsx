"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DarkroomLoader } from "@/components/darkroom/darkroom-loader";
import { DarkroomChrome } from "@/components/darkroom/darkroom-chrome";
import { Scene01Light } from "@/components/darkroom/scene-01-light";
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

const SCENE_IDS = [
  "scene-01",
  "scene-02",
  "scene-03",
  "scene-04",
  "scene-05",
  "scene-06",
];

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [flashTick, setFlashTick] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  const [selectedProject, setSelectedProject] =
    useState<DarkroomProject | null>(null);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [certsOpen, setCertsOpen] = useState(false);
  const [activeCert, setActiveCert] = useState<DarkroomCertificate | null>(
    null
  );

  const lastSceneRef = useRef(0);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    SCENE_IDS.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (!el) return;

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 52%",
        end: "bottom 48%",
        onEnter: () => {
          setActiveScene(idx);
          if (lastSceneRef.current !== idx) {
            lastSceneRef.current = idx;
            setFlashTick((t) => t + 1);
            darkroomAudio.playCameraShutter();
          }
        },
        onEnterBack: () => {
          setActiveScene(idx);
          if (lastSceneRef.current !== idx) {
            lastSceneRef.current = idx;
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

  const handleJumpToScene = (idx: number) => {
    const id = SCENE_IDS[idx];
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen w-full max-w-[100vw] bg-[#070405] text-[#f5efe6] overflow-x-clip">
      {/* "Developing... %" Preloader */}
      {!loaded && <DarkroomLoader onComplete={() => setLoaded(true)} />}

      {/* Fixed Top-Left Name, Scene-1 Sound & Let's Talk Buttons, Flash & Grain */}
      <DarkroomChrome
        activeScene={activeScene}
        flashTick={flashTick}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onJumpToScene={handleJumpToScene}
      />

      {/* 6 Cinematic Scroll-Driven Darkroom Scenes */}
      <main className="relative z-10 w-full overflow-x-clip">
        <Scene01Light
          onNextScene={() => handleJumpToScene(1)}
          onJumpToContact={() => handleJumpToScene(5)}
        />
        <Scene02Developing onOpenProject={(p) => setSelectedProject(p)} />
        <Scene03Projects onOpenProject={(p) => setSelectedProject(p)} />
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
        <Scene06Contact />
      </main>

      {/* Lightbox Modals */}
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
