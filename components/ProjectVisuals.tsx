"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function ProjectVisual({ slug }: { slug: string }) {
  if (slug === "cohortlens-medtech-hackathon") return <CohortLensVisual />;
  if (slug === "carla-safety-case") return <CarlaVisual />;
  if (slug === "indian-languages-asr") return <SpeechVisual />;
  if (slug === "ai-captioning-glasses") return <GlassesVisual />;
  if (slug === "datapilot-ai-mcp") return <McpVisual />;
  if (slug === "retailpulse") return <RetailPulseVisual />;
  if (slug === "hospital-triage-system") return <HospitalTriageVisual />;
  return null;
}

function CarlaVisual() {
  const rows = [
    { label: "PEDESTRIAN RECALL", val: "0.296", pct: 30, target: 80, pass: false },
    { label: "FGSM ROBUSTNESS", val: "0.41", pct: 41, target: 70, pass: false },
    { label: "CALIBRATION (ECE)", val: "0.06", pct: 85, target: 75, pass: true },
    { label: "OOD AUROC", val: "0.63–0.81", pct: 72, target: 90, pass: false },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
          SAFETY GATE · RESNET-18
        </span>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        {rows.map((r) => (
          <div
            key={r.label}
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-2"
          >
            <p className="font-mono text-[9px] text-[var(--muted)]">{r.label}</p>
            <p
              className={`mt-0.5 font-mono text-sm font-semibold ${r.pass ? "text-[var(--teal)]" : "text-[var(--brick)]"
                }`}
            >
              {r.val}
            </p>
            <div className="relative mt-1.5 h-1.5 w-full rounded-full bg-[var(--line)]">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${r.pct}%`,
                  backgroundColor: r.pass ? "var(--teal)" : "var(--brick)",
                }}
              />
              <span
                className="absolute -top-0.5 h-2.5 w-[2px] bg-[var(--ink)]/70"
                style={{ left: `${r.target}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpeechVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 2400);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  const werBars = [
    { lang: "Gujarati", wer: 0.299, best: true },
    { lang: "Hindi", wer: 0.52, best: false },
    { lang: "Bengali", wer: 0.55, best: false },
    { lang: "Punjabi", wer: 0.62, best: false },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
          WAV2VEC2-XLSR · WORD ERROR RATE
        </span>
        <span className="rounded-full border border-[var(--marigold)]/40 bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--marigold)]">
          {step === 0 ? "∿∿ audio" : step === 1 ? "નમસ્તે" : "“hello”"}
        </span>
      </div>

      <div className="my-auto space-y-2 py-2">
        {werBars.map((b) => (
          <div key={b.lang} className="grid grid-cols-12 items-center gap-2">
            <span className="col-span-3 font-mono text-[10px] text-[var(--ink)]">
              {b.lang}
            </span>
            <div className="col-span-7 h-2 rounded-full bg-[var(--line)]/80">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.round(b.wer * 100)}%`,
                  backgroundColor: b.best ? "var(--teal)" : "var(--marigold)",
                  opacity: b.best ? 1 : 0.65,
                }}
              />
            </div>
            <span
              className={`col-span-2 text-right font-mono text-[10px] font-semibold ${b.best ? "text-[var(--teal)]" : "text-[var(--muted)]"
                }`}
            >
              {b.wer}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-[var(--muted)]">
        <span>LOWER WER IS BETTER</span>
        <span>SPRINGER 2025 · SIH 1ST</span>
      </div>
    </div>
  );
}

function GlassesVisual() {
  const shouldReduceMotion = useReducedMotion();
  const words = ["Live", "captions", "streamed", "to", "OLED."];
  const [count, setCount] = useState(words.length);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(words.length);
      return;
    }
    setCount(1);
    const id = setInterval(() => {
      setCount((c) => (c >= words.length ? 1 : c + 1));
    }, 650);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
      <div className="flex w-full items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
          ANDROID + ESP32 OLED
        </span>
        <span className="font-mono text-[10px] text-[var(--teal)]">
          TECHXHIBIT 1ST
        </span>
      </div>

      <svg width="210" height="76" viewBox="0 0 210 84" fill="none" aria-hidden="true">
        <rect x="16" y="18" width="74" height="46" rx="10" stroke="var(--ink)" strokeWidth="2" />
        <rect x="120" y="18" width="74" height="46" rx="10" stroke="var(--ink)" strokeWidth="2" />
        <path d="M 90 34 Q 105 28, 120 34" stroke="var(--ink)" strokeWidth="2" />
        <rect
          x="127"
          y="28"
          width="60"
          height="24"
          rx="4"
          fill="var(--surface)"
          stroke="var(--teal)"
          strokeWidth="1.25"
        />
        <line x1="133" y1="37" x2="175" y2="37" stroke="var(--marigold)" strokeWidth="2" strokeLinecap="round" />
        <line x1="133" y1="44" x2="164" y2="44" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <div className="flex w-full items-center justify-between gap-2">
        <span className="font-mono text-[9px] text-[var(--muted)]">
          Mic → Whisper/Wav2Vec2 → ESP32
        </span>
        <span className="rounded-full border border-[var(--teal)]/40 bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--teal)]">
          {words.slice(0, count).join(" ")}
        </span>
      </div>
    </div>
  );
}

function McpVisual() {
  const steps = ["CSV Upload", "SQLite", "FastMCP", "Pydantic ✓"];
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
          DATAPILOT AI · OLLAMA QWEN3:8B
        </span>
      </div>

      <div className="my-2 flex flex-wrap items-center gap-1.5">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-1.5">
            <span className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] text-[var(--ink)]">
              {s}
            </span>
            {i < steps.length - 1 && (
              <span className="font-mono text-[10px] text-[var(--marigold)]">→</span>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2.5 font-mono text-[11px] text-[var(--muted)]">
        <span className="text-[var(--marigold)]">SELECT</span> id, total{" "}
        <span className="text-[var(--marigold)]">FROM</span> orders{" "}
        <span className="text-[var(--teal)]">-- validated</span>
      </div>
    </div>
  );
}

function RetailPulseVisual() {
  const bars = [
    { label: "1 order", pct: 97, highlight: true },
    { label: "2 orders", pct: 2.4, highlight: false },
    { label: "3+ orders", pct: 0.6, highlight: false },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
        RFM SEGMENTATION · ~99K CUSTOMERS
      </span>
      <div className="my-auto space-y-3 py-2">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="mb-1 flex justify-between font-mono text-[11px]">
              <span className="text-[var(--ink)]">{b.label}</span>
              <span className={b.highlight ? "font-semibold text-[var(--marigold)]" : "text-[var(--muted)]"}>
                {b.pct}%{b.highlight ? " bought once" : ""}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[var(--line)]/70">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.max(4, b.pct)}%`,
                  backgroundColor: b.highlight ? "var(--marigold)" : "var(--teal)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <span className="font-mono text-[9px] text-[var(--muted)]">
        DUCKDB · 112K ORDER ITEMS · LEAKAGE-FREE SPLIT
      </span>
    </div>
  );
}

function HospitalTriageVisual() {
  const agents = ["Cardiac", "Sepsis", "Respiratory", "General"];
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
          OMNIHEALTH · MULTI-AGENT TRIAGE
        </span>
        <span className="rounded-full border border-[var(--teal)]/40 bg-[var(--teal)]/10 px-2 py-0.5 font-mono text-[9px] text-[var(--teal)]">
          SAFETY GATE ON
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {agents.map((a) => (
          <div
            key={a}
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--ink)]"
          >
            {a} <span className="text-[var(--marigold)]">agent</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[10px] text-[var(--muted)]">
        <span>SHAP + ESI Fusion</span>
        <span className="text-[var(--teal)]">FAISS + LLaMA 3.3</span>
      </div>
    </div>
  );
}

function CohortLensVisual() {
  const pipeline = [
    "Question",
    "RIS / PACS",
    "HMAC-SHA256",
    "MedGemma",
    "Dataset ✓",
  ];
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
          COHORTLENS · TEAM FLOWSTATE
        </span>
        <span className="rounded-full border border-[var(--teal)]/40 bg-[var(--teal)]/10 px-2 py-0.5 font-mono text-[9px] font-medium text-[var(--teal)]">
          MEDTECH 2026 · 2ND PLACE
        </span>
      </div>

      <div className="my-2 flex flex-wrap items-center gap-1.5">
        {pipeline.map((step, i) => (
          <div key={step} className="flex items-center gap-1.5">
            <span className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] text-[var(--ink)]">
              {step}
            </span>
            {i < pipeline.length - 1 && (
              <span className="font-mono text-[10px] text-[var(--marigold)]">→</span>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[10px] text-[var(--muted)]">
        <span>Local Ollama · Zero PHI leak</span>
        <span className="text-[var(--marigold)]">DICOM + Cited RIS</span>
      </div>
    </div>
  );
}
