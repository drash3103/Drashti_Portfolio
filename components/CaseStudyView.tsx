"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import type { FeaturedProject } from "@/content/projects";
import { MetricReadout } from "./MetricReadout";
import { ProjectVisual } from "./ProjectVisuals";
import { Stamp } from "./Stamp";
import { Tag } from "./Tag";

export function CaseStudyView({
  project,
  nextProject,
}: {
  project: FeaturedProject;
  nextProject: FeaturedProject;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const sections = [
    { id: "problem", num: "01", heading: "The problem", body: project.problem },
    { id: "built", num: "02", heading: "What I built", body: project.whatIBuilt },
    { id: "tested", num: "03", heading: "How I tested it", body: project.howITested },
    { id: "found", num: "04", heading: "What I found", body: project.whatIFound },
    { id: "next", num: "05", heading: "What I'd do next", body: project.whatNext },
  ];

  return (
    <>
      {/* Slim marigold reading progress bar */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: shouldReduceMotion ? 1 : scrollYProgress,
          transformOrigin: "0% 50%",
        }}
        className="fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-[var(--marigold)]"
      />

      <article className="py-12 md:py-16">
        {/* Header over faint grid */}
        <header className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-6 py-8 sm:px-10 sm:py-10">
          <div
            aria-hidden="true"
            className="notebook-grid pointer-events-none absolute inset-0"
          />
          <div className="relative z-10">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--marigold)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Work
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
                {project.period}
              </span>
              {project.slug === "carla-safety-case" && (
                <Stamp text="DO NOT DEPLOY" />
              )}
            </div>

            <h1 className="mt-2 text-3xl font-normal tracking-tight sm:text-4xl">
              {project.title}
            </h1>
            <p className="prose-width mt-2 text-lg text-[var(--muted)]">
              {project.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center gap-1 rounded-full bg-[var(--ink)] px-3.5 py-1.5 font-mono text-xs text-[var(--bg)] hover:bg-[var(--ink)]/90"
                >
                  Demo Video
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press ml-auto inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-xs text-[var(--ink)] hover:border-[var(--marigold)] hover:text-[var(--marigold)]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Readouts / Metrics */}
        <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.readouts
            ? project.readouts.map((r) => (
              <MetricReadout key={r.label} {...r} />
            ))
            : project.metrics.map((m) => (
              <MetricReadout
                key={m.label}
                label={m.label}
                valueDisplay={m.value}
              />
            ))}
        </section>

        {/* Visual figure */}
        <figure className="mt-8">
          <div className="h-60 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 sm:h-64">
            <ProjectVisual slug={project.slug} />
          </div>
          <figcaption className="mt-2 font-mono text-xs text-[var(--muted)]">
            Fig. 1 — System overview and evaluation summary for {project.title}.
          </figcaption>
        </figure>

        {/* Body with sticky TOC on desktop */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Table of contents"
              className="sticky top-24 space-y-2 border-l border-[var(--line)] pl-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Contents
              </p>
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block font-mono text-xs text-[var(--muted)] transition-colors hover:text-[var(--marigold)]"
                >
                  {s.num} — {s.heading}
                </a>
              ))}
            </nav>
          </aside>

          <div className="prose-width space-y-10 lg:col-span-9">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--marigold)]">
                  {s.num} — {s.heading}
                </p>
                <p className="mt-2 text-base text-[var(--ink)]">{s.body}</p>
              </section>
            ))}
          </div>
        </div>

        {/* Next project preview */}
        <section className="mt-16 border-t border-[var(--line)] pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--muted)]">
            Next case study
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="paper-card group mt-3 flex items-center justify-between gap-4 p-5 hover:-translate-y-0.5"
          >
            <div>
              <h2 className="text-xl font-normal group-hover:text-[var(--marigold)]">
                {nextProject.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {nextProject.subtitle}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--marigold)]" />
          </Link>
        </section>
      </article>
    </>
  );
}
