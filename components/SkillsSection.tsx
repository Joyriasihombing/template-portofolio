"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeading } from "./AboutSection";

interface SkillsProps {
  skills: { technical: string[]; tools: string[]; soft: string[] };
}

const cats = [
  { key:"technical" as const, label:"Technical Skills",   icon:"⚡", badge:"bg-blue-500/10 border border-blue-500/20 text-blue-300",     bar:"from-blue-600 to-cyan-500" },
  { key:"tools"     as const, label:"Tools & Frameworks", icon:"🛠", badge:"bg-purple-500/10 border border-purple-500/20 text-purple-300", bar:"from-purple-600 to-pink-500" },
  { key:"soft"      as const, label:"Soft Skills",        icon:"🤝", badge:"bg-emerald-500/10 border border-emerald-500/20 text-emerald-300", bar:"from-emerald-600 to-teal-500" },
];

export default function SkillsSection({ skills }: SkillsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-24 px-4 bg-[#020817] relative">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(59,130,246,0.04),transparent)]" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        <SectionHeading title="Skills" subtitle="What I work with" inView={inView} />

        <div className="grid sm:grid-cols-3 gap-5 mt-12">
          {cats.map((cat, ci) => (
            <motion.div key={cat.key}
              initial={{ opacity:0, y:24 }} animate={inView ? { opacity:1, y:0 } : {}} transition={{ duration:0.5, delay:0.2 + ci * 0.1 }}
              className="glass-light border border-white/5 rounded-2xl p-6 card-glow">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xl">{cat.icon}</span>
                <div>
                  <h3 className="font-bold text-white text-sm">{cat.label}</h3>
                  <p className="text-xs text-gray-600 font-mono">{skills[cat.key].length} items</p>
                </div>
              </div>
              <div className={`h-0.5 w-full bg-gradient-to-r ${cat.bar} rounded-full mb-4 opacity-50`} />
              <div className="flex flex-wrap gap-2">
                {skills[cat.key].map((skill) => (
                  <span key={skill} className={`skill-badge px-2.5 py-1 rounded-lg text-xs font-medium ${cat.badge}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
