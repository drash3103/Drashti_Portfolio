"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { FeaturedProject, ProjectHighlight } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisuals";

/** Compact, visual-first project card for the homepage grid. */
export function ProjectTile({
  project,
  highlight,
  index,
}: {
  project: FeaturedProject;
  highlight?: ProjectHighlight;
  index: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/work/${project.slug}`}
        className="paper-card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-[var(--shadow-warm-lg)]"
      >
        <div className="h-[190px] overflow-hidden border-b border-[var(--line)]">
          <div className="h-full transition-transform duration-500 group-hover:scale-[1.04]">
            <ProjectVisual slug={project.slug} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-normal leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--marigold)]">
              {highlight?.name ?? project.title.split(":")[0]}
            </h3>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--marigold)]" />
          </div>
          <p className="mt-1 text-sm text-[var(--muted)]">{highlight?.line ?? project.subtitle}</p>

          {highlight && (
            <div className="mt-auto flex items-baseline gap-2 pt-5">
              <span className="font-mono text-2xl font-semibold text-[var(--ink)]">
                {highlight.value}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--teal)]">
                {highlight.label}
              </span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
