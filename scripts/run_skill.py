#!/usr/bin/env python3
"""Python runner and input validator for doc-whitepaper-industry-report."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
