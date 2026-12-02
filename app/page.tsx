"use client";

import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Cpu,
  Languages,
  Plane,
  Globe,
  Layers,
  MapPin,
  Mic,
  ShieldAlert,
  Trophy,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/content/profile";
import { featuredProjects, projectHighlights } from "@/content/projects";
import { Waveform } from "@/components/Waveform";
import { CountUp } from "@/components/CountUp";
import { MagdeburgClock } from "@/components/MagdeburgClock";
import { MagdeburgDom } from "@/components/MagdeburgDom";
import { nowContent } from "@/content/now";

const nowIcons = [BookOpen, Cpu, Briefcase, Languages, Plane];

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const nameLetters = Array.from(profile.shortName);

  return (
    <div>
      {/* Full-viewport Hero */}
      <section className="relative flex flex-col justify-center py-12 sm:py-20 lg:min-h-[calc(100vh-72px)] lg:py-16">
        {/* Faint notebook grid + bandhani dots */}
        <div
          aria-hidden="true"
          className="notebook-grid pointer-events-none absolute inset-0 -mx-5 sm:-mx-8"
        />
        <div
          aria-hidden="true"
          className="bandhani-dots pointer-events-none absolute inset-0 -mx-5 sm:-mx-8"
        />

        <div className="relative z-10">
          {/* Small photo + status chip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <img
              src={profile.avatarPath}
              alt={profile.name}
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-full object-cover object-top ring-2 ring-[var(--marigold)] ring-offset-2 ring-offset-[var(--bg)]"
            />
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
              <span className="relative flex h-2 w-2">
                {!shouldReduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--teal)] opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--teal)]" />
              </span>
              Available for Werkstudent roles
              <span className="hidden sm:inline"> · AI / ML / Data</span>
            </span>
          </motion.div>

          {/* Main hero grid */}
          <div className="mt-7">
            <div>
              <h1
                aria-label={profile.shortName}
                className="text-[clamp(2.8rem,7vw,5.25rem)] font-normal leading-[1.03] tracking-tight text-[var(--ink)]"
              >
                {nameLetters.map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, y: 16 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: shouldReduceMotion ? 0 : 0.45 + i * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>

              <div className="mt-3">
                <Waveform variant="hero" />
              </div>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="prose-width mt-5 text-xl leading-snug text-[var(--ink)] sm:text-2xl"
              >
                {profile.headline}
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <Link
                  href="/work"
                  className="btn-press group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--ink)]/90"
                >
                  <span>See my work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href={profile.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--marigold)]"
                >
                  Download CV
                </a>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.15 }}
                className="mt-8 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[var(--muted)]"
              >
                <MapPin className="h-3.5 w-3.5 text-[var(--marigold)]" />
                M.Sc. @ OVGU · Magdeburg, DE
              </motion.div>
            </div>

          </div>
        </div>

        {/* Scroll hint */}
        <div className="mt-10 hidden justify-end lg:flex">
          <a
            href="#at-a-glance"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] hover:text-[var(--marigold)]"
          >
            scroll
            <ArrowDown className="h-3 w-3" />
          </a>
        </div>
      </section>

      {/* At a glance strip */}
      <section
        id="at-a-glance"
        aria-label="At a glance"
        className="border-y border-[var(--line)] py-7"
      >
        <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-[var(--line)]">
          <div className="py-1 sm:px-4 sm:py-3 sm:first:pl-0">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[var(--marigold)]" />
              <p className="font-mono text-2xl font-semibold text-[var(--ink)]">
                <CountUp end={8} suffix="+" />
              </p>
            </div>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
              AI / ML Projects
            </p>
          </div>
          <div className="py-1 sm:px-4 sm:py-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[var(--teal)]" />
              <p className="font-mono text-2xl font-semibold text-[var(--ink)]">
                <CountUp end={1} />
              </p>
            </div>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
              Publication (Springer)
            </p>
          </div>
          <div className="py-1 sm:px-4 sm:py-3">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-[var(--marigold)]" />
              <p className="font-mono text-2xl font-semibold text-[var(--ink)]">
                <CountUp end={1} suffix="×" />
              </p>
            </div>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
              Hackathon Winner
            </p>
          </div>
          <div className="py-1 sm:px-4 sm:py-3">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-[var(--teal)]" />
              <p className="font-mono text-2xl font-semibold text-[var(--ink)]">
                <CountUp end={4} />
              </p>
            </div>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
              Languages
            </p>
          </div>
        </div>
      </section>

      {/* What I work on — visual domain cards */}
      <section className="pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
          FIG. 01 — FOCUS AREAS
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Speech & ASR",
              metric: "0.299 WER",
              href: "/work/indian-languages-asr",
              Icon: Mic,
            },
            {
              title: "AI Safety & Vision",
              metric: "CARLA · ISRO",
              href: "/work/carla-safety-case",
              Icon: ShieldAlert,
            },
            {
              title: "Agents & RAG",
              metric: "MCP · FAISS",
              href: "/work/datapilot-ai-mcp",
              Icon: Bot,
            },
            {
              title: "Clinical & Data ML",
              metric: "87K+ · 99K",
              href: "/work/hospital-triage-system",
              Icon: Activity,
            },
          ].map(({ Icon, ...d }) => (
            <Link
              key={d.title}
              href={d.href}
              className="paper-card group p-4 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg)] text-[var(--marigold)]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] font-medium text-[var(--teal)]">
                  {d.metric}
                </span>
              </div>
              <h2 className="mt-3 flex items-center justify-between text-lg font-normal text-[var(--ink)]">
                <span>{d.title}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--marigold)]" />
              </h2>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-[72px] md:py-[104px]">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
              FIG. 02 — SELECTED WORK
            </p>
            <h2 className="mt-2 text-3xl font-normal sm:text-4xl">
              Highlights
            </h2>
          </div>
          <Link
            href="/work"
            className="ink-link inline-flex items-center gap-1.5 text-sm font-medium"
          >
            All projects
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ol className="border-t border-[var(--line)]">
          {featuredProjects.slice(0, 4).map((project, idx) => {
            const h = projectHighlights[project.slug];
            return (
              <motion.li
                key={project.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-[var(--line)]"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[3rem_1fr_9rem_auto]"
                >
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-xl text-[var(--ink)] transition-colors group-hover:text-[var(--marigold)] sm:text-2xl" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
                      {h?.name ?? project.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-[var(--muted)]">
                      {h?.line ?? project.subtitle}
                    </span>
                  </span>
                  <span className="hidden text-right sm:block">
                    <span className="block font-mono text-xl font-semibold text-[var(--ink)]">
                      {h?.value}
                    </span>
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--teal)]">
                      {h?.label}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--marigold)]" />
                </Link>
              </motion.li>
            );
          })}
        </ol>
      </section>

      {/* Hallo from Magdeburg */}
      <section aria-labelledby="magdeburg-heading">
        <div className="paper-card relative overflow-hidden">
          <div
            aria-hidden="true"
            className="bandhani-dots pointer-events-none absolute inset-0"
          />
          <div className="relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <MagdeburgDom className="mx-auto max-w-[260px] lg:max-w-[320px]" />
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
                Currently based in
              </p>
              <h2
                id="magdeburg-heading"
                className="mt-2 text-4xl font-normal leading-tight sm:text-5xl"
              >
                Hallo aus{" "}
                <span className="italic text-[var(--marigold)]">Magdeburg</span>.
              </h2>
              <MagdeburgClock className="mt-4" />

              <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                Right now · {nowContent.lastUpdated}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {nowContent.items.map((item, i) => {
                  const Icon = nowIcons[i % nowIcons.length];
                  return (
                    <li
                      key={item.title}
                      className="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 px-3 py-2 text-sm text-[var(--ink)]"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[var(--marigold)]" />
                      {item.title}
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/contact"
                className="btn-press group mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)]"
              >
                Say hallo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
