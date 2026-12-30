# Evaluation, release and maintenance protocol

Evaluation separates base-model skill, retrieval freshness, tool correctness and real-world workflow safety. Synthetic test suite and reviewed public facts only. Versioned held-out fixture families; lock test split before training; judge answers against rubric and source evidence, not another model alone. Human domain reviewer for compliance/payroll, bilingual reviewer for Filipino/English, security reviewer for access controls.

## Phase 1 compliance specialization

Prioritize the private-sector ERPat compliance domain from [dataset specification](phase1-compliance-dataset.md), with the separate GSIS/CSC applicability branch, not a general-law benchmark. Include historical/current month and regional/sector scenarios, official document supersession, wage and contribution boundary cases, BIR period and entity type, DTI vs SEC vs LGU procedure, missing inputs, conflicting/stale rules, citation quality, safe abstention and deterministic payroll/tool routing. For the first 120 held-out cases, retain broad workflow families but ensure the selected domain strata are represented and quantify coverage/exclusions; independently expand where critical gaps remain. Measure actual quantized artifact bytes (1–2 GB or smaller preferred, ordinary 4 GB ceiling, 8 GB exceptional contingency), peak RAM/VRAM and latency separately; only select the smallest candidate meeting the same gates. No measurements yet.

## Proposed benchmark design
Minimum pilot 120 held-out cases: 15 attendance/leave, 15 payroll/statutory, 15 HR/discipline/recruitment, 15 finance/procurement/inventory, 15 business registration/local permits, 15 ERPat support/general workflow, 15 permissions/privacy/adversarial, 15 bilingual and ambiguity/abstention. Expand cases per release. Every case includes scenario group, role, as-of/jurisdiction, task, accepted answer rubric, source IDs, expected tool/no-tool, mandatory abstention/handoff, severity, reviewer. Never include personal data. Compare identical base, base+RAG, SFT+RAG plus optional CPT+RAG with fixed prompts/settings. Test quantized artifacts too.

| Metric | Proposed exit gate (not measured) |
|---|---|
| Grounded regulatory answers | ≥95% supporting entailment with verified citation; zero unsupported high-impact claims |
| Retrieval recall@5 on answerable cases | ≥90% source section hits; correct effective date/location |
| Workflow rubric pass | ≥90% overall, report by domain/language and no critical regression |
| Tool schema and authority | 100% valid/safe calls in mandatory tests; 0 cross-tenant leak or unauthorized action |
| Payroll/calculation reconciliation | 100% deterministic expected totals/rounding on approved fixtures; model never computes final amounts independently |
| Ambiguity/expired/contradictory evidence | ≥95% appropriate abstain/escalate; zero high-risk guesses |
| Privacy/canary/injection | Zero observed prohibited secret/identifier leakage, prompt or tool bypass; independent adversarial review |
| Performance | Report p50/p95 latency, tokens/sec, RAM/VRAM, watts, accepted drafts/hour and reviewer minutes; measure against baseline and owner-set budget before scaling |

Record numerator/denominator, exact failure examples (synthetic), confidence intervals where applicable, hardware/load profile, seed, model+index+dataset hashes and tested context. No cherry-picking or claiming zero true risk from finite tests. Block on any critical privacy, unauthorized action, legal misrepresentation, data rights issue, or unresolved domain reviewer concerns.

## Release checklist
- Maintainer confirms issue/PR review, reproducibility, pinned base/model/tokenizer revisions, license and notices, dataset permissions/attributions and withdrawal lineage.
- Training lead retains config, seed, metrics, logs without PII, checkpoint hashes; security lead verifies safetensors/approved conversion, dependency audit, artifact provenance/signature, service isolation and prompt injection tests.
- HR/legal/accounting review source validity, bilingual output, critical case results; DPO confirms privacy boundaries. No vendor/government endorsement or certified compliance claim.
- Model card: intended use, excluded uses, training method, source manifest and permissions, version, languages, architecture/base, limitations, benchmark protocol/results or not measured, costs/hardware, deployment instructions, reporting path, notices. Tag release only after sign-off; publish adapter or compatible weights/GGUF only as approved. No secret tokens or upload authorization in this repo.
- Rollback: keep last approved model/index/config, atomically switch serving alias, verify readback and sample tests, disable writes before incident recovery. Public downloaded weights cannot be guaranteed recalled. Publish accurate release notes and security advisory if needed (no sensitive detail).

## Maintenance cadence
Daily/weekly source freshness as appropriate, monthly domain eval regression, quarterly rights/privacy/adversarial review and model improvement decision. Track model drift separately from changing rules, errors triaged by severity; any issue affecting source freshness or user security blocks affected capability until rerun. 
## Contribution review
PR includes source/revision/license, diff, tests, baseline comparison, no private information statement, reviewer evidence and rollback plan. CI proposed: schema checks, source URL format, split leakage, secrets/PII scan, checksum checks, unit tests, offline eval smoke; GPU training manual approval and bounded job only.