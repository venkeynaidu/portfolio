"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Calendar,
  MapPin,
  CheckCircle2,
  FolderGit2,
  Trophy,
  ExternalLink,
  ShieldCheck,
  Building,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";
import { usePortfolio, CompanyOfficeKey } from "@/context/portfolio-context";
import { getCompanyOffice } from "@/lib/world-mapping";
import { cn } from "@/lib/utils";
import { SlideIn } from "@/components/ui/slide-in";

// Company logos and branding styling
const companyOfficeVisuals: Record<
  CompanyOfficeKey,
  {
    logo: string;
    clientLogo?: string;
    cardClass: string;
    badgeColor: string;
    titleColor: string;
    subheading: string;
  }
> = {
  microgenesis: {
    logo: "/logos/microgenesis.png",
    clientLogo: "/logos/ada-defense.png",
    cardClass: "vibrant-card-cyan",
    badgeColor: "border-sky-300 bg-sky-100/90 text-sky-800",
    titleColor: "text-sky-700",
    subheading: "Aeronautical Development Agency (ADA) // Secure Defense Software Lab",
  },
  tulasi: {
    logo: "/logos/tulasi.png",
    cardClass: "vibrant-card-emerald",
    badgeColor: "border-emerald-300 bg-emerald-100/90 text-emerald-800",
    titleColor: "text-emerald-700",
    subheading: "Godrej Foods, Central Poultry & SBL Enterprises // Supply Chain ERP",
  },
  arowana: {
    logo: "/logos/arowana.png",
    cardClass: "vibrant-card-purple",
    badgeColor: "border-purple-300 bg-purple-100/90 text-purple-800",
    titleColor: "text-purple-700",
    subheading: "Full-Stack Development // E-Commerce & Matchmaking Platforms",
  },
};

export function ExperienceTimeline() {
  const { activeCompanyOffice, setActiveCompanyOffice } = usePortfolio();

  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-200/80 relative bg-transparent">
      {/* Header enters from LEFT, Switcher from RIGHT */}
      <div className="flex flex-col items-center text-center mb-12">
        <SlideIn direction="left" distance={80}>
          <Badge variant="outline" className="mb-3 font-mono text-xs border-sky-300 text-sky-800 bg-sky-50 px-3.5 py-1">
            Scene 04 // Company Experience &amp; Professional Trajectory
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Professional Work Experience
          </h2>
        </SlideIn>
        <SlideIn direction="right" distance={80} delay={0.1}>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            6+ years architecting mission-critical defense command systems, agri-industrial supply chain ERPs, and high-performance web applications.
          </p>
        </SlideIn>

        {/* Company Filter Switcher */}
        <SlideIn direction="left" distance={60} delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 max-w-2xl">
            {[
              { key: "microgenesis" as CompanyOfficeKey, label: "MicroGenesis (ADA Defense)" },
              { key: "tulasi" as CompanyOfficeKey, label: "Tulasi Technologies (ERP)" },
              { key: "arowana" as CompanyOfficeKey, label: "Arowana Software Solutions" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveCompanyOffice(tab.key)}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5",
                  activeCompanyOffice === tab.key
                    ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-md scale-105"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                )}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </SlideIn>
      </div>

      <div className="relative border-l-2 border-sky-400 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-14">
        {portfolioData.experience.map((item, idx) => {
          const compKey = getCompanyOffice(item);
          const isSelected = activeCompanyOffice === compKey;
          const visual = companyOfficeVisuals[compKey] || companyOfficeVisuals.microgenesis;
          const cardDirection = idx % 2 === 0 ? "left" : "right";

          return (
            <div key={item.company + item.period} className="relative group">
              {/* Timeline Marker Node */}
              <div className="absolute -left-[33px] sm:-left-[49px] top-1.5 flex h-5 w-5 items-center justify-center">
                <span
                  className={cn(
                    "relative inline-flex h-3.5 w-3.5 rounded-full transition-all duration-300",
                    isSelected ? "bg-sky-600 ring-4 ring-sky-200 scale-125" : "bg-indigo-400"
                  )}
                >
                  {isSelected && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  )}
                </span>
              </div>

              <SlideIn direction={cardDirection} distance={90} delay={0.08 * idx}>
                <div onMouseEnter={() => setActiveCompanyOffice(compKey)}>
                  <Card
                    onClick={() => setActiveCompanyOffice(compKey)}
                    className={cn(
                      "transition-all duration-300 overflow-hidden shadow-md hover:shadow-xl cursor-pointer bg-white border",
                      isSelected ? "ring-2 ring-sky-500 border-sky-500" : "border-slate-200"
                    )}
                  >
                    <CardContent className="p-6 sm:p-8 space-y-6 bg-white">
                      {/* Header Row: Company Logos + Details from Left, Dates from Right */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                        <div className="flex items-center gap-3.5 flex-wrap">
                          {/* Company Official Logo */}
                          {visual.logo && (
                            <div className="h-12 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0">
                              <Image
                                src={visual.logo}
                                alt={`${item.company} logo`}
                                width={120}
                                height={40}
                                className="max-h-9 w-auto object-contain"
                                unoptimized
                              />
                            </div>
                          )}

                          {/* Client / Defense Partner Logo if applicable */}
                          {visual.clientLogo && (
                            <div
                              className="h-12 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0"
                              title={item.client || "Client"}
                            >
                              <Image
                                src={visual.clientLogo}
                                alt={item.client || "Client logo"}
                                width={120}
                                height={40}
                                className="max-h-9 w-auto object-contain"
                                unoptimized
                              />
                            </div>
                          )}

                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-slate-950 font-extrabold text-base sm:text-lg tracking-tight">
                                {item.company}
                              </span>
                              {item.current && (
                                <Badge className="bg-emerald-600 text-white text-[10px] font-mono px-2 py-0.5 shadow-2xs">
                                  Current Active Role
                                </Badge>
                              )}
                            </div>
                            <div className="text-slate-600 text-xs flex items-center gap-1.5 font-medium mt-0.5">
                              <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              <span>{item.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1 shrink-0 self-start sm:self-auto">
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs text-slate-800 font-mono font-semibold shadow-2xs">
                            <Calendar className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                            <span>{item.period}</span>
                          </div>
                          {item.duration && (
                            <span className="text-xs text-slate-500 font-mono pr-2 font-medium">
                              {item.duration}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Outstanding Performance Award Banner (Prominently displayed for MicroGenesis) */}
                      {item.award && (
                        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 via-amber-100/60 to-purple-50 border border-amber-300 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5">
                          <div className="flex items-start sm:items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm shrink-0">
                              <Trophy className="h-6 w-6" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-200/90 text-amber-950 border border-amber-300">
                                  {item.award}
                                </span>
                              </div>
                              <p className="text-xs text-slate-700 font-medium mt-1 leading-snug">
                                Awarded official glass trophy &amp; certificate in recognition of exceptional technical expertise, proactive ownership, and high-impact defense deliverables.
                              </p>
                            </div>
                          </div>

                          {item.awardImage && (
                            <a
                              href={item.awardImage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-amber-300 text-amber-950 text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs transition-all"
                            >
                              <span>View Award Trophy</span>
                              <ExternalLink className="h-3.5 w-3.5 text-amber-600" />
                            </a>
                          )}
                        </div>
                      )}

                      {/* Role & Client Scope */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                          {item.role}
                        </h3>

                        {item.client && (
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 flex-wrap">
                            <span className="font-bold text-sky-700">Client / Industry:</span>
                            <span className="font-medium text-slate-800">{item.client}</span>
                          </div>
                        )}
                      </div>

                      {/* Projects Pill Tags */}
                      {item.projects && item.projects.length > 0 && (
                        <div className="flex items-center gap-2 flex-wrap pt-0.5">
                          <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                            <FolderGit2 className="h-3.5 w-3.5 text-indigo-600" />
                            Projects:
                          </span>
                          {item.projects.map((proj) => (
                            <Badge
                              key={proj}
                              variant="secondary"
                              className="bg-indigo-50 text-indigo-900 hover:bg-indigo-100 border border-indigo-200 text-xs font-mono"
                            >
                              {proj}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Core Summary Description */}
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                        {item.description}
                      </p>

                      {/* Key Responsibilities & Architectural Milestones */}
                      {item.responsibilities && item.responsibilities.length > 0 && (
                        <div className="space-y-2 pt-1">
                          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                            Key Deliverables &amp; Architectural Ownership:
                          </h4>
                          <ul className="grid grid-cols-1 gap-2">
                            {item.responsibilities.map((resp, rIdx) => (
                              <li
                                key={rIdx}
                                className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-snug bg-slate-50/70 p-2.5 rounded-lg border border-slate-100"
                              >
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Tech Stack & Environment Tags */}
                      {item.environment && (
                        <div className="pt-2 border-t border-slate-100">
                          <div className="text-[11px] font-mono font-semibold text-slate-500 mb-2">
                            Active Technologies &amp; Environment:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.environment.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </SlideIn>
            </div>
          );
        })}
      </div>
    </section>
  );
}
