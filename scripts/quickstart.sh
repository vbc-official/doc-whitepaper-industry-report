#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="411"
SKILL_SLUG="doc-whitepaper-industry-report"
REPO_URL="https://github.com/vbc-official/doc-whitepaper-industry-report.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Topic & Central Thesis" "The industry problem, technical shift, or research question and the core takeaway."
  printf '  - %s: %s\n' "Target Reader" "Decision-maker persona (e.g., CTOs, CISOs, RevOps leaders) and their technical sophistication."
  printf '  - %s: %s\n' "Data, Sources & Benchmarks" "Survey findings, internal telemetry, cited studies, or architectural evaluations."
  printf '  - %s: %s\n' "Desired Length & CTA" "Target word count (typically 2,000-4,500 words) and appropriate non-pushy next step."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Complete whitepaper draft with Executive Abstract, Methodology, 3-4 Analytical Sections, Actionable Framework, and References."
  printf '%s\n' "2. [ ] All statistics paired with source, year, and scope."
  printf '%s\n' "3. [ ] Vendor/product content confined to <= 10% at the close."
  printf '%s\n' "4. [ ] Visual exhibit specs and scannable callout boxes included."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
