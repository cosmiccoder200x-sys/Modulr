import Link from "next/link";
import Image from "next/image";
import SemesterExplorer from "@/components/SemesterExplorer";
import PaletteButton from "@/components/PaletteButton";
import BranchPicker from "@/components/BranchPicker";
import RecentStudy from "@/components/RecentStudy";

export default function HomePage() {
  return <main className="mx-auto max-w-6xl pb-12">
    <section className="grid items-center gap-5 py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:py-16">
      <div className="space-y-5"><p className="font-mono text-xs font-semibold uppercase tracking-widest text-signal">Your study space</p><h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-ink-hi sm:text-6xl lg:text-7xl">Make room<br />for learning<span className="text-signal">.</span></h1><p className="max-w-md text-base leading-relaxed text-ink-lo sm:text-lg">Syllabus-based study prompts that help you understand, practise and go deeper in your subjects.</p><Link href="/syllabus" className="studio-primary">Choose a subject <span aria-hidden="true" className="ml-5 text-xl">→</span></Link></div>
      <div className="studio-hero-art" aria-hidden="true"><Image className="studio-art-image" src="/images/study-collage.webp" width={1750} height={900} alt="" priority /><span className="studio-art-label studio-art-label--a">01<br />Core concepts</span><span className="studio-art-label studio-art-label--b">02<br />Learn &amp; explore</span><span className="studio-art-label studio-art-label--c">03<br />Practice</span><span className="studio-art-label studio-art-label--d">04<br />Review &amp; reflect</span><span className="studio-art-label studio-art-label--center">Course<br />modules</span></div>
    </section>
    <nav aria-label="Study sections" className="flex gap-1 overflow-x-auto border-b border-ink-hi/50"><a href="#your-study" className="studio-tab studio-tab-active">Your study</a><a href="#subjects" className="studio-tab">Subjects</a><Link href="/syllabus" className="studio-tab">Syllabus</Link><Link href="/prompt-lab" className="studio-tab">Prompts</Link></nav>
    <section id="your-study" className="grid scroll-mt-20 gap-8 py-8 lg:grid-cols-2 lg:gap-12"><div><h2 className="font-display text-2xl font-extrabold text-ink-hi sm:text-3xl">Continue studying</h2><RecentStudy /></div><div id="subjects" className="scroll-mt-20 lg:border-l lg:border-bg-border lg:pl-10"><h2 className="font-display text-2xl font-extrabold text-ink-hi sm:text-3xl">Or pick a branch</h2><p className="mt-2 text-sm text-ink-lo">Find your semester and subject to get started.</p><div className="mt-4"><BranchPicker /></div><Link href="/syllabus" className="mt-5 inline-block text-sm font-bold text-signal underline underline-offset-4">View all subjects →</Link></div></section>
    <section id="current-semester" className="space-y-5 border-t border-bg-border py-8"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-bold text-signal">Explore your syllabus</p><h2 className="mt-1 font-display text-2xl font-extrabold text-ink-hi">Browse subjects</h2></div><Link href="/syllabus" className="text-sm font-bold text-signal">All semesters →</Link></div><SemesterExplorer initialSemester="s3" /></section>
    <section className="border-t border-bg-border pt-6"><p className="mb-3 text-sm text-ink-lo">Looking for something specific?</p><PaletteButton label="Search subjects, topics, formulas..." large /></section>
  </main>;
}
