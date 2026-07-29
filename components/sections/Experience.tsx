"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERIENCE } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked."
          description="Each role sharpened a different edge — product thinking, motion craft, or performance discipline."
        />

        <div className="mt-16 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-secondary to-transparent md:-translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {EXPERIENCE.map((exp, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative pl-12 md:pl-0 md:w-1/2 ${
                    isEven ? "md:pr-14 md:text-right md:self-start" : "md:pl-14 md:ml-auto"
                  }`}
                >
                  <span
                    className={`absolute top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-gradient-to-br from-accent to-secondary shadow-[0_0_12px_rgba(79,140,255,0.6)] left-[9px] ${
                      isEven ? "md:left-auto md:right-[-7px]" : "md:left-[-7px]"
                    }`}
                  />

                  <div className="rounded-2xl border border-white/10 bg-surface/60 p-6 inline-block w-full text-left">
                    <p className="text-xs uppercase tracking-widest text-accent">
                      {exp.period}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-medium text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-muted">{exp.company}</p>
                    <p className="mt-3 text-sm text-muted leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 md:justify-start">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
