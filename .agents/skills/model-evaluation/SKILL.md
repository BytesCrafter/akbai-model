---
name: model-evaluation
description: Plan or review CPU-first small-model experiments, fine-tuning, quantization, and measured evaluation without prematurely claiming a trained release.
---

1. Read docs/model-spec.md, docs/training-guide.md and docs/evaluation-release.md.
2. Define a baseline, exact model/config/revision and license, approved data split, prompt, seeds, dependency versions, hardware, disk size, RAM/VRAM/context overhead and command.
3. Compare the smallest candidate to stronger baselines using held-out synthetic or approved examples; evaluate accuracy, citations, date/jurisdiction applicability, abstention, leakage, latency and resource cost. Do not confuse parameter count with quantized file size or total runtime memory.
4. Stay retrieval-first for current laws; train stable workflow behavior only after rights and benchmark approval. No training, paid compute, raw corpora or weights in GitHub without separate authorization.
5. State observed results and failures; record exact reproducible evidence and independent specialist review. An experimental score is not professional legal/tax advice or release approval.
