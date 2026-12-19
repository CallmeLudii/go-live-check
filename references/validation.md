# Validation method

The question: how do we know it works, and how sure are we?

## Evidence ladder (weakest to strongest)
1. "It worked when I tried it" (single run): **not evidence**.
2. Self-made test cases, self-set expected answers.
3. Real cases, expected answers set by the builder.
4. Real cases, expected answers set by an independent person.
5. Plus a pilot running in parallel with the human process.

Say which level the project has reached.

## Metrics
Pick what matters for the use case:
- False automatic actions (did something it shouldn't).
- Missed cases (should have acted, didn't).
- Accuracy per field for extraction tasks.
- Escalation rate to humans.
Always report as "x of n", where **n = distinct cases**. LLM outputs vary, so run each case 3–5 times and report that separately: repeats measure consistency, not the error rate.

## What a small sample does not prove
- 0 errors in 5 cases ≠ error-free. Even 0 of 30 distinct cases still allows an error rate of about 10% (rule of three: 3/n, 95% upper bound; only valid for independent cases).
- No edge cases tested ⇒ no claim about edge cases.

## Regression test
- A fixed set of cases with expected outputs.
- Reruns after every change to prompt, model, model version or rules.
- Prompt and model version pinned and written down.

## In production
- Sampling plan (e.g. check 10 outputs per week by hand).
- Drift alarm if metrics move.
- Named person who gives final sign-off.

## Privacy test
With personal data: run a test and inspect what actually reached the model (request log). Redacted fields must not appear.
