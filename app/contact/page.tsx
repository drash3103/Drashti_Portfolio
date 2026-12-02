"use client";

import { useState } from "react";
import { Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/content/profile";
import { Waveform } from "@/components/Waveform";

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-220px)] flex-col items-center justify-center py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
        Contact
      </p>
      <h1 className="mt-3 text-4xl font-normal sm:text-5xl">
        Let&apos;s build something{" "}
        <span className="italic text-[var(--marigold)]">honest</span>.
      </h1>
      <p className="prose-width mt-4 text-base text-[var(--muted)] sm:text-lg">
        Open to Werkstudent or research roles in AI, ML, and data (remote or
        hybrid), and always happy to talk about speech, safety, or research.
      </p>

      {/* Large mono email + copy */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 shadow-[var(--shadow-warm)]">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 font-mono text-sm text-[var(--ink)] hover:text-[var(--marigold)] sm:text-base"
        >
          <Mail className="h-4 w-4 text-[var(--marigold)]" />
          {profile.email}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy email address"
          className="btn-press inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--ink)] hover:border-[var(--marigold)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--teal)]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--muted)]" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Round social icon buttons */}
      <div className="mt-8 flex items-center gap-4">
        <a
          href="https://github.com/drash3103"
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub · @drash3103"
          aria-label="GitHub"
          className="btn-press inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--marigold)] hover:text-[var(--marigold)]"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/drashti-joshi-a4a241259"
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn · drashti-joshi-a4a241259"
          aria-label="LinkedIn"
          className="btn-press inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--marigold)] hover:text-[var(--marigold)]"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <a
          href={profile.cvPath}
          target="_blank"
          rel="noopener noreferrer"
          title="Download CV (PDF)"
          aria-label="Download CV"
          className="btn-press inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--marigold)] hover:text-[var(--marigold)]"
        >
          <FileText className="h-5 w-5" />
        </a>
      </div>

      <div className="mt-14 opacity-80">
        <Waveform variant="divider" />
      </div>

      {/* Copied toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[var(--teal)]/40 bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--teal)] shadow-lg"
          >
            Copied {profile.email} ✓
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
