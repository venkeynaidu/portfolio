"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Send,
  Mail,
  Phone,
  Check,
  Copy,
  FileText,
  ArrowUp,
} from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/darkroom/brand-icons";
import { darkroomConfig } from "@/config/darkroom-config";
import { darkroomAudio } from "@/lib/darkroom-audio";
import { Tilt3D } from "@/components/darkroom/tilt-3d";

export function Scene06Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.0]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    darkroomAudio.playCameraShutter();

    const fullName = `${firstName} ${lastName}`.trim() || "Visitor";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${fullName}`);
    const body = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${darkroomConfig.contact.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 5000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(darkroomConfig.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[#050505] border-t border-white/[0.08] pt-24 pb-12 px-6 sm:px-10"
    >
      {/* Background: Darkroom Hold-Up Print Portrait blended deeply into #050505 */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform opacity-40"
      >
        <Image
          src={darkroomConfig.scenes.contact.image}
          alt="Garaga Venkatesh in the darkroom"
          fill
          className="object-cover object-[28%_center] sm:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#070405]/70 to-[#050505]" />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto space-y-20">
        {/* ── TOP SPLIT: Transmission Left Copy + Right Interactive Dark-Glass Form (matching test.mp4) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-red-400 font-bold mb-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{"// LIVE TRANSMISSION NODE"}</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-[1.04]">
                Let&apos;s Build Something Exceptional.
              </h2>
              <p className="text-sm text-neutral-300 mt-3 leading-relaxed">
                Fill out the transmission form or connect via any direct channel below. Available for Senior / Lead Full Stack roles with a 1 Month Notice Period.
              </p>
            </div>

            {/* Direct Identity Specs */}
            <div className="space-y-3 p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-neutral-500">DIRECT EMAIL</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-red-400 hover:text-white cursor-pointer"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <div className="text-sm font-mono font-bold text-white break-all">
                {darkroomConfig.contact.email}
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-neutral-500">PHONE / WHATSAPP</span>
                <span className="text-neutral-200 font-bold">{darkroomConfig.contact.phone}</span>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-neutral-500">LOCATION</span>
                <span className="text-neutral-200">Bangalore, India · Remote</span>
              </div>
            </div>

            {/* Direct Channels Bar: Gmail, LinkedIn, GitHub, WhatsApp, Call, Resume */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <a
                href={darkroomConfig.contact.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-red-600 border border-white/10 hover:border-red-500 font-mono text-xs font-bold text-white transition-all"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Gmail</span>
              </a>

              <a
                href={darkroomConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-[#0077b5] border border-white/10 hover:border-[#0077b5] font-mono text-xs font-bold text-white transition-all"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={darkroomConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white hover:text-[#050505] border border-white/10 font-mono text-xs font-bold text-white transition-all"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={darkroomConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-emerald-600 border border-white/10 hover:border-emerald-500 font-mono text-xs font-bold text-white transition-all"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>

              <a
                href={darkroomConfig.contact.telUrl}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-red-700 border border-white/10 font-mono text-xs font-bold text-white transition-all"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call</span>
              </a>

              <a
                href={darkroomConfig.brand.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-600/85 hover:bg-red-500 border border-red-400/40 font-mono text-xs font-bold text-white transition-all"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Sleek Dark-Glass Message Card + Pinned Accent */}
          <div className="lg:col-span-7">
            <Tilt3D intensity={5} glare={false} className="rounded-2xl">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-[#0e0a0b]/95 border border-white/15 p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.9)] space-y-5 backdrop-blur-md"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="font-mono text-[11px] text-neutral-500">
                    Direct transmission to {darkroomConfig.contact.email}
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#faf6ef] hover:bg-red-600 text-[#050505] hover:text-white font-mono text-xs font-black transition-all shadow-lg cursor-pointer"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>

                {sentNotice && (
                  <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 font-mono text-xs">
                    Opening your email client to send directly to{" "}
                    <strong>{darkroomConfig.contact.email}</strong>!
                  </div>
                )}
              </form>
            </Tilt3D>
          </div>
        </div>

        {/* ── GIANT EDITORIAL FOOTER WORDMARK (matching 0:15 of test.mp4) ── */}
        <footer className="pt-14 border-t border-white/10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-xs font-mono">
            <div className="md:col-span-6 space-y-1 text-neutral-400">
              <div className="text-white font-bold uppercase tracking-widest mb-2">
                {"// SYSTEM ARCHITECTURES"}
              </div>
              <div>Full-Stack Web Engineering</div>
              <div>Python · Django · FastAPI · React.js · Apache Kafka</div>
              <div>Docker · Kubernetes · AWS (IAM)</div>
            </div>

            <div className="md:col-span-3 space-y-1.5 text-neutral-400">
              <div className="text-white font-bold uppercase tracking-widest mb-2">
                {"// NAVIGATION"}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {["home", "about", "skills", "expertise", "projects", "certifications"].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => scrollTo(sec)}
                    className="text-left capitalize hover:text-red-400 transition-colors cursor-pointer"
                  >
                    {sec}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-1.5 text-neutral-400 md:text-right">
              <div className="text-white font-bold uppercase tracking-widest mb-2">
                {"// STATUS"}
              </div>
              <div className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open to Opportunities</span>
              </div>
              <div>1 Month Notice Period</div>
              <div>Bangalore, India</div>
            </div>
          </div>

          {/* Huge Wordmark */}
          <div className="overflow-hidden text-center select-none">
            <div className="text-[13vw] sm:text-[11vw] lg:text-[9.5rem] font-black tracking-tighter leading-[0.85] text-white uppercase">
              VENKATESH
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-neutral-500">
            <div>
              © 2026 {darkroomConfig.brand.fullName} · Full Stack Developer · 6+ Years Experience
            </div>

            <a
              href={darkroomConfig.contact.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-white underline"
            >
              {darkroomConfig.contact.email}
            </a>

            <button
              type="button"
              onClick={() => scrollTo("home")}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 hover:bg-red-600 text-neutral-200 hover:text-white border border-white/10 transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
