"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  ExternalLink,
  Trophy,
  Award,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Calendar,
  MapPin,
  Layers,
} from "lucide-react";
import {
  darkroomConfig,
  DarkroomProject,
  DarkroomCertificate,
} from "@/config/darkroom-config";
import { cn } from "@/lib/utils";

/* ── 1. Project Print Inspection Lightbox ───────────────────────────────── */
export function ProjectLightboxModal({
  project,
  onClose,
  onSelectProject,
}: {
  project: DarkroomProject | null;
  onClose: () => void;
  onSelectProject: (p: DarkroomProject) => void;
}) {
  const allProjects = [
    ...darkroomConfig.clippedProjects,
    ...darkroomConfig.archiveProjects,
  ];

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 18 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#110809] border border-red-900/50 text-[#f5efe6] shadow-[0_24px_80px_rgba(0,0,0,0.9)] p-5 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-red-950/90 text-red-300 border border-red-700/50">
                    PRINT {project.num} · {project.category}
                  </span>
                  <span className="font-mono text-xs text-neutral-400">
                    {project.period}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-red-300 font-medium mt-0.5">
                  {project.client} · {project.company}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-red-950 text-neutral-300 hover:text-white border border-white/10 transition-colors cursor-pointer shrink-0"
                aria-label="Close project lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-5">
              {/* Mockup Photographic Print */}
              <div className="md:col-span-5">
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden border-[6px] border-[#f3ece0] bg-black shadow-2xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="md:col-span-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {project.summary}
                  </p>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-red-400 mb-2.5">
                      Architectural Ownership &amp; Impact
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 bg-white/[0.03] border border-white/10 rounded-lg p-2.5"
                        >
                          <CheckCircle2 className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-2">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-red-950/50 text-red-200 border border-red-800/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Switcher between all 6 career prints */}
                <div className="pt-4 border-t border-white/10">
                  <div className="font-mono text-[11px] text-neutral-400 mb-2 flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-red-400" />
                    <span>Inspect another darkroom print:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {allProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onSelectProject(p)}
                        className={cn(
                          "px-2.5 py-1 rounded-lg font-mono text-[11px] border transition-all cursor-pointer",
                          p.id === project.id
                            ? "bg-red-600 border-red-400 text-white font-bold"
                            : "bg-white/5 border-white/10 text-neutral-300 hover:border-red-500/50"
                        )}
                      >
                        {p.num} · {p.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ── 2. Experience, Trophy & Education Dossier Modal ────────────────────── */
export function CareerDossierModal({
  open,
  onClose,
  onOpenCert,
}: {
  open: boolean;
  onClose: () => void;
  onOpenCert: (cert: DarkroomCertificate) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 18 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#110809] border border-red-900/50 text-[#f5efe6] shadow-2xl p-5 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-red-400 mb-1">
                  Darkroom Career Archive · 6+ Years
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Work Experience, Award Trophy &amp; Education
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-red-950 text-neutral-300 hover:text-white border border-white/10 cursor-pointer"
                aria-label="Close dossier"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Experience Cards with Real Company Logos & Trophy */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-300">
                <Briefcase className="h-4 w-4 text-red-400" />
                <span>Employment History</span>
              </div>

              {darkroomConfig.experience.map((exp) => (
                <div
                  key={exp.company}
                  className="rounded-xl bg-white/[0.03] border border-white/10 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="h-10 px-2.5 py-1 rounded-lg bg-white flex items-center justify-center shrink-0">
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          width={100}
                          height={32}
                          className="max-h-7 w-auto object-contain"
                          unoptimized
                        />
                      </div>
                      {exp.clientLogo && (
                        <div className="h-10 px-2.5 py-1 rounded-lg bg-white flex items-center justify-center shrink-0">
                          <Image
                            src={exp.clientLogo}
                            alt={exp.client || "Client"}
                            width={100}
                            height={32}
                            className="max-h-7 w-auto object-contain"
                            unoptimized
                          />
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-base text-white">
                          {exp.company}
                        </div>
                        <div className="text-xs text-red-300 font-medium">
                          {exp.role} {exp.client ? `· ${exp.client}` : ""}
                        </div>
                      </div>
                    </div>

                    <div className="text-xs font-mono text-neutral-300 flex flex-col sm:items-end gap-0.5">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-red-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 text-neutral-400">
                        <MapPin className="h-3 w-3 text-red-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {exp.award && (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 rounded-lg bg-amber-950/35 border border-amber-500/40">
                      <div className="flex items-center gap-2.5 text-xs text-amber-200 font-semibold">
                        <Trophy className="h-4 w-4 text-amber-400 shrink-0" />
                        <span>{exp.award}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenCert(darkroomConfig.certifications[0]);
                        }}
                        className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 border border-amber-400/40 text-xs font-mono font-bold cursor-pointer shrink-0"
                      >
                        Inspect Trophy Photo
                      </button>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-black/50 border border-white/10 font-mono text-[11px] text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-300">
                <GraduationCap className="h-4 w-4 text-red-400" />
                <span>Academic Qualifications</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {darkroomConfig.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-white">
                        {edu.degree}
                      </span>
                      <span className="font-mono text-xs text-red-300 bg-red-950/60 px-2 py-0.5 rounded border border-red-800/40">
                        {edu.year}
                      </span>
                    </div>
                    <div className="text-xs text-neutral-400 mt-1">
                      {edu.institution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ── 3. Verified Certificates & Awards Gallery Modal ────────────────────── */
export function CertificatesGalleryModal({
  open,
  activeCert,
  onSelectCert,
  onClose,
}: {
  open: boolean;
  activeCert: DarkroomCertificate | null;
  onSelectCert: (c: DarkroomCertificate | null) => void;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 18 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#110809] border border-red-900/50 text-[#f5efe6] shadow-2xl p-5 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-red-400 mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4" />
                  <span>7 Official Awards &amp; Certifications</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Honors, Trophy &amp; AI/Cloud Credentials
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-red-950 text-neutral-300 hover:text-white border border-white/10 cursor-pointer"
                aria-label="Close certificates gallery"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeCert ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h4 className="text-xl font-bold text-white">
                      {activeCert.title}
                    </h4>
                    <p className="text-xs text-red-300 font-mono">
                      {activeCert.issuer} · {activeCert.date} · ID: {activeCert.code}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {activeCert.verifyUrl && (
                      <a
                        href={activeCert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <span>Verify Online</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectCert(null)}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono cursor-pointer"
                    >
                      All 7 Certificates
                    </button>
                  </div>
                </div>

                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/15 bg-black">
                  <Image
                    src={activeCert.image}
                    alt={activeCert.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {darkroomConfig.certifications.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => onSelectCert(cert)}
                    className="group text-left rounded-xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-red-500/60 transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full bg-black overflow-hidden">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 350px"
                      />
                    </div>
                    <div className="p-3.5 space-y-1 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-red-400">
                        <Award className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{cert.date}</span>
                      </div>
                      <div className="font-bold text-sm text-white group-hover:text-red-300 transition-colors line-clamp-2">
                        {cert.title}
                      </div>
                      <div className="text-xs text-neutral-400 truncate">
                        {cert.issuer}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
