"use client";

import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <div className="w-[340px] md:w-[420px] shrink-0 rounded-2xl border border-white/10 bg-surface/60 p-6 mx-3">
      <Quote className="text-accent/60" size={26} />
      <p className="mt-4 text-sm md:text-base text-white/85 leading-relaxed">
        {t.quote}
      </p>
      <div className="mt-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-secondary font-display text-sm font-semibold text-white">
          {t.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div>
          <p className="text-sm font-medium text-white">{t.name}</p>
          <p className="text-xs text-muted">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Testimonials"
          title="What people say."
          align="center"
        />
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 z-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 z-10 bg-gradient-to-l from-background to-transparent" />

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <TestimonialCard t={t} key={`${t.name}-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
