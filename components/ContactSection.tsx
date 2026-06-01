"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeading } from "./AboutSection";

interface Contacts {
  email: string;
  linkedin: string;
  github: string;
  instagram: string;
}

const contactLinks = [
  {
    key: "email" as keyof Contacts,
    label: "Email", sublabel: "hello@joydevnotes.dev",
    buildHref: (v: string) => `mailto:${v}`, external: false,
    iconBg: "from-rose-500 to-orange-400", ring: "hover:border-rose-500/40",
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  },
  {
    key: "linkedin" as keyof Contacts,
    label: "LinkedIn", sublabel: "joy-ria-sihombing",
    buildHref: (v: string) => v, external: true,
    iconBg: "from-blue-600 to-blue-400", ring: "hover:border-blue-500/40",
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  {
    key: "github" as keyof Contacts,
    label: "GitHub", sublabel: "Joyriasihombing",
    buildHref: (v: string) => v, external: true,
    iconBg: "from-gray-700 to-gray-500", ring: "hover:border-gray-500/40",
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
  },
];

export default function ContactSection({ contacts, name }: { contacts: Contacts; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-24 px-4 bg-[#020817] relative overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        <SectionHeading title="Get In Touch" subtitle="Let's work together" inView={inView} />

        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          {/* Left */}
          <motion.div initial={{ opacity:0, x:-24 }} animate={inView ? { opacity:1, x:0 } : {}} transition={{ duration:0.6, delay:0.2 }}>
            <h3 className="text-2xl font-bold text-white mb-4">
              Punya proyek menarik?{" "}
              <span className="gradient-text">Mari diskusi.</span>
            </h3>
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Saya selalu terbuka untuk peluang baru, kolaborasi, dan koneksi yang bermakna di dunia teknologi.
            </p>
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-light border border-white/5 mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-sm font-medium text-gray-300">Available for new opportunities</span>
            </div>
            {contacts.email && (
              <div>
                <a href={`mailto:${contacts.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl btn-glow text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  Kirim Email
                </a>
              </div>
            )}
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity:0, x:24 }} animate={inView ? { opacity:1, x:0 } : {}} transition={{ duration:0.6, delay:0.3 }}
            className="space-y-3">
            {contactLinks.map(({ key, label, sublabel, buildHref, external, iconBg, ring, icon }) => {
              const value = contacts[key];
              if (!value) return null;
              return (
                <a key={key} href={buildHref(value)}
                  target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
                  className={`flex items-center gap-4 p-4 glass-light border border-white/5 ${ring} rounded-2xl hover:-translate-y-0.5 transition-all duration-200 group`}>
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${iconBg} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform`}>
                    {icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white">{label}</p>
                    <p className="text-xs text-gray-500 truncate mt-0.5 font-mono">{sublabel}</p>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                  </svg>
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/5 text-center">
          <p className="font-mono text-xs text-gray-600">
            <span className="text-blue-500">{"<"}</span>
            {" "}built with Next.js & Tailwind CSS{" "}
            <span className="text-blue-500">{"/>"}</span>
            {" · "}© {new Date().getFullYear()} {name}
          </p>
        </div>
      </div>
    </section>
  );
}
