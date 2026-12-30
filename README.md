# AkbAI Model

**A smallest-practical, open-weight AI model initiative for Philippine law, compliance, and government procedures.** Built for the ERPat ecosystem by BytesCrafter, with a goal of a public, independently usable model.

> **Development status:** Initial technical specification and repository scaffold. No trained AkbAI weights, measured model performance, current-law answer guarantee, or official certification. The public release is planned, not yet available.

## What we are building

AkbAI should assist Filipinos with source-grounded legal and government procedure questions in English, Filipino and code-switched language. The first product milestone is narrower: ERPat-related private-sector HRIS, attendance, leave, payroll, employer/employee contributions, taxation, business registration, permits, and statutory compliance. Broader Philippine legal and government domains follow only after separate coverage, rights and safety review. It is a general business assistant and an optional ERPat-connected assistant; it is not a replacement for an accountant, labor professional, official agency, or ERP rules engine.

## Recommended architecture

1. Benchmark the smallest candidates first: [Qwen3-0.6B](https://huggingface.co/Qwen/Qwen3-0.6B), [Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B), then [Qwen3-4B](https://huggingface.co/Qwen/Qwen3-4B) only if smaller models fail. Preferred quantized deployment weights: roughly 1–2 GB, 4 GB ordinary ceiling, up to 8 GB exceptional after documented quality/compute review. GB is artifact size, not billions of parameters or peak RAM/VRAM; measure both. No candidate is selected yet.
2. Use an approved, continuously versioned source knowledge base for changing Philippine regulations. RAG (retrieval-augmented generation) injects retrieved, source-linked passages at answer time; it does not alter model weights.
3. Adapt behavior with supervised fine-tuning using LoRA/QLoRA, only when verified benchmark improvement justifies it. Continued pretraining is a separate optional experiment.
4. Connect live business data via authorized ERP tools, not the public model or training corpus. The API enforces tenant isolation, role scope, validation and explicit review. Deterministic payroll and financial rules remain outside the LLM.
5. Evaluate, package and release only after licensing, privacy, safety, reviewer and performance gates are met.

GitHub holds code, documentation, registry metadata and reproducible experiment descriptions. Use a separate approved Hugging Face Hub model repository for versioned trained artifacts, model card and checksums, and a separate dataset repository only for cleared data. Never commit model binaries, restricted datasets or secrets.

## Getting started: searchable developer manual

```bash
git clone https://github.com/BytesCrafter/akbai-model.git
cd akbai-model
git switch docs/model-foundation # during initial PR review; use main after merge
cd portal
npm start
# Open http://127.0.0.1:4173
npm test
```

Requires Node.js 22+. This is a read-only documentation app, not a trainer or inference endpoint. It provides a searchable beginner-oriented guide; Python environment, inference and training pipeline are detailed designs and roadmap tasks, not yet functional. Do not expose the dev server without planned hosting controls.

## Repository map

- [Model technical specification](docs/model-spec.md)
- [Phase 1 Philippine compliance dataset preparation specification](docs/phase1-compliance-dataset.md)
- [Training guide](docs/training-guide.md)
- [Data governance and intake](docs/data-governance.md)
- [Dataset registry, schema, example](datasets/README.md)
- [Official Philippine sources and technical references](docs/sources.md)
- [Retrieval, ERPat API and security architecture](docs/retrieval-and-security.md)
- [Evaluation, release and maintenance](docs/evaluation-release.md)
- [Implementation roadmap: first product milestone and five execution phases](docs/roadmap.md)
- [Public model card draft](MODEL_CARD.draft.md)
- [Contributor guide](CONTRIBUTING.md) and [security policy](SECURITY.md)
- [Node.js developer portal](portal/README.md)

## Implementation phases

[M1–M5 master tracker #1](https://github.com/BytesCrafter/akbai-model/issues/1): model baseline; approved datasets and retrieval; training/evaluation; ERPat integration; public release and maintenance. The first product milestone is ERPat-related Philippine compliance; these five execution phases deliver that milestone, not five competing product priorities. Governance ticket #30 is the initial contributor gate; charter/dataset ticket #31 refines the first domain scope. Issues are individually scoped, with acceptance criteria. For the maintainers' formal GitHub milestones, a dry-run-first script is included:

```bash
node scripts/create-milestones.mjs
# Only from a signed-in, authorized GitHub CLI session; review plan first.
node scripts/create-milestones.mjs --apply
```

Maintainers can pass `--pr=NUMBER` to group this documentation PR in phase 1. Script checks current assignments and refuses conflicting milestones. No automatic training, deployment or release is triggered.

## Contribution and data boundaries

Do not commit genuine tenant records, employee data, payroll, customer communications, confidential ERPat implementation details, credentials, private identifiers or personal logs. All public samples must be synthetic or explicitly authorized and independently reviewed for privacy, rights and provenance. Even official public documents need a rights and scope review before inclusion. Never insert a claim of current compliance without source validation and appropriate human review. License decisions are pending; public GitHub visibility alone is not a model or dataset license.
