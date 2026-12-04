"use client";

import { useState } from "react";
import { downloadElementPng } from "@/lib/download";

type Props = {
  targetId: string;
  filename: string;
  label?: string;
};

export function DownloadButton({
  targetId,
  filename,
  label = "Download PNG",
}: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    const el = document.getElementById(targetId);
    if (!el) {
      setError("Infographic not found.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await downloadElementPng(el, filename);
    } catch {
      setError("Could not export. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className="inline-flex items-center justify-center rounded-xl bg-[var(--signal)] px-4 py-2 text-sm font-bold text-[var(--ink)] hover:bg-[var(--signal-hover)] disabled:opacity-60"
      >
        {busy ? "Exporting…" : label}
      </button>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
