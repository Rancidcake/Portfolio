import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'

const SUPABASE_URL    = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_KEY    = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

async function fetchTable(table: string, query = '') {
  if (!SUPABASE_URL || !SUPABASE_KEY) return []
  const url = `${SUPABASE_URL}/rest/v1/${table}?${query}`
  const res = await fetch(url, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  })
  if (!res.ok) return []
  return res.json()
}

async function build() {
  const STATIC_CONTEXT = `# MAYANK HETE — Portfolio Context

## Bio
Mayank Hete is a final-year B.Tech Computer Science student at Symbiosis Institute of Technology, Pune (CGPA: 7.89/10). He specializes in Agentic AI, Post-Quantum Cryptography (PQC), and ML governance. He has published 3 SCI-indexed papers at SCI 2026 (Swinburne University, Hanoi, Vietnam, April 28-29 2026).

## Contact
- Email: mayankrajeshhete@gmail.com
- Phone: +91 96575 88763
- LinkedIn: linkedin.com/in/mayankhete
- GitHub: github.com/Rancidcake
- Location: Pune, India

## Education
B.Tech Computer Science & Engineering, Symbiosis Institute of Technology, Pune
Expected April 2027 | CGPA: 7.89/10
Coursework: Cryptography, Network Security, Data Analytics, DBMS, Systems Programming

## Skills
- Programming: Python, C, C++, Java, JavaScript, TypeScript, SQL, Go, Shell Scripting
- AI/ML: LLMs, Agentic AI, RAG, NLP, Prompt Engineering, Fine-tuning, Hugging Face
- AI Frameworks: LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen, MCP, Agent Builder
- Vector DBs: FAISS, ChromaDB, Pinecone
- PQC: CRYSTALS-Kyber, CRYSTALS-Dilithium, Lattice KEM, liboqs, QUIC, mTLS, NIST PQC
- Cloud/Infra: Docker, AWS (EC2, CloudWatch), GCP, Redis, PostgreSQL, FastAPI, Firebase
- Domain: Basel III Pillar-2, EU AI Act, Indian Legal Systems, Telecom Security

## Experience
### RatibPal — Software Engineering Intern (Customer Solutions Developer)
June 2025 – December 2025, Pune, India
- Engineered RESTful API integrations and SQLite offline-first architecture
- Built real-time AWS monitoring dashboards (CloudWatch, EC2)
- Reduced manual incident triage time through automated alerting pipelines

## Publications (All SCI 2026, Swinburne University, Vietnam, April 2026)
1. Adaptive PQC Key-Encapsulation for High-Reliability Multipath QUIC Telemetry
   - Quantum-resistant comms with NIST Level-3 lattice KEM over multipath QUIC
   - Multipath scheduling as constrained optimization
2. LLM-Based Courtroom Simulation for Exploring Indian Civil Law Cases
   - Multi-agent LLM platform for Indian civil law
   - Reduced manual legal review time by 75%
3. GANs in Urban Digital Twins: Systematic Review and Architecture for Policy Simulation
   - 40+ paper systematic review
   - GAN architecture for data-constrained cities

## Key Projects
### PIZDA (Policy Intelligence for Zero-Trust Decision Automation)
- Stack: Go, Python, PostgreSQL, Redis, OPA/Rego, XGBoost, SHAP, Next.js, Docker
- AI governance control plane intercepting LLM requests for EU AI Act / GDPR compliance
- <10ms latency overhead with explainable risk scoring

### PQC-TLS Authentication System
- Stack: Python, FastAPI, CRYSTALS-Dilithium, liboqs, PostgreSQL, Redis, Docker, React
- Replaces RSA-JWT with NIST Level-3 PQC digital signatures
- Benchmarked across 10,000 concurrent requests

### NyayaAI (Hierarchical Multi-Agent Legal Intelligence)
- Stack: Python, GenW.AI, MCP, Multi-Agent Orchestration
- 16-agent pipeline for Indian court judgment analysis
- 85%+ structured output accuracy

### Finveritas (Explainable AI Financial Analysis)
- Stack: Python, LangChain, RAG, ChromaDB, Streamlit
- Multi-agent financial analytics aligned to Basel III Pillar-2
- Deterministic, auditable reasoning chains

## Achievements
- 1st Rank PBL-2, CS Department, SIT Pune (judged by industry experts) — 2025
- Top 10 Finalist, TrackShift Hackathon, Plaksha University — 2025
- Organizing Committee, ProTech 2026 (700+ participants, 300+ teams, RBAC judging system)
- Cybersecurity Coordinator, ACM SITP Chapter — 2025
- Design & Media Coordinator, GDSC SIT Pune (500+ members) — 2024-2025
- Top 5, Microsoft Copilot Challenge, SIT Pune — 2024

## Certifications
- LangChain Academy: Introduction to LangChain (2026)
- Full Stack Generative & Agentic AI — Udemy 32.5 hrs (2026)
- Cloud Computing Fundamentals — IBM SkillsBuild (2026)
`

  let dynamicContext = ''

  try {
    const [projects, pubs, news] = await Promise.all([
      fetchTable('projects', 'order=display_order'),
      fetchTable('publications', 'order=published_date.desc'),
      fetchTable('news', 'published=eq.true&order=published_at.desc&limit=10'),
    ])

    if (Array.isArray(news) && news.length > 0) {
      dynamicContext += '\n## Recent News\n'
      for (const n of news) {
        dynamicContext += `- [${n.published_at?.slice(0,10)}] ${n.title} (${n.category})\n`
      }
    }
  } catch {
    // If Supabase not configured, use static context only
  }

  const context = STATIC_CONTEXT + dynamicContext
  mkdirSync(join(process.cwd(), 'data'), { recursive: true })
  writeFileSync(join(process.cwd(), 'data', 'context.md'), context)
  console.log('✓ Built data/context.md')
}

build().catch(console.error)
