"use client";

import { motion, useReducedMotion } from "framer-motion";
import { aboutContent } from "@/content/about";
import { JourneyLine } from "@/components/JourneyLine";
import { Waveform } from "@/components/Waveform";

const howIWorkCards = [
  {
    title: "Measure first, claim later",
    body: aboutContent.howIWorkParagraphs[0],
    iconPath: "M 4 18 L 10 12 L 14 15 L 20 6",
  },
  {
    title: "Test on messy inputs",
    body: aboutContent.howIWorkParagraphs[1],
    iconPath: "M 5 7 H 19 M 5 12 H 15 M 5 17 H 12",
  },
  {
    title: "AI tools, human review",
    body: aboutContent.howIWorkParagraphs[2],
    iconPath: "M 4 12 L 9 17 L 20 6",
  },
  {
    title: "Explain it so anyone gets it",
    body: aboutContent.howIWorkParagraphs[3],
    iconPath: "M 4 6 H 20 V 15 H 9 L 4 19 Z",
  },
];

const polaroids = [
  { label: "Space & astronomy", image: "/images/space-astronomy.svg", rotate: "-rotate-2" },
  { label: "Exploring new places", image: "/images/exploring-places.jpg", rotate: "rotate-2" },
  { label: "Discovering cultures", image: "/images/discovering-cultures.jpg", rotate: "-rotate-1" },
  { label: "Learning German (A2)", image: "/images/learning-german.svg", rotate: "rotate-3" },
];

const greetings = [
  { lang: "Gujarati", hello: "નમસ્તે", level: "Native" },
  { lang: "English", hello: "Hello", level: "C1" },
  { lang: "Hindi", hello: "नमस्ते", level: "C1" },
  { lang: "German", hello: "Hallo", level: "A2 → getting there", progress: 45 },
];

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="py-12 md:py-16">
      {/* Header with bandhani texture */}
      <header className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-6 py-10 sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="bandhani-dots pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
              About
            </p>
            <h1 className="mt-2 text-4xl font-normal sm:text-5xl">
              Hi, I&apos;m{" "}
              <span className="italic text-[var(--marigold)]">Drashti</span>.
            </h1>
            <p className="prose-width mt-3 text-lg text-[var(--muted)]">
              {aboutContent.pageSubtitle}
            </p>
          </div>
        </div>
      </header>

      {/* Two-column Story + Sticky Journey */}
      <section className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="prose-width space-y-5 text-[var(--ink)] lg:col-span-7">
          {aboutContent.storyParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <JourneyLine />
          </div>
        </div>
      </section>

      <Waveform variant="divider" />

      {/* How I work 2x2 */}
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
          Principles
        </p>
        <h2 className="mt-2 text-3xl font-normal">{aboutContent.howIWorkTitle}</h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {howIWorkCards.map((card) => (
            <div key={card.title} className="paper-card p-5">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[var(--marigold)]"
              >
                {shouldReduceMotion ? (
                  <path
                    d={card.iconPath}
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <motion.path
                    d={card.iconPath}
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </svg>
              <h3 className="mt-3 text-xl font-normal">{card.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Waveform variant="divider" />

      {/* Beyond engineering + Polaroid cards */}
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
          Life outside the lab
        </p>
        <h2 className="mt-2 text-3xl font-normal">
          {aboutContent.beyondWorkTitle}
        </h2>

        <div className="prose-width mt-4 space-y-4 text-[var(--ink)]">
          {aboutContent.beyondWorkParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="border-l-2 border-[var(--marigold)] pl-4 font-medium">
            {aboutContent.closingBelief}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {polaroids.map((card) => (
            <div
              key={card.label}
              className={`paper-card ${card.rotate} p-3 transition-transform duration-200 hover:rotate-0 hover:-translate-y-1`}
            >
              <div className="aspect-square overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)]">
                <img
                  src={card.image}
                  alt={card.label}
                  width={320}
                  height={320}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-center text-sm italic text-[var(--ink)]" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
                {card.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Languages + Quick Facts */}
      <section className="mt-16 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-normal">Languages I speak</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {greetings.map((g) => (
              <div key={g.lang} className="paper-card p-4">
                <p
                  className="text-xl text-[var(--marigold)]"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  {g.hello}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                  {g.lang}
                </p>
                <p className="font-mono text-[11px] text-[var(--teal)]">
                  {g.level}
                </p>
                {typeof g.progress === "number" && (
                  <div className="mt-2 h-1.5 w-full rounded-full bg-[var(--line)]">
                    <div
                      className="h-full rounded-full bg-[var(--marigold)]"
                      style={{ width: `${g.progress}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="text-2xl font-normal">Quick facts</h2>
          <div className="paper-card mt-4 px-5 py-2">
            <dl className="divide-y divide-[var(--line)]">
              {aboutContent.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                    {fact.label}
                  </dt>
                  <dd className="text-sm text-[var(--ink)] sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
