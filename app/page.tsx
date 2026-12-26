import Link from "next/link";
import SemesterExplorer from "@/components/SemesterExplorer";
import PaletteButton from "@/components/PaletteButton";
import BranchPicker from "@/components/BranchPicker";
import RecentStudy from "@/components/RecentStudy";

export default function HomePage() {
  return <main className="mx-auto max-w-6xl space-y-10 pb-10 sm:space-y-14">
    <section className="terminal-hero relative overflow-hidden border-b border-bg-border pb-10 pt-3 sm:pb-14 sm:pt-8">
      <div className="relative z-10 max-w-2xl space-y-5">
        <p className="terminal-kicker"><span className="inline-block h-2.5 w-2.5 bg-signal" /> The learning terminal</p>
        <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink-hi sm:text-6xl">Your syllabus,<br /><span className="terminal-highlight">made actionable.</span></h1>
        <p className="max-w-xl text-base leading-relaxed text-ink-lo sm:text-lg">Turn your syllabus into focused study prompts, tailored to your subject and learning goal.</p>
        <div className="flex flex-wrap items-center gap-4 pt-1"><Link href="/syllabus" className="terminal-primary inline-flex min-h-[48px] items-center justify-center px-6 py-3 text-sm font-bold"><span aria-hidden="true" className="mr-3 text-lg">+</span> Choose a subject <span aria-hidden="true" className="ml-5">→</span></Link><div className="flex flex-wrap gap-2" aria-label="Explore branches"><Link href="/syllabus/er" className="terminal-branch-chip">ER</Link><Link href="/syllabus/cse" className="terminal-branch-chip">CS</Link><Link href="/syllabus/cse-ai" className="terminal-branch-chip">CS-AI</Link></div></div>
      </div>
      <div aria-hidden="true" className="terminal-art hidden lg:block"><span /><span /><span /><span /></div>
    </section>
    <section className="grid gap-5 lg:grid-cols-[1.25fr_1fr]" aria-label="Your study workspace">
      <div className="terminal-panel p-5 sm:p-6"><div className="terminal-panel-header"><div><p className="terminal-kicker">01 / Your courses</p><h2 className="mt-2 font-display text-2xl font-bold text-ink-hi">Syllabus map</h2></div><Link href="/syllabus" className="text-sm font-semibold text-signal">View all →</Link></div><p className="mt-4 text-sm text-ink-lo">Choose your branch to explore its semesters and subjects.</p><div className="mt-4"><BranchPicker /></div></div>
      <div className="terminal-panel p-5 sm:p-6"><div className="terminal-panel-header"><div><p className="terminal-kicker">02 / Your progress</p><h2 className="mt-2 font-display text-2xl font-bold text-ink-hi">Continue studying</h2></div></div><RecentStudy /></div>
    </section>
    <section id="current-semester" className="scroll-mt-20 space-y-5"><div className="terminal-panel-header"><div><p className="terminal-kicker">Explore</p><h2 className="mt-2 font-display text-2xl font-bold text-ink-hi">Browse subjects</h2></div><Link href="/syllabus" className="text-sm font-semibold text-signal">All semesters →</Link></div><SemesterExplorer initialSemester="s3" /></section>
    <section id="how-it-works" className="scroll-mt-20 border-t border-bg-border pt-6"><p className="terminal-kicker">A simple process</p><h2 className="mt-2 font-display text-2xl font-bold text-ink-hi">From syllabus to study prompt.</h2><div className="mt-5 grid gap-0 sm:grid-cols-3">{[{n:"01",title:"Choose a subject",body:"Find your branch, semester and syllabus."},{n:"02",title:"Choose your goal",body:"Learn a module, practise, or revise."},{n:"03",title:"Copy and study",body:"Use your prompt with an AI assistant."}].map(x=><div key={x.n} className="border-t border-bg-border py-5 sm:pr-6"><span className="font-mono text-sm font-bold text-signal">{x.n}</span><h3 className="mt-2 font-display text-lg font-bold text-ink-hi">{x.title}</h3><p className="mt-1 text-sm text-ink-lo">{x.body}</p></div>)}</div></section>
    <section className="border-t border-bg-border pt-6"><p className="mb-3 text-sm text-ink-lo">Looking for something specific?</p><PaletteButton label="Search subjects, topics, formulas..." large /></section>
  </main>;
}
