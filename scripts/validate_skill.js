#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
