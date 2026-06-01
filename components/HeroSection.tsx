"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface HeroProps {
  name: string;
  role: string;
  tagline: string;
  profileImage: string;
  cvFile: string;
  contacts: { github: string; linkedin: string; email: string };
}

const techBadges = [
  { label: "React",       color: "from-cyan-500 to-blue-500",    pos: "top-4 -left-6",     delay: 0   },
  { label: "Next.js",     color: "from-gray-700 to-gray-500",    pos: "top-1/3 -left-10",  delay: 0.4 },
  { label: "TypeScript",  color: "from-blue-600 to-blue-400",    pos: "bottom-1/3 -left-8",delay: 0.8 },
  { label: "Python",      color: "from-yellow-500 to-green-500", pos: "top-4 -right-6",    delay: 0.2 },
  { label: "AI",          color: "from-purple-600 to-pink-500",  pos: "top-1/3 -right-10", delay: 0.6 },
  { label: "Tailwind",    color: "from-cyan-400 to-teal-500",    pos: "bottom-1/3 -right-8",delay: 1.0 },
];

const stats = [
  { value: "4+",   label: "Projects\nCompleted", icon: "🚀" },
  { value: "10+",  label: "Certifications",      icon: "🏆" },
  { value: "2+",   label: "Internships",         icon: "💼" },
  { value: "100%", label: "Passionate About\nTechnology", icon: "❤️" },
];

const terminalLines = [
  { prompt: true,  text: "whoami" },
  { prompt: false, text: "Joy Ria Sihombing",            color: "text-green-400" },
  { prompt: true,  text: "role" },
  { prompt: false, text: "Software Engineering Student", color: "text-blue-400" },
  { prompt: true,  text: "interests" },
  { prompt: false, text: "Web Development",              color: "text-purple-400" },
  { prompt: false, text: "Artificial Intelligence",      color: "text-purple-400" },
  { prompt: false, text: "Data Analytics",               color: "text-purple-400" },
];

export default function HeroSection({ name, role, tagline, profileImage, cvFile, contacts }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const [typed,    setTyped]    = useState("");
  const [termIdx,  setTermIdx]  = useState(0);

  useEffect(() => {
    let i = 0; setTyped("");
    const t = setInterval(() => { setTyped(role.slice(0, i + 1)); i++; if (i >= role.length) clearInterval(t); }, 55);
    return () => clearInterval(t);
  }, [role]);

  useEffect(() => {
    if (termIdx >= terminalLines.length) return;
    const t = setTimeout(() => setTermIdx((p) => p + 1), termIdx === 0 ? 800 : 500);
    return () => clearTimeout(t);
  }, [termIdx]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020817] px-4 pt-16">
      {/* Aurora */}
      <div className="aurora"><div className="aurora-blob"/><div className="aurora-blob"/><div className="aurora-blob"/></div>
      {/* Grid */}
      <div className="absolute inset-0 grid-overlay" />
      {/* Radial */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.08),transparent)]" />

      <div className="relative z-10 max-w-6xl mx-auto w-full py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="order-2 lg:order-1">
            {/* Status badge */}
            <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay:0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-light border border-green-500/20 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-xs font-mono text-green-400">Available for opportunities</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.2 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-4">
              <span className="text-white">Hi, I&apos;m </span>
              <span className="gradient-text">{name}</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.35 }} className="h-8 mb-5">
              <p className="text-lg font-mono text-gray-400">
                <span className="text-blue-400">$ </span>
                <span className="text-gray-200">{typed}</span>
                <span className="animate-blink text-blue-400 ml-0.5">|</span>
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.p initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }}
              className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              {tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5 }}
              className="flex flex-wrap gap-3 mb-10">
              <a href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl btn-glow text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0l-7-7m7 7l-7 7" />
                </svg>
                View My Projects
              </a>
              <a href={cvFile} download
                className="inline-flex items-center gap-2 px-6 py-3 glass-light border border-white/10 text-white font-semibold rounded-xl hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download CV
              </a>
            </motion.div>

            {/* Social */}
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6 }}
              className="flex items-center gap-4">
              {contacts.github && (
                <a href={contacts.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              )}
              {contacts.linkedin && (
                <a href={contacts.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              )}
              {contacts.email && (
                <a href={`mailto:${contacts.email}`} className="text-gray-500 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </a>
              )}
              <div className="w-px h-4 bg-gray-700" />
              <span className="text-xs text-gray-600 font-mono">@joydevnotes</span>
            </motion.div>
          </div>

          {/* RIGHT */}
          <div className="order-1 lg:order-2 flex flex-col items-center gap-8">
            {/* Profile */}
            <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} transition={{ duration:0.7, delay:0.2 }}
              className="relative">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 opacity-20 blur-2xl animate-float" />
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 animate-ring-pulse">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-[2px]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#111827]">
                    {profileImage && !imgError ? (
                      <Image src={profileImage} alt={name} fill className="object-cover" priority sizes="256px" onError={() => setImgError(true)} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Experience badge */}
              <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.9 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-1.5 whitespace-nowrap shadow-xl">
                <span className="text-yellow-400 text-xs">⭐</span>
                <span className="text-xs font-semibold text-white">2+ Years Experience</span>
              </motion.div>

              {/* Floating tech badges */}
              {techBadges.map((badge, i) => (
                <motion.div key={badge.label}
                  initial={{ opacity:0, scale:0 }} animate={{ opacity:1, scale:1 }}
                  transition={{ delay: 0.6 + badge.delay, type:"spring", stiffness:200 }}
                  className={`absolute ${badge.pos} glass border border-white/10 px-2.5 py-1 rounded-lg shadow-lg`}
                  style={{ animation:`badgeFloat ${3 + i * 0.3}s ease-in-out infinite`, animationDelay:`${badge.delay}s` }}>
                  <span className={`text-xs font-bold bg-gradient-to-r ${badge.color} bg-clip-text text-transparent`}>
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Terminal */}
            <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.8 }}
              className="terminal rounded-2xl overflow-hidden w-full max-w-xs shadow-2xl shadow-black/50">
              <div className="terminal-header flex items-center gap-2 px-4 py-3">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-gray-500">portfolio.sh</span>
              </div>
              <div className="p-4 font-mono text-xs space-y-1.5 min-h-[140px]">
                {terminalLines.slice(0, termIdx).map((line, i) => (
                  <div key={i} className={line.prompt ? "flex items-center gap-1.5" : `pl-4 ${line.color ?? "text-gray-300"}`}>
                    {line.prompt && <span className="text-green-400 select-none">$</span>}
                    {line.prompt ? <span className="text-cyan-300">{line.text}</span> : <span>{line.text}</span>}
                  </div>
                ))}
                {termIdx < terminalLines.length && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-green-400 select-none">$</span>
                    <span className="w-2 h-3.5 bg-gray-400 animate-blink rounded-sm inline-block" />
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <motion.div initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:1.0 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-light border border-white/5 rounded-2xl p-5 text-center card-glow">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-3xl font-extrabold gradient-text mb-1">{stat.value}</div>
              <div className="text-xs text-gray-500 leading-snug whitespace-pre-line">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-xs font-mono text-gray-600">scroll</span>
        <div className="w-5 h-8 rounded-full border border-gray-700 flex items-start justify-center p-1">
          <motion.div animate={{ y:[0,10,0] }} transition={{ duration:1.5, repeat:Infinity, ease:"easeInOut" }}
            className="w-1 h-2 rounded-full bg-blue-500" />
        </div>
      </div>
    </section>
  );
}
