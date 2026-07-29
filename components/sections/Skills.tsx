"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Braces,
  FileType2,
  Atom,
  Layers,
  Wind,
  GitBranch,
  Github as GithubIcon,
  Figma,
  Search,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";
import { Magnetic } from "@/components/ui/MagneticButton";
import { SKILLS } from "@/lib/data";
import type { LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  HTML: Code2,
  CSS: Palette,
  JavaScript: Braces,
  TypeScript: FileType2,
  React: Atom,
  "Next.js": Layers,
  "Tailwind CSS": Wind,
  Git: GitBranch,
  GitHub: GithubIcon,
  Figma: Figma,
  SEO: Search,
};

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for daily."
          description="A focused stack, sharpened over years of shipping production interfaces — not a checklist, a toolkit."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SKILLS.map((skill, i) => {
            const Icon = ICONS[skill.name] ?? Code2;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              >
                <Magnetic strength={10}>
                  <GlowCard className="h-full cursor-pointer">
                    <div className="flex flex-col items-center text-center gap-3 py-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/15 to-secondary/15 text-accent group-hover:text-white transition-colors">
                        <Icon size={22} />
                      </div>
                      <h3 className="font-display text-sm font-medium text-white">
                        {skill.name}
                      </h3>
                      <span className="text-[10px] uppercase tracking-widest text-muted">
                        {skill.category}
                      </span>
                      <div className="mt-1 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-accent to-secondary"
                        />
                      </div>
                    </div>
                  </GlowCard>
                </Magnetic>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
