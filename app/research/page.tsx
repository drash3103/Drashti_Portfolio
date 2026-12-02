"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ongoingResearch,
  publications,
  technicalReports,
} from "@/content/publications";
import { SectionHeader } from "@/components/SectionHeader";

const bibtex = `@inproceedings{joshi2025optimizing,
  title={Optimizing ASR for Low-Resource Language: Fine-Tuning Wav2Vec2-XLSR for Gujarati},
  author={Joshi, Drashti Bhaveshkumar},
  booktitle={Proceedings of ICON-AI-SMT 2025},
  publisher={Springer},
  year={2025}
}`;

type Entry = {
  status: "In progress" | "Published" | "Report";
  when: string;
  title: string;
  line: string;
  links: { label: string; href: string; internal?: boolean }[];
  cite?: boolean;
};

const pub = publications[0];
const report = technicalReports[0];
const ongoing = ongoingResearch[0];

const entries: Entry[] = [
  ongoing && {
    status: "In progress" as const,
    when: "OVGU Magdeburg",
    title: ongoing.title,
    line: "Can a vision-language model spot and explain anomalies in driving scenes, using a frame-by-frame memory of what it has seen?",
    links: [],
  },
  pub && {
    status: "Published" as const,
    when: `${pub.venue} · ${pub.year}`,
    title: pub.title,
    line: `${pub.badge}. Fine-tuned Wav2Vec2-XLSR for Gujarati, reaching 0.299 WER.`,
    links: (pub.links ?? []).map((l) => ({ label: l.label, href: l.href })),
    cite: true,
  },
  report && {
    status: "Report" as const,
    when: report.period,
    title: report.title,
    line: "A 19-page safety evaluation. Verdict: not ready to deploy (pedestrian recall 0.296).",
    links: [
      { label: "Case study", href: "/work/carla-safety-case", internal: true },
      ...(report.repoUrl ? [{ label: "GitHub", href: report.repoUrl }] : []),
    ],
  },
].filter(Boolean) as Entry[];

const statusStyle: Record<Entry["status"], string> = {
  "In progress": "border-[var(--teal)]/40 bg-[var(--teal)]/10 text-[var(--teal)]",
  Published: "border-[var(--marigold)]/40 bg-[var(--marigold)]/10 text-[var(--marigold)]",
  Report: "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)]",
};

export default function ResearchPage() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copyBib = async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="py-12 md:py-16">
      <SectionHeader
        eyebrow="Research"
        title="Research"
        subtitle="Speech recognition for low-resource languages, and making driving perception safer."
      />

      <ol className="border-t border-[var(--line)]">
        {entries.map((e, i) => (
          <motion.li
            key={e.title}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-3 border-b border-[var(--line)] py-8 md:grid-cols-[11rem_1fr]"
          >
            <div className="flex flex-row items-center gap-3 md:flex-col md:items-start md:gap-2">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] ${statusStyle[e.status]}`}
              >
                {e.status === "In progress" && (
                  <span className="relative flex h-1.5 w-1.5">
                    {!reduce && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--teal)] opacity-60" />
                    )}
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--teal)]" />
                  </span>
                )}
                {e.status}
              </span>
              <span className="font-mono text-[11px] text-[var(--muted)]">{e.when}</span>
            </div>

            <div>
              <h2 className="text-2xl font-normal leading-snug">{e.title}</h2>
              <p className="prose-width mt-2 text-[var(--muted)]">{e.line}</p>

              {(e.links.length > 0 || e.cite) && (
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
                  {e.links.map((l) =>
                    l.internal ? (
                      <Link key={l.href} href={l.href} className="ink-link inline-flex items-center gap-1">
                        {l.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ink-link inline-flex items-center gap-1"
                      >
                        {l.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )
                  )}
                  {e.cite && (
                    <button
                      type="button"
                      onClick={copyBib}
                      className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--marigold)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--teal)]" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> Cite (BibTeX)
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
