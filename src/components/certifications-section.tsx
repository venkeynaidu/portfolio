"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Eye,
  Calendar,
  Sparkles,
  Bot,
  X,
  ShieldCheck,
  FileCheck,
  Clock,
  User,
} from "lucide-react";
import { portfolioData, CertificationItem } from "@/data/portfolio-data";
import { SlideIn } from "@/components/ui/slide-in";
import { cn } from "@/lib/utils";

const cardThemeStyles = {
  purple: {
    card: "vibrant-card-purple",
    badge: "bg-purple-100 text-purple-800 border-purple-300",
    accent: "text-purple-700",
    ring: "focus:ring-purple-500",
  },
  sky: {
    card: "vibrant-card-cyan",
    badge: "bg-sky-100 text-sky-800 border-sky-300",
    accent: "text-sky-700",
    ring: "focus:ring-sky-500",
  },
  emerald: {
    card: "vibrant-card-emerald",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
    accent: "text-emerald-700",
    ring: "focus:ring-emerald-500",
  },
  amber: {
    card: "vibrant-card-amber",
    badge: "bg-amber-100 text-amber-800 border-amber-300",
    accent: "text-amber-700",
    ring: "focus:ring-amber-500",
  },
  indigo: {
    card: "vibrant-card-purple",
    badge: "bg-indigo-100 text-indigo-800 border-indigo-300",
    accent: "text-indigo-700",
    ring: "focus:ring-indigo-500",
  },
};

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Credentials (7)" },
    { id: "awards", label: "🏆 MicroGenesis Honor" },
    { id: "gov", label: "🇮🇳 Govt & Skill India" },
    { id: "genai", label: "Generative AI & LLMs" },
    { id: "cloud", label: "Google Cloud & Enterprise" },
    { id: "tools", label: "Claude & AI Coding" },
  ];

  const filteredCerts = portfolioData.certifications.filter((cert) => {
    if (filter === "all") return true;
    if (filter === "awards")
      return cert.id === "microgenesis-outstanding-performance";
    if (filter === "gov")
      return cert.id === "skill-india-web-developer";
    if (filter === "genai")
      return (
        cert.id === "google-cloud-genai" ||
        cert.id === "simplilearn-genai-beginners" ||
        cert.id === "udemy-coding-with-ai"
      );
    if (filter === "cloud")
      return cert.id === "google-cloud-genai" || cert.id === "jiopc-ai-classroom";
    if (filter === "tools")
      return cert.id === "be10x-ai-tools-claude" || cert.id === "udemy-coding-with-ai";
    return true;
  });

  return (
    <section
      id="certifications"
      className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-200/80 relative bg-transparent"
    >
      {/* Header from LEFT, Subtitle from RIGHT */}
      <div className="flex flex-col items-center text-center mb-12">
        <SlideIn direction="left" distance={80}>
          <Badge
            variant="outline"
            className="mb-3 font-mono text-xs border-purple-300 text-purple-800 bg-purple-50 px-3.5 py-1 flex items-center gap-1.5 shadow-2xs"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-purple-600" />
            <span>Scene 05 // Professional Certifications &amp; AI Credentials</span>
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Certified AI &amp; Cloud Credentials
          </h2>
        </SlideIn>
        <SlideIn direction="right" distance={80} delay={0.1}>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            Officially verified certifications in AI-assisted full-stack engineering, Google Cloud Generative AI, Claude AI automation, and enterprise intelligence.
          </p>
        </SlideIn>

        {/* Filter Pills */}
        <SlideIn direction="left" distance={60} delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 max-w-2xl">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200",
                  filter === cat.id
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md scale-105"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </SlideIn>
      </div>

      {/* Grid of Certificate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {filteredCerts.map((cert, idx) => {
          const theme = cardThemeStyles[cert.themeColor] || cardThemeStyles.purple;
          const direction = idx % 2 === 0 ? "left" : "right";

          return (
            <SlideIn
              key={cert.id}
              direction={direction}
              distance={70}
              delay={idx * 0.08}
              className="h-full"
            >
              <Card
                onClick={() => setSelectedCert(cert)}
                className={cn(
                  theme.card,
                  "h-full flex flex-col justify-between overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group border border-slate-200/90 hover:border-slate-300"
                )}
              >
                <div>
                  {/* Certificate Thumbnail Preview Banner */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-950 border-b border-slate-200">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                    {/* Top Issuer Badge */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border shadow-xs backdrop-blur-md flex items-center gap-1",
                          theme.badge
                        )}
                      >
                        <Award className="h-3 w-3 shrink-0" />
                        <span>{cert.issuerBadge}</span>
                      </span>

                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-black/75 text-white/90 border border-white/20 backdrop-blur-xs flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-sky-300" />
                        <span>{cert.date}</span>
                      </span>
                    </div>

                    {/* Quick Expand Button Hover Prompt */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-2xs">
                      <span className="px-3.5 py-1.5 rounded-full bg-white text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5 scale-95 group-hover:scale-100 transition-transform">
                        <Eye className="h-3.5 w-3.5 text-purple-600" />
                        <span>View Certificate</span>
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-5 sm:p-6 space-y-3.5 bg-white">
                    <div>
                      <div className="text-[11px] font-mono text-slate-500 font-semibold mb-1 flex items-center gap-1.5">
                        <FileCheck className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{cert.issuer}</span>
                      </div>
                      <h3 className="font-extrabold text-lg text-slate-950 tracking-tight leading-snug group-hover:text-purple-700 transition-colors">
                        {cert.title}
                      </h3>
                    </div>

                    {cert.instructor && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                        <User className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                        <span className="truncate">Instructor: {cert.instructor}</span>
                      </div>
                    )}

                    <p className="text-xs text-slate-600 leading-relaxed font-normal line-clamp-3">
                      {cert.description}
                    </p>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </div>

                {/* Footer with Code & Modal trigger */}
                <div className="p-4 sm:px-6 pt-0 pb-5 bg-white border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                  <span className="text-[11px] text-slate-500 truncate max-w-[170px]" title={cert.certCode}>
                    ID: {cert.certCode}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                    }}
                    className="font-bold text-purple-700 hover:text-purple-900 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Inspect</span>
                    <Eye className="h-3 w-3" />
                  </button>
                </div>
              </Card>
            </SlideIn>
          );
        })}
      </div>

      {/* High-Resolution Certificate Modal Inspector */}
      <AnimatePresence>
        {selectedCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200 p-5 sm:p-7 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Badge className="bg-purple-100 text-purple-800 border-purple-300 font-mono text-xs">
                      {selectedCert.issuerBadge}
                    </Badge>
                    <span className="text-xs font-mono text-slate-500">
                      Completed: {selectedCert.date}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
                    Issued to <strong className="text-slate-900 font-bold">GARAGA VENKATESH</strong> by {selectedCert.issuer}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors shrink-0"
                  aria-label="Close certificate inspector"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Full Certificate Image */}
              <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden border border-slate-300 bg-slate-900 shadow-inner">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Metadata & Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="space-y-1.5">
                  <div className="text-slate-500 font-mono">Certificate ID / Serial</div>
                  <div className="font-mono font-bold text-slate-900 break-all select-all">
                    {selectedCert.certCode || "Official Verified"}
                  </div>
                </div>

                {selectedCert.instructor && (
                  <div className="space-y-1.5">
                    <div className="text-slate-500 font-mono">Instructor / Signatory</div>
                    <div className="font-bold text-slate-900">
                      {selectedCert.instructor}
                    </div>
                  </div>
                )}
              </div>

              {/* Verified Capabilities */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-900 font-mono uppercase tracking-wider">
                  Verified Competencies &amp; Skills:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {selectedCert.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-2xs">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <span className="text-xs text-slate-500 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>100% Genuine Credential</span>
                </span>

                <div className="flex items-center gap-2">
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-sm flex items-center gap-1.5 transition-all"
                    >
                      <span>Verify on Udemy</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
