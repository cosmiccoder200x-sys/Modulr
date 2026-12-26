"use client";

import { useEffect, useMemo, useState } from "react";
import type { ProgramId } from "@/lib/types";
import { getEffectiveVersion } from "@/lib/syllabus";
import type { SyllabusVersion } from "@/lib/syllabus";
import { copyToClipboard } from "@/lib/prompts/utils";
import { syllabusManagerUrl } from "@/lib/urls";
import Link from "next/link";

import { buildStudyPrompt, modes, nextUnfinished, studyUnits, syllabusCoverage, type StudyMode } from "@/lib/study-prompt";

export default function StudyPromptStudio({programId, semesterId, subjectCode, subjectName, subjectSlug}: {programId: ProgramId; semesterId: string; subjectCode: string; subjectName: string; subjectSlug: string}) {
  const [version, setVersion] = useState<SyllabusVersion | null>(null);
  const [mode, setMode] = useState<StudyMode>("subject");
  const [selected, setSelected] = useState("");
  const [concept, setConcept] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [style, setStyle] = useState("Clear explanations with examples");
  const [time, setTime] = useState("");
  const [handover, setHandover] = useState("");
  const [nextTopic, setNextTopic] = useState("");
  const [editedPrompt, setEditedPrompt] = useState<string | null>(null);
  const [copied, setCopied] = useState("");
  const [progress, setProgress] = useState<Record<string, string>>({});
  const [storageError, setStorageError] = useState(false);
  const storageKey = `modulr:study-progress:${programId}:${semesterId}:${subjectCode}`;
  useEffect(() => {
    setVersion(getEffectiveVersion(programId, subjectCode));
    try { localStorage.setItem("modulr:recent-subject", JSON.stringify({name: subjectName, code: subjectCode, program: programId, url: `/syllabus/${programId === "CS" ? "cse" : programId === "CS_AI" ? "cse-ai" : "er"}/${semesterId}/${subjectSlug}`})); } catch {}
    try { setProgress(JSON.parse(localStorage.getItem(storageKey) || "{}")); } catch { setProgress({}); }
  }, [programId, subjectCode, subjectName, subjectSlug, semesterId, storageKey]);
  const generated = useMemo(() => version ? buildStudyPrompt({version, programId, semesterId, subjectCode, subjectName, mode, selectedModule:selected, concept, level, style, time, handover, nextTopic}) : "", [version, programId, semesterId, subjectCode, subjectName, mode, selected, concept, level, style, time, handover, nextTopic]);
  useEffect(() => { setEditedPrompt(null); setCopied(""); }, [generated]);
  const prompt = editedPrompt ?? generated;
  const coverage = version ? syllabusCoverage(version) : null;
  const units = version ? studyUnits(version) : [];
  const next = version ? nextUnfinished(version, progress) : null;
  async function copy() { const success = await copyToClipboard(prompt); setCopied(success ? "Copied. Paste it into your AI tool." : "Could not copy. Select the prompt below and copy it manually."); }
  function updateProgress(key: string, value: string) { const next = {...progress, [key]: value}; setProgress(next); try { localStorage.setItem(storageKey, JSON.stringify(next)); setStorageError(false); } catch { setStorageError(true); } }
  return <section id="study-prompts" className="card p-5 sm:p-7 space-y-5 scroll-mt-20" aria-labelledby="study-prompt-title">
    <div><p className="eyebrow text-signal">Your study starting point</p><h2 id="study-prompt-title" className="font-display font-bold text-2xl text-ink-hi mt-2">Study with a better prompt</h2><p className="text-sm text-ink-lo mt-2">Choose a goal, copy your syllabus-aware prompt and paste it into your preferred AI assistant. Check AI answers against reliable sources.</p></div>
    {version && version.modules.length > 0 ? <>
      <p className="text-xs text-ink-lo">{version.source === "official" ? "Built-in syllabus; check against the official course document." : "Uses your locally edited syllabus."} · {version.modules.length} modules · <Link className="text-signal underline" href={syllabusManagerUrl(programId, semesterId, subjectSlug)}>Review syllabus</Link></p>
      {coverage && <div className="rounded-lg border border-bg-border p-4 text-sm text-ink-lo"><p className="font-semibold text-ink-hi">Syllabus needs verification</p><p className="mt-1">Topic detail available for {coverage.detailed} of {coverage.total} modules. An AI may check sources online, but Modulr has not verified this syllabus.</p></div>}
      {version.modules.some(m => !m.topics.length && !m.content?.trim()) && <p className="rounded-lg border border-bg-border p-3 text-sm text-ink-lo">Some modules contain only titles. Add the missing topic details in Manage syllabus before relying on this prompt for full coverage.</p>}
      <h3 className="terminal-step"><span>1</span>Choose your learning goal</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Study goal">{modes.map(m => <button key={m.id} type="button" onClick={() => setMode(m.id)} aria-pressed={mode === m.id} className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm text-left ${mode === m.id ? "border-signal bg-signal/10 text-ink-hi" : "border-bg-border text-ink-lo"}`}>{m.label}</button>)}</div>
      <h3 className="terminal-step"><span>2</span>Customize your prompt</h3>
      <div className="grid sm:grid-cols-2 gap-3">
        {mode === "module" && <label className="text-sm text-ink-hi">Module<select value={selected} onChange={e => setSelected(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi"><option value="">Select a module</option>{version.modules.map(m => <option key={m.moduleCode} value={m.moduleCode}>{m.number}. {m.title}</option>)}</select></label>}
        {mode === "concept" && <label className="text-sm text-ink-hi">Concept<input value={concept} onChange={e => setConcept(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi" placeholder="Enter a syllabus topic" /></label>}
        {mode === "continue" && <><label className="text-sm text-ink-hi sm:col-span-2">Previous study handover<textarea value={handover} onChange={e => setHandover(e.target.value)} rows={4} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi" placeholder="Paste the summary from your previous chat" /></label><label className="text-sm text-ink-hi">Next topic (optional)<input value={nextTopic} onChange={e => setNextTopic(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi" /></label></>}
      </div>
      <details className="rounded-lg border border-bg-border p-4"><summary className="cursor-pointer text-sm font-semibold text-ink-hi">More options <span className="font-normal text-ink-lo">· level, style and time</span></summary><div className="grid sm:grid-cols-2 gap-3 mt-4">
        <label className="text-sm text-ink-hi">Your level<select value={level} onChange={e => setLevel(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi"><option>Beginner</option><option>Some prior knowledge</option><option>Advanced</option></select></label>
        <label className="text-sm text-ink-hi">Teaching style<select value={style} onChange={e => setStyle(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi"><option>Clear explanations with examples</option><option>Problem-first and interactive</option><option>Intuitive with analogies</option><option>Concise and exam-focused</option></select></label>
        <label className="text-sm text-ink-hi">Available time (optional)<input value={time} onChange={e => setTime(e.target.value)} className="mt-1 w-full rounded-lg border border-bg-border bg-bg p-3 text-ink-hi" placeholder="e.g. 45 minutes" /></label>
      </div></details>
      {!generated && <p className="text-sm text-ink-lo" role="status">{mode === "module" ? "Select a module to generate your prompt." : mode === "concept" ? "Enter a concept to generate your prompt." : mode === "continue" ? "Paste your previous handover to continue." : "Add syllabus details to generate your prompt."}</p>}
      <h3 className="terminal-step"><span>3</span>Review and copy</h3>
      {generated && <label className="block text-sm text-ink-hi">Edit your prompt<textarea aria-label="Edit your prompt" value={prompt} onChange={e => setEditedPrompt(e.target.value)} rows={9} className="mt-2 w-full rounded-lg border border-bg-border bg-bg p-3 text-sm text-ink-hi" /><span className="block text-xs text-ink-lo">Changing your study options regenerates the prompt and clears edits.</span></label>}
      <div className="prompt-copy-bar sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 rounded-xl border border-bg-border bg-bg-surface p-3 shadow-lg md:static md:border-0 md:p-0 md:shadow-none"><button type="button" disabled={!prompt.trim()} onClick={copy} className="w-full sm:w-auto min-h-[48px] rounded-lg bg-signal px-6 py-3 font-semibold text-bg disabled:opacity-40">{copied.startsWith("Copied") ? "Copied ✓" : "Copy study prompt"}</button><p role="status" aria-live="polite" className="mt-2 text-xs text-ink-lo">{copied || "Generated on this device. Paste into your preferred AI tool."}</p></div>
      <div className="rounded-lg border border-bg-border p-4 text-sm text-ink-lo"><p className="font-semibold text-ink-hi">Your progress</p>{storageError && <p role="alert" className="mt-1 text-critical">Could not save progress on this device. Your changes may be lost on reload.</p>}<p className="mt-1">{units.filter(u => progress[u.key] === "Completed").length} of {units.length} topics or modules completed on this device.</p><progress className="mt-2 w-full accent-signal" aria-label="Study progress" value={units.filter(u => progress[u.key] === "Completed").length} max={Math.max(units.length, 1)} />{next ? <button type="button" className="mt-2 text-signal underline text-left" onClick={() => { setMode("concept"); setConcept(next.title); document.getElementById("study-prompts")?.scrollIntoView({ block: "start" }); }}>Continue with {next.title}</button> : <p>All tracked items are completed.</p>}</div>
      <details className="rounded-lg border border-bg-border p-4"><summary className="cursor-pointer text-sm font-semibold text-ink-hi">Track syllabus progress on this device</summary><p className="text-xs text-ink-lo mt-2">Mark progress yourself. It is stored only in this browser and does not sync across devices.</p><div className="space-y-3 mt-4">{version.modules.map(m => <div key={m.moduleCode} className="space-y-2"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-semibold text-ink-hi">{m.number}. {m.title}</h3>{m.topics.length === 0 && <label className="text-xs text-ink-lo">Module status <select aria-label={`Progress for module ${m.title}`} value={progress[`module:${m.moduleCode}`] || "Not started"} onChange={e => updateProgress(`module:${m.moduleCode}`,e.target.value)} className="rounded border border-bg-border bg-bg p-2 text-ink-hi"><option>Not started</option><option>Studying</option><option>Completed</option></select></label>}</div>{m.topics.length ? m.topics.map((t,i) => {const key = `${m.moduleCode}:${t.index}:${i}`; return <label key={key} className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-lo"><span>{t.title}</span><select aria-label={`Progress for ${t.title}`} value={progress[key] || "Not started"} onChange={e => updateProgress(key,e.target.value)} className="rounded border border-bg-border bg-bg p-2 text-ink-hi"><option>Not started</option><option>Studying</option><option>Completed</option></select></label>;}) : <p className="text-xs text-ink-lo">Topic breakdown not available; check or add it in the syllabus manager.</p>}</div>)}</div></details>
    </> : <p className="text-sm text-ink-lo">{version ? <>A module breakdown is not available yet. <Link className="text-signal underline" href={syllabusManagerUrl(programId, semesterId, subjectSlug)}>Add or review the syllabus</Link> to generate a reliable prompt.</> : "Loading syllabus…"}</p>}
  </section>;
}
