---
name: sal-crm-hygiene-pipeline-stages
description: >-
  Use when: Rebuilding a cluttered CRM pipeline where deals sit in late stages for months without closing. Designs CRM pipeline stages governed by verifiable buyer-exit criteria rather than seller actions, improving forecast accuracy and exposing stalled deals early. Produces: Pipeline stage architecture table with buyer-exit criteria and stage probabilities. | Kích hoạt khi cần: Áp dụng tiêu chí đầu ra của người mua để chuẩn hóa các giai đoạn CRM - Thiết kế các giai đoạn pipeline CRM dựa trên hành động kiểm chứng được từ phía người mua thay vì cảm tính người bán, giúp nâng độ chính xác dự báo và phát hiện sớm deal bị tắc..
---

# Enforcing Verifiable Buyer-Exit Criteria in CRM Pipeline Stages (Áp dụng tiêu chí đầu ra của người mua để chuẩn hóa các giai đoạn CRM)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-crm-hygiene-pipeline-stages`
> **VI Summary:** Thiết kế các giai đoạn pipeline CRM dựa trên hành động kiểm chứng được từ phía người mua thay vì cảm tính người bán, giúp nâng độ chính xác dự báo và phát hiện sớm deal bị tắc.

## 1. When to Use / Khi nào kích hoạt
- Rebuilding a cluttered CRM pipeline where deals sit in late stages for months without closing.
- Standardizing forecast categories (Pipeline, Best Case, Commit) across multiple AEs and regions.
- Running weekly pipeline reviews to inspect deal health objectively.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Stages must reflect what the buyer has verified or committed to, never what the seller has done (e.g., 'Demo Sent' is not a stage).
- Keep pipeline stages between 5 and 7 distinct milestones with mutually exclusive exit criteria.
- Enforce mandatory CRM validation fields at stage transitions so hygiene happens in the flow of work.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Current CRM Stage Definitions** | Existing stage names, probabilities, and average age per stage. |
| **Historical Conversion & Cycle Data** | Stage-to-stage conversion rates and median days to close. |
| **Qualification Framework** | Required deal fields (e.g., MEDDPICC elements, target close date, amount). |
| **Forecasting Cadence** | Weekly forecast categories and executive reporting requirements. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Stage Exit Rule: A deal cannot advance unless the buyer-verifiable artifact (e.g., booked EB call, shared MAP, redlined MSA) exists.
- Healthy Pipeline Coverage Ratio = Open Qualified Pipeline / Remaining Quota (typically 3.0x to 4.0x based on historical win rate).
- Zombie Deal Threshold: Inactivity > 2x median stage duration triggers mandatory manager review or Closed-Lost.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Using seller-centric stages like 'Sent Email' or 'Gave Demo' that inflate win-probability forecasts.
- [!] Adding 12+ micro-stages or 30 mandatory fields, causing reps to abandon CRM updates until Friday afternoon.
- [!] Allowing reps to push close dates forward month after month without downgrading forecast category.

### Verification Checklist
- [ ] Pipeline stage architecture table with buyer-exit criteria and stage probabilities.
- [ ] CRM validation rules and mandatory field configuration list.
- [ ] Forecast category rubric (Commit vs. Best Case vs. Pipeline).
- [ ] Weekly pipeline hygiene dashboard flagging past-due dates and missing next steps.
