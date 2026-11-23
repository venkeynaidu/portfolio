"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Code,
  Layers,
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Sparkles,
  Zap,
  Clock,
  ExternalLink,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";
import { SlideIn } from "@/components/ui/slide-in";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.88a1.45 1.45 0 0 0-1.45 1.45c0 .8.65 1.45 1.45 1.45a1.45 1.45 0 0 0 1.45-1.45c0-.8-.65-1.45-1.45-1.45Z" />
    </svg>
  );
}

const aboutOfficeGifs = [
  {
    id: "profile",
    label: "👤 Profile Portrait",
    gif: "/profile.jpg",
    isProfile: true,
    role: "Garaga Venkatesh · Senior Full Stack Engineer",
    location: "Bengaluru, India · JNTUK B.Tech ECE (70%)",
  },
  {
    id: "software_company",
    label: "💻 Software Company",
    gif: "/office/software-engineering.gif",
    isProfile: false,
    role: "Full-Stack Development & Architecture",
    location: "Software Engineering Office Hub",
  },
  {
    id: "defense",
    label: "🛰️ Defense Mission Lab",
    gif: "/office/aerospace_defense_env.gif",
    isProfile: false,
    role: "Aeronautical Development Agency (ADA)",
    location: "Air-Gapped Aerospace Command",
  },
  {
    id: "tech_floor",
    label: "🏭 Enterprise Tech Floor",
    gif: "/office/tech_office_floor_env.gif",
    isProfile: false,
    role: "Enterprise ERP & Live Data Pipelines",
    location: "Supply Chain Operations Hub",
  },
  {
    id: "dev_agency",
    label: "🚀 Agile Studio",
    gif: "/office/startup_tech_office_env.gif",
    isProfile: false,
    role: "Senior Full Stack Dev Environment",
    location: "Bengaluru, India & Hybrid",
  },
];

export function AboutSection() {
  const [selectedGif, setSelectedGif] = useState(aboutOfficeGifs[0]);

  const coreStrengths = [
    {
      title: "Air-Gapped AI & Defense",
      desc: "Architecting offline AI video conferencing systems with automated MoM audio transcripts for defense clients (ADA) with zero internet dependency.",
      icon: Zap,
      cardClass: "vibrant-card-amber",
      iconClass: "text-amber-700 bg-amber-100 border-amber-300",
    },
    {
      title: "Event-Driven Microservices",
      desc: "Orchestrating high-throughput real-time event streaming with Apache Kafka, asynchronous workers, and distributed Redis caches handling millions of daily messages.",
      icon: Code,
      cardClass: "vibrant-card-cyan",
      iconClass: "text-sky-700 bg-sky-100 border-sky-300",
    },
    {
      title: "Multi-Tenant Enterprise ERPs",
      desc: "Engineering scalable backend systems, database models (MySQL, PostgreSQL), and batch-processing pipelines for poultry, agriculture, and beverages.",
      icon: Sparkles,
      cardClass: "vibrant-card-emerald",
      iconClass: "text-emerald-700 bg-emerald-100 border-emerald-300",
    },
    {
      title: "Cloud & Container Orchestration",
      desc: "Packaging multi-service backends into Docker containers and orchestrating microservices on Kubernetes and AWS (IAM) for continuous high availability.",
      icon: Layers,
      cardClass: "vibrant-card-purple",
      iconClass: "text-purple-700 bg-purple-100 border-purple-300",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-200/80 relative bg-transparent">
      {/* Heading enters from LEFT, Subtitle from RIGHT */}
      <div className="flex flex-col items-center text-center mb-16">
        <SlideIn direction="left" distance={80}>
          <Badge variant="outline" className="mb-3 font-mono text-xs border-sky-300 text-sky-800 bg-sky-50 px-3.5 py-1">
            Scene 02 · Engineering Profile &amp; Background
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Professional Background &amp; Engineering Identity
          </h2>
        </SlideIn>
        <SlideIn direction="right" distance={80} delay={0.1}>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            Innovative Full Stack Developer with 6+ years of experience architecting enterprise-grade web applications, air-gapped AI solutions, and industrial ERPs.
          </p>
        </SlideIn>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Office Showcase Column (Enters from Left) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <SlideIn direction="left" distance={90} className="w-full max-w-md">
            <div className="w-full rounded-2xl bg-white border border-slate-200 p-4 shadow-xl shadow-slate-200/50">
              {/* Interactive Office Selector */}
              <div className="flex flex-wrap gap-1.5 mb-3 p-1 rounded-xl bg-slate-100 border border-slate-200">
                {aboutOfficeGifs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedGif(tab)}
                    className={cn(
                      "flex-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 text-center",
                      selectedGif.id === tab.id
                        ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Profile Portrait & Office Display */}
              <div
                className={cn(
                  "relative w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900 transition-all shadow-inner",
                  selectedGif.isProfile ? "aspect-[3/4] sm:aspect-[4/5] max-h-[500px]" : "aspect-[4/3]"
                )}
              >
                <Image
                  src={selectedGif.gif}
                  alt={selectedGif.label}
                  fill
                  className={cn(
                    "object-cover",
                    selectedGif.isProfile ? "object-[center_18%]" : "object-center"
                  )}
                  unoptimized={!selectedGif.isProfile}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-sm font-bold text-sky-300">
                    {selectedGif.role}
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-200 mt-1">
                    <span className="flex items-center gap-1 font-mono">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      {selectedGif.location}
                    </span>
                    <span className="font-mono text-amber-300 bg-black/60 px-2 py-0.5 rounded border border-amber-400/40 text-[11px]">
                      1 Month Notice
                    </span>
                  </div>
                </div>
              </div>

              {/* Engineering Highlights Footer */}
              <div className="mt-3.5 grid grid-cols-2 gap-2 text-center pt-3 border-t border-slate-100">
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-sky-700 font-mono">ADA Defense</div>
                  <div className="text-[10px] text-slate-600 font-medium">Air-Gapped Systems</div>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-emerald-700 font-mono">Multi-Tenant ERP</div>
                  <div className="text-[10px] text-slate-600 font-medium">Agricultural Supply</div>
                </div>
              </div>
            </div>
          </SlideIn>
        </div>

        {/* Narrative & Credentials Column (Enters from Right) */}
        <div className="lg:col-span-7 space-y-6">
          <SlideIn direction="right" distance={90} delay={0.15}>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p className="font-semibold text-slate-900 text-base sm:text-lg">
                {portfolioData.personal.summary}
              </p>
              <p>
                Currently at <strong className="text-sky-700 font-bold">MicroGenesis Techsoft</strong>, I architect and build the{" "}
                <strong className="text-sky-700 font-bold">Project Management System (PMS)</strong> and an{" "}
                <strong className="text-indigo-700 font-bold">Air-Gapped AI Video Conferencing System (VCS)</strong> for the{" "}
                <strong className="text-slate-900 font-bold">Aeronautical Development Agency (ADA)</strong>, integrating Jitsi WebRTC, live AI Minutes of Meeting synthesis, and real-time Kafka event streaming.
              </p>
              <p>
                Prior to this, at <strong className="text-emerald-700 font-bold">Tulasi Technologies</strong>, I engineered high-throughput multi-tenant ERP software for poultry and agricultural giants, orchestrating real-time hatchery pipelines, egg sorting, feed formulation, and batch lifecycles with Python, Django, and MySQL.
              </p>
            </div>
          </SlideIn>

          {/* Contact and Credential Highlights Grid (Alternating Left & Right) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <SlideIn direction="left" distance={60} delay={0.2}>
              <a
                href={portfolioData.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-sky-50/60 border border-sky-200 flex items-center justify-between group hover:border-sky-400 transition-colors shadow-2xs"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="h-8 w-8 rounded-lg bg-[#0077b5] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <LinkedinIcon className="h-4 w-4" />
                  </div>
                  <div className="text-xs truncate">
                    <span className="text-slate-500 block text-[10px]">LinkedIn Profile</span>
                    <span className="text-slate-900 font-semibold group-hover:text-[#0077b5] transition-colors font-mono">
                      venkatesh-garaga
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#0077b5]" />
              </a>
            </SlideIn>

            <SlideIn direction="right" distance={60} delay={0.25}>
              <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 flex items-center gap-3 shadow-2xs">
                <div className="h-8 w-8 rounded-lg bg-amber-100 text-amber-700 border border-amber-300 flex items-center justify-center shrink-0">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="text-xs">
                  <span className="text-amber-800/80 block text-[10px]">Notice Period / Availability</span>
                  <span className="text-amber-950 font-bold font-mono">
                    {portfolioData.personal.noticePeriod}
                  </span>
                </div>
              </div>
            </SlideIn>

            <SlideIn direction="left" distance={60} delay={0.3}>
              <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200 flex items-center gap-3 shadow-2xs">
                <Mail className="h-5 w-5 text-purple-600 shrink-0" />
                <div className="text-xs truncate">
                  <span className="text-purple-800/80 block text-[10px]">Email Address</span>
                  <a href={`mailto:${portfolioData.personal.email}`} className="text-slate-900 font-semibold hover:text-purple-700 transition-colors font-mono">
                    {portfolioData.personal.email}
                  </a>
                </div>
              </div>
            </SlideIn>

            <SlideIn direction="right" distance={60} delay={0.35}>
              <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 flex items-center gap-3 shadow-2xs">
                <Phone className="h-5 w-5 text-emerald-600 shrink-0" />
                <div className="text-xs">
                  <span className="text-emerald-800/80 block text-[10px]">Direct Phone</span>
                  <span className="text-emerald-950 font-bold font-mono">{portfolioData.personal.phone}</span>
                </div>
              </div>
            </SlideIn>

            <SlideIn direction="left" distance={60} delay={0.4} className="sm:col-span-2">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 shadow-2xs">
                <GraduationCap className="h-5 w-5 text-sky-600 shrink-0" />
                <div className="text-xs">
                  <span className="text-slate-500 block text-[10px]">Engineering Qualification</span>
                  <span className="text-slate-900 font-semibold">
                    B.Tech in Electronics and Communication Engineering &bull; Sri Prakash College of Engineering (JNTUK), 2018 (70%)
                  </span>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </div>

      {/* 4 Core Pillars Entering with Alternating Left/Right Animation */}
      <div className="mt-20">
        <SlideIn direction="left" distance={60}>
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Core Engineering Architecture Pillars
            </h3>
            <p className="text-slate-600 text-sm mt-1">
              Guiding technical principles applied across every enterprise release.
            </p>
          </div>
        </SlideIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreStrengths.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SlideIn
                key={item.title}
                direction={idx % 2 === 0 ? "left" : "right"}
                distance={70}
                delay={0.1 + idx * 0.08}
              >
                <Card className={cn("h-full transition-all duration-300 shadow-sm hover:shadow-md", item.cardClass)}>
                  <CardContent className="p-5 space-y-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${item.iconClass}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-base tracking-tight text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </SlideIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
