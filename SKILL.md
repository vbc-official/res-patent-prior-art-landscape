---
name: res-patent-prior-art-landscape
description: >-
  Use when: Evaluating whether an R&D concept or engineering solution has existing prior art before heavy investment. Plans and synthesizes structured patent and non-patent prior-art searches to map white-space R&D opportunities, assess novelty risks, and organize technical claims (not legal advice). Produces: Decomposed technical element list and Boolean/CPC search string log. | Kích hoạt khi cần: Tìm kiếm bằng sáng chế và bức tranh Prior-Art phục vụ R&D - Lập kế hoạch và tổng hợp tìm kiếm sáng chế cùng tài liệu kỹ thuật tiền lệ nhằm xác định khoảng trống R&D, đánh giá rủi ro tính mới và hệ thống hóa yêu cầu kỹ thuật..
---

# Structured Patent and Prior-Art Landscape Searching for R&D (Tìm kiếm bằng sáng chế và bức tranh Prior-Art phục vụ R&D)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-patent-prior-art-landscape`
> **VI Summary:** Lập kế hoạch và tổng hợp tìm kiếm sáng chế cùng tài liệu kỹ thuật tiền lệ nhằm xác định khoảng trống R&D, đánh giá rủi ro tính mới và hệ thống hóa yêu cầu kỹ thuật.

## 1. When to Use / Khi nào kích hoạt
- Evaluating whether an R&D concept or engineering solution has existing prior art before heavy investment.
- Mapping competitor patent filing trends, core technology clusters, and white-space opportunities.
- Preparing structured technical prior-art disclosures to hand off to a registered patent attorney.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Legal Disclaimer Clarity: Technical prior-art analysis informs R&D and attorney handoff; formal patentability or freedom-to-operate opinions require a licensed patent attorney.
- Concept-Over-Keyword Searching: Combine functional synonyms, IPC/CPC classification codes, and citation trees rather than relying on one marketing term.
- Global & Non-Patent Scope: Prior art includes expired patents, foreign filings, academic papers, standards, and public product docs.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Invention or Tech Concept** | Core technical problem, mechanism, architecture, and distinguishing features. |
| **Search Objective** | Novelty/patentability pre-screen, competitor landscape mapping, or white-space discovery. |
| **Relevant Domains & Jurisdictions** | Technical fields and key geographies (USPTO, EPO, WIPO/PCT, CNIPA, JPO). |
| **Known Seed References** | Any known competitor patents, key inventors, or foundational papers. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Decompose the Invention into Technical Elements
  - Break the concept into functional building blocks: Problem Solved, Core Mechanism, Inputs/Materials, and Novel Difference.
  - List technical synonyms, broader generic terms, and narrower implementation terms for each block.

### Step 2: Build Classification and Boolean Search Queries
  - Identify relevant CPC/IPC classification codes from seed patents or domain taxonomies.
  - Construct multi-layered Boolean queries combining keywords and classification codes for Google Patents, Espacenet, or USPTO.

### Step 3: Screen and Trace Citation Networks
  - Triage retrieved patents and non-patent literature by relevance to the core distinguishing mechanism.
  - Run backward (cited prior art) and forward (citing later filings) citation chaining on the closest hits.

### Step 4: Construct Prior-Art Comparison Matrix
  - Map each key technical element against the closest prior-art documents (Present, Partially Present, Absent).
  - Highlight combination risks where two references together teach the full system.

### Step 5: Map Landscape Trends and Attorney Handoff
  - Summarize top assignees, filing velocity by year, and crowded vs. open white-space clusters.
  - Package findings into a structured brief for R&D prioritization and qualified patent counsel review.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Non-Legal Advice Boundary: Explicitly state that landscape/prior-art summaries are technical research aids, not formal Freedom-to-Operate (FTO) or legal opinions.
- Independent Claim Focus: Always compare against independent claims (for FTO awareness) and full specification disclosures (for novelty).
- Terminology Expansion Rule: Never stop at a single product buzzword; search at least 3 functional synonyms plus 1 CPC/IPC class.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Searching only exact marketing terms and missing patents written in broad structural legal language.
- [!] Confusing patentability (can I get a patent?) with Freedom to Operate (can I ship without infringing someone else's active claims?).
- [!] Ignoring non-patent literature (arXiv, GitHub, IEEE, product manuals) which fully counts as prior art.

### Verification Checklist
- [ ] Decomposed technical element list and Boolean/CPC search string log.
- [ ] Annotated prior-art relevance table with publication numbers and status.
- [ ] Element-by-element novelty comparison matrix.
- [ ] Landscape summary (top assignees, white spaces) with attorney handoff disclaimer.
