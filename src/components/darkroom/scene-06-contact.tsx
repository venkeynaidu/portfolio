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

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.0]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    darkroomAudio.playCameraShutter();

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const mailtoHref = `mailto:${darkroomConfig.contact.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoHref;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 5000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(darkroomConfig.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="scene-06"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#070405] border-t border-red-950/50 py-24 px-6 sm:px-10"
    >
      {/* Background: Garaga Venkatesh Holding Up Contact Print under Red Safelight */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={darkroomConfig.scenes.contact.image}
          alt="Garaga Venkatesh holding a print in the darkroom"
          fill
          className="object-cover object-[28%_center] sm:object-center"
          sizes="100vw"
        />
        {/* Keep left portrait clear & well lit, darken right half behind paper sheet */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-[#070405]/60 to-[#070405]/94" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070405] via-transparent to-[#070405]/70" />
      </motion.div>

      <div className="relative z-20 w-full max-w-7xl mx-auto pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Spacer so Venkatesh's smiling face + held darkroom card stays completely unobstructed */}
        <div className="hidden lg:flex lg:col-span-6 flex-col justify-end min-h-[440px]">
          <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-2 rounded-xl bg-black/75 border border-red-900/50 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs text-neutral-200">
              {darkroomConfig.brand.fullName} · {darkroomConfig.contact.phone}
            </span>
          </div>
        </div>

        {/* Right Side: Pinned Cream Paper Contact Print Card */}
        <motion.div
          initial={{ opacity: 0, y: 35, rotate: 1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="min-w-0 lg:col-span-6 flex justify-end"
        >
          <Tilt3D intensity={5} glare={false} className="w-full max-w-lg rounded-sm">
            <div className="relative w-full bg-[#faf5ec] text-[#170c0d] rounded-sm p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.95)] border border-[#e6dccb]">
            {/* Wooden Darkroom Clothespin / Clip at Top Center */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-6 h-10 rounded-t-sm rounded-b-md bg-gradient-to-b from-[#d8b787] via-[#b88f5a] to-[#7c582b] border border-amber-950/60 shadow-lg flex flex-col justify-center items-center pointer-events-none">
              <div className="w-full h-1 bg-zinc-700/80" />
            </div>

            <div className="space-y-5">
              {/* Paper Header */}
              <div className="border-b border-[#dfd4c1] pb-4">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#b91c1c]">
                  {darkroomConfig.scenes.contact.eyebrow}
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#170c0d] mt-1">
                  {darkroomConfig.scenes.contact.title}
                </h2>
                <p className="text-xs text-[#594648] font-mono mt-1">
                  {darkroomConfig.scenes.contact.subtitle}
                </p>
              </div>

              {/* Paper Contact Form (Opens User's Email App per Step 6 Guide) */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6d595b] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager Name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#d6c9b4] text-sm text-[#170c0d] placeholder:text-[#9c8c8e] focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6d595b] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#d6c9b4] text-sm text-[#170c0d] placeholder:text-[#9c8c8e] focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6d595b] mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Let's build scalable Python, Django, FastAPI & React architectures together..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#d6c9b4] text-sm text-[#170c0d] placeholder:text-[#9c8c8e] focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#dc2626] hover:bg-[#b91c1c] text-white font-mono text-xs font-bold shadow-[0_8px_22px_rgba(220,38,38,0.4)] transition-all cursor-pointer"
                  >
                    <span>Send message</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white hover:bg-[#efe6d6] border border-[#d6c9b4] text-[#3a2a2c] font-mono text-xs font-semibold transition-all cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied Gmail!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {sentNotice && (
                  <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 font-mono text-[11px]">
                    Opening your email client to send directly to{" "}
                    <strong>{darkroomConfig.contact.email}</strong>!
                  </div>
                )}
              </form>

              {/* Social & Contact Scope Buttons (Gmail, LinkedIn, GitHub, WhatsApp + Resume) */}
              <div className="pt-3 border-t border-[#dfd4c1] space-y-2.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6d595b] font-bold">
                  Direct Channels &amp; Profiles
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <a
                    href={darkroomConfig.contact.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-white hover:bg-[#dc2626] text-[#170c0d] hover:text-white border border-[#d6c9b4] hover:border-[#dc2626] font-mono text-xs font-bold transition-all shadow-2xs"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Gmail</span>
                  </a>

                  <a
                    href={darkroomConfig.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-white hover:bg-[#0077b5] text-[#170c0d] hover:text-white border border-[#d6c9b4] hover:border-[#0077b5] font-mono text-xs font-bold transition-all shadow-2xs"
                  >
                    <LinkedinIcon className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={darkroomConfig.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-white hover:bg-[#170c0d] text-[#170c0d] hover:text-white border border-[#d6c9b4] hover:border-[#170c0d] font-mono text-xs font-bold transition-all shadow-2xs"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={darkroomConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-white hover:bg-[#16a34a] text-[#170c0d] hover:text-white border border-[#d6c9b4] hover:border-[#16a34a] font-mono text-xs font-bold transition-all shadow-2xs"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={darkroomConfig.contact.telUrl}
                    className="col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-white hover:bg-[#b91c1c] text-[#170c0d] hover:text-white border border-[#d6c9b4] hover:border-[#b91c1c] font-mono text-xs font-bold transition-all shadow-2xs"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call</span>
                  </a>
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-[#594648]">
                  <span>{darkroomConfig.contact.email}</span>
                  <a
                    href={darkroomConfig.brand.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#b91c1c] hover:underline"
                  >
                    <FileText className="h-3 w-3" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          </Tilt3D>
        </motion.div>
      </div>
    </section>
  );
}
