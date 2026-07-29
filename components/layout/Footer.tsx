import { Github, Linkedin, Twitter, Dribbble, ArrowUpRight } from "lucide-react";
import { SITE, SOCIALS, NAV_LINKS } from "@/lib/data";

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  dribbble: Dribbble,
};

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 py-16">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <a
              href="#hero"
              className="font-display text-2xl font-semibold tracking-tight"
            >
              {SITE.name}
              <span className="text-accent">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm text-muted">
              {SITE.role} based in {SITE.location}, crafting cinematic
              interfaces for products that matter.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex gap-3">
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted hover:text-white hover:border-accent/50 hover:bg-accent/10 transition-colors"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
            <a
              href={`mailto:${SITE.email}`}
              data-cursor="pointer"
              className="group inline-flex items-center gap-1 text-sm text-muted hover:text-white transition-colors"
            >
              {SITE.email}
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-muted">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <p>Built with Next.js &amp; a lot of coffee.</p>
        </div>
      </div>
    </footer>
  );
}
