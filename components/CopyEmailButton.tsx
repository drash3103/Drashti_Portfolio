"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[var(--accent-2)]" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[var(--muted)]" />
          Copy email
        </>
      )}
    </button>
  );
}
