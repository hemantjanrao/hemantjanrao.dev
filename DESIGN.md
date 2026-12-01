# Design system — Hemant Janrao, Quality Engineering

One source of truth. When a rule here changes, edit it in place instead of appending an "update" section, so AI editors never see two conflicting rules.

## Concept: release report
Hemant's job is producing the evidence a team needs to sign off a release, so the portfolio is his own release report. The one bold element is the hero report sheet: each career result is a passed check with its figure and source, all backed by the CV. Everything else stays quiet. Audience: recruiters and hiring managers for Senior QA, QA Lead and AI QA Lead roles; AI-first positioning. Distinguish target roles from past job titles.

## Palette
Paper #f3f4f0 (page; cool, never cream). Sheet #ffffff (report sheet, cards, approach band). Ink #16191d (text, primary button, contact band). Muted #575d64. Rule #d3d6cf. Pass #1e6f47 with wash #e2efe6: the only accent, and it always means "passed". Fail #a8321f with wash #f6e4df: used once, for the LLM-Eval lab's honest failing baseline check. No other accent colors, no gradients.

## Typography
Geist 400–700 for all words; Geist Mono 400/500 only for values, code and run metadata (as a test report would). Both self-hosted as WOFF2 subsets (Latin, Latin Extended-A, punctuation, arrows); regenerate if copy needs other characters. Geist has no ✓ glyph: pass/fail marks are drawn in CSS (`.mark.pass`, `.mark.fail`). Sentence case everywhere; no all-caps eyebrows. Body 17px desktop / 16px mobile, 1.65 line height, max ~60 characters per line.

## Layout and content
- Sticky header: name + Work / Approach / Experience / Contact (mobile shows only Contact).
- Hero: kicker, headline "Make AI testable. Make releases defensible.", lede, availability (Senior QA, QA Lead, AI QA Lead), Email me + Download CV, LinkedIn/GitHub. Right: release report table, 5 checks: 36 → 10 RC defects a year; 10 → 2 critical issues a quarter; 30 LLM eval cases; 2 h → 45 min regression; ~200 API tests.
- Selected work: four case studies as report sections separated by rules, not a card grid. Left (sticky on desktop): company, years, domain, one result in a pass-wash box. Right: title, summary, stack line, `<details>` for risk/approach/result, and a white "companion" sheet for public projects.
- How I lead quality (white band): lifecycle Before / Build / Release / After, then the 4-step flow PR → Playwright smoke → evaluation gate → release report (the only numbered sequence), labeled as a reference, not a live run.
- Coverage explorer: three toggle buttons (Browser, API & data, AI evaluations) and one visible panel.
- Experience: full timeline from the CV plus a toolkit sheet. Contact: the only dark band.
- Copy is first person ("Email me", "I built…").
- `projects.html`: public projects in the same case layout (side: repo, language, one result, last update; main: summary, stack, a spec sheet of verifiable rules, design decisions, file-level links). Order: evalgate (once public), ai-compliance-qa-lab, playwright-ts-framework, LLM-Eval. Entries waiting for a public repo live in `drafts/` (not committed). Only show numbers a reviewer can reproduce from the repo.

## Interaction and accessibility
Visible focus (3px pass-green outline), 44px minimum targets, descriptive headings, skip link, accessible names for marks and graphics, report as a real `<table>` with caption and row headers. External links open in new tabs with announcement text and noopener noreferrer; in-page links never use the ↗ arrow. Collapse grids below 960px, single column below 640px. Motion only in response to user action; reduced-motion disables it. No fake metrics, stock portraits, or live-telemetry implications. The Playwright suite in `tests/` (axe WCAG 2.2 AA, smoke, content integrity) is the pre-deploy check.

## Content provenance
- Career facts are checked against `dist/Hemant_Janrao_CV.pdf` (the "Impact" CV, Nov 2026), enforced by `tests/content-integrity.spec.ts`. When the CV changes, update the site in the same commit. Details on the site that come from Hemant directly rather than the current CV: Process Copilot works with SAP enterprise data; Zod and Playwright Test Agents in the Playwright framework; WebdriverIO at CLARK.
- LinkedIn: https://www.linkedin.com/in/hemant-janrao-a06b7932/ (hyphenated handle everywhere, including Person structured data). GitHub: https://github.com/hemantjanrao.
- The HTML publishes no phone number. The downloadable CV is published as Hemant provides it; its LinkedIn link points to the hyphenated handle.
- Keep Celonis Process Copilot experience distinct from the independent LLM-Eval lab. Lab figures come from eval.yaml, default.jsonl, baseline.json and regression.py: 3 cases, 9 local metric checks, a 0.05 maximum mean-score drop, and a baseline context-precision failure. Never describe these as production evaluation counts or LLM-judge metrics. Public companion projects are always distinguished from employer source.
- The 1200x630 social image (`dist/social-preview.png`) mirrors the hero report with 4 checks; regenerate it when hero figures change.
