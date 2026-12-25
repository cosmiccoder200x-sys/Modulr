"use client";

import { useEffect, useMemo, useState } from "react";
import type { ProgramId } from "@/lib/types";
import { getEffectiveVersion, syllabusToText } from "@/lib/syllabus";
import type { SyllabusVersion } from "@/lib/syllabus";
import { copyToClipboard } from "@/lib/prompts/utils";
import { syllabusManagerUrl } from "@/lib/urls";
import Link from "next/link";

type Mode = "subject" | "module" | "concept" | "practice" | "recall" | "exam" | "revision" | "continue";
const modes: { id: Mode; label: string; instruction: string }[] = [
  { id: "subject", label: "Entire subject", instruction: "Teach the entire syllabus in order, covering every listed module and topic without skipping." },
  { id: "module", label: "One module", instruction: "Teach every listed topic in the chosen module in order." },
  { id: "concept", label: "One concept", instruction: "Teach the named concept deeply, relating it to the syllabus and its prerequisites." },
  { id: "practice", label: "Practice", instruction: "Give syllabus-aligned practice questions one at a time, starting easy and increasing difficulty. Wait for my attempt, offer hints, then explain the solution." },
  { id: "recall", label: "Active recall", instruction: "Quiz me one question at a time. Wait for my response, correct misconceptions, and revisit weak areas." },
  { id: "exam", label: "Exam preparation", instruction: "Prepare me for the exam through conceptual and numerical questions, worked solutions and marking guidance. Never claim a question is a past paper question or a topic has a particular weightage without a cited source." },
  { id: "revision", label: "Revision", instruction: "Help me revise with compact explanations, key formulas with units and assumptions, common mistakes and a short self-test." },
  { id: "continue", label: "Continue in a new chat", instruction: "Resume from the handover I provide. Ask me to paste it if missing. Reconcile it with the syllabus checklist and continue from the next unfinished topic." },
];

export default function StudyPromptStudio({programId, semesterId, subjectCode, subjectName, subjectSlug}: {programId: ProgramId; semesterId: string; subjectCode: string; subjectName: string; subjectSlug: string}) {
  const [version, setVersion] = useState<SyllabusVersion | null>(null);
  const [mode, setMode] = useState<Mode>("subject");
  const [selected, setSelected] = useState("");
  const [concept, setConcept] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [style, setStyle] = useState("Clear explanations with examples");
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState("");
  const [progress, setProgress] = useState<Record<string, string>>({});
  const storageKey = `modulr:study-progress:${programId}:${semesterId}:${subjectCode}`;
  useEffect(() => {
    setVersion(getEffectiveVersion(programId, subjectCode));
    try { setProgress(JSON.parse(localStorage.getItem(storageKey) || "{}")); } catch { setProgress({}); }
  }, [programId, subjectCode, storageKey]);
  const prompt = useMemo(() => {
    if (!version || version.modules.length === 0) return "";
    const filtered = mode === "module" ? {...version, modules: version.modules.filter(m => m.moduleCode === selected)} : version;
    if (mode === "module" && !filtered.modules.length) return "";
    if (mode === "concept" && !concept.trim()) return "";
    return `Act as a patient, accurate university tutor. Help me study ${subjectName} (${subjectCode}, ${semesterId.toUpperCase()}, ${programId}).\n\nMY GOAL\n${modes.find(m => m.id === mode)?.instruction}${mode === "concept" ? `\nConcept: ${concept.trim()}` : ""}\nMy level: ${level}. Preferred style: ${style}.${time.trim() ? ` Available study time: ${time.trim()}.` : ""}\n\nSYLLABUS TO USE\n${syllabusToText(filtered, subjectName, subjectCode)}\n\nHOW TO TEACH\n1. First present a checklist based only on the syllabus above. Identify missing or ambiguous details and ask instead of inventing them.\n2. Work in small steps: explain the intuition and why it works, use a worked example when useful, then ask one short check question. Wait for my answer before advancing.\n3. Adapt to my answers, correct mistakes kindly, and use active recall. Do not compress the entire syllabus into one response or skip topics to fit the time.\n4. Track covered, in-progress and remaining topics in the conversation. At the end of each session, give a compact handover with the checklist, misunderstandings, and exact next topic for a new chat.\n5. Distinguish facts from uncertainty. Do not invent citations, past-paper questions, exam frequency, official weightage, or guaranteed marks. Ask me for source papers if needed.\n6. Begin with the checklist and the first small lesson or question; wait for my response.`;
  }, [version, mode, selected, concept, subjectName, subjectCode, semesterId, programId, level, style, time]);
  async function copy() { const success = await copyToClipboard(prompt); setCopied(success ? "Copied. Paste it into your AI tool." : "Could not copy. Select the prompt below and copy it manually."); }
  function updateProgress(key: string, value: string) { const next = {...progress, [key]: value}; setProgress(next); try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Device storage may be unavailable. */ } }
  return <section id="study-prompts" className="card p-5 sm:p-7 space-y-5 scroll-mt-20" aria-labelledby="study-prompt-title">
    <div><p className="eyebrow text-signal">Your study starting point</p><h2 id="study-prompt-title" className="font-display font-bold text-2xl text-ink-hi mt-2">Study with a better prompt</h2><p className="text-sm text-ink-lo mt-2">Choose a goal, copy your syllabus-aware prompt and paste it into your preferred AI assistant. Check AI answers against reliable sources.</p></div>
    {version && version.modules.length > 0 ? <>
      <p className="text-xs text-ink-lo">{version.source === "official" ? "Built-in syllabus; check against the official course document." : "Uses your locally edited syllabus."} · {version.modules.length} modules · <Link className="text-signal underline" href={syllabusManagerUrl(programId, semesterId, subjectSlug)}>Review syllabus</Link></p>
      {version.modules.some(m => !m.topics.length && !m.content?.trim()) && <p className="rounded-lg border border-bg-border p-3 text-sm text-ink-lo">Some modules contain only titles. Add the missing topic details in Manage syllabus before relying on this prompt for full coverage.</p>}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Study goal">{modes.map(m => <button key={m.id} type="button" onClick={() => setMode(m.id)} aria-pressed={mode === m.id} className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm text-left ${mode === m.id ? "border-signal bg-signal/10 text-ink-hi" : "border-bg-border text-ink-lo"}`}>{m.label}</button>)}</div>
      <div className="grid sm:grid-cols-2 gap-3">
        {mode === "module" && <label className="text-sm text-ink-hi">Module<select value={selected} onChange={e => setSelected(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi"><option value="">Select a module</option>{version.modules.map(m => <option key={m.moduleCode} value={m.moduleCode}>{m.number}. {m.title}</option>)}</select></label>}
        {mode === "concept" && <label className="text-sm text-ink-hi">Concept<input value={concept} onChange={e => setConcept(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi" placeholder="Enter a syllabus topic" /></label>}
        <label className="text-sm text-ink-hi">Your level<select value={level} onChange={e => setLevel(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi"><option>Beginner</option><option>Some prior knowledge</option><option>Advanced</option></select></label>
        <label className="text-sm text-ink-hi">Teaching style<select value={style} onChange={e => setStyle(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi"><option>Clear explanations with examples</option><option>Problem-first and interactive</option><option>Intuitive with analogies</option><option>Concise and exam-focused</option></select></label>
        <label className="text-sm text-ink-hi">Available time (optional)<input value={time} onChange={e => setTime(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi" placeholder="e.g. 45 minutes" /></label>
      </div>
      <button type="button" disabled={!prompt} onClick={copy} className="w-full sm:w-auto min-h-[48px] rounded-lg bg-signal px-6 py-3 font-semibold text-bg disabled:opacity-40">Copy study prompt</button><p role="status" className="text-sm text-ink-lo">{copied || "Your prompt is generated on this device. No AI account is required here."}</p>
      {prompt && <details className="rounded-lg border border-bg-border p-3"><summary className="cursor-pointer text-sm text-ink-hi">Preview prompt</summary><pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm text-ink-lo">{prompt}</pre></details>}
      <details className="rounded-lg border border-bg-border p-4"><summary className="cursor-pointer text-sm font-semibold text-ink-hi">Track syllabus progress on this device</summary><p className="text-xs text-ink-lo mt-2">Mark progress yourself. It is stored only in this browser and does not sync across devices.</p><div className="space-y-3 mt-4">{version.modules.map(m => <div key={m.moduleCode} className="space-y-2"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-semibold text-ink-hi">{m.number}. {m.title}</h3><label className="text-xs text-ink-lo">Module status <select aria-label={`Progress for module ${m.title}`} value={progress[`module:${m.moduleCode}`] || "Not started"} onChange={e => updateProgress(`module:${m.moduleCode}`,e.target.value)} className="rounded border border-bg-border bg-bg p-2 text-ink-hi"><option>Not started</option><option>Studying</option><option>Completed</option></select></label></div>{m.topics.length ? m.topics.map((t,i) => {const key = `${m.moduleCode}:${t.index}:${i}`; return <label key={key} className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-lo"><span>{t.title}</span><select aria-label={`Progress for ${t.title}`} value={progress[key] || "Not started"} onChange={e => updateProgress(key,e.target.value)} className="rounded border border-bg-border bg-bg p-2 text-ink-hi"><option>Not started</option><option>Studying</option><option>Completed</option></select></label>;}) : <p className="text-xs text-ink-lo">Topic breakdown not available; check or add it in the syllabus manager.</p>}</div>)}</div></details>
    </> : <p className="text-sm text-ink-lo">{version ? <>A module breakdown is not available yet. <Link className="text-signal underline" href={syllabusManagerUrl(programId, semesterId, subjectSlug)}>Add or review the syllabus</Link> to generate a reliable prompt.</> : "Loading syllabus…"}</p>}
  </section>;
}
