#!/usr/bin/env python3
"""Python runner and input validator for sal-crm-hygiene-pipeline-stages."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "359",
  "slug": "sal-crm-hygiene-pipeline-stages",
  "title": "Enforcing Verifiable Buyer-Exit Criteria in CRM Pipeline Stages",
  "description": "Designs CRM pipeline stages governed by verifiable buyer-exit criteria rather than seller actions, improving forecast accuracy and exposing stalled deals early.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Current CRM Stage Definitions",
      "detail": "Existing stage names, probabilities, and average age per stage."
    },
    {
      "field": "Historical Conversion & Cycle Data",
      "detail": "Stage-to-stage conversion rates and median days to close."
    },
    {
      "field": "Qualification Framework",
      "detail": "Required deal fields (e.g., MEDDPICC elements, target close date, amount)."
    },
    {
      "field": "Forecasting Cadence",
      "detail": "Weekly forecast categories and executive reporting requirements."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Audit Current Pipeline Bloat and Stage Leakage",
      "actions": [
        "Measure average days in stage and closed-lost rates from late stages over the past two quarters.",
        "Identify stages with misleading names (e.g., 'Proposal Sent' holding 40% of stagnant pipeline)."
      ]
    },
    {
      "stepTitle": "Define 6 Buyer-Verified Pipeline Stages",
      "actions": [
        "Establish clear stages such as: 1. Qualified Discovery, 2. Technical/Value Validation, 3. Economic Buyer Alignment, 4. Commercial Proposal & MAP, 5. Legal/Procurement Review, 6. Closed Won/Lost.",
        "Write 2-3 verifiable buyer-exit criteria required to enter each stage."
      ]
    },
    {
      "stepTitle": "Configure CRM Validation Rules and Forecast Mapping",
      "actions": [
        "Gate stage progression on required fields (e.g., Quantified Pain, Next Step Date, Economic Buyer Name).",
        "Map stages and deal health flags cleanly to Commit, Best Case, and Pipeline forecast buckets."
      ]
    },
    {
      "stepTitle": "Implement Stale-Deal and Close-Date Hygiene Rules",
      "actions": [
        "Flag any deal with a past-due close date, no next meeting booked, or inactivity exceeding 14 days.",
        "Require structured Closed-Lost reason codes (Competitor, No Decision, Budget, Product Gap) on every lost deal."
      ]
    },
    {
      "stepTitle": "Run Weekly Objective Pipeline Inspections",
      "actions": [
        "Review Commit and Best Case deals against exit criteria rather than rep gut feel.",
        "Clean out or downgrade zombie deals weekly so pipeline coverage ratios remain honest."
      ]
    }
  ],
  "rules": [
    "Stage Exit Rule: A deal cannot advance unless the buyer-verifiable artifact (e.g., booked EB call, shared MAP, redlined MSA) exists.",
    "Healthy Pipeline Coverage Ratio = Open Qualified Pipeline / Remaining Quota (typically 3.0x to 4.0x based on historical win rate).",
    "Zombie Deal Threshold: Inactivity > 2x median stage duration triggers mandatory manager review or Closed-Lost."
  ],
  "pitfalls": [
    "Using seller-centric stages like 'Sent Email' or 'Gave Demo' that inflate win-probability forecasts.",
    "Adding 12+ micro-stages or 30 mandatory fields, causing reps to abandon CRM updates until Friday afternoon.",
    "Allowing reps to push close dates forward month after month without downgrading forecast category."
  ],
  "checklist": [
    "Pipeline stage architecture table with buyer-exit criteria and stage probabilities.",
    "CRM validation rules and mandatory field configuration list.",
    "Forecast category rubric (Commit vs. Best Case vs. Pipeline).",
    "Weekly pipeline hygiene dashboard flagging past-due dates and missing next steps."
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
