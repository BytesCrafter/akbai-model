# AkbAI Model — technical specification

Status: proposed design, not a trained or released product. Initial market: Philippine SMEs, ERP operators, HR, finance and operations teams. Broader public users may self-host a released open-weight model without ERPat access.

## Objectives
- Explain documented workflows in English, Filipino and code-switched queries; cite evidence, identify missing inputs and escalate uncertainty.
- Domain skills: HR onboarding/records, attendance/corrections, shift/holiday interpretation, leave and approvals, payroll/benefits, recruitment, compliance, finance/accounting/procurement, inventory/POS, sales/CRM, project management, support, reporting and local business registration. Start with public help and synthetic attendance/leave/support, then expand with reviewed module-specific capability matrix. Never claim current support merely because a module is listed.
- Offer plain-language summaries, structured tool proposals, source-backed policy checklists, and safe refusals. Not a replacement for HR/legal/accounting review; never perform employment decisions, final payroll calculations, tax filing or unauthorized changes.
- Small local models first: compare a 0.6B–2B instruction model against Qwen/Qwen3-1.7B (candidate only; its model card identifies Apache-2.0, verify pinned revision and notices) and a ~4B candidate if hardware allows. Compare quality per watt/cost and latency, not parameter count alone. No selected base or distribution license until review.

## Component boundaries
1. Weights: stable instruction style, ERP concepts, tool-schema behavior and safe abstention. Base tokenizer/chat template preserved; LoRA first.
2. Knowledge: retrieval of public reviewed, effective-dated statutes/circulars and approved ERPat public documentation. Update index without training every time. Source dates, jurisdiction, citations and conflicts mandatory.
3. Live ERP: authenticated, tenant-scoped server-side retrieval via supported API/MCP, exact permission checks per call; no database credentials in model or browser. Public model has no implicit access.
4. Deterministic services: calculations, period eligibility, tax/contribution versions, reconciliation and sign-off stay in authoritative systems.
5. Runtime/orchestration: queue workers, context limits, approved tool allowlist, policy enforcement, observability and human escalation. Model is an untrusted proposal generator.

## Proposed release levels
R0 baseline and reproducible setup; R1 retrieval-only public Q&A; R2 fine-tuned stable workflows with synthetic examples; R3 private ERP-integrated pilot with isolated tenants and approvals; R4 public model card, adapter and optional compatible merged/GGUF artifact. Each independent gate; no public release until data rights, privacy, evaluations and maintainer approval.

## Model distribution
GitHub contains reproducible code, docs, checksums and dataset manifests, not multi-GB weights. A separately approved model repository on Hugging Face can contain config/tokenizer, adapter or compatible weights in safetensors, README/model card, notices and SHA-256 checksums. GGUF optional for CPU inference. Pin upstream commit SHA, dataset snapshots, dependency locks, prompts, random seeds, eval suite and release identifier; keep private artifacts in restricted storage. Public weights cannot reliably be recalled: exclude tenant data from training entirely.

## Success checks
See [evaluation](evaluation-release.md), [data governance](data-governance.md), [retrieval and security](retrieval-and-security.md), [training](training-guide.md). No accuracy or compliance guarantees before measured performance. Public use is subject to model-specific license; model license is independent of dataset, code and generated output rights.