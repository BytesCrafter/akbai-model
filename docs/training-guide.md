# Developer guide: baseline, adaptation, evaluation and export

## First milestone and footprint

Start with Phase 1 Philippine ERP compliance, not an all-laws training run. Use [dataset preparation and source gates](phase1-compliance-dataset.md). Benchmark candidates in ascending size (Qwen3-0.6B, 1.7B, then 4B only if smaller candidates fail), verify exact artifact size and quality against same held-out tests; ~1–2 GB quantized weight preference, 4 GB ceiling, 8 GB exceptional contingency are decimal disk budgets, **not** VRAM guarantees. Inference memory includes weights, working buffers, context/KV cache, concurrent sessions, runtime and retrieval overhead; adapter training requires further activation/optimizer memory. Measure CPU-only and supported GPU paths before training spend. No training carried out.

## Learning path
- Pretraining from scratch learns general language from huge corpora and is out of scope. Continued pretraining (CPT) is further next-token adaptation on licensed domain prose; it can degrade general capability and is optional only if a controlled ablation proves benefit.
- Supervised fine-tuning (SFT) teaches prompt-to-answer/tool behavior from reviewed examples. LoRA trains small adapter matrices rather than all weights. QLoRA uses a quantized frozen base with adapters to lower memory demand. Retrieval supplies current facts; fine-tuning does not make legal answers current or guarantee deletion of training facts.

## Reproducible development sequence
1. Clone this repo. Use a clean Linux/Python environment (Ubuntu recommended, supported Windows/WSL setup optional). No secrets in Git. Record exact OS, hardware, driver, Python, CUDA and environment version; pin package lock after compatibility test. Install compatible PyTorch per https://pytorch.org/get-started/locally/ then transformers, datasets, accelerate, peft, trl, safetensors; optional bitsandbytes/Unsloth only where supported. Do not use unreviewed remote code. Define disk/cache/work directory outside repo.
2. Benchmark candidate base without RAG first, then same model+RAG with identical held-out cases, finally SFT+RAG. Pin model commit and tokenizer chat template. Start 1–2k token context; measure truncation, time to first token, tokens/sec, p95, max RAM/VRAM and watts. Use official model card guidance for reasoning mode and generation parameters; separate long reasoning from ordinary workflow Q&A. 
3. Review dataset manifest and rights. Prepare grouped train/validation/test split before Augmentation; split by source family, template, employer/fictional scenario group, date to avoid leakage. Store approved sanitized JSONL separately, validate each record and hash each snapshot. No real employee, customer, company-specific records or platform secrets in any training data. Use assistant-only loss if supported by chat template, confirm labels with tests. Example (fictional; no statute claim):
```json
{"messages":[{"role":"system","content":"Explain the workflow and ask for missing evidence."},{"role":"user","content":"I have a missing clock-out."},{"role":"assistant","content":"Check the scheduled shift and available punches. Submit a correction for authorized review; a missing punch alone does not establish absence."}]}
```
4. Proposed smoke config: LoRA rank 8–16, alpha 16–32, dropout 0–0.05, learning rate 1e-4, batch size 1, gradient accumulation 8, sequence 1024, seed 42, max 20 steps initially; inspect actual architecture target modules and supported precision. Use TRL SFTTrainer and PEFT LoraConfig pinned versions, validated messages dataset. On supported GPU only consider 4-bit QLoRA (NF4) and gradient checkpointing. Record effective batch size, precision, peak VRAM, checkpoint and eval results. No training command in this scaffold is represented as tested. For production plan implement config-driven train/eval/export CLI with smoke CI, approve one epoch then tune by held-out scores; stop on OOM, NaN, privacy or quality failures; retain baseline.
5. Export adapter first with tokenizer/config and base revision metadata. Optional merge in sufficiently precise supported runtime with weight diff and license review; do not blindly merge quantized weights. Use reviewed llama.cpp conversion to GGUF and quantization after verifying output equality within measured tolerance. Evaluate each artifact separately. Never publish checkpoint or upload datasets automatically.

## Practical local inference smoke
Use a pinned llama.cpp release matching your platform (official build guide). Download a pinned compatible GGUF candidate from an approved model repo, verify SHA256 and license. Example, replace paths and use installed executable:
```sh
llama-cli -m /approved/models/candidate.gguf -ngl 0 -c 2048 -n 128 -p "Explain how to request an attendance correction without making an unauthorized payroll change."
llama-server -m /approved/models/candidate.gguf -ngl 0 -c 2048 --host 127.0.0.1 --port 8080
```
Use local authenticated gateway in production, never expose raw server or training worker. Compare CPU baseline against supported GPU offload with same quantized model and context. Quantized inference is not equivalent to training.

| Hardware | Role and limitation |
|---|---|
| 6–8 modern CPU cores + 32 GB dual-channel RAM | Recommended baseline for small GGUF inference, dataset processing and evaluation; not a guarantee of speed or training suitability. |
| Integrated GPU | Only benefits supported Vulkan/ROCm/OpenVINO/other backend after measured compatibility; shares system RAM. Benchmark versus CPU-only. |
| NVIDIA Pascal | Check tool-specific compute capability; Unsloth's published NVIDIA minimum is 7.0, so Pascal 6.1 cannot be assumed compatible. Older rendering/encoding functionality is separate. |
| Modern supported NVIDIA GPU, 8–16 GB+ VRAM | Candidate for small QLoRA smoke; capacity depends on architecture, sequence/batch/precision, optimizer and runtime; measure before purchase. |
| Shared or rented GPU | For larger training experiments only after dataset approval, isolated storage and cost/run limit; no tenant data uploads. |

## References
[Qwen3-0.6B](https://huggingface.co/Qwen/Qwen3-0.6B), [Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B), [Qwen3-4B](https://huggingface.co/Qwen/Qwen3-4B), [TRL SFTTrainer](https://huggingface.co/docs/trl/en/sft_trainer), [PEFT](https://huggingface.co/docs/peft/), [Unsloth requirements](https://unsloth.ai/docs/get-started/fine-tuning-for-beginners/unsloth-requirements), [llama.cpp build guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md). Verify at setup time, pin exact versions and revisions. Alternate backends require their own smoke tests.