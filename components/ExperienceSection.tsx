"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeading } from "./AboutSection";

interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
}

export default function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 px-4 bg-[#020817] relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto">
        <SectionHeading title="Experience" subtitle="My journey" inView={inView} />

        <div className="mt-12 space-y-0">
          {experiences.map((exp, i) => (
            <motion.div key={i}
              initial={{ opacity:0, x:-24 }} animate={inView ? { opacity:1, x:0 } : {}} transition={{ duration:0.5, delay:0.2 + i * 0.15 }}
              className="timeline-item relative pl-10 pb-10 last:pb-0">
              <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30 ring-4 ring-[#020817]" />
              <div className="glass-light border border-white/5 rounded-2xl p-5 card-glow">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-white text-base">{exp.position}</h3>
                    <p className="text-blue-400 font-mono font-medium text-sm mt-0.5">@ {exp.company}</p>
                  </div>
                  <span className="text-xs font-mono text-gray-500 bg-white/5 border border-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
