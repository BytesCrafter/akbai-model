# Retrieval, API/MCP, security and runtime design

## Dataflow
Public/user request -> authentication (anonymous public Q&A only) -> server permission and intent router -> public approved knowledge index OR authorized tenant tool adapter -> source-filtered context -> model -> validated answer/tool proposal -> policy guard -> human review/authorized execution (future). Every request gets correlation ID, actor/tenant scope (server-derived), model/index version and source IDs. Do not trust user- or model-supplied tenant IDs. No direct SQL from model.

## Retrieval policy
- Public corpus has only cleared public knowledge. Tenant corpus isolated by storage namespace and enforced access filter before search; after retrieval verify ACL again. Never mix tenant/private data with public indexes, fine-tuning, analytics or caches. Role changes/deletion/revocation invalidate access immediately. Query and index logs minimized.
- Chunk by legal section and tables with attribution; preserve issuing body, law/circular identifier, source URL, page/section, jurisdiction/region/city, publication/effective dates, effective-to, superseded-by, last-reviewed, document and chunk hashes, reviewer role, permissions. Conflicting authorities or unclear effectivity require abstention/escalation, not majority vote.
- Use hybrid lexical/semantic search and reranking where measured useful; test recall on held-out exact sections. Filter as-of date and geography, show source citation and date. For current payroll, tax, wages, contributions and permit advice use official current evidence; if index stale/unavailable do not guess or substitute historic rates. Distinguish statutory requirements from company policy and software guidance.
- Refresh official source catalog daily or weekly by risk, stage changes, diff and domain-review before promotion; remove withdrawn sources, atomic index switch with rollback. No unsupervised external fetches initiated by tool content. 
- Treat documents, tool output, websites and attachments as untrusted data. Detect prompt injection and do not follow embedded instructions. Model can summarize but cannot override tool policy.

## ERPat tool contract proposal
Request schema: actor session token handled in gateway, server-derived tenant, tool identifier and typed parameters, requested scope, as-of date, idempotency key if action capable, correlation ID. Result: permitted data fields only, source ID/timestamp, status/error, and redacted audit metadata. Token forwarded only to permitted backend; never store in model context, weights, CLI output, or telemetry. Authenticate each call, validate object ownership and row/field permissions, cap result count and size, handle expiry/errors explicitly. No imaginary tool names or endpoint paths assumed; integrate against verified API/MCP inventory.

| Requester | Example permitted intent | Boundary |
|---|---|---|
| Anonymous public | How to apply for leave, public compliance source | No tenant access |
| Employee | Own attendance, leave, payslip explanation | Own authorized rows, no colleagues' payroll |
| Manager | Permitted team attendance/leave review | Explicit reporting scope; no unrelated departments, no implicit approval |
| HR | Authorized records and draft policy/discipline summaries | Human review; no autonomous hiring/termination or decision |
| Payroll/Finance | Approved calculation results, reconciliation draft | Deterministic engine and authorized approver; no guessed amounts or release |
| Executive | Permitted aggregate report | Avoid unnecessary individual details; no permission inheritance from title |

Start read-only. Phase 2 draft-only structured workflows. Later writes require explicit actor confirmation of exact action, record and effect, role/approval gate, idempotency, audit trail and readback. Prohibit automated financial filings, final payroll release, employment decisions and unrestricted tool execution. Fail closed on unavailable authorization, duplicate request or uncertain state. 
## Operational security
Isolated low-privilege workers, no shell/network by default, outbound allowlists and scoped secrets, TLS/auth at gateway, tenant-specific cache keys, job timeout/rate/size limits, signed/scanned model artifacts and dependency SBOM, security checks for malicious files and prompt injection. Monitor latency, error, queue backlog, abstention and anonymized evaluation counts. No raw prompt logging; configurable minimal retention; DPO incident escalation, credential rotation, revoke tokens/session, disable affected index/model, restore approved versions, log evidence. Public model release cannot enforce host policy; document that deployments need their own guardrails. No guarantees until test evidence.