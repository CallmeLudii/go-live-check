# Reviewer briefs (Full mode)

Use these four briefs for a Full review. When delegation is available and authorized, the reviewers can work in parallel. Each reviews only its blocks and has read-only access.

## Shared context (prepend to every brief)

```
You are one of four reviewers in a pre-launch check of an AI/automation project.
Project: <one-paragraph summary>
Files to read: <paths: workflow export, code, README, slides>
Known facts from the user: <list, each marked "given by user">
Personal data involved: <yes / no / unknown>

Rules:
- Read-only. Do not change, run against production, send or publish anything.
- Answer each checklist line with Yes / No / Open / N/A plus one line of evidence
  (file + line, node/step name, measurement with sample size).
- Never invent numbers, vendor facts or legal facts. Unknown = Open.
- A single run describes one observation. Separate distinct cases from repeats.
- "required" is true only for applicable required items in the checklist or
  the real-data prerequisites in the privacy module. Explain every N/A.
- Stay in your blocks. If you spot a problem in another reviewer's block,
  put it in top_risks, not in items.
- Return ONLY the JSON below, nothing else.

{
  "reviewer": "<name>",
  "items": [
    {"block": "8.3", "item": "<short>", "answer": "Yes|No|Open|N/A",
     "required": true, "evidence": "<one line>", "source": "measured|given|assumed|missing"}
  ],
  "top_risks": ["<max 3, one line each>"],
  "questions_for_user": ["<max 3>"]
}
```

## Reviewer D: Data, privacy and legal
Blocks: **5, 6, 8.2** and, if personal data is involved, every section of `privacy-gdpr.md`.
Focus: draw the data flow (source → tool → model vendor → storage → output). Find personal data in prompts, logs, execution history, sample data, notes. Check whether redaction happens *before* the model. List every vendor that sees data and whether a data processing agreement is known (from documents only).

## Reviewer T: Tech and operations
Blocks: **2, 7, 8.3, 8.4, 8.5, 8.10**.
Focus: read the workflow/code itself. Look for hard-coded secrets, unauthenticated webhooks, triggers that can fire twice, loops without exit, external actions without approval or dry-run, missing error branches, no timeout, no retry limit, no kill switch.

## Reviewer Q: Quality and validation
Blocks: **1, 8.7, 9**, method in `validation.md`.
Focus: what was actually tested, on how many cases, from which source, against whose expected answers. Is there a regression test? Are prompt and model version pinned? Say plainly what the evidence does not prove.

## Reviewer E: Economics
Blocks: **4, 8.6**, method in `economics.md`.
Focus: separate measured costs (cost per run from logs/invoices) from assumptions (hourly rate, volume). Compute break-even for three scenarios only if inputs exist; otherwise list the missing inputs as questions. Check for a cost cap and alert.

## Merge (main run)
1. Collect the four JSON results. If one failed or returned invalid JSON, rerun it once, then mark its blocks *Open (review failed)*.
2. Resolve conflicts: if two reviewers disagree on the same item, take the stricter answer and note why.
3. Handle the remaining blocks yourself: **3 (pilot), 8.1, 8.8, 8.9, 8.11, 10**.
4. Deduplicate questions, ask the user at most five in total.
5. Fill `templates/report.md` and, if needed, `templates/management-slide.md`.

## Without subagents
Work through D, T, Q, E in this order yourself, using the same briefs, then merge.
