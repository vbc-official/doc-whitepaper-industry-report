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
  "id": "411",
  "slug": "doc-whitepaper-industry-report",
  "title": "Structuring Authoritative Industry Whitepapers and Research Reports",
  "description": "Authors authoritative industry whitepapers and research reports that combine original data or technical depth, balanced analysis, and practical frameworks without reading like thinly veiled sales brochures.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Topic & Central Thesis",
      "detail": "The industry problem, technical shift, or research question and the core takeaway."
    },
    {
      "field": "Target Reader",
      "detail": "Decision-maker persona (e.g., CTOs, CISOs, RevOps leaders) and their technical sophistication."
    },
    {
      "field": "Data, Sources & Benchmarks",
      "detail": "Survey findings, internal telemetry, cited studies, or architectural evaluations."
    },
    {
      "field": "Desired Length & CTA",
      "detail": "Target word count (typically 2,000-4,500 words) and appropriate non-pushy next step."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define the Thesis and Key Findings Summary",
      "actions": [
        "Write a 1-page Executive Abstract summarizing the core problem, 3-5 headline findings, and why they matter now.",
        "Establish the report's methodology or evaluation framework up front."
      ]
    },
    {
      "stepTitle": "Build the Problem Context and Market Evidence",
      "actions": [
        "Diagnose the structural drivers behind the challenge using verified industry data and primary research.",
        "Contrast outdated approaches with emerging requirements using concrete operational examples."
      ]
    },
    {
      "stepTitle": "Present Deep Analysis and Actionable Framework",
      "actions": [
        "Organize the core body into 3-4 analytical chapters with subheadings, data callouts, and structured comparison tables.",
        "Deliver a practical decision framework, maturity model, or implementation checklist readers can apply immediately."
      ]
    },
    {
      "stepTitle": "Integrate Visual Data Exhibits and Case Examples",
      "actions": [
        "Specify chart or diagram concepts for key quantitative trends, complete with titles, axis labels, and source notes.",
        "Include 1-2 brief, grounded real-world or anonymized case examples illustrating the framework in practice."
      ]
    },
    {
      "stepTitle": "Separate the Conclusion from the Vendor Note",
      "actions": [
        "Close with strategic recommendations and an honest look at trade-offs or limitations.",
        "Place any company/product overview in a clearly labeled 'About [Organization]' box at the end."
      ]
    }
  ],
  "rules": [
    "90/10 Credibility Ratio: At least 90% of the whitepaper must be vendor-neutral educational or empirical value; at most 10% (at the end) may describe your solution.",
    "Citation Hygiene: Every external statistic must include source name, year, and scope.",
    "Pull-Quote & Callout Cadence: Include a scannable takeaway box or data callout every 400-600 words."
  ],
  "pitfalls": [
    "Turning Section 2 into a disguised product feature tour.",
    "Citing outdated or unverified 'studies show' claims without dates or sample sizes.",
    "Writing dense 1,000-word walls of text with no tables, callouts, or practical takeaways."
  ],
  "checklist": [
    "Complete whitepaper draft with Executive Abstract, Methodology, 3-4 Analytical Sections, Actionable Framework, and References.",
    "All statistics paired with source, year, and scope.",
    "Vendor/product content confined to <= 10% at the close.",
    "Visual exhibit specs and scannable callout boxes included."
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
