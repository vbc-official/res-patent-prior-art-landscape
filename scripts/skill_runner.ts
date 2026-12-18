import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "467",
  "slug": "res-patent-prior-art-landscape",
  "title": "Structured Patent and Prior-Art Landscape Searching for R&D",
  "description": "Plans and synthesizes structured patent and non-patent prior-art searches to map white-space R&D opportunities, assess novelty risks, and organize technical claims (not legal advice).",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Invention or Tech Concept",
      "detail": "Core technical problem, mechanism, architecture, and distinguishing features."
    },
    {
      "field": "Search Objective",
      "detail": "Novelty/patentability pre-screen, competitor landscape mapping, or white-space discovery."
    },
    {
      "field": "Relevant Domains & Jurisdictions",
      "detail": "Technical fields and key geographies (USPTO, EPO, WIPO/PCT, CNIPA, JPO)."
    },
    {
      "field": "Known Seed References",
      "detail": "Any known competitor patents, key inventors, or foundational papers."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Decompose the Invention into Technical Elements",
      "actions": [
        "Break the concept into functional building blocks: Problem Solved, Core Mechanism, Inputs/Materials, and Novel Difference.",
        "List technical synonyms, broader generic terms, and narrower implementation terms for each block."
      ]
    },
    {
      "stepTitle": "Build Classification and Boolean Search Queries",
      "actions": [
        "Identify relevant CPC/IPC classification codes from seed patents or domain taxonomies.",
        "Construct multi-layered Boolean queries combining keywords and classification codes for Google Patents, Espacenet, or USPTO."
      ]
    },
    {
      "stepTitle": "Screen and Trace Citation Networks",
      "actions": [
        "Triage retrieved patents and non-patent literature by relevance to the core distinguishing mechanism.",
        "Run backward (cited prior art) and forward (citing later filings) citation chaining on the closest hits."
      ]
    },
    {
      "stepTitle": "Construct Prior-Art Comparison Matrix",
      "actions": [
        "Map each key technical element against the closest prior-art documents (Present, Partially Present, Absent).",
        "Highlight combination risks where two references together teach the full system."
      ]
    },
    {
      "stepTitle": "Map Landscape Trends and Attorney Handoff",
      "actions": [
        "Summarize top assignees, filing velocity by year, and crowded vs. open white-space clusters.",
        "Package findings into a structured brief for R&D prioritization and qualified patent counsel review."
      ]
    }
  ],
  "rules": [
    "Non-Legal Advice Boundary: Explicitly state that landscape/prior-art summaries are technical research aids, not formal Freedom-to-Operate (FTO) or legal opinions.",
    "Independent Claim Focus: Always compare against independent claims (for FTO awareness) and full specification disclosures (for novelty).",
    "Terminology Expansion Rule: Never stop at a single product buzzword; search at least 3 functional synonyms plus 1 CPC/IPC class."
  ],
  "pitfalls": [
    "Searching only exact marketing terms and missing patents written in broad structural legal language.",
    "Confusing patentability (can I get a patent?) with Freedom to Operate (can I ship without infringing someone else's active claims?).",
    "Ignoring non-patent literature (arXiv, GitHub, IEEE, product manuals) which fully counts as prior art."
  ],
  "checklist": [
    "Decomposed technical element list and Boolean/CPC search string log.",
    "Annotated prior-art relevance table with publication numbers and status.",
    "Element-by-element novelty comparison matrix.",
    "Landscape summary (top assignees, white spaces) with attorney handoff disclaimer."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
