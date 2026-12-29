# AkbAI Model implementation roadmap

[Master tracker #1](https://github.com/BytesCrafter/akbai-model/issues/1)

All phases are proposed, not delivered capabilities. Complete the quality gate for each phase before proceeding; guide and test design can run in parallel. Model training, live deployment and external publication require separate review.

## M1 — Model charter, governance & baseline
- [ ] [#2 Define use cases, boundaries and measurable success](https://github.com/BytesCrafter/akbai-model/issues/2)
- [ ] [#3 Evaluate candidate base models and licenses](https://github.com/BytesCrafter/akbai-model/issues/3)
- [ ] [#4 Benchmark CPU, iGPU and GPU inference](https://github.com/BytesCrafter/akbai-model/issues/4)
- [ ] [#5 Establish repository structure and reproducible tooling](https://github.com/BytesCrafter/akbai-model/issues/5)
- [ ] [#6 Approve public contribution, licensing and privacy rules](https://github.com/BytesCrafter/akbai-model/issues/6)

## M2 — Dataset and authoritative knowledge
- [ ] [#7 Implement dataset registry and intake review](https://github.com/BytesCrafter/akbai-model/issues/7)
- [ ] [#8 Inventory Philippine employment and payroll references](https://github.com/BytesCrafter/akbai-model/issues/8)
- [ ] [#9 Inventory Philippine tax, business and contributions references](https://github.com/BytesCrafter/akbai-model/issues/9)
- [ ] [#10 Develop ERPat module knowledge taxonomy](https://github.com/BytesCrafter/akbai-model/issues/10)
- [ ] [#11 Build curated ERP instruction examples](https://github.com/BytesCrafter/akbai-model/issues/11)
- [ ] [#12 Implement ingestion and source-quality pipeline](https://github.com/BytesCrafter/akbai-model/issues/12)
- [ ] [#13 Design time-aware retrieval and citation engine](https://github.com/BytesCrafter/akbai-model/issues/13)

## M3 — Training, evaluation & model packaging
- [ ] [#14 Build held-out benchmark and human review rubric](https://github.com/BytesCrafter/akbai-model/issues/14)
- [ ] [#15 Implement baseline comparison experiments](https://github.com/BytesCrafter/akbai-model/issues/15)
- [ ] [#16 Implement reproducible LoRA/QLoRA fine-tuning pipeline](https://github.com/BytesCrafter/akbai-model/issues/16)
- [ ] [#17 Evaluate optional continued domain pre-training](https://github.com/BytesCrafter/akbai-model/issues/17)
- [ ] [#18 Measure safety, accuracy and domain performance](https://github.com/BytesCrafter/akbai-model/issues/18)
- [ ] [#19 Package candidate adapters and quantized model artifacts](https://github.com/BytesCrafter/akbai-model/issues/19)

## M4 — ERPat secure integration and operations
- [ ] [#20 Design authenticated tool and API contract](https://github.com/BytesCrafter/akbai-model/issues/20)
- [ ] [#21 Build model-serving gateway and job orchestration](https://github.com/BytesCrafter/akbai-model/issues/21)
- [ ] [#22 Implement business workflow safeguards and human escalation](https://github.com/BytesCrafter/akbai-model/issues/22)
- [ ] [#23 Add secure telemetry, monitoring and red-team scenarios](https://github.com/BytesCrafter/akbai-model/issues/23)
- [ ] [#24 Pilot internally with synthetic and authorized test fixtures](https://github.com/BytesCrafter/akbai-model/issues/24)

## M5 — Public release and maintenance
- [ ] [#25 Complete searchable developer guide and onboarding](https://github.com/BytesCrafter/akbai-model/issues/25)
- [ ] [#26 Prepare public model card, dataset cards and release approval](https://github.com/BytesCrafter/akbai-model/issues/26)
- [ ] [#27 Publish approved artifacts to Hugging Face Hub](https://github.com/BytesCrafter/akbai-model/issues/27)
- [ ] [#28 Establish knowledge refresh and model maintenance cycle](https://github.com/BytesCrafter/akbai-model/issues/28)

## Exit criteria
- M1: selected candidate, approved license and reproducible CPU/GPU baseline.
- M2: approved registry and versioned corpus; retrieval tests for dates, jurisdiction and citations.
- M3: held-out evaluation and safety gates, no leakage, reproducible artifact and human approval.
- M4: permissioned staging integration, pilot metrics, rollback, security sign-off.
- M5: public publication authorized only after rights, documentation, benchmark, privacy and release checks.
