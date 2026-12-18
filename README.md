# Structuring Authoritative Industry Whitepapers and Research Reports (Cấu trúc Whitepaper chuyên ngành và báo cáo nghiên cứu uy tín)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-whitepaper-industry-report` | **License:** MIT

- **EN:** Authors authoritative industry whitepapers and research reports that combine original data or technical depth, balanced analysis, and practical frameworks without reading like thinly veiled sales brochures.
- **VI:** **Cấu trúc Whitepaper chuyên ngành và báo cáo nghiên cứu uy tín** - Biên soạn whitepaper và báo cáo nghiên cứu chuyên sâu kết hợp dữ liệu gốc, phân tích cân bằng và khung thực hành mà không mang cảm giác quảng cáo bán hàng.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Structuring Authoritative Industry Whitepapers and Research Reports** (**Cấu trúc Whitepaper chuyên ngành và báo cáo nghiên cứu uy tín**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Publishing a thought-leadership whitepaper, annual industry benchmark report, or technical architecture whitepaper.
- Synthesizing survey data, benchmarks, or field research into an executive-ready report.
- Reframing a product-heavy marketing draft into credible, citation-backed industry analysis.

**Sample Prompts (EN / VI):**
- *"Use `doc-whitepaper-industry-report` to execute Structuring Authoritative Industry Whitepapers and Research Reports for my current project."*
- *"Áp dụng skill `doc-whitepaper-industry-report` (Cấu trúc Whitepaper chuyên ngành và báo cáo nghiên cứu uy tín) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Structuring Authoritative Industry Whitepapers and Research Reports."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Editorial credibility first: readers abandon whitepapers that read like sales pitches; keep product mentions strictly in a brief concluding section or sidebar.
- Thesis-driven structure: anchor the report on a clear central argument or empirical finding, not a loose collection of trends.
- Transparent methodology: state sample sizes, date ranges, and benchmark conditions so technical and executive readers trust the numbers.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Topic & Central Thesis** | The industry problem, technical shift, or research question and the core takeaway. |
| **Target Reader** | Decision-maker persona (e.g., CTOs, CISOs, RevOps leaders) and their technical sophistication. |
| **Data, Sources & Benchmarks** | Survey findings, internal telemetry, cited studies, or architectural evaluations. |
| **Desired Length & CTA** | Target word count (typically 2,000-4,500 words) and appropriate non-pushy next step. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Topic & Central Thesis": "<The industry problem, technical shift, or resear>",
  "Target Reader": "<Decision-maker persona (e.g., CTOs, CISOs, RevOp>",
  "Data, Sources & Benchmarks": "<Survey findings, internal telemetry, cited studi>",
  "Desired Length & CTA": "<Target word count (typically 2,000-4,500 words) >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define the Thesis and Key Findings Summary
  - Write a 1-page Executive Abstract summarizing the core problem, 3-5 headline findings, and why they matter now.
  - Establish the report's methodology or evaluation framework up front.

### Step 2: Build the Problem Context and Market Evidence
  - Diagnose the structural drivers behind the challenge using verified industry data and primary research.
  - Contrast outdated approaches with emerging requirements using concrete operational examples.

### Step 3: Present Deep Analysis and Actionable Framework
  - Organize the core body into 3-4 analytical chapters with subheadings, data callouts, and structured comparison tables.
  - Deliver a practical decision framework, maturity model, or implementation checklist readers can apply immediately.

### Step 4: Integrate Visual Data Exhibits and Case Examples
  - Specify chart or diagram concepts for key quantitative trends, complete with titles, axis labels, and source notes.
  - Include 1-2 brief, grounded real-world or anonymized case examples illustrating the framework in practice.

### Step 5: Separate the Conclusion from the Vendor Note
  - Close with strategic recommendations and an honest look at trade-offs or limitations.
  - Place any company/product overview in a clearly labeled 'About [Organization]' box at the end.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- 90/10 Credibility Ratio: At least 90% of the whitepaper must be vendor-neutral educational or empirical value; at most 10% (at the end) may describe your solution.
- Citation Hygiene: Every external statistic must include source name, year, and scope.
- Pull-Quote & Callout Cadence: Include a scannable takeaway box or data callout every 400-600 words.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Turning Section 2 into a disguised product feature tour.
- [!] Citing outdated or unverified 'studies show' claims without dates or sample sizes.
- [!] Writing dense 1,000-word walls of text with no tables, callouts, or practical takeaways.

### Verification Checklist
- [ ] Complete whitepaper draft with Executive Abstract, Methodology, 3-4 Analytical Sections, Actionable Framework, and References.
- [ ] All statistics paired with source, year, and scope.
- [ ] Vendor/product content confined to <= 10% at the close.
- [ ] Visual exhibit specs and scannable callout boxes included.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-whitepaper-industry-report.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-whitepaper-industry-report` (Windows) or `~/.gemini/config/plugins/doc-whitepaper-industry-report` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-whitepaper-industry-report/` into `.agents/skills/doc-whitepaper-industry-report` or `.claude/skills/doc-whitepaper-industry-report`.

### Repository Layout / Cấu trúc tệp
```text
doc-whitepaper-industry-report/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-whitepaper-industry-report/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
