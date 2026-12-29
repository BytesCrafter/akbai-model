# Source catalog and discovery references

**Discovery list, not an approved corpus.** Each exact document must be pinned, rights-reviewed and validated for applicable dates before ingestion. No blanket authority, license, or compliance claim. Research links reviewed at scaffold preparation; review exact version at implementation.

| Topic | Primary discovery source | Review requirement |
|---|---|---|
| Labor, statutory monetary benefits and regional wages | [DOLE](https://www.dole.gov.ph/), [NWPC handbook](https://nwpc.dole.gov.ph/bwc-handbook-workers-statutory-monetary-benefits/) | Labor law, regional wage orders, industry/worker eligibility and date, holidays; no hardcoded current rates |
| BIR tax and invoicing | [Revenue issuances](https://www.bir.gov.ph/revenue-issuances-details) | Correct RR/RMC/order, period, taxpayer type, supersession; accountant review |
| Business registration and trade | [DTI e-commerce FAQ](https://ecommerce.dti.gov.ph/faqs/), [DTI BNRS](https://bnrs.dti.gov.ph/) | Business name vs legal entity and permit; clarify process, never imply DTI endorsement |
| Corporations | [SEC eSPARC](https://www.sec.gov.ph/esparc/), [SEC](https://www.sec.gov.ph/) | Entity type, memoranda, filing requirements, current rules |
| SSS | [Employer guidance](https://www.sss.gov.ph/employer-er/) | Employer type, contribution version and effective month |
| PhilHealth | [Employer payment/reporting](https://www.philhealth.gov.ph/partners/employers/pay_procedures.php) | Current circular, eligibility and effective dates |
| HDMF / Pag-IBIG | [Philippine Business Hub](https://business.gov.ph/faqs), [Pag-IBIG Fund](https://www.pagibigfund.gov.ph/) | Check official employer circular, effective contribution and coverage before ingestion |
| LGU / permits | [Philippine Business Hub](https://business.gov.ph/), [BOI](https://www.boi.gov.ph/) | Confirm specific LGU/BPLO official ordinance and local effective date; no extrapolation nationwide |
| Privacy | [NPC Data Privacy Act](https://privacy.gov.ph/Data-Privacy-Act/), [IRR](https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-%202012/) | DPO/legal review; processing and redistribution rights independent |
| ERP workflow | [ERPat public site](https://erpat.app/) | Use only approved public help/versioned release documentation; private code, tenant policies/records and support chats excluded from public corpus/weights |
| Open model/data discovery | [HF datasets](https://huggingface.co/datasets), [Qwen candidate](https://huggingface.co/Qwen/Qwen3-1.7B) | Verify original source, model/data licenses and immutable revision; no dataset assumed approved |
| Adaptation/inference | [TRL](https://huggingface.co/docs/trl/en/sft_trainer), [PEFT](https://huggingface.co/docs/peft/), [Unsloth requirements](https://unsloth.ai/docs/get-started/fine-tuning-for-beginners/unsloth-requirements), [llama.cpp](https://github.com/ggml-org/llama.cpp) | Pin dependency revision, license and supported backend; test before claims |

Create one reviewed manifest record per exact document or data snapshot rather than treating an entire portal as licensed. A source page may link third-party material whose rights differ. Sources used for historical comparison must be labeled historical; verify current official text and effective date with reviewer before advice. Never scrape or mirror personal data.