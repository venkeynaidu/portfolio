"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Send,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  ExternalLink,
  Clock,
  Briefcase,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioData } from "@/data/portfolio-data";
import { SlideIn } from "@/components/ui/slide-in";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.88a1.45 1.45 0 0 0-1.45 1.45c0 .8.65 1.45 1.45 1.45a1.45 1.45 0 0 0 1.45-1.45c0-.8-.65-1.45-1.45-1.45Z" />
    </svg>
  );
}

function NaukriIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#0066cc" />
      <path
        d="M8 8v8h2.2v-4.6l3.4 4.6H16V8h-2.2v4.6L10.4 8H8z"
        fill="#ffffff"
      />
    </svg>
  );
}

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-200/80 relative bg-transparent">
      {/* Header from LEFT, Subtitle from RIGHT */}
      <div className="flex flex-col items-center text-center mb-16">
        <SlideIn direction="left" distance={80}>
          <Badge variant="outline" className="mb-3 font-mono text-xs border-sky-300 text-sky-800 bg-sky-50 px-3.5 py-1">
            Scene 07 · Executive Connect &amp; Collaborate
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Connect &amp; Collaborate
          </h2>
        </SlideIn>
        <SlideIn direction="right" distance={80} delay={0.1}>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
            Interested in full-stack architecture, high-throughput microservices, or consulting? Reach out directly via LinkedIn, Naukri, or direct transmission.
          </p>
        </SlideIn>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details & Profile Channels (5 cols - Enters from Left) */}
        <div className="lg:col-span-5 space-y-5">
          <SlideIn direction="left" distance={80}>
            {/* Official Profiles GUI Card */}
            <Card className="vibrant-card-cyan p-6 sm:p-7 space-y-4 shadow-md">
            <div className="flex items-center justify-between pb-3 border-b border-sky-100">
              <h3 className="text-base font-bold tracking-tight text-slate-900 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-sky-600" />
                Verified Online Profiles
              </h3>
              <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 text-[10px] font-mono flex items-center gap-1 font-semibold">
                <UserCheck className="h-3 w-3" />
                Verified
              </Badge>
            </div>

            {/* Profile Avatar Header Tile */}
            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
              <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-sky-500 shrink-0">
                <Image
                  src="/profile.jpg"
                  alt="Garaga Venkatesh"
                  fill
                  className="object-cover object-[center_20%]"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 truncate">
                  {portfolioData.personal.name}
                </div>
                <div className="text-[11px] text-sky-700 font-semibold truncate">
                  {portfolioData.personal.title}
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  {portfolioData.personal.location} &bull; {portfolioData.personal.noticePeriod}
                </div>
              </div>
            </div>

            {/* LinkedIn Profile Tile */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0077b5] text-white shadow-sm">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block leading-tight">
                      LinkedIn Profile
                    </span>
                    <span className="text-[11px] text-sky-700 font-mono">
                      venkatesh-garaga-89a561199
                    </span>
                  </div>
                </div>
                <a
                  href={portfolioData.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "h-7 px-3 rounded-lg text-xs gap-1 bg-[#0077b5] hover:bg-[#006097] text-white font-semibold shadow-2xs"
                  )}
                >
                  <span>Connect</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <p className="text-[11px] text-slate-600 italic">
                &ldquo;{portfolioData.personal.linkedinNote}&rdquo;
              </p>
            </div>

            {/* Naukri Profile Tile */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0066cc] text-white shadow-sm">
                    <NaukriIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block leading-tight">
                      Naukri Recruiter Profile
                    </span>
                    <span className="text-[11px] text-indigo-700 font-semibold">
                      {portfolioData.personal.naukriProfile}
                    </span>
                  </div>
                </div>
                <Badge className="bg-amber-100 text-amber-900 border-amber-300 text-[10px] font-mono font-semibold flex items-center gap-1">
                  <Clock className="h-3 w-3 text-amber-700" />
                  {portfolioData.personal.noticePeriod}
                </Badge>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-slate-500">
                  Searchable by verified recruiters across India
                </span>
                <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300">
                  Active
                </span>
              </div>
            </div>
          </Card>

          {/* Direct Contact Communication Card */}
          <Card className="vibrant-card-emerald p-6 sm:p-7 space-y-4 shadow-md">
            <h3 className="text-base font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-emerald-600" />
              Direct Communication
            </h3>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sky-700 border border-sky-300 shrink-0 mt-0.5">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-sky-600 transition-colors font-mono"
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-300 shrink-0 mt-0.5">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">
                    Direct Phone / WhatsApp
                  </span>
                  <a
                    href={`tel:${portfolioData.personal.phone.replace(/[^0-9+]/g, "")}`}
                    className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-emerald-700 transition-colors font-mono"
                  >
                    {portfolioData.personal.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-700 border border-purple-300 shrink-0 mt-0.5">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">
                    Current Location &amp; Base
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900">
                    {portfolioData.personal.location}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Download Resume Card */}
          <Card className="vibrant-card-amber p-6 sm:p-7 text-center space-y-4 shadow-md">
            <div className="flex justify-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-white font-bold shadow-md shadow-amber-500/20">
                <Download className="h-5 w-5" />
              </div>
            </div>

            <div>
              <h4 className="font-bold text-base text-slate-900">
                Official Curriculum Vitae
              </h4>
              <p className="text-xs text-slate-600 mt-1">
                Verified career documentation with complete ADA, ERP, and project architectural deliverables.
              </p>
            </div>

            <a
              href={portfolioData.personal.resumePdf}
              download="Garaga_Venkatesh_Resume.pdf"
              className={cn(
                buttonVariants({ size: "default" }),
                "w-full rounded-xl gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:brightness-105 text-white shadow-sm font-bold"
              )}
            >
              <Download className="h-4 w-4" />
              Download Resume (PDF)
            </a>
          </Card>
          </SlideIn>
        </div>

        {/* Interactive Contact Form (7 cols - Enters from Right) */}
        <div className="lg:col-span-7">
          <SlideIn direction="right" distance={80} delay={0.15}>
          <Card className="bg-white border border-slate-200 p-6 sm:p-8 shadow-xl">
            <h3 className="text-lg font-bold tracking-tight text-slate-900 mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs text-slate-500 mb-6 font-normal">
              Have an engineering opportunity, open senior full-stack role, or architectural consulting query? Send a message below.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mx-auto">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-slate-900 text-lg">
                  Transmission Received
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto font-normal">
                  Thank you for reaching out. Your message has been routed to Garaga Venkatesh. You will receive a response shortly.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-4 border-emerald-300 text-emerald-800 hover:bg-emerald-100 rounded-lg text-xs"
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Johnson"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Subject / Discussion Topic
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Stack Engineering Role / Project Inquiry"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Message Details
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Provide details about the role, technical scope, or enterprise system..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl gap-2 bg-gradient-to-r from-sky-600 to-indigo-600 hover:brightness-105 text-white font-semibold text-xs sm:text-sm py-5 shadow-md shadow-sky-500/20"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full" />
                      Routing Transmission...
                    </span>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Transmit Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </Card>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
