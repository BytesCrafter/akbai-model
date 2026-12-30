# Contributor workflow and release controls

This is a public-safe, project-specific adaptation of the maintainer's generic repository conventions. It preserves the existing public scaffolding and does not rely on private repository materials.

## Issue → branch → commit → PR → review

- Start with the existing roadmap and search for duplicate issues. One work item per issue. Use the planned-work form and state the affected model/repository revision, actual/expected behavior, acceptance evidence and risks. No real business or employee record, credential, private URL, identifying log, or raw restricted document in public issues.
- Use an issue-linked title after GitHub assigns the number: `AKBAI #N: concise objective`; use an issue-linked feature branch, e.g. `AKBAI-N-short-slug`. Existing maintainer-approved foundational branch/PR is an explicit exception; do not create competing PRs, switch branches, reset or alter unrelated work.
- Assign the requested eligible collaborator and request a reviewer distinct from the author; use only existing relevant labels and real milestone IDs. If assignment/milestone creation is unsupported or rejected, record the blocker rather than inventing metadata or changing permissions. Do not publish private contact details.
- Stage and inspect only the intended paths, use an issue-linked imperative commit subject, and record actual verification. Never force-push or rewrite history. Push only authorized changes to the intended remote branch. Confirm branch/head and read back changes.
- Draft or update the approved PR. Include issue links, intended scope, modified/added files, test commands/results, privacy/licensing/reproducibility gates, limitations, rollback and documentation updates. Use `Refs #N` for partial work; `Closes #N` only when full acceptance is met and the maintainer intends closure. A passing CI check does not authorize merge, deployment, external release or paid experiments. No automatic closure/merge/release automation.
- Independent maintainer review and appropriate specialist sign-off precede risk-bearing changes. Do not approve your own risky change. Release notes list only verified shipped changes; track the exact revision and use ordinary revert/rollback for mistakes, not destructive history changes.

## Tooling and evidence

- Node 22+ and Git, no package installation required for the contributor checks. Run `node scripts/check-contributor.mjs`, `node --test scripts/check-contributor.test.mjs` and `npm --prefix portal test`.
- For optional local pre-commit checks, review existing hooks first, then explicitly configure the repo's hook location per CONTRIBUTING.md. No automatic hook install. Windows Git Bash and POSIX Git hooks use the same Node checker; on another environment use the equivalent direct command.
- CI checks use read-only repository token permissions and pinned official checkout/setup actions; no secrets, private access, uploads, training, inference or publication. Do not use `pull_request_target` to run untrusted code with elevated permissions.
- The checker blocks tracked model/corpus/secret-like paths, scans conservative secret/PII-like patterns, and validates the subset of manifest schema constraints required for intake safety. It reports file names and rule names only, not matching values. This is not a substitute for a dedicated secret scanner, full schema validation, rights clearance, PII review, dependency audit, or human compliance review.
- Report exact commit, commands, environment, passed/failed/skipped results, and remaining gates. Keep public test fixtures synthetic. Do not expose private telemetry or raw prompts.

## Required review disciplines

| Change | Independent checks |
|---|---|
| Source intake and retrieval | Exact document/revision, rights, dates, scope, citation quality, prompt-injection boundaries |
| Fine-tuning, quantization, inference | Reproducibility, held-out evaluation, memory/latency, leakage, approved licensing and artifact policy |
| Workflow and security | Least privilege, no private data, fixture-based tests, no live deployment, review of permissions & rollback |
| Public release | Model/data cards, rights, evaluation/safety evidence and owner approval |

Formal repository milestones are maintained in the roadmap and authenticated GitHub metadata. Do not reinterpret a textual phase as an assigned GitHub milestone.
