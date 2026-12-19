# Go-Live Checklist

Answer each line with **Yes**, **No**, **Open** or **N/A** and one line of evidence. Applicable items marked **(required)** block the scope under review when **No** or **Open**. Explain each N/A. Assess a limited pilot separately from production.
Blocks are grouped by the reviewer that owns them in Full mode: **[D]** Data & privacy, **[T]** Tech & operations, **[Q]** Quality & validation, **[E]** Economics. Unmarked blocks are handled by the main run.

## 1. Threshold and score [Q]
- What score or confidence lets something run automatically? Why this value?
- What does the measurement show (correct, wrong, on how many cases)?
- Would fixed rules beat the score alone for some cases?
- Who changes the threshold, and how often is it reviewed?

## 2. Safeguards [T]
One sentence per safeguard: what it prevents. Examples: quote/source check, code calculates instead of the model, human decides when unsure, redact before the model, buffer before deadlines, error channel and heartbeat, least-privilege permissions.

## 3. Pilot
- Scope, duration, parallel run with a human.
- Success criteria and abort criteria fixed **before** the pilot.
- Who decides afterwards?

## 4. Economics [E]
- One-off cost, running cost per month, cost per run (measured?).
- Benefit: time saved × hourly rate, avoided follow-up costs.
- Break-even, three scenarios (cautious, normal, optimistic).
- Measured values and assumptions visibly separated. Method: `references/economics.md`.

## 5. Data and privacy [D]
- Does it process personal data (customers, staff, applicants, emails, names in documents)? If no: one sentence why. If yes or unknown: use `references/privacy-gdpr.md`.

## 6. Legal and risk [D]
- Liability: who is responsible for a wrong output?
- AI regulation (e.g. EU AI Act, or local/state AI rules elsewhere): role, risk class, transparency duties, AI literacy of users. Mark *Open* if unclear.
- Copyright of outputs, vendor lock-in and emergency path if the vendor fails.
- Contract situation with the client.

## 7. Operations and ownership [T]
- Named owner, deputy, and who receives error alerts.
- Monthly metrics, scaling plan, exit plan.
- (Cost cap: see 8.6.)

## 8. Go-live gate
### 8.1 Approval (required)
- A named person signed off. Pilot evaluated. Staged rollout (few cases first) instead of full load on day one.
### 8.2 Data [D] (required)
- Block 5 cleared. Test data removed, real data only after approval. Retention and deletion configured.
- No credentials, tokens or personal data in workflow text, notes, prompts or sample data.
### 8.3 Access [T] (required)
- Dedicated production credentials (not a personal account, not test keys), least privilege.
- Keys have an expiry date and an owner. Webhooks and forms authenticated; no open endpoint.
### 8.4 Triggers and side effects [T] (required)
- Schedule and triggers checked; double firing and infinite loops ruled out.
- Review human approval before external effects (email, chat message, booking, payment or deletion). A dry-run switch can protect a pilot only when it prevents those effects throughout that pilot.
- Same input twice: what happens (idempotency)?
### 8.5 Error handling [T]
- Error channel with a real recipient, heartbeat if it stops, retries with a limit.
- Fallback from model to human, timeouts, vendor rate limits.
### 8.6 Cost control [E]
- Monthly cap and alert at the model gateway or provider, cost per run measured, protection against accidental mass runs.
### 8.7 Quality [Q]
- Regression test passed, prompt and model version pinned, sampling plan for production, thresholds documented.
### 8.8 Documentation
- Short runbook: what it does, inputs and outputs, who owns it.
- Comments or notes on every step/node, version history, exported backup.
### 8.9 People and communication
- Affected people and staff informed, AI disclosure where required, a channel for errors and complaints, short training done.
### 8.10 Kill switch and way back [T] (required)
- One switch that stops it immediately, and it's clear who may use it.
- Known path back to the manual process. Plan for deleting or handing over data on exit.
### 8.11 After launch
- Check after 24 hours and after one week. Metrics watched.
- Fixed review dates for threshold, privacy and access (e.g. quarterly).

## 9. Validation [Q]
Method: `references/validation.md`.
- Test cases from an independent source (real cases, not self-made)?
- Expected results set by a human, ideally a second person?
- Which metrics count (false automatic actions, missed cases, accuracy per field) and how big is the sample?
- What the sample does **not** prove.
- Regression test that reruns after every change to prompt, model or rules.
- Ongoing sampling in production to catch drift. Who gives final sign-off?
- Privacy test: does a test run show that redacted fields really never reach the model?

## 10. Management slide
Five answers on one slide: What does it cost? What does it bring (with assumptions)? When does it pay off? What can go wrong and how is it covered (incl. privacy)? What's the next step? Template: `templates/management-slide.md`.
