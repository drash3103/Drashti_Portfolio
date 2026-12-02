import type { Metadata } from "next";
import { ArrowUpRight, Github } from "lucide-react";
import { featuredProjects, projectHighlights } from "@/content/projects";
import { publications } from "@/content/publications";
import { profile } from "@/content/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectTile } from "@/components/ProjectTile";

export const metadata: Metadata = {
  title: "Work",
  description: "AI/ML projects Drashti Joshi has built and tested.",
};

const github = profile.social.find((s) => s.label === "GitHub");

export default function WorkPage() {
  return (
    <div className="py-12 md:py-16">
      <SectionHeader
        eyebrow="Work"
        title="Things I've built and tested"
        subtitle="Pick one to read the full story: the problem, what I built, how I tested it, and what I found."
      />

      {/* Projects */}
      <section className="grid gap-5 sm:grid-cols-2">
        {featuredProjects.map((project, idx) => (
          <ProjectTile
            key={project.slug}
            project={project}
            index={idx}
            highlight={projectHighlights[project.slug]}
          />
        ))}
      </section>

      {/* Paper + GitHub */}
      <section className="mt-12 grid gap-5 md:grid-cols-5">
        {publications.slice(0, 1).map((pub) => {
          const link = pub.links?.[0];
          const Wrapper = link ? "a" : "div";
          return (
            <Wrapper
              key={pub.title}
              {...(link
                ? { href: link.href, target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="paper-card group flex flex-col p-6 md:col-span-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
                  Published · {pub.venue} {pub.year}
                </span>
                {link && (
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--marigold)]" />
                )}
              </div>
              <h2 className="mt-3 text-xl font-normal leading-snug transition-colors group-hover:text-[var(--marigold)]">
                {pub.title}
              </h2>
              <span className="mt-auto pt-4 font-mono text-[11px] text-[var(--marigold)]">
                {pub.badge}
              </span>
            </Wrapper>
          );
        })}

        {github && (
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press group flex flex-col justify-between rounded-[14px] bg-[var(--ink)] p-6 text-[var(--bg)] transition-transform hover:-translate-y-1 md:col-span-2"
          >
            <div className="flex items-center justify-between">
              <Github className="h-6 w-6" />
              <ArrowUpRight className="h-5 w-5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <div className="mt-8">
              <p className="text-xl" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
                More experiments on GitHub
              </p>
              <p className="mt-1 font-mono text-xs opacity-70">@{github.handle}</p>
            </div>
          </a>
        )}
      </section>
    </div>
  );
}
