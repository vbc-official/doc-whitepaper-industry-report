#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
