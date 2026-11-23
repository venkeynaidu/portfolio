"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Server,
  Layout,
  Cloud,
  Database,
  Cpu,
  Terminal,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Activity,
  Layers,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";
import { SlideIn } from "@/components/ui/slide-in";

const categoryColorMap: Record<
  string,
  {
    cardClass: string;
    iconClass: string;
    badgeClass: string;
    barGradient: string;
    textColor: string;
  }
> = {
  backend: {
    cardClass: "vibrant-card-emerald",
    iconClass: "text-emerald-700 bg-emerald-100 border-emerald-300",
    badgeClass: "text-emerald-800 bg-emerald-100/80 border-emerald-300",
    barGradient: "from-emerald-500 via-teal-500 to-cyan-500",
    textColor: "text-emerald-700",
  },
  frontend: {
    cardClass: "vibrant-card-cyan",
    iconClass: "text-sky-700 bg-sky-100 border-sky-300",
    badgeClass: "text-sky-800 bg-sky-100/80 border-sky-300",
    barGradient: "from-sky-500 via-cyan-500 to-indigo-500",
    textColor: "text-sky-700",
  },
  cloud: {
    cardClass: "vibrant-card-purple",
    iconClass: "text-purple-700 bg-purple-100 border-purple-300",
    badgeClass: "text-purple-800 bg-purple-100/80 border-purple-300",
    barGradient: "from-purple-500 via-indigo-500 to-sky-500",
    textColor: "text-purple-700",
  },
  databases: {
    cardClass: "vibrant-card-amber",
    iconClass: "text-amber-700 bg-amber-100 border-amber-300",
    badgeClass: "text-amber-900 bg-amber-100/80 border-amber-300",
    barGradient: "from-amber-500 via-orange-500 to-rose-500",
    textColor: "text-amber-700",
  },
};

export function SkillsInteractive() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = portfolioData.skillCategories;

  const filteredCategories =
    activeTab === "all"
      ? categories
      : categories.filter((cat) => cat.title.toLowerCase().includes(activeTab.toLowerCase()));

  const tabOptions = [
    { id: "all", label: "All Technologies" },
    { id: "backend", label: "Backend & Microservices" },
    { id: "frontend", label: "Frontend & UI" },
    { id: "cloud", label: "Cloud & DevOps" },
    { id: "databases", label: "Databases & Storage" },
  ];

  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-200/80 relative bg-transparent">
      {/* Heading enters from LEFT, Subtitle from RIGHT */}
      <div className="flex flex-col items-center text-center mb-14">
        <SlideIn direction="left" distance={80}>
          <Badge variant="outline" className="mb-3 font-mono text-xs border-indigo-300 text-indigo-800 bg-indigo-50 px-3.5 py-1">
            Scene 03 · Engineering Competencies
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Technical Competencies &amp; System Stack
          </h2>
        </SlideIn>
        <SlideIn direction="right" distance={80} delay={0.1}>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
            Engineered across 6+ years of building production-grade microservices, high-throughput event streaming, and resilient APIs.
          </p>
        </SlideIn>

        {/* Filter Tabs Entering from LEFT */}
        <SlideIn direction="left" distance={60} delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 max-w-2xl">
            {tabOptions.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200",
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </SlideIn>
      </div>

      {/* Meaningful Visual Demonstration: Frontend-to-Backend & Kafka Event Bus Pipeline */}
      <SlideIn direction="down" distance={40} delay={0.1} className="mb-14">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5 flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
              <h3 className="text-sm font-bold text-slate-900 font-mono tracking-tight">
                LIVE APPLICATION ARCHITECTURE // DATA FLOW SIMULATION
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <Activity className="h-4 w-4 text-emerald-600 animate-pulse" />
              <span>Throughput: 42.8k events/sec &bull; Latency: 1.8ms</span>
            </div>
          </div>

          {/* 4 Pipeline Stages (Entering Left to Right) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {/* Stage 1: Frontend Client */}
            <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 relative">
              <div className="text-[10px] font-mono text-sky-700 uppercase font-bold mb-1">
                01 // Client Layer
              </div>
              <div className="text-sm font-bold text-slate-900 mb-1">React 19 / Next.js</div>
              <div className="text-xs text-slate-600">TypeScript, WebSocket Client, Tailwind CSS UI</div>
              <div className="mt-2.5 px-2 py-1 rounded bg-white border border-sky-200 text-[11px] font-mono text-sky-800">
                POST /api/v1/event
              </div>
            </div>

            {/* Stage 2: API Gateway */}
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 relative">
              <div className="text-[10px] font-mono text-emerald-700 uppercase font-bold mb-1">
                02 // API Gateway &amp; Auth
              </div>
              <div className="text-sm font-bold text-slate-900 mb-1">FastAPI &amp; Django REST</div>
              <div className="text-xs text-slate-600">JWT Authentication, Pydantic validation, RBAC</div>
              <div className="mt-2.5 px-2 py-1 rounded bg-white border border-emerald-200 text-[11px] font-mono text-emerald-800">
                HTTP 200 OK (1.2ms)
              </div>
            </div>

            {/* Stage 3: Event Stream */}
            <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200 relative">
              <div className="text-[10px] font-mono text-purple-700 uppercase font-bold mb-1">
                03 // Event Bus
              </div>
              <div className="text-sm font-bold text-slate-900 mb-1">Apache Kafka Broker</div>
              <div className="text-xs text-slate-600">Partitions, Celery async consumer workers</div>
              <div className="mt-2.5 px-2 py-1 rounded bg-white border border-purple-200 text-[11px] font-mono text-purple-800">
                Offset Committed
              </div>
            </div>

            {/* Stage 4: Database & Cache */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 relative">
              <div className="text-[10px] font-mono text-amber-800 uppercase font-bold mb-1">
                04 // Storage Layer
              </div>
              <div className="text-sm font-bold text-slate-900 mb-1">MySQL, Postgres &amp; Redis</div>
              <div className="text-xs text-slate-600">ACID Transactions, Read Replicas, Redis Cache</div>
              <div className="mt-2.5 px-2 py-1 rounded bg-white border border-amber-200 text-[11px] font-mono text-amber-900">
                Redis Cache HIT
              </div>
            </div>
          </div>
        </div>
      </SlideIn>

      {/* Skills Grid with Alternating Left and Right Entrance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredCategories.map((category, idx) => {
            const key = category.title.toLowerCase().includes("backend")
              ? "backend"
              : category.title.toLowerCase().includes("frontend")
                ? "frontend"
                : category.title.toLowerCase().includes("cloud")
                  ? "cloud"
                  : "databases";

            const theme = categoryColorMap[key];
            const direction = idx % 2 === 0 ? "left" : "right";

            return (
              <SlideIn key={category.title} direction={direction} distance={80} delay={idx * 0.08}>
                <Card className={cn("transition-all duration-300 h-full shadow-sm hover:shadow-md", theme.cardClass)}>
                  <CardContent className="p-6 sm:p-7 space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-slate-900">
                          {category.title}
                        </h3>
                        <p className={cn("text-xs font-semibold mt-0.5", theme.textColor)}>
                          {category.description}
                        </p>
                      </div>
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl border", theme.iconClass)}>
                        <Cpu className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      {category.skills.map((skill) => (
                        <div key={skill.name} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-800 flex items-center gap-2">
                              {skill.name}
                              {skill.tag && (
                                <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono border", theme.badgeClass)}>
                                  {skill.tag}
                                </span>
                              )}
                            </span>
                            <span className="font-mono text-slate-600 font-bold">{skill.level}%</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className={cn("h-full rounded-full bg-gradient-to-r", theme.barGradient)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </SlideIn>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
