# Worked example: customer support reply assistant

This fictional case illustrates a Full review. Use the same input to try the skill or change the facts in the [browser example](https://callmeludii.github.io/go-live-check/).

## Input

- An assistant drafts replies for a small support team. The project proposal would add automatic sending after a confidence score.
- The production plan lacks a named approver and evidence that recoverable failures cannot send a reply twice. There are no measured monthly cost or benefit figures.
- A named team lead has authorised a limited pilot using synthetic tickets. All sending is disabled in the pilot, access is limited to the support test team, and a named operator has tested the stop procedure.
- Pilot success means the team can review each draft before any use. Abort if any external send occurs or an unapproved record is processed. Real customer data is outside this pilot.

## Example review

**Verdict:** Ready for pilot only. Keep automatic sending disabled.

| Check | Production | Pilot |
| --- | --- | --- |
| Approval | Open. No named production approver. | Confirmed for the synthetic, draft-only scope. |
| Data and external effects | Open. Production needs its own review. | Synthetic tickets, send actions disabled, test access only. |
| Reliability | Open. Duplicate sends have not been tested. | Drafts are reviewed by the pilot team. External sending remains disabled. |
| Stop procedure | Confirm again for the production integration. | A named operator tested the pilot stop. |
| Cost and value | Open. Capture cost per eligible run and active review time. | Record observations and sample size during the pilot. |

**Next decision:** Run the restricted pilot and record the actual number of tickets. Before proposing production, assign a production approver and test duplicate-trigger handling against synthetic data. Report observed cost and active review time separately from assumptions.

## One-slide version

| Question | Answer |
| --- | --- |
| Cost | Open. Measure per-run cost and time spent reviewing drafts. |
| Benefit | Hypothesis. Drafts could reduce response preparation time. |
| Payback | Open until cost, volume and active time are observed. |
| Primary risks | Use of external sending before approval and duplicate sends on retry. |
| Decision | Pilot only. Synthetic tickets, draft-only output and a tested stop procedure. |
