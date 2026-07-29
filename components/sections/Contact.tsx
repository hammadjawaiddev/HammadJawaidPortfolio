"use client";

import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, CheckCircle2, Loader2, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/data";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  else if (values.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";

  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_REGEX.test(values.email))
    errors.email = "Please enter a valid email address.";

  if (!values.message.trim()) errors.message = "Please add a short message.";
  else if (values.message.trim().length < 10)
    errors.message = "Message should be at least 10 characters.";

  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function handleChange(field: keyof FormState, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) {
      setErrors(validate(next));
    }
  }

  function handleBlur(field: keyof FormState) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setStatus("success");
    setValues({ name: "", email: "", message: "" });
    setTouched({});
    setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-narrow">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something great."
              description="Have a project in mind, or just want to say hi? My inbox is open."
            />

            <div className="mt-10 space-y-4">
              <a
                href={`mailto:${SITE.email}`}
                data-cursor="pointer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-surface/60 p-4 hover:border-accent/40 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Mail size={19} />
                </div>
                <div>
                  <p className="text-xs text-muted">Email</p>
                  <p className="text-sm font-medium text-white">{SITE.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-surface/60 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="text-xs text-muted">Location</p>
                  <p className="text-sm font-medium text-white">{SITE.location}</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="relative">
            <div className="rounded-2xl border border-white/10 bg-surface/60 p-6 md:p-8 space-y-5">
              <div>
                <label htmlFor="name" className="text-sm text-muted">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={cn(
                    "mt-2 w-full rounded-lg border bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-colors",
                    errors.name && touched.name
                      ? "border-red-500/60"
                      : "border-white/10 focus:border-accent/50"
                  )}
                  placeholder="Jane Doe"
                />
                {errors.name && touched.name && (
                  <p id="name-error" className="mt-1.5 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="text-sm text-muted">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={cn(
                    "mt-2 w-full rounded-lg border bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-colors",
                    errors.email && touched.email
                      ? "border-red-500/60"
                      : "border-white/10 focus:border-accent/50"
                  )}
                  placeholder="jane@example.com"
                />
                {errors.email && touched.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="text-sm text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(
                    "mt-2 w-full resize-none rounded-lg border bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-colors",
                    errors.message && touched.message
                      ? "border-red-500/60"
                      : "border-white/10 focus:border-accent/50"
                  )}
                  placeholder="Tell me about your project..."
                />
                {errors.message && touched.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                variant="gradient"
                disabled={status === "loading"}
                className="w-full"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === "loading" ? (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 size={18} className="animate-spin" /> Sending...
                    </motion.span>
                  ) : status === "success" ? (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle2 size={18} /> Message sent
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Send size={18} /> Send message
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
