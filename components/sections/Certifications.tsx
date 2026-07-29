"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";
import { CERTIFICATIONS } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials worth mentioning."
          description="Formal recognition alongside the day-to-day craft."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            >
              <GlowCard tilt={false} className="h-full">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-secondary/20 text-accent">
                    <Award size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-medium text-white leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
