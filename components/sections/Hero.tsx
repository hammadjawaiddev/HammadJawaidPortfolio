"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Twitter, Dribbble } from "lucide-react";
import { SITE, SOCIALS } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/MagneticButton";
import { ParticlesBackground } from "@/components/three/ParticlesBackground";

const FloatingObject = dynamic(
  () => import("@/components/three/FloatingObject").then((m) => m.FloatingObject),
  { ssr: false }
);

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  dribbble: Dribbble,
};

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(600px circle at ${glowX}px ${glowY}px, rgba(79,140,255,0.14), transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-20 px-6"
    >
      <div className="absolute inset-0 grid-bg" />
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background }}
      />
      <ParticlesBackground />
      <FloatingObject />

      <div className="container-narrow relative z-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for new projects
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="font-display text-lg md:text-xl text-muted mb-3"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display font-semibold tracking-tight text-[13vw] leading-[0.95] md:text-[7.5rem] md:leading-[0.92]"
          >
            {SITE.name}
          </motion.h1>

          <motion.h2
            variants={item}
            className="mt-3 font-display text-3xl md:text-5xl font-medium text-gradient-animated"
          >
            {SITE.role}
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base md:text-lg text-muted"
          >
            {SITE.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Button asChild size="lg" variant="gradient">
                <a href="#projects">
                  View Projects <ArrowUpRight size={18} />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline">
                <a href="#contact">Get in touch</a>
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-14 flex items-center gap-4">
            {SOCIALS.map((social) => {
              const Icon = ICONS[social.icon as keyof typeof ICONS];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-cursor="pointer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-muted hover:text-white hover:border-accent/50 hover:bg-accent/10 transition-colors"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted hover:text-white transition-colors"
        aria-label="Scroll to about section"
      >
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
