"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PROGRAM_OPTIONS, normalizeProgramId, BRANCH_LABELS } from "@/lib/branch";
import { ProgramId } from "@/lib/types";
import { programUrl } from "@/lib/urls";

const STORAGE_KEY = "tkm_program_id";

const BRANCH_DESCRIPTIONS: Record<ProgramId, string> = {
  ER: "Electrical & Computer Engineering subjects and syllabus.",
  CS: "Computer Science — dedicated CS syllabus with curated subject list.",
  CS_AI: "Computer Science with AI — CS-AI scheme subjects and electives.",
};

export default function BranchPicker() {
  const router = useRouter();
  const [active, setActive] = useState<ProgramId | null>(null);

  useEffect(() => {
    try { const stored = localStorage.getItem(STORAGE_KEY); if (stored) setActive(normalizeProgramId(stored)); } catch {}
  }, []);

  function choose(id: ProgramId) {
    setActive(id);
    try { localStorage.setItem(STORAGE_KEY, id); } catch {}
    router.push(programUrl(id));
  }

  return (
    <div className="grid grid-cols-1 gap-2">
      {PROGRAM_OPTIONS.map((p) => {
        const isActive = active === p.id;
        return (
           <button
             key={p.id}
             type="button"
             onClick={() => choose(p.id)}
             className={`card p-4 text-left flex flex-col gap-2 transition-all hover:border-signal/50 group rounded-2xl ${
               isActive ? "border-signal/60 bg-signal/5 shadow-md shadow-signal/10" : ""
             }`}
           >
             <div className="flex items-center justify-between gap-2">
               <span className="font-mono text-[11px] uppercase tracking-widest text-ink-lo group-hover:text-signal transition-colors">
                 {p.id}
               </span>
               {isActive && (
                 <span className="font-mono text-[11px] uppercase tracking-wider text-signal">
                   Current
                 </span>
               )}
             </div>
             <span className="font-display font-bold text-lg text-ink-hi group-hover:text-signal transition-colors">
               {BRANCH_LABELS[p.id]}
             </span>
             <span className="text-sm text-ink-lo leading-relaxed font-light">
               {BRANCH_DESCRIPTIONS[p.id]}
             </span>
             <span className="font-mono text-[12px] text-signal mt-2">Open {p.id} →</span>
           </button>
        );
      })}
    </div>
  );
}
