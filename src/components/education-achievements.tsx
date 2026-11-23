"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { GraduationCap, Trophy, Calendar, Sparkles, CheckCircle2, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";
import { SlideIn } from "@/components/ui/slide-in";

export function EducationAchievements() {
  return (
    <section id="achievements" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-200/80 relative bg-transparent">
      {/* Header from LEFT, Subtitle from RIGHT */}
      <div className="flex flex-col items-center text-center mb-16">
        <SlideIn direction="left" distance={80}>
          <Badge variant="outline" className="mb-3 font-mono text-xs border-indigo-300 text-indigo-800 bg-indigo-50 px-3.5 py-1">
            Scene 06 // Academic Degrees &amp; Enterprise Milestones
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Education &amp; Key Milestones
          </h2>
        </SlideIn>
        <SlideIn direction="right" distance={80} delay={0.1}>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
            Academic foundation in engineering and milestones achieved across high-stakes software environments.
          </p>
        </SlideIn>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Education Column (Enters from LEFT) */}
        <div className="space-y-6">
          <SlideIn direction="left" distance={80}>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700 border border-sky-300">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                Academic Qualifications
              </h3>
            </div>
          </SlideIn>

          <div className="space-y-4">
            {portfolioData.education.map((edu, idx) => (
              <SlideIn key={edu.degree} direction="left" distance={70} delay={idx * 0.1}>
                <Card className="vibrant-card-cyan transition-all duration-300 shadow-sm hover:shadow-md">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-base text-slate-900">
                        {edu.degree}
                      </h4>
                      <span className="flex items-center gap-1 font-mono text-xs text-sky-800 bg-sky-100/80 px-2.5 py-0.5 rounded-full border border-sky-300 shrink-0 font-semibold">
                        <Calendar className="h-3 w-3" />
                        {edu.year}
                      </span>
                    </div>

                    <div className="text-sm font-semibold text-sky-700">
                      {edu.institution}
                    </div>

                    {edu.details && (
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {edu.details}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </SlideIn>
            ))}
          </div>
        </div>

        {/* Career Achievements Column (Enters from RIGHT) */}
        <div className="space-y-6">
          <SlideIn direction="right" distance={80}>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700 border border-purple-300">
                <Trophy className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                Professional Accomplishments
              </h3>
            </div>
          </SlideIn>

          <div className="space-y-4">
            {portfolioData.achievements.map((item, idx) => (
              <SlideIn key={item.title} direction="right" distance={70} delay={idx * 0.1}>
                <Card className="vibrant-card-purple transition-all duration-300 shadow-sm hover:shadow-md">
                  <CardContent className="p-6 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-base text-slate-900 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-purple-600 shrink-0" />
                        {item.title}
                      </h4>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {item.description}
                    </p>

                    {item.image && (
                      <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-amber-300 bg-slate-900 mt-2 group shadow-2xs">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <a
                          href={item.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1.5 backdrop-blur-2xs"
                        >
                          <span>View Official Trophy &amp; Certificate</span>
                          <ExternalLink className="h-3.5 w-3.5 text-amber-400" />
                        </a>
                      </div>
                    )}

                    {item.metric && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100/80 border border-purple-300 text-xs font-mono font-bold text-purple-900 mt-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-purple-600" />
                        <span>Impact: {item.metric}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </SlideIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
