# AkbAI Model — draft model card

**Release status:** No model trained, evaluated, or released. This template must not be published as if it described an existing model.

| Field | Required before release |
|---|---|
| Model identifier/version | Approved Hugging Face namespace, release tag and digest |
| Base checkpoint | Exact repository and revision, tokenizer, license and obligations |
| Adaptation | SFT/LoRA/optional CPT method, approved datasets, reviewed versions and excluded data |
| Languages | Measured English, Filipino and code-switch coverage |
| Intended use | Long-term Philippine legal/government procedure guidance; first release scope only reviewed ERPat-related private-sector labor, HRIS/payroll, contributions, business tax and registration/LGU procedures, using cited time-aware knowledge |
| Out of scope | Independent legal/tax/medical decisions, automated HR adjudication, payroll calculation, unsupervised transactional actions |
| Evaluation | Baselines, task results, held-out data provenance, citation and abstention quality, leakage and access-control tests |
| Runtime | Measured quantized artifact size in decimal GB (prefer ≤2 GB, ordinary 4 GB ceiling, exceptional 8 GB cap), parameters, peak RAM/VRAM, GPU/CPU backends, context/concurrency and known limitations |
| License and notices | Approved weight/adapter/dataset rights and applicable upstream notices |
| Safety | Human review, data protection, misuse limits, known failures, rollback and security contact |

See [Phase 1 dataset plan](docs/phase1-compliance-dataset.md). Broader legal domains are not evaluated or included by default. No guarantee of legal compliance, official endorsement, accuracy for every jurisdiction or availability of real-time private records. Cite current agency guidance and escalate material decisions to qualified personnel. Report actual evaluation results including negative results. Private tool connections are a separate, permissioned service.
