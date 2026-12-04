"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Award,
  Briefcase,
  MapPin,
  Pin,
  RotateCw,
  CheckCircle2,
  GraduationCap,
  Trophy,
  Calendar,
  Phone,
  Mail,
  Eye,
} from "lucide-react";
import { darkroomConfig, DarkroomCertificate } from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";
import { Tilt3D } from "@/components/darkroom/tilt-3d";
import { cn } from "@/lib/utils";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const stepMs = Math.max(30, Math.floor(800 / value));
    const timer = setInterval(() => {
      current += 1;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepMs);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

interface Scene04AboutProps {
  onOpenDossier: () => void;
  onOpenCertificates: () => void;
  onSelectCert: (cert: DarkroomCertificate) => void;
}

export function Scene04About({
  onOpenDossier,
  onOpenCertificates,
  onSelectCert,
}: Scene04AboutProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [portraitFlipped, setPortraitFlipped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1, 1.04]);

  return (
    <section
      id="scene-04"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#070405] border-t border-red-950/50 py-24 px-6 sm:px-10"
    >
      {/* Background: Pinned Corkboard Wall */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={darkroomConfig.scenes.about.image}
          alt="Darkroom corkboard wall with pinned photos"
          fill
          className="object-cover object-left sm:object-center opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070405] via-[#080405]/78 to-[#070405]" />
      </motion.div>

      <div id="about" className="relative z-20 w-full max-w-7xl mx-auto pt-10 space-y-20">
        {/* ── TOP ROW: Clear 3D Portrait Flip Frame (Left) + Story Card (Right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Clear Daylight Portrait in Interactive 3D Pinned Print Frame */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="min-w-0 lg:col-span-5 flex flex-col items-center space-y-5"
          >
            {/* Red Pushpin at Top */}
            <div className="relative z-30 -mb-7 h-5 w-5 rounded-full bg-gradient-to-br from-red-400 to-red-700 border border-red-200/70 shadow-[0_6px_12px_rgba(0,0,0,0.9)]" />

            <Tilt3D intensity={10} glare={!portraitFlipped} className="w-full max-w-[340px]">
              <div className="perspective-1200 w-full">
                <div
                  className={cn(
                    "relative w-full transition-transform duration-700 preserve-3d",
                    portraitFlipped ? "rotate-y-180" : ""
                  )}
                >
                  {/* ── FRONT FACE: Crystal Clear Portrait Photo ── */}
                  <div className="backface-hidden w-full bg-[#faf5ec] p-3 pb-4 rounded-sm shadow-[0_28px_80px_rgba(0,0,0,0.95)] border border-white/50">
                    <div className="relative aspect-[3/4] w-full rounded-xs overflow-hidden bg-slate-900">
                      <Image
                        src={darkroomConfig.brand.portraitImage}
                        alt={darkroomConfig.brand.fullName}
                        fill
                        priority
                        className="object-cover object-[center_14%]"
                        sizes="(max-width: 768px) 100vw, 340px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                      <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/75 border border-emerald-400/50 backdrop-blur-md flex items-center gap-1.5 text-[10px] font-mono text-emerald-300 font-bold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>CLEAR PROFILE</span>
                      </div>

                      <div className="absolute bottom-2.5 left-3 right-3 text-white">
                        <div className="text-sm font-black tracking-tight">
                          {darkroomConfig.brand.fullName}
                        </div>
                        <div className="text-[11px] font-mono text-red-300">
                          Full Stack Developer · 6+ Yrs Exp
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 px-1 flex items-center justify-between text-[#170c0d]">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#594648]">
                        Bangalore · Open to Lead Roles
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          darkroomAudio.playSwitchClick();
                          setPortraitFlipped(true);
                        }}
                        className="px-2.5 py-1 rounded bg-[#170c0d] hover:bg-red-700 text-[#faf6ef] font-mono text-[10px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <RotateCw className="h-3 w-3" />
                        <span>3D Flip Card</span>
                      </button>
                    </div>
                  </div>

                  {/* ── BACK FACE: Resume Quick Identity Dossier ── */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 w-full h-full bg-[#faf5ec] text-[#170c0d] p-5 rounded-sm shadow-[0_28px_80px_rgba(0,0,0,0.95)] border border-white/50 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between border-b border-[#dfd4c1] pb-3">
                        <div>
                          <div className="font-mono text-[10px] font-bold text-red-700 uppercase tracking-widest">
                            Archival ID // Quick Resume
                          </div>
                          <h3 className="text-lg font-black text-[#170c0d]">
                            {darkroomConfig.brand.fullName}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            darkroomAudio.playSwitchClick();
                            setPortraitFlipped(false);
                          }}
                          className="px-2.5 py-1 rounded bg-[#170c0d] hover:bg-red-700 text-white font-mono text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCw className="h-3 w-3" />
                          Photo
                        </button>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 text-red-700 shrink-0" />
                          <span className="font-mono font-semibold break-all">
                            {darkroomConfig.contact.email}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 text-red-700 shrink-0" />
                          <span className="font-mono font-semibold">
                            {darkroomConfig.contact.phone}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-red-700 shrink-0" />
                          <span className="font-medium">Bangalore, India · 1 Month Notice</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-white border border-[#dfd4c1] space-y-1.5">
                        <div className="font-mono text-[10px] font-bold uppercase text-red-700">
                          Core Architecture Stack
                        </div>
                        <p className="text-[11px] font-mono text-[#3a2a2c] leading-relaxed">
                          Python 3.12, Django, DRF, FastAPI, Laravel, PHP, React.js, Apache Kafka, MySQL, AWS (IAM), Docker, Kubernetes, Playwright, Postman
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-white border border-[#dfd4c1] space-y-1">
                        <div className="font-mono text-[10px] font-bold uppercase text-red-700">
                          Academic Foundation
                        </div>
                        <div className="text-[11px] font-bold">
                          B.Tech EEE — JNTUK (2018)
                        </div>
                        <div className="text-[11px] text-[#594648]">
                          Intermediate MPC (2014)
                        </div>
                      </div>
                    </div>

                    <a
                      href={darkroomConfig.brand.resumePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white font-mono text-xs font-bold text-center transition-colors"
                    >
                      Download Full Resume PDF
                    </a>
                  </div>
                </div>
              </div>
            </Tilt3D>

            {/* Pinned Milestone Notes */}
            <div className="space-y-2 w-full max-w-[340px]">
              {darkroomConfig.scenes.about.pinnedNotes.map((note, idx) => (
                <motion.div
                  key={note}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex items-start gap-2 px-3 py-2 rounded-lg bg-[#140a0c]/90 border border-red-900/45 backdrop-blur-md shadow-lg text-[11px] font-mono text-[#f5efe6]"
                >
                  <Pin className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: "ABOUT ME / THE STORY SO FAR" Darkroom Card */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="min-w-0 lg:col-span-7"
          >
            <Tilt3D intensity={5} glare={false} className="rounded-2xl">
              <div className="rounded-2xl bg-[#11080a]/92 border border-red-800/45 backdrop-blur-lg p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.9)] space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-400 font-bold">
                    Scene 04 // About Me &amp; Career Dossier
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#faf6ef] mt-1">
                    {darkroomConfig.scenes.about.storyTitle}
                  </h2>
                </div>

                <p className="text-sm sm:text-[15px] text-neutral-200 leading-relaxed font-normal">
                  {darkroomConfig.scenes.about.bio}
                </p>

                {/* Exact 5 Personal Interests */}
                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                    Interests &amp; Darkroom Passions
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {darkroomConfig.scenes.about.interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-3.5 py-1 rounded-full bg-[#faf6ef] text-[#140a0c] font-mono text-xs font-bold shadow-sm"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated Counting Stats */}
                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
                  {darkroomConfig.scenes.about.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-3 rounded-xl bg-black/50 border border-red-900/35 text-center"
                    >
                      <div className="text-2xl sm:text-3xl font-black font-mono text-red-400">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-[11px] text-neutral-300 font-mono mt-0.5 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Modal Action Buttons */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      darkroomAudio.playCameraShutter();
                      onOpenDossier();
                    }}
                    className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-bold shadow-[0_8px_24px_rgba(220,38,38,0.4)] transition-all cursor-pointer"
                  >
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>Expand Career Dossier</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      darkroomAudio.playCameraShutter();
                      onOpenCertificates();
                    }}
                    className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#faf6ef] border border-white/15 font-mono text-xs font-bold transition-all cursor-pointer"
                  >
                    <Award className="h-3.5 w-3.5 text-amber-400" />
                    <span>Browse All 7 Certificates</span>
                  </button>
                </div>
              </div>
            </Tilt3D>
          </motion.div>
        </div>

        {/* ── ON-SCROLL WORK EXPERIENCE & EDUCATION CONTACT SHEET (No Click Needed) ── */}
        <div id="expertise" className="space-y-8 pt-10 border-t border-red-950/60 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-red-400 font-bold">
                Complete Resume Record // 6 Years Experience
              </span>
              <h3 className="text-2xl sm:text-4xl font-black text-[#faf6ef] mt-1">
                Employment History, Responsibilities &amp; Education
              </h3>
            </div>
            <span className="font-mono text-xs text-neutral-400">
              Hover cards for 3D depth · Click trophies/certs to inspect
            </span>
          </div>

          {/* 3 Experience Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {darkroomConfig.experience.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="min-w-0 flex"
              >
                <Tilt3D intensity={6} className="w-full rounded-2xl flex">
                  <div className="w-full rounded-2xl bg-[#12080a]/95 border border-red-900/45 p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-2xl">
                    <div className="space-y-3.5">
                      {/* Company & Client Logos */}
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <div className="flex items-center gap-2 flex-wrap">
                          <div className="h-9 px-2.5 py-1 rounded-lg bg-white flex items-center justify-center shrink-0">
                            <Image
                              src={exp.logo}
                              alt={exp.company}
                              width={90}
                              height={28}
                              className="max-h-6 w-auto object-contain"
                              unoptimized
                            />
                          </div>
                          {exp.clientLogo && (
                            <div className="h-9 px-2 py-1 rounded-lg bg-white flex items-center justify-center shrink-0">
                              <Image
                                src={exp.clientLogo}
                                alt={exp.client || "Client"}
                                width={80}
                                height={28}
                                className="max-h-6 w-auto object-contain"
                                unoptimized
                              />
                            </div>
                          )}
                        </div>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-red-950/80 border border-red-700/45 text-red-200 whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-black text-lg text-white leading-snug">
                          {exp.company}
                        </h4>
                        <div className="text-xs font-mono text-red-300 font-semibold mt-0.5">
                          {exp.role} · {exp.location}
                        </div>
                        {exp.projectsLabel && (
                          <div className="text-[11px] font-mono text-amber-300 mt-1">
                            Projects: {exp.projectsLabel}
                          </div>
                        )}
                      </div>

                      {exp.award && (
                        <button
                          type="button"
                          onClick={() => {
                            darkroomAudio.playCameraShutter();
                            onSelectCert(darkroomConfig.certifications[0]);
                          }}
                          className="w-full text-left p-2.5 rounded-xl bg-amber-950/40 hover:bg-amber-950/65 border border-amber-500/40 text-[11px] font-mono text-amber-200 flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <Trophy className="h-4 w-4 text-amber-400 shrink-0" />
                          <span>{exp.award}</span>
                        </button>
                      )}

                      {/* Full Resume Responsibilities */}
                      <ul className="space-y-1.5">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2 text-xs text-neutral-300 leading-snug"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-black/60 border border-white/10 font-mono text-[10px] text-neutral-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt3D>
              </motion.div>
            ))}
          </div>

          {/* Education Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {darkroomConfig.education.map((edu) => (
              <Tilt3D key={edu.degree} intensity={6} glare={false} className="rounded-xl">
                <div className="rounded-xl bg-[#12080a]/90 border border-red-900/40 p-5 flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-red-950/90 border border-red-700/50 flex items-center justify-center shrink-0">
                    <GraduationCap className="h-5 w-5 text-red-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h4 className="font-bold text-sm sm:text-base text-white">
                        {edu.degree}
                      </h4>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-red-300 bg-red-950/70 px-2.5 py-0.5 rounded-full border border-red-800/50">
                        <Calendar className="h-3 w-3" />
                        {edu.year}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-amber-200/90 mt-0.5">
                      {edu.institution}
                    </div>
                    <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                      {edu.detail}
                    </p>
                  </div>
                </div>
              </Tilt3D>
            ))}
          </div>

          {/* 3D Trophy & 7 Verified Certificates Contact Sheet Strip */}
          <div id="certifications" className="space-y-4 pt-8 scroll-mt-24">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber-400" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-300 font-bold">
                  MicroGenesis Award Trophy &amp; 6 Verified Certificates (Click Any Print to Zoom)
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenCertificates}
                className="font-mono text-xs text-red-300 hover:text-white underline cursor-pointer"
              >
                Open Gallery View →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              {darkroomConfig.certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <Tilt3D intensity={12} className="rounded-lg">
                    <button
                      type="button"
                      onClick={() => {
                        darkroomAudio.playCameraShutter();
                        onSelectCert(cert);
                      }}
                      className="w-full text-left bg-[#f4ede2] p-1.5 pb-2 rounded-sm shadow-xl border border-white/40 group cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] w-full bg-black overflow-hidden">
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 50vw, 180px"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <Eye className="h-4 w-4 text-white" />
                        </div>
                      </div>
                      <div className="pt-1.5 px-0.5 text-[#170c0d]">
                        <div className="font-bold text-[10px] leading-tight line-clamp-1">
                          {cert.title}
                        </div>
                        <div className="font-mono text-[9px] text-[#7a3136] truncate">
                          {cert.date}
                        </div>
                      </div>
                    </button>
                  </Tilt3D>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
