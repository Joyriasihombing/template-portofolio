"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface AboutProps {
  bio: string;
  education: { institution: string; degree: string; year: string }[];
  careerInterests: string[];
}

export default function AboutSection({ bio, education, careerInterests }: AboutProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-4 bg-[#020817] relative">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(139,92,246,0.04),transparent)]" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        <SectionHeading title="About Me" subtitle="Who I am" inView={inView} />

        <div className="grid md:grid-cols-5 gap-6 mt-12">
          <motion.div initial={{ opacity:0, x:-24 }} animate={inView ? { opacity:1, x:0 } : {}} transition={{ duration:0.6, delay:0.2 }}
            className="md:col-span-3">
            <div className="terminal rounded-2xl overflow-hidden shadow-2xl shadow-black/50 h-full">
              <div className="terminal-header flex items-center gap-2 px-4 py-3">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-gray-500">about.md</span>
              </div>
              <div className="p-5 font-mono text-sm leading-relaxed">
                <p className="text-green-400 mb-3 text-xs">{"// about me"}</p>
                <p className="text-gray-300 leading-7">{bio}</p>
              </div>
            </div>
          </motion.div>

          <div className="md:col-span-2 space-y-4">
            <motion.div initial={{ opacity:0, x:24 }} animate={inView ? { opacity:1, x:0 } : {}} transition={{ duration:0.6, delay:0.3 }}
              className="glass-light border border-white/5 rounded-2xl p-5 card-glow">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                  </svg>
                </div>
                <h3 className="font-semibold text-white text-sm">Education</h3>
              </div>
              <ul className="space-y-3">
                {education.map((edu, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-200 text-sm">{edu.degree}</p>
                      <p className="text-gray-500 text-xs mt-0.5 font-mono">{edu.institution} · {edu.year}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity:0, x:24 }} animate={inView ? { opacity:1, x:0 } : {}} transition={{ duration:0.6, delay:0.4 }}
              className="glass-light border border-white/5 rounded-2xl p-5 card-glow">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <h3 className="font-semibold text-white text-sm">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {careerInterests.map((interest) => (
                  <span key={interest} className="px-2.5 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs rounded-lg font-medium">
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ title, subtitle, inView }: { title: string; subtitle?: string; inView?: boolean }) {
  const show = inView === undefined ? true : inView;
  return (
    <div className="text-center">
      {subtitle && (
        <motion.p initial={{ opacity:0, y:8 }} animate={show ? { opacity:1, y:0 } : {}} transition={{ duration:0.4 }}
          className="text-xs font-mono font-medium text-blue-400 uppercase tracking-widest mb-3">
          {subtitle}
        </motion.p>
      )}
      <motion.h2 initial={{ opacity:0, y:14 }} animate={show ? { opacity:1, y:0 } : {}} transition={{ duration:0.5, delay:0.1 }}
        className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        {title}
      </motion.h2>
      <motion.div initial={{ scaleX:0 }} animate={show ? { scaleX:1 } : {}} transition={{ duration:0.5, delay:0.2 }}
        className="mt-3 mx-auto w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
    </div>
  );
}
