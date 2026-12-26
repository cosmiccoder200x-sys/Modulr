"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
type Recent = { name: string; code: string; url: string; program: string };
export default function RecentStudy() {
  const [recent, setRecent] = useState<Recent | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const value = JSON.parse(localStorage.getItem("modulr:recent-subject") || "null"); if (value && typeof value.name === "string" && typeof value.url === "string" && value.url.startsWith("/syllabus/")) setRecent(value); } catch {} setReady(true); }, []);
  if (!ready) return <p className="mt-5 text-sm text-ink-lo">Loading your study activity…</p>;
  return recent ? <div className="mt-5 space-y-3"><span className="font-mono text-xs text-ink-faint">{recent.program} · {recent.code}</span><h3 className="font-display text-xl font-bold text-ink-hi">{recent.name}</h3><p className="text-sm text-ink-lo">Pick up where you left off. Your progress is saved in this browser.</p><Link href={recent.url + "#study-prompts"} className="terminal-primary inline-flex min-h-[44px] items-center px-4 py-2 text-sm font-semibold">Continue studying →</Link></div> : <div className="mt-5 flex min-h-[185px] flex-col items-center justify-center border border-dashed border-bg-border p-5 text-center"><span aria-hidden="true" className="font-mono text-2xl text-signal">◇</span><h3 className="mt-3 font-display text-lg font-bold text-ink-hi">Your study space is ready</h3><p className="mt-1 max-w-xs text-sm text-ink-lo">Choose a subject to create your first study prompt. Progress stays on this device.</p><Link href="/syllabus" className="mt-4 text-sm font-semibold text-signal underline underline-offset-4">Choose a subject →</Link></div>;
}
