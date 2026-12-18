# Enforcing Verifiable Buyer-Exit Criteria in CRM Pipeline Stages (Áp dụng tiêu chí đầu ra của người mua để chuẩn hóa các giai đoạn CRM)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-crm-hygiene-pipeline-stages` | **License:** MIT

- **EN:** Designs CRM pipeline stages governed by verifiable buyer-exit criteria rather than seller actions, improving forecast accuracy and exposing stalled deals early.
- **VI:** **Áp dụng tiêu chí đầu ra của người mua để chuẩn hóa các giai đoạn CRM** - Thiết kế các giai đoạn pipeline CRM dựa trên hành động kiểm chứng được từ phía người mua thay vì cảm tính người bán, giúp nâng độ chính xác dự báo và phát hiện sớm deal bị tắc.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Enforcing Verifiable Buyer-Exit Criteria in CRM Pipeline Stages** (**Áp dụng tiêu chí đầu ra của người mua để chuẩn hóa các giai đoạn CRM**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Rebuilding a cluttered CRM pipeline where deals sit in late stages for months without closing.
- Standardizing forecast categories (Pipeline, Best Case, Commit) across multiple AEs and regions.
- Running weekly pipeline reviews to inspect deal health objectively.

**Sample Prompts (EN / VI):**
- *"Use `sal-crm-hygiene-pipeline-stages` to execute Enforcing Verifiable Buyer-Exit Criteria in CRM Pipeline Stages for my current project."*
- *"Áp dụng skill `sal-crm-hygiene-pipeline-stages` (Áp dụng tiêu chí đầu ra của người mua để chuẩn hóa các giai đoạn CRM) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Enforcing Verifiable Buyer-Exit Criteria in CRM Pipeline Stages."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Stages must reflect what the buyer has verified or committed to, never what the seller has done (e.g., 'Demo Sent' is not a stage).
- Keep pipeline stages between 5 and 7 distinct milestones with mutually exclusive exit criteria.
- Enforce mandatory CRM validation fields at stage transitions so hygiene happens in the flow of work.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Current CRM Stage Definitions** | Existing stage names, probabilities, and average age per stage. |
| **Historical Conversion & Cycle Data** | Stage-to-stage conversion rates and median days to close. |
| **Qualification Framework** | Required deal fields (e.g., MEDDPICC elements, target close date, amount). |
| **Forecasting Cadence** | Weekly forecast categories and executive reporting requirements. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Current CRM Stage Definitions": "<Existing stage names, probabilities, and average>",
  "Historical Conversion & Cycle Data": "<Stage-to-stage conversion rates and median days >",
  "Qualification Framework": "<Required deal fields (e.g., MEDDPICC elements, t>",
  "Forecasting Cadence": "<Weekly forecast categories and executive reporti>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Audit Current Pipeline Bloat and Stage Leakage
  - Measure average days in stage and closed-lost rates from late stages over the past two quarters.
  - Identify stages with misleading names (e.g., 'Proposal Sent' holding 40% of stagnant pipeline).

### Step 2: Define 6 Buyer-Verified Pipeline Stages
  - Establish clear stages such as: 1. Qualified Discovery, 2. Technical/Value Validation, 3. Economic Buyer Alignment, 4. Commercial Proposal & MAP, 5. Legal/Procurement Review, 6. Closed Won/Lost.
  - Write 2-3 verifiable buyer-exit criteria required to enter each stage.

### Step 3: Configure CRM Validation Rules and Forecast Mapping
  - Gate stage progression on required fields (e.g., Quantified Pain, Next Step Date, Economic Buyer Name).
  - Map stages and deal health flags cleanly to Commit, Best Case, and Pipeline forecast buckets.

### Step 4: Implement Stale-Deal and Close-Date Hygiene Rules
  - Flag any deal with a past-due close date, no next meeting booked, or inactivity exceeding 14 days.
  - Require structured Closed-Lost reason codes (Competitor, No Decision, Budget, Product Gap) on every lost deal.

### Step 5: Run Weekly Objective Pipeline Inspections
  - Review Commit and Best Case deals against exit criteria rather than rep gut feel.
  - Clean out or downgrade zombie deals weekly so pipeline coverage ratios remain honest.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Stage Exit Rule: A deal cannot advance unless the buyer-verifiable artifact (e.g., booked EB call, shared MAP, redlined MSA) exists.
- Healthy Pipeline Coverage Ratio = Open Qualified Pipeline / Remaining Quota (typically 3.0x to 4.0x based on historical win rate).
- Zombie Deal Threshold: Inactivity > 2x median stage duration triggers mandatory manager review or Closed-Lost.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Using seller-centric stages like 'Sent Email' or 'Gave Demo' that inflate win-probability forecasts.
- [!] Adding 12+ micro-stages or 30 mandatory fields, causing reps to abandon CRM updates until Friday afternoon.
- [!] Allowing reps to push close dates forward month after month without downgrading forecast category.

### Verification Checklist
- [ ] Pipeline stage architecture table with buyer-exit criteria and stage probabilities.
- [ ] CRM validation rules and mandatory field configuration list.
- [ ] Forecast category rubric (Commit vs. Best Case vs. Pipeline).
- [ ] Weekly pipeline hygiene dashboard flagging past-due dates and missing next steps.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-crm-hygiene-pipeline-stages.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-crm-hygiene-pipeline-stages` (Windows) or `~/.gemini/config/plugins/sal-crm-hygiene-pipeline-stages` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-crm-hygiene-pipeline-stages/` into `.agents/skills/sal-crm-hygiene-pipeline-stages` or `.claude/skills/sal-crm-hygiene-pipeline-stages`.

### Repository Layout / Cấu trúc tệp
```text
sal-crm-hygiene-pipeline-stages/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-crm-hygiene-pipeline-stages/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
