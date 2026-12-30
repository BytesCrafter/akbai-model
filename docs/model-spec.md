# AkbAI Model — technical specification

Status: proposed design, not a trained or released product. Long-term: a smallest-practical public Philippine legal, regulatory and government-procedure assistant, not a substitute for licensed professional advice or public authority. First product milestone: ERPat-related Philippine private-sector employer/employee and SME compliance. Other government domains and general legal coverage require their own datasets, evaluation, safety and release gates.

## Objectives
- Explain documented workflows in English, Filipino and code-switched queries; cite evidence, identify missing inputs and escalate uncertainty.
- Domain skills: HR onboarding/records, attendance/corrections, shift/holiday interpretation, leave and approvals, payroll/benefits, recruitment, compliance, finance/accounting/procurement, inventory/POS, sales/CRM, project management, support, reporting and local business registration. Start with public help and synthetic attendance/leave/support, then expand with reviewed module-specific capability matrix. Never claim current support merely because a module is listed.
- Offer plain-language summaries, structured tool proposals, source-backed policy checklists, and safe refusals. Not a replacement for HR/legal/accounting review; never perform employment decisions, final payroll calculations, tax filing or unauthorized changes.
- Phase 1 explicitly covers private-sector labor/HRIS/timekeeping/payroll, DOLE/NWPC, SSS, PhilHealth, HDMF/Pag-IBIG, BIR employee/employer/business taxation, DTI, SEC, LGU permits and relevant privacy/registration procedures. GSIS/CSC only where government employment scope actually applies. See the [dataset specification](phase1-compliance-dataset.md) for domain boundaries and evidence.
- Small local models first; select by passing the same safety and grounded accuracy gates, not parameter count alone. No selected base or distribution license until review.

## Footprint budget and candidate ladder

Treat 1G/2G/4G/8G as approximate decimal GB of deployed quantized weight artifact, not parameter count or training memory. Preference: 1–2 GB or smaller if quality passes; 4 GB normal ceiling; 4–8 GB exceptional upper range only after documenting failed smaller candidates and owner-approved trade-off. Measure actual artifact bytes plus tokenizer/config, retrieval index, runtime dependencies, working RAM/VRAM, context/KV cache, concurrency and latency separately. Approximate raw 4-bit weights = parameters × 0.5 byte, excluding metadata, mixed-precision tensors and all runtime overhead. QLoRA/LoRA training has activation/optimizer memory beyond inference; no 4/8 GB training guarantee.

| Candidate (discovery only) | Parameters | Raw 4-bit estimate (GB) | Purpose |
|---|---:|---:|---|
| [Qwen3-0.6B](https://huggingface.co/Qwen/Qwen3-0.6B) | 0.6B | 0.30 | Test first; smaller than preferred budget is welcome if quality passes |
| [Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B) | 1.7B | 0.85 | Next rung; likely practical compact baseline, not selected |
| [Qwen3-4B](https://huggingface.co/Qwen/Qwen3-4B) | 4B | 2.00 | Contingency only if smaller models fail |
| Larger checkpoint | benchmark-defined | measure | Do not select automatically; never exceed 8 GB deployed weights without revising charter |

Upstream cards list Apache-2.0 for the three discovery candidates; verify immutable revisions, notices and actual export licenses. Compare baseline, retrieval-augmented baseline and tuned+retrieval as appropriate with identical held-out scenarios. CPU-only quantized inference is a candidate deployment path; GPU requirements depend on the selected training stack, sequence length and batch configuration. No performance or memory measurements have been executed.

## Component boundaries
1. Weights: stable instruction style, ERP concepts, tool-schema behavior and safe abstention. Base tokenizer/chat template preserved; LoRA first.
2. Knowledge: retrieval of public reviewed, effective-dated statutes/circulars and approved ERPat public documentation. Update index without training every time. Source dates, jurisdiction, citations and conflicts mandatory.
3. Live ERP: authenticated, tenant-scoped server-side retrieval via supported API/MCP, exact permission checks per call; no database credentials in model or browser. Public model has no implicit access.
4. Deterministic services: calculations, period eligibility, tax/contribution versions, reconciliation and sign-off stay in authoritative systems.
5. Runtime/orchestration: queue workers, context limits, approved tool allowlist, policy enforcement, observability and human escalation. Model is an untrusted proposal generator.

## Proposed release levels
R0 baseline and reproducible setup; R1 retrieval-only public Phase 1 compliance Q&A; R2 fine-tuned stable workflows with synthetic examples; R3 private ERP-integrated pilot with isolated tenants and approvals; R4 public model card, adapter and optional compatible merged/GGUF artifact. Each independent gate; no public release until data rights, privacy, evaluations and maintainer approval.

## Model distribution
GitHub contains reproducible code, docs, checksums and dataset manifests, not multi-GB weights. A separately approved model repository on Hugging Face can contain config/tokenizer, adapter or compatible weights in safetensors, README/model card, notices and SHA-256 checksums. GGUF optional for CPU inference. Pin upstream commit SHA, dataset snapshots, dependency locks, prompts, random seeds, eval suite and release identifier; keep private artifacts in restricted storage. Public weights cannot reliably be recalled: exclude tenant data from training entirely.

## Success checks
See [evaluation](evaluation-release.md), [data governance](data-governance.md), [retrieval and security](retrieval-and-security.md), [training](training-guide.md). No accuracy or compliance guarantees before measured performance. Public use is subject to model-specific license; model license is independent of dataset, code and generated output rights.