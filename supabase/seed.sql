-- ============================================================
-- Seed data — Mayank Hete Portfolio
-- ============================================================

-- Publications
insert into publications (title, venue, authors, abstract, published_date, bibtex) values
(
  'Adaptive PQC Key-Encapsulation for High-Reliability Multipath QUIC Telemetry',
  'SCI 2026 — 8th International Conference on Smart Computing and Informatics, Swinburne University, Hanoi, Vietnam',
  'Mayank Rajesh Hete et al.',
  'Designed a quantum-resistant communication framework using NIST Level-3 PQC primitives (lattice-based KEM) and multipath QUIC transport protocol for mission-critical and contested networks. Formulated multipath scheduling as a constrained optimization problem to minimize end-to-end latency and packet loss under adversarial network conditions.',
  '2026-04-28',
  '@inproceedings{hete2026pqcquic,
  title={Adaptive PQC Key-Encapsulation for High-Reliability Multipath QUIC Telemetry},
  author={Hete, Mayank Rajesh and others},
  booktitle={8th International Conference on Smart Computing and Informatics (SCI 2026)},
  year={2026},
  organization={Swinburne University, Hanoi, Vietnam}
}'
),
(
  'LLM-Based Courtroom Simulation for Exploring Indian Civil Law Cases',
  'SCI 2026 — 8th International Conference on Smart Computing and Informatics, Swinburne University, Hanoi, Vietnam',
  'Mayank Rajesh Hete et al.',
  'Built a multi-agent LLM platform processing unstructured Indian civil law corpora; applied NLP pipelines for role classification, argument extraction, and procedural simulation — reducing manual legal review time by 75%.',
  '2026-04-28',
  '@inproceedings{hete2026courtroom,
  title={LLM-Based Courtroom Simulation for Exploring Indian Civil Law Cases},
  author={Hete, Mayank Rajesh and others},
  booktitle={8th International Conference on Smart Computing and Informatics (SCI 2026)},
  year={2026},
  organization={Swinburne University, Hanoi, Vietnam}
}'
),
(
  'GANs in Urban Digital Twins: Systematic Review and Architecture for Policy Simulation',
  'SCI 2026 — 8th International Conference on Smart Computing and Informatics, Swinburne University, Hanoi, Vietnam',
  'Mayank Rajesh Hete et al.',
  'Conducted a systematic literature review synthesizing 40+ papers across six urban AI domains; proposed a GAN-based simulation architecture for data-constrained developing cities.',
  '2026-04-28',
  '@inproceedings{hete2026gans,
  title={GANs in Urban Digital Twins: Systematic Review and Architecture for Policy Simulation},
  author={Hete, Mayank Rajesh and others},
  booktitle={8th International Conference on Smart Computing and Informatics (SCI 2026)},
  year={2026},
  organization={Swinburne University, Hanoi, Vietnam}
}'
);

-- Experience
insert into experience (organization, role, location, start_date, end_date, description_md, display_order) values
(
  'RatibPal',
  'Software Engineering Intern (Customer Solutions Developer)',
  'Pune, India',
  '2025-06-01',
  '2025-12-31',
  '- Translated customer requirements into automated technical workflows; engineered RESTful API integrations and an SQLite offline-first architecture for robust customer-facing experiences.
- Built real-time monitoring dashboards on AWS (CloudWatch, EC2) tracking service health, API latency, and error rates; collaborated cross-functionally with design, engineering, and product teams.
- Improved system observability and reduced manual incident triage time through automated alerting pipelines and structured logging across cloud-hosted microservices.',
  0
);

-- Projects
insert into projects (slug, title, tagline, body_md, tech_stack, tags, featured, display_order) values
(
  'pizda',
  'PIZDA',
  'Policy Intelligence for Zero-Trust Decision Automation',
  '## Overview

PIZDA is an AI governance control plane that intercepts every LLM request to enforce EU AI Act, GDPR, and data sovereignty policies in real-time. It sits between applications and LLM providers as a transparent policy enforcement layer.

## Problem

As LLM adoption accelerates, organizations face growing regulatory pressure from the EU AI Act and GDPR. Existing solutions either block LLM use entirely or rely on post-hoc auditing — neither is suitable for production agentic systems.

## Approach

PIZDA implements a zero-trust model: every LLM request is intercepted, evaluated against OPA/Rego policy rules, and classified using an XGBoost model trained on regulatory violation patterns. SHAP values provide explainability for every policy decision.

## Technical Architecture

- **Policy Engine**: OPA/Rego for declarative policy rules (EU AI Act, GDPR, data sovereignty)
- **ML Classifier**: XGBoost + SHAP for risk scoring and explanation
- **Proxy Layer**: Go-based reverse proxy with sub-10ms overhead
- **Dashboard**: Next.js admin console for policy management and audit trails
- **Storage**: Postgres (audit logs) + Redis (rate limiting, caching)
- **Deployment**: Docker Compose, production-ready

## Outcomes

- Real-time policy enforcement with <10ms added latency
- Full audit trail for regulatory compliance
- Explainable risk scores for every LLM interaction
- Support for 15+ policy rules covering EU AI Act requirements',
  ARRAY['Go', 'Python', 'PostgreSQL', 'Redis', 'OPA/Rego', 'XGBoost', 'SHAP', 'Next.js', 'Docker'],
  ARRAY['Agentic AI', 'ML Governance', 'EU AI Act'],
  true,
  0
),
(
  'pqc-tls-authentication',
  'PQC-TLS Authentication System',
  'Post-Quantum Secure API Layer replacing RSA-JWT',
  '## Overview

A complete post-quantum authentication stack that replaces RSA-JWT with CRYSTALS-Dilithium (NIST Level-3) digital signatures, integrated into a containerized FastAPI + PostgreSQL + Redis backend.

## Problem

RSA and ECDSA digital signatures are vulnerable to Shor''s algorithm on quantum computers. Organizations need to migrate authentication infrastructure to NIST-standardized PQC algorithms before quantum computers become practical.

## Approach

Implemented CRYSTALS-Dilithium signature scheme via liboqs-python as a drop-in replacement for JWT-based authentication. Built comprehensive benchmarking infrastructure to compare PQC vs classical signature schemes under load.

## Technical Architecture

- **Auth**: CRYSTALS-Dilithium (NIST Level-3) via liboqs-python
- **Backend**: FastAPI + PostgreSQL + Redis (Docker Compose)
- **Key Management**: PQC key generation, secure storage, automated rotation
- **Dashboard**: React + WebSocket for live authentication event feed
- **RBAC**: Per-identity risk scoring and policy editor

## Outcomes

- Benchmarked Dilithium vs RSA-2048 and ECDSA across 10,000 concurrent requests
- Demonstrated NIST Level-3 security with acceptable performance overhead
- End-to-end demo-ready system delivered in 2-week cycle',
  ARRAY['Python', 'FastAPI', 'CRYSTALS-Dilithium', 'liboqs', 'PostgreSQL', 'Redis', 'Docker', 'React', 'WebSocket', 'Groq API'],
  ARRAY['PQC', 'Security'],
  true,
  1
),
(
  'nyayaai',
  'NyayaAI',
  'Hierarchical Multi-Agent Legal Intelligence Platform',
  '## Overview

A 16-agent hierarchical pipeline that automates structured extraction of legal issues, arguments, and precedents from 50–200 page Indian court judgments into structured JSON.

## Problem

Indian court judgments are lengthy, unstructured legal documents. Manual extraction of key legal issues, arguments, and precedents is time-consuming and error-prone. Existing NLP tools lack domain-specific legal reasoning.

## Approach

Built a hierarchical multi-agent system where specialized agents handle different aspects of legal document analysis. Model Context Protocol (MCP) enables real-time inter-agent communication without database intermediaries.

## Agent Architecture

- **Extraction Layer**: Document parser, issue identifier, argument extractor, precedent finder
- **Intelligence Layer**: Judge profiler, counter-argument predictor, outcome predictor
- **Validation Layer**: Source-span verification, cross-reference validator, consistency checker
- **Orchestration**: GenW.AI Agent Builder with MCP for stateless real-time communication

## Outcomes

- 85%+ structured output accuracy on test judgments
- Significant latency reduction vs database-intermediary approaches
- Handles 50–200 page judgments end-to-end',
  ARRAY['Python', 'GenW.AI', 'Agent Builder', 'MCP', 'Multi-Agent Orchestration', 'NLP'],
  ARRAY['Agentic AI', 'Legal AI'],
  true,
  2
),
(
  'finveritas',
  'Finveritas',
  'Explainable AI Financial Statement Analysis Platform',
  '## Overview

A constraint-aware, offline-first multi-agent financial analysis platform aligned with Basel III Pillar-2 principles for explainable internal credit risk assessment.

## Problem

Financial institutions need explainable AI for credit risk assessment under Basel III Pillar-2. Black-box LLM outputs are unsuitable for regulatory environments requiring auditability.

## Approach

Designed specialized financial analysis agents (Revenue Stability, Liquidity Monitoring, Balance Sheet Risk) with deterministic output pipelines and cross-reference validation. Eliminated black-box reasoning in favor of auditable chains.

## Technical Architecture

- **Agents**: Revenue Stability, Liquidity Monitoring, Balance Sheet Risk, Cross-Reference Validator
- **RAG**: ChromaDB vector store with Bloomberg PDF parsing
- **Reasoning**: Deterministic, auditable reasoning chains (LangChain)
- **UI**: Bloomberg-style terminal dashboard in Streamlit

## Outcomes

- Regulatory alignment with Basel III Pillar-2 requirements
- Fully explainable, auditable AI decisions for credit risk assessment
- Interactive drill-down financial investigation dashboard',
  ARRAY['Python', 'LangChain', 'LLM Agents', 'RAG', 'ChromaDB', 'Streamlit', 'Bloomberg PDF', 'Basel III'],
  ARRAY['ML Governance', 'BFSI'],
  false,
  3
);

-- Sample news item (SCI 2026 conference)
insert into news (slug, title, category, body_md, tags, published, published_at) values
(
  'sci-2026-three-papers-accepted-swinburne-vietnam',
  'Three SCI-Indexed Papers Accepted at SCI 2026 — Presented in Hanoi, Vietnam',
  'academic',
  '## Three Papers at SCI 2026

Thrilled to share that all three of my submitted papers were accepted at the **8th International Conference on Smart Computing and Informatics (SCI 2026)**, hosted by Swinburne University at their Hanoi, Vietnam campus. The conference ran April 28–29, 2026.

### Papers Presented

1. **Adaptive PQC Key-Encapsulation for High-Reliability Multipath QUIC Telemetry** — A quantum-resistant communication framework using NIST Level-3 lattice-based KEM over multipath QUIC. We formulated multipath scheduling as a constrained optimization problem, achieving reliable quantum-resistant telemetry over adversarial networks.

2. **LLM-Based Courtroom Simulation for Exploring Indian Civil Law Cases** — A multi-agent LLM platform for Indian civil law. NLP pipelines handle role classification, argument extraction, and procedural simulation — reducing manual legal review time by 75%.

3. **GANs in Urban Digital Twins: Systematic Review and Architecture for Policy Simulation** — A systematic review of 40+ papers across six urban AI domains, plus a proposed GAN architecture for data-constrained developing cities.

It was an incredible experience presenting to an international audience of researchers. Received the **Certificate of Appreciation** from Swinburne University for all three presentations.',
  ARRAY['pqc', 'llm', 'gans', 'multi-agent', 'vietnam', 'sci2026'],
  true,
  '2026-04-29 10:00:00+00'
),
(
  'pbl2-first-rank-cs-department',
  '1st Rank — PBL-2, CS Department, SIT Pune (Industry Experts Jury)',
  'professional',
  '## Group 61 Wins 1st in CS Department PBL-2

Our group — **Group 61** — secured **1st Rank** in PBL-2 (Project-Based Learning, Phase 2) across the entire Computer Science department at Symbiosis Institute of Technology, Pune.

The decision was made by an independent jury of **industry experts** — not faculty — which makes this result especially meaningful.

### Team

- Anshul Ravindra Mandekar
- Avi S Gupta
- Aman Vats
- **Mayank Rajesh Hete**

Grateful to the team for an incredible collaboration. Building together across months of iteration and refinement to earn this recognition from industry professionals is deeply satisfying.',
  ARRAY['achievement', 'sit-pune', 'pbl', 'team'],
  true,
  '2026-05-07 10:00:00+00'
);
