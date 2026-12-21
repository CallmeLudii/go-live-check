# Go-Live Check

![Go-Live Check — Can your AI workflow go live?](docs/assets/banner.jpg)

**A read-only review skill for AI agents, n8n workflows and automations.** Turn a workflow, a README or a project brief into a launch recommendation with evidence, blockers and a management summary.

[Try the interactive example](https://callmeludii.github.io/go-live-check/) · [Read a sample report](examples/support-assistant-review.md) · [Install the skill](#install) · [Download the social card](docs/assets/social-preview.jpg) · [MIT](LICENSE)

## What you get

| Output | What it answers |
| --- | --- |
| Launch recommendation | **Ready**, **Ready for pilot only**, or **Not ready** |
| Traffic-light checklist | What is confirmed, what is unresolved, and which items block the reviewed scope |
| Findings | Which claims are supported, which are assumptions, and what evidence is missing |
| One-slide summary | Cost, expected benefit, payback inputs, top risks and the next decision |

Use it before enabling external actions, handing a workflow to a team or asking a client to approve a pilot. The skill reviews evidence and does not execute the workflow.

## See it in one minute

The fictional support assistant can draft replies. The team wants to enable automatic sending, but production approval and evidence are still open. A separately approved draft-only pilot uses synthetic tickets with external sending disabled.

**Result: Ready for pilot only.** The report spells out what is allowed during the pilot and what remains unresolved for production. In the [interactive example](https://callmeludii.github.io/go-live-check/), change the safeguards to compare the outcomes. This browser example uses fixed rules on fictional inputs. The installed skill evaluates the evidence you provide.

## Install

Clone the whole repository. It includes the checklist and templates the skill reads.

**Claude Code, at project scope**

```bash
git clone https://github.com/CallmeLudii/go-live-check.git .claude/skills/go-live-check
```

**Codex, at project scope**

```bash
git clone https://github.com/CallmeLudii/go-live-check.git .agents/skills/go-live-check
```

Start a new session in that project. Ask:

> Run Go-Live Check on this workflow export. Assess production and a limited pilot separately. Cite the evidence for each blocking item and end with the next decision.

For a first run, provide a sanitized workflow export or a short project brief. Include intended users, what the system can do externally, who owns it, and whatever test and cost evidence already exists.

## How the review works

- **Quick** for small, known scopes with no personal data or external effects.
- **Full** for the remaining projects. Covers data and privacy, technical operations, quality and evidence, and economics. It can use [separate reviewer briefs](references/agent-prompts.md) when delegation is authorized, or apply the same briefs sequentially.
- **Decision rules.** An unresolved required check blocks the scope under review. A separately approved pilot can proceed only within its own verified boundaries and with named stop criteria.

Read the [checklist](references/checklist.md), [report template](templates/report.md) and [one-slide template](templates/management-slide.md). The [validation notes](references/validation.md) explain how to describe test evidence. Privacy and regulatory prompts support a review with your own organisation.

## Evaluation snapshot

A prior author-run evaluation used three synthetic projects with planted gaps. In nine sequential review runs, the skill found **59 of 60 expected gap observations** and produced the expected non-ready-for-production outcome **9 of 9 times**. One separate parallel review found **8 of 8 expected gaps** on a single case. These results refer to the author's earlier test set and review wording. They do not measure performance on real projects. The published sample is a worked illustration of the current decision rules.

If you try it, feedback on one missed blocker or one unclear item is welcome through [GitHub Issues](https://github.com/CallmeLudii/go-live-check/issues). Use a synthetic or redacted example.

## License

The original skill, source code, examples and documentation are available under the [MIT License](LICENSE). Logos, promotional artwork and third-party material are outside this grant and retain their applicable terms.
