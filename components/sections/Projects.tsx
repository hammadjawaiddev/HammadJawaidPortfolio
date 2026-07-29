"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const GRADIENTS: Record<string, string> = {
  aurora: "from-[#4F8CFF] via-[#6E7CFF] to-[#8B5CF6]",
  nimbus: "from-[#8B5CF6] via-[#5B6CFF] to-[#4F8CFF]",
  pulse: "from-[#4F8CFF] via-[#3EE8C6] to-[#8B5CF6]",
  fable: "from-[#8B5CF6] via-[#C084FC] to-[#4F8CFF]",
  vantage: "from-[#4F8CFF] via-[#4F6BFF] to-[#8B5CF6]",
  origami: "from-[#8B5CF6] via-[#4F8CFF] to-[#3EE8C6]",
};

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/60",
        project.featured ? "md:col-span-2" : ""
      )}
    >
      <div
        className={cn(
          "relative h-56 md:h-72 overflow-hidden bg-gradient-to-br",
          GRADIENTS[project.image]
        )}
      >
        <motion.div
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 45%)",
          }}
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-4xl md:text-5xl font-semibold text-white/25 select-none tracking-tight">
            {project.title.split(" — ")[0]}
          </span>
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 12 }}
          transition={{ duration: 0.35 }}
          className="absolute bottom-4 right-4 flex gap-2"
        >
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            aria-label={`Live demo of ${project.title}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black hover:scale-105 transition-transform"
          >
            <ArrowUpRight size={17} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            aria-label={`GitHub repository for ${project.title}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white border border-white/20 hover:scale-105 transition-transform"
          >
            <Github size={16} />
          </a>
        </motion.div>
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-medium text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that shipped."
          description="A handful of products where design and engineering had to agree on every pixel."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
