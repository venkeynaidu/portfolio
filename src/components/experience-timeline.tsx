"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Calendar,
  MapPin,
  Building,
  CheckCircle2,
  FolderGit2,
  Clock,
  Sparkles,
  Eye,
  Box,
  Activity,
  Layers,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";
import { usePortfolio, CompanyOfficeKey } from "@/context/portfolio-context";
import { getCompanyOffice } from "@/lib/world-mapping";
import { cn } from "@/lib/utils";
import { SlideIn } from "@/components/ui/slide-in";

// Company-specific office GIFs, logos, and vibrant branding
const companyOfficeVisuals: Record<
  CompanyOfficeKey,
  {
    logo: string;
    clientLogo?: string;
    gif: string;
    altGif?: string;
    label: string;
    altLabel?: string;
    cardClass: string;
    badgeColor: string;
    titleColor: string;
    subheading: string;
  }
> = {
  microgenesis: {
    logo: "/logos/microgenesis.png",
    clientLogo: "/logos/ada-defense.png",
    gif: "/office/aerospace_defense_env.gif",
    altGif: "/office/mission_control_env.gif",
    label: "🛰️ Aeronautical Defense Mission Lab",
    altLabel: "📡 Aerospace Operations Control",
    cardClass: "vibrant-card-cyan",
    badgeColor: "border-sky-300 bg-sky-100/90 text-sky-800",
    titleColor: "text-sky-700",
    subheading: "Aeronautical Development Agency (ADA) // Secure Defense Software Lab",
  },
  tulasi: {
    logo: "/logos/tulasi.png",
    gif: "/office/tech_office_floor_env.gif",
    altGif: "/office/enterprise_software_env.gif",
    label: "🏭 Enterprise Tech Operations Floor",
    altLabel: "📊 ERP & Logistics Systems Center",
    cardClass: "vibrant-card-emerald",
    badgeColor: "border-emerald-300 bg-emerald-100/90 text-emerald-800",
    titleColor: "text-emerald-700",
    subheading: "Godrej Foods, Central Poultry & SBL Enterprises // Supply Chain ERP",
  },
  arowana: {
    logo: "/logos/arowana.svg",
    gif: "/office/software-engineering.gif",
    altGif: "/office/startup_tech_office_env.gif",
    label: "💻 Software Company Developers",
    altLabel: "🏢 Modern Developer Workspace",
    cardClass: "vibrant-card-purple",
    badgeColor: "border-purple-300 bg-purple-100/90 text-purple-800",
    titleColor: "text-purple-700",
    subheading: "Full-Stack Development // E-Commerce & Matchmaking Platforms",
  },
};

export function ExperienceTimeline() {
  const { activeCompanyOffice, setActiveCompanyOffice } = usePortfolio();
  const [altViewMap, setAltViewMap] = useState<Record<string, boolean>>({});

  const toggleAltView = (compKey: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAltViewMap((prev) => ({ ...prev, [compKey]: !prev[compKey] }));
  };

  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-200/80 relative bg-transparent">
      {/* Header enters from LEFT, Switcher from RIGHT */}
      <div className="flex flex-col items-center text-center mb-12">
        <SlideIn direction="left" distance={80}>
          <Badge variant="outline" className="mb-3 font-mono text-xs border-sky-300 text-sky-800 bg-sky-50 px-3.5 py-1">
            Scene 04 // Company Experience &amp; Tech Workspaces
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

        {/* Office Environment Switcher */}
        <SlideIn direction="left" distance={60} delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 max-w-2xl">
            {[
              { key: "microgenesis" as CompanyOfficeKey, label: "🛰️ MicroGenesis (Defense ADA Lab)" },
              { key: "tulasi" as CompanyOfficeKey, label: "🏭 Tulasi Technologies (ERP Operations)" },
              { key: "arowana" as CompanyOfficeKey, label: "💻 Arowana (Dev Studio)" },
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
                    {/* Company Office GIF Banner */}
                    {(() => {
                      const isAlt = !!altViewMap[compKey];
                      const activeGif = isAlt && visual.altGif ? visual.altGif : visual.gif;
                      const activeLabel = isAlt && visual.altLabel ? visual.altLabel : visual.label;

                      return (
                        <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-black border-b border-slate-200">
                          <Image
                            src={activeGif}
                            alt={activeLabel}
                            fill
                            className="object-cover object-center"
                            unoptimized
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                          {/* Top Status Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between flex-wrap gap-2">
                            <span className={cn("px-2.5 py-1 rounded-full text-xs font-mono font-semibold border flex items-center gap-1.5 shadow-sm", visual.badgeColor)}>
                              <Activity className="h-3 w-3 animate-pulse" />
                              <span>{activeLabel}</span>
                            </span>

                            <div className="flex items-center gap-1.5">
                              {visual.altGif && (
                                <button
                                  type="button"
                                  onClick={(e) => toggleAltView(compKey, e)}
                                  className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-white/90 hover:bg-white text-slate-800 border border-slate-300 shadow-sm transition-all flex items-center gap-1.5 backdrop-blur-xs cursor-pointer"
                                  title="Switch Office View"
                                >
                                  <Eye className="h-3 w-3 text-sky-600" />
                                  <span>{isAlt ? "View 1" : "Switch View"}</span>
                                </button>
                              )}

                              {item.current && (
                                <Badge className="bg-emerald-600 text-white border-0 text-xs font-mono font-semibold shadow-sm">
                                  Present Active Role
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Bottom Title inside Banner */}
                          <div className="absolute bottom-3 left-4 right-4 text-white">
                            <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
                              {item.role}
                            </div>
                            <div className="text-xs font-medium text-slate-200">
                              {item.company} &bull; {item.location}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    <CardContent className="p-6 sm:p-8 space-y-5 bg-white">
                      {/* Header Row: Company Logos + Details from Left, Dates from Right */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                        <div className="flex items-center gap-3.5 flex-wrap">
                          {/* Company Official Logo */}
                          {visual.logo && (
                            <div className="h-11 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0">
                              <Image
                                src={visual.logo}
                                alt={`${item.company} logo`}
                                width={110}
                                height={36}
                                className="max-h-8 w-auto object-contain"
                                unoptimized
                              />
                            </div>
                          )}

                          {/* Client / Defense Partner Logo if applicable */}
                          {visual.clientLogo && (
                            <div
                              className="h-11 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0"
                              title={item.client || "Client"}
                            >
                              <Image
                                src={visual.clientLogo}
                                alt={item.client || "Client logo"}
                                width={110}
                                height={36}
                                className="max-h-8 w-auto object-contain"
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
                                  Current Active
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

                      {/* Client / Organization Scope */}
                      {item.client && (
                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 flex-wrap">
                          <span className="font-bold text-sky-700">Client / Industry:</span>
                          <span className="font-medium text-slate-800">{item.client}</span>
                        </div>
                      )}

                      {/* Projects Pill Tags */}
                      {item.projects && item.projects.length > 0 && (
                        <div className="flex items-center gap-2 flex-wrap pt-0.5">
                          <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                            <FolderGit2 className="h-3.5 w-3.5 text-indigo-600" />
                            Projects:
                          </span>
                          {item.projects.map((proj) => (
                            <span
                              key={proj}
                              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200 shadow-2xs"
                            >
                              {proj}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Top Skills Tag Row */}
                      {item.topSkills && item.topSkills.length > 0 && (
                        <div className="flex items-center gap-2 flex-wrap bg-slate-50 p-3 rounded-xl border border-slate-200">
                          <span className="text-xs font-bold text-sky-700 flex items-center gap-1 shrink-0">
                            <Sparkles className="h-3.5 w-3.5 text-sky-600" />
                            Top 5 key skills:
                          </span>
                          {item.topSkills.map((sk) => (
                            <span
                              key={sk}
                              className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white border border-slate-200 text-slate-800 shadow-2xs"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Responsibilities with Alternating Staggered Presentation */}
                      <div className="space-y-3 pt-2">
                        <div className="text-xs font-bold font-mono tracking-wider text-slate-500 uppercase">
                          Core Technical Responsibilities &bull; {item.responsibilities.length} Deliverables:
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {item.responsibilities.map((resp, rIdx) => (
                            <div
                              key={rIdx}
                              className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 hover:border-slate-200 transition-all text-xs text-slate-700 leading-relaxed"
                            >
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{resp}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Achievements Bar */}
                      {(item as any).achievements && (item as any).achievements.length > 0 && (
                        <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 space-y-1.5">
                          <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 font-mono">
                            <Sparkles className="h-4 w-4 text-emerald-600" />
                            <span>Key Engineering Accomplishments:</span>
                          </div>
                          <ul className="text-xs text-emerald-800 space-y-1 list-disc list-inside">
                            {((item as any).achievements as string[]).map((ach, aIdx) => (
                              <li key={aIdx}>{ach}</li>
                            ))}
                          </ul>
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
