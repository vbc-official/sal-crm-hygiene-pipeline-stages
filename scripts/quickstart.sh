#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="359"
SKILL_SLUG="sal-crm-hygiene-pipeline-stages"
REPO_URL="https://github.com/vbc-official/sal-crm-hygiene-pipeline-stages.git"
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
  printf '  - %s: %s\n' "Current CRM Stage Definitions" "Existing stage names, probabilities, and average age per stage."
  printf '  - %s: %s\n' "Historical Conversion & Cycle Data" "Stage-to-stage conversion rates and median days to close."
  printf '  - %s: %s\n' "Qualification Framework" "Required deal fields (e.g., MEDDPICC elements, target close date, amount)."
  printf '  - %s: %s\n' "Forecasting Cadence" "Weekly forecast categories and executive reporting requirements."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Pipeline stage architecture table with buyer-exit criteria and stage probabilities."
  printf '%s\n' "2. [ ] CRM validation rules and mandatory field configuration list."
  printf '%s\n' "3. [ ] Forecast category rubric (Commit vs. Best Case vs. Pipeline)."
  printf '%s\n' "4. [ ] Weekly pipeline hygiene dashboard flagging past-due dates and missing next steps."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Audit Current Pipeline Bloat and Stage Leakage"
  printf '   - %s\n' "Measure average days in stage and closed-lost rates from late stages over the past two quarters."
  printf '   - %s\n' "Identify stages with misleading names (e.g., 'Proposal Sent' holding 40% of stagnant pipeline)."
  printf '%s\n' "2. Define 6 Buyer-Verified Pipeline Stages"
  printf '   - %s\n' "Establish clear stages such as: 1. Qualified Discovery, 2. Technical/Value Validation, 3. Economic Buyer Alignment, 4. Commercial Proposal & MAP, 5. Legal/Procurement Review, 6. Closed Won/Lost."
  printf '   - %s\n' "Write 2-3 verifiable buyer-exit criteria required to enter each stage."
  printf '%s\n' "3. Configure CRM Validation Rules and Forecast Mapping"
  printf '   - %s\n' "Gate stage progression on required fields (e.g., Quantified Pain, Next Step Date, Economic Buyer Name)."
  printf '   - %s\n' "Map stages and deal health flags cleanly to Commit, Best Case, and Pipeline forecast buckets."
  printf '%s\n' "4. Implement Stale-Deal and Close-Date Hygiene Rules"
  printf '   - %s\n' "Flag any deal with a past-due close date, no next meeting booked, or inactivity exceeding 14 days."
  printf '   - %s\n' "Require structured Closed-Lost reason codes (Competitor, No Decision, Budget, Product Gap) on every lost deal."
  printf '%s\n' "5. Run Weekly Objective Pipeline Inspections"
  printf '   - %s\n' "Review Commit and Best Case deals against exit criteria rather than rep gut feel."
  printf '   - %s\n' "Clean out or downgrade zombie deals weekly so pipeline coverage ratios remain honest."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Stage Exit Rule: A deal cannot advance unless the buyer-verifiable artifact (e.g., booked EB call, shared MAP, redlined MSA) exists."
  printf '  * %s\n' "Healthy Pipeline Coverage Ratio = Open Qualified Pipeline / Remaining Quota (typically 3.0x to 4.0x based on historical win rate)."
  printf '  * %s\n' "Zombie Deal Threshold: Inactivity > 2x median stage duration triggers mandatory manager review or Closed-Lost."
    ;;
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
