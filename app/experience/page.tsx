"use client";

import { useRef } from "react";
import { Award, Briefcase, FlaskConical, GraduationCap, Terminal, Users, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { experiences } from "@/content/experience";
import { education } from "@/content/education";
import { awardsAndCertifications } from "@/content/awards";
import { profile } from "@/content/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { Waveform } from "@/components/Waveform";
import { Tag } from "@/components/Tag";

export default function ExperiencePage() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 75%", "end 70%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <div className="py-12 md:py-16">
      <SectionHeader
        eyebrow="Experience"
        title="Where I've worked & studied"
        subtitle="Industry engineering, national research labs, university teaching, and academic milestones."
      />

      {/* Scroll-filling vertical timeline */}
      <section ref={railRef} className="relative pl-7 sm:pl-10">
        {/* Background rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-[var(--line)] sm:left-3.5"
        />
        {/* Animated marigold fill rail */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleY: shouldReduceMotion ? 1 : scaleY,
            transformOrigin: "top",
          }}
          className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-[var(--marigold)] sm:left-3.5"
        />

        <div className="space-y-6">
          {experiences.map((item) => (
            <div
              key={`${item.organization}-${item.period}`}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[var(--marigold)] bg-[var(--bg)] sm:-left-[30px]"
              />

              <div className="paper-card grid gap-3 p-5 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--bg)] text-[var(--marigold)]">
                      {item.type === "internship" ? (
                        <FlaskConical className="h-3.5 w-3.5" />
                      ) : item.type === "teaching" || item.type === "leadership" ? (
                        <Users className="h-3.5 w-3.5" />
                      ) : (
                        <Briefcase className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--muted)]">
                      {item.period}
                    </p>
                    <span className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] uppercase text-[var(--muted)]">
                      {item.type}
                    </span>
                  </div>
                  <span className="mt-2 inline-block rounded-full border border-[var(--teal)]/30 bg-[var(--teal)]/10 px-2.5 py-0.5 font-mono text-[11px] text-[var(--teal)]">
                    {item.organization}
                  </span>
                  <p className="mt-1.5 font-mono text-[11px] text-[var(--muted)]">
                    {item.location}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h2 className="text-xl font-normal text-[var(--ink)]">
                    {item.role}
                  </h2>
                  <ul className="prose-width mt-2 list-disc space-y-1.5 pl-4 text-sm text-[var(--ink)]/90">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  {item.links && item.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs">
                      {item.links.map((l) => (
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
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Waveform variant="divider" />

      {/* Education */}
      <section>
        <h2 className="mb-5 flex items-center gap-2 text-2xl font-normal">
          <GraduationCap className="h-5 w-5 text-[var(--marigold)]" />
          <span>Education</span>
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((edu) => (
            <div key={edu.institution} className="paper-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
                {edu.period}
              </p>
              <h3 className="mt-1.5 text-xl font-normal">{edu.degree}</h3>
              <p className="text-sm text-[var(--muted)]">
                {edu.institution} · {edu.location}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-[var(--ink)]/90">
                {edu.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Waveform variant="divider" />

      {/* Awards & Certifications */}
      <section>
        <h2 className="mb-5 text-2xl font-normal">
          Awards, hackathons &amp; certifications
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {awardsAndCertifications.map((item) => (
            <div
              key={item.title}
              className="paper-card group relative overflow-hidden p-5 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--marigold)]">
                  <Award className="h-3.5 w-3.5" />
                  {item.year}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
                  {item.kind}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-normal">{item.title}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <Waveform variant="divider" />

      {/* Technical Toolbox */}
      <section>
        <h2 className="mb-5 flex items-center gap-2 text-2xl font-normal">
          <Terminal className="h-5 w-5 text-[var(--teal)]" />
          <span>Technical toolbox</span>
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.skills.map((group) => (
            <div key={group.category} className="paper-card p-5">
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
                {group.category}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <Tag key={skill} label={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
