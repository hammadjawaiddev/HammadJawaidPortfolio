"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";
import { EDUCATION, EXPERIENCE, SITE } from "@/lib/data";

const STATS = [
  { label: "Years experience", value: "5+" },
  { label: "Projects shipped", value: "40+" },
  { label: "Avg. Lighthouse score", value: "97" },
  { label: "Happy clients", value: "20+" },
];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="About me"
          title="Engineering meets craft."
          description="A frontend engineer obsessed with the intersection of performance, motion and typography — building interfaces that feel as good as they look."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <GlowCard className="md:col-span-2">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl font-medium text-white">
                  Who I am
                </h3>
                <p className="mt-3 text-muted leading-relaxed">
                  {SITE.description} I care deeply about the details others
                  skip — the easing curve on a hover state, the contrast
                  ratio on a footnote, the difference between a page that
                  loads and one that arrives. Based in {SITE.location},
                  working with teams worldwide.
                </p>
              </div>
            </div>
          </GlowCard>

          <GlowCard>
            <div className="flex h-full flex-col justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <GraduationCap size={20} />
              </div>
              <div className="mt-6">
                {EDUCATION.map((edu) => (
                  <div key={edu.title}>
                    <p className="text-xs uppercase tracking-widest text-muted">
                      {edu.period}
                    </p>
                    <h4 className="mt-2 font-display text-lg font-medium text-white">
                      {edu.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted">{edu.place}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlowCard>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-white/10 bg-surface/60 p-5 text-center"
            >
              <div className="font-display text-3xl md:text-4xl font-semibold text-gradient">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <div className="mb-10 flex items-center gap-3">
            <Briefcase size={18} className="text-accent" />
            <h3 className="font-display text-xl font-medium text-white">
              A quick timeline
            </h3>
          </div>

          <div className="relative pl-8">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-secondary to-transparent" />
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative mb-10 last:mb-0"
              >
                <span className="absolute -left-[33px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-accent" />
                <p className="text-xs uppercase tracking-widest text-muted">
                  {exp.period}
                </p>
                <h4 className="mt-1 font-display text-lg font-medium text-white">
                  {exp.role} · <span className="text-muted">{exp.company}</span>
                </h4>
                <p className="mt-2 max-w-2xl text-sm text-muted leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
