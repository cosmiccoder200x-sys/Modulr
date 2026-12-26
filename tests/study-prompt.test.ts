import { describe, expect, it } from "vitest";
import { buildStudyPrompt, nextUnfinished, studyUnits, syllabusCoverage, type PromptOptions } from "@/lib/study-prompt";
import type { SyllabusVersion } from "@/lib/syllabus";
const version: SyllabusVersion = { id:"x", subjectKey:"ER:C", programId:"ER", subjectCode:"C", source:"official", createdAt:0, updatedAt:0, active:true, modules:[{moduleCode:"m1",number:1,title:"Logic",topics:[{index:0,title:"Gates"},{index:1,title:"Circuits"}]},{moduleCode:"m2",number:2,title:"Memory",topics:[]}] };
const opts: PromptOptions = {version, programId:"ER", semesterId:"s3", subjectCode:"C", subjectName:"Computing", mode:"subject", selectedModule:"", concept:"", level:"Beginner", style:"Examples", time:"", handover:"", nextTopic:""};
describe("syllabus prompts", () => {
  it("flags missing module detail and includes real topic names", () => { expect(syllabusCoverage(version).missing.map(x=>x.title)).toEqual(["Memory"]); const p=buildStudyPrompt(opts); expect(p).toContain("Gates"); expect(p).toContain("Memory"); expect(p).toContain("lack topic details"); });
  it("requests official verification and handles unavailable browsing", () => { const p=buildStudyPrompt(opts); expect(p).toContain("VERIFY THE SYLLABUS FIRST"); expect(p).toContain("browsing is unavailable"); expect(p).toContain("Cite direct source links"); expect(p).toContain("Ask me before changing the study scope"); });
  it("restricts module prompts and rejects missing selections", () => { expect(buildStudyPrompt({...opts,mode:"module"})).toBe(""); const p=buildStudyPrompt({...opts,mode:"module",selectedModule:"m1"}); expect(p).toContain("Gates"); expect(p).not.toContain("Memory"); });
  it("incorporates the handover and requested next topic", () => { expect(buildStudyPrompt({...opts,mode:"continue"})).toBe(""); const p=buildStudyPrompt({...opts,mode:"continue",handover:"Covered gates",nextTopic:"Circuits"}); expect(p).toContain("Covered gates"); expect(p).toContain("Next topic requested: Circuits"); });
  it("finds the first unfinished topic, including module-level fallback", () => { const units=studyUnits(version); expect(nextUnfinished(version,{[units[0].key]:"Completed"})?.title).toBe("Circuits"); expect(nextUnfinished(version,Object.fromEntries(units.map(u=>[u.key,"Completed"])))).toBeNull(); });
});
