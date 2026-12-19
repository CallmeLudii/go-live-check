# Privacy module

Load when the project processes personal data. Written with the EU GDPR as the reference; outside the EU, map each point to the local law or mark it *Open*. This is a checklist, not legal advice: frame legal points as questions for the organisation or its data protection officer.

## 1. Data flow
- Sketch: source → tool/workflow → model vendor → storage → output.
- Which fields are really needed (data minimisation)?
- What can be redacted or pseudonymised **before** it reaches the model?

## 2. Purpose and legal basis
- What is the data processed for, on which basis (contract, legitimate interest, consent)?
- Employee data: staff representation where required (e.g. works council in Germany) and employee privacy rules.
- Special categories (health, religion, biometrics, etc.): flag separately.

## 3. Processors
For every vendor that sees data (model API, gateway, workflow hosting, storage, chat, email):
- Data processing agreement in place?
- Server location, transfers to third countries, sub-processors.
- Training on customer data excluded?
Take these facts only from vendor documents. Otherwise: *Open*.

## 4. Transparency and rights
- Are affected people informed (privacy notice)?
- How are access, correction and deletion requests handled?
- Does the system decide about a person without human review, with legal or similarly significant effect? Flag it as a possible automated decision (GDPR Art. 22, which has exceptions) and ask the data protection officer. Default safeguard: human review.

## 5. Storage and deletion
Where does data stay? Execution logs, data tables, chat histories, temp files, backups, chat messages.
- Retention period and automatic deletion per location.
- Keep execution data only as long as needed; with personal data, turn off or shorten storing successful runs.

## 6. Technical and organisational measures
- Need-to-know access, credentials only in the secret store (never in workflow text or prompts).
- Authenticated webhooks, encryption in transit, change log (who changed what).

## 7. Documentation
- Entry in the record of processing activities (GDPR).
- Is a data protection impact assessment needed (GDPR)?
- Involve the data protection officer, if there is one (GDPR).

## Required before real data
Sections 1, 3 and 5 answered, plus a test run showing redacted fields never reach the model.
