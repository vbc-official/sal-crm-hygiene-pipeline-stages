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
