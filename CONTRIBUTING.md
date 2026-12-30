# Contributing to AkbAI Model

Start with [the roadmap](docs/roadmap.md) and choose an issue, or propose a new one without disclosing any client or employee data. Read [dataset governance](docs/data-governance.md), [security](docs/retrieval-and-security.md), and [evaluation](docs/evaluation-release.md) first.

1. Fork/clone and work in a feature branch. Use a fictional business and synthetic records in examples.
2. For new data, submit only registry metadata in `datasets/manifests/` using the schema. Provide the exact upstream revision, extraction date, applicability, license and evidence of permitted training and redistribution. Unknown rights = pending; do not fetch or promote until reviewed.
3. For model or evaluation changes, record baseline, model revision, split, prompt template, dependencies, seed, hardware, run command and benchmark evidence. Never publish private raw outputs.
4. For ERPat-related changes, ensure the integration is read-only or requests a separately authorized action. The service must enforce tenant, role, permissions and approval; the model is never the enforcement boundary.
5. Keep docs and searchable guide in sync; verify links, lint/check schemas, run portal tests, and document any untested paths. Add a PR with a linked issue, scope, evidence, privacy/licensing checklist and known limits.
6. An independent maintainer reviews; regulated content needs appropriate specialist review, integrations need security review, and public artifacts need release approval. Do not merge self-approved risky changes.
 
No contribution license or artifact redistribution authorization is asserted until the maintainer reviews the applicable licenses. Contributions must be original or demonstrably authorized. Public repository does not itself grant a license to third-party text or models.

## Repository operating standard

See [AGENTS.md](AGENTS.md) and [GitHub lifecycle and release controls](docs/contributor-workflow.md). Use the [planned-work form](.github/ISSUE_TEMPLATE/planned-work.yml) and [pull-request template](.github/pull_request_template.md). Sensitive security reports must follow [SECURITY.md](SECURITY.md), not the public issue form.

Run with Node.js 22+ and Git:

```sh
node scripts/check-contributor.mjs
node --test scripts/check-contributor.test.mjs
npm --prefix portal test
```

Before committing, optionally enable the repository's read-only validation hook using `git config core.hooksPath .githooks` after reviewing any existing hook path. This is a local setting and must not overwrite unrelated user hooks without approval. The hook checks staged content, not merely working-tree edits. It never fetches data or trains a model. Checks are conservative heuristics, not proof of legal rights, absence of private data, or full JSON Schema validation. Independent review remains mandatory. Never bypass hooks simply to make a check pass; fix or document the genuine blocker.
