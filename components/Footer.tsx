"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import { DJLogo } from "./DJLogo";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-24">
      <div className="border-t border-[var(--line)] py-8">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-3">
              <DJLogo />
              <p className="text-sm text-[var(--muted)]">
                Magdeburg, DE · © {year}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]">
              <a href={`mailto:${profile.email}`} className="ink-link">
                Email
              </a>
              {profile.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-link"
                >
                  {s.label}
                </a>
              ))}
              <button
                type="button"
                onClick={scrollToTop}
                className="btn-press inline-flex items-center gap-1 font-mono text-xs text-[var(--muted)] hover:text-[var(--marigold)]"
              >
                Back to top
                <ArrowUp className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
