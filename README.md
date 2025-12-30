<div align="center">

# ⚡ BIAN Nexus
### Intelligent Banking Architecture & API Modernization Platform

[![BIAN 14.0](https://img.shields.io/badge/BIAN-14.0%20%C2%B7%20December%202025-06b6d4?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMnM0LjQ4IDEwIDEwIDEwIDEwLTQuNDggMTAtMTBTMTcuNTIgMiAxMiAyem0tMiAxNWwtNS01IDEuNDEtMS40MUwxMCAxNC4xN2w3LjU5LTcuNTlMMTkgOGwtOSA5eiIvPjwvc3ZnPg==)](https://bian.org)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite)](https://vitejs.dev)
[![ISO 20022](https://img.shields.io/badge/ISO-20022%20Certified-16a34a?style=for-the-badge)](https://www.iso20022.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> **BIAN Nexus is an AI-assisted enterprise banking architecture platform for discovering, mapping, analyzing, validating and modernizing banking APIs against BIAN Service Domain standards.**

---

```
                ┌───────────────────────┐
                │ Business Requirements │
                └───────────┬───────────┘
                            ↓
                ┌───────────────────────┐
                │  Capability Discovery │
                └───────────┬───────────┘
                            ↓
                ┌───────────────────────┐
                │ BIAN 14.0 Service     │
                │    Domains (Dec 2025) │
                └───────────┬───────────┘
                            ↓
      ┌─────────────────────┼─────────────────────┐
      ↓                     ↓                     ↓
  API Mapping          Data Mapping          Event Mapping
      ↓                     ↓                     ↓
      └─────────────────────┼─────────────────────┘
                            ↓
                ┌───────────────────────┐
                │ Architecture Analysis │
                └───────────┬───────────┘
                            ↓
                ┌───────────────────────┐
                │  Gap / Risk Detection │
                └───────────┬───────────┘
                            ↓
                ┌───────────────────────┐
                │  Target Architecture  │
                └───────────┬───────────┘
                            ↓
        OpenAPI · AsyncAPI · Mermaid · Java 25 · Terraform
```

</div>

---

## 📖 Table of Contents

- [What is BIAN Nexus?](#-what-is-bian-nexus)
- [The Problem It Solves](#-the-problem-it-solves)
- [Platform Architecture](#-platform-architecture)
- [Core Modules](#-core-modules)
  - [Module 1 — BIAN 14.0 Knowledge Repository](#module-1--bian-140-knowledge-repository)
  - [Module 2 — API Importer & Multi-Signal Mapper](#module-2--api-importer--multi-signal-mapper)
  - [Module 3 — Multi-Dimensional Architecture Graph](#module-3--multi-dimensional-architecture-graph)
  - [Module 4 — Kafka Event Bus Topology](#module-4--kafka-event-bus-topology)
  - [Module 5 — Capability Gap Analyzer](#module-5--capability-gap-analyzer)
  - [Module 6 — ISO 20022 Crosswalk Matrix](#module-6--iso-20022-crosswalk-matrix)
  - [Module 7 — Architecture Rule Validator](#module-7--architecture-rule-validator)
  - [Module 8 — AI Architecture Advisor](#module-8--ai-architecture-advisor)
  - [Module 9 — Target Artifact Exporter](#module-9--target-artifact-exporter)
- [BIAN 14.0 Service Domains Covered](#-bian-140-service-domains-covered)
- [Mapping Algorithm](#-mapping-algorithm-multi-signal-engine)
- [ISO 20022 Coverage](#-iso-20022-message-coverage)
- [Architecture Validation Rules](#-architecture-validation-rules)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Usage Guide](#-usage-guide)
- [Target Backend Architecture](#-target-backend-architecture-java-25--spring-boot-4)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [References & Standards](#-references--standards)

---

## 🏛️ What is BIAN Nexus?

**BIAN Nexus** is not just another API mapper — it is a **large-scale enterprise banking architecture and API intelligence platform**. It takes a bank's existing APIs, services, databases, business capabilities, and requirements, then maps them against the **Banking Industry Architecture Network (BIAN) Service Domain standard (v14.0, December 2025)**, identifies architectural gaps, and generates a complete target architecture with working code artifacts.

> **BIAN** (Banking Industry Architecture Network) is a not-for-profit association providing a semantic banking services landscape framework. BIAN 14.0 (December 2025) emphasises rationalized Service Domains, stronger ISO 20022 integration, and interoperability across REST APIs, AsyncAPI messaging, and modular microservice systems.

### Why Nexus Exists

Traditional banking landscape tools answer:
```
Internal API  →  BIAN API
```

**Nexus answers the full relationship graph:**
```
Which API endpoint?
      ↓
Which business capability?
      ↓
Which BIAN Service Domain (v14.0)?
      ↓
Which Service Operation & Action Type?
      ↓
Which Business Object / Control Record?
      ↓
Which ISO 20022 message?
      ↓
Which Kafka event topic?
      ↓
Which microservice / database / dependency?
      ↓
Which architectural compliance rules are violated?
```

---

## 🚨 The Problem It Solves

Imagine a large bank operating at scale:

| Asset | Count |
|---|---|
| Internal REST APIs | 4,500+ |
| Microservices | 800+ |
| Databases | 120 |
| Kafka Topics | 300 |
| Legacy Systems | 15 |
| Core Banking Systems | 7 |

Nobody has a complete picture of how these assets map to banking business capabilities, BIAN domains, ISO 20022 messages, or how they relate to each other in terms of dependency chains, data ownership, and event flows.

**BIAN Nexus creates that relationship graph.**

---

## 🏗️ Platform Architecture

```
                           ┌───────────────────────────────┐
                           │     React 19 + TypeScript      │
                           │   Architecture Intelligence    │
                           │          Workspace             │
                           └──────────────┬────────────────┘
                                          │
                ┌─────────────────────────┼──────────────────────────┐
                ▼                         ▼                          ▼
       BIAN 14.0 Knowledge        API Importer &           Architecture Graph
       Repository Explorer         BIAN Mapper             (React Flow v12)
                ▼                         ▼                          ▼
       ┌────────────────┐      ┌───────────────────┐      ┌──────────────────┐
       │  8 BIAN Service│      │ Multi-Signal NLP   │      │ Node/Edge Graph   │
       │  Domains       │      │ Mapping Engine     │      │ Topology Browser  │
       │  Dec 2025      │      │ Confidence Scoring │      │                  │
       └────────────────┘      └───────────────────┘      └──────────────────┘
                                          │
              ┌───────────────────────────┼───────────────────────────┐
              ▼                           ▼                           ▼
       Kafka Event Bus          Capability Gap              ISO 20022 Crosswalk
       Topology View             Analyzer                    Matrix
              ▼                           ▼                           ▼
       Architecture               AI Architecture              Artifact
       Rule Validator              Advisor (RAG)               Exporter
```

---

## 🧩 Core Modules

### Module 1 — BIAN 14.0 Knowledge Repository

A fully searchable, inspectable reference of the **BIAN 14.0 December 2025** Service Landscape.

**What it stores:**

| Artifact | Description |
|---|---|
| Service Domains | Top-level banking capability containers |
| Service Operations | Actionable operations (Initiate, Execute, Retrieve, Update, Control, Evaluate, Authorize) |
| Control Records | Central managed entity for each domain |
| Behavior Qualifiers | Sub-operation context qualifiers |
| Business Objects | Core data entities owned by each domain |
| Functional Patterns | Fulfill, Process, Authorize, Register, Evaluate, Agree |
| ISO 20022 Links | Direct crosswalk to ISO pain/pacs/camt messages |
| Domain Relationships | Inter-domain dependency graph |

**Features:**
- Free-text search across domain name, code, and business capability
- Filter by Asset Type (Customer Relationship, Payment & Clearing, Loans & Deposits, Treasury & Risk)
- Full inspector panel with all operations, behavior qualifiers, business objects, and ISO links
- Color-coded Functional Patterns

---

### Module 2 — API Importer & Multi-Signal Mapper

The intelligent heart of BIAN Nexus. Accepts API definitions from multiple formats and maps them to BIAN Service Domains using a transparent multi-signal scoring engine.

**Accepted import formats:**
- OpenAPI 3.x (JSON/YAML)
- Swagger 2.0
- Postman Collection
- AsyncAPI
- Raw JSON endpoint snippets
- CSV endpoint lists

**Mapping Signal Pipeline:**

```
                    API Endpoint
                         │
       ┌─────────────────┼──────────────────┐
       ▼                 ▼                  ▼
    Endpoint          Description        Schema
    Path Analysis     Keyword Match      Field Match
       │                 │                  │
       └─────────────────┼──────────────────┘
                         ▼
               NLP Semantic Analysis
                         │
                         ▼
              Business Object Correlation
                         │
                         ▼
            HTTP Method → Action Type Alignment
            (POST → Initiate/Execute)
            (GET  → Retrieve/Evaluate)
            (PUT  → Update)
            (DEL  → Control)
                         │
                         ▼
             ISO 20022 Terminology Signal
                         │
                         ▼
              Tag & Service Name Context
                         │
                         ▼
              Transparent Match Score (0–100%)
                         │
                         ▼
              Explainable Evidence Reasons
                         │
                         ▼
                Final BIAN Mapping + Warnings
```

**Example mapping output:**

```json
{
  "apiPath": "/api/v1/payments/instant-transfer",
  "apiMethod": "POST",
  "targetBianDomainName": "Payment Order",
  "targetOperationName": "Initiate Payment Order",
  "confidenceScore": 87,
  "evidence": {
    "terminologyMatch": true,
    "schemaMatch": true,
    "behaviorMatch": true,
    "businessObjectMatch": true,
    "matchedKeywords": ["payment", "payment order", "payment instruction"],
    "reasons": [
      "Domain terminology 'Payment Order' matched endpoint path/summary",
      "Payload entity matches BIAN Business Object 'Payment Instruction'",
      "HTTP Method POST aligns with BIAN Action Type 'Initiate' (Initiate Payment Order)"
    ]
  },
  "warnings": [],
  "status": "VERIFIED",
  "iso20022Message": "pain.001.001.11 (Customer Credit Transfer)"
}
```

> ⚠️ The confidence score is **BIAN Nexus's own transparent matching metric** — not an official BIAN score. It exists to help architects understand and calibrate mappings, not to replace human expert review.

---

### Module 3 — Multi-Dimensional Architecture Graph

An interactive **React Flow** powered graph that goes beyond simple API-to-BIAN mapping by building a full **enterprise architecture relationship mesh**.

**Relationship dimensions visualized:**

```
Internal API
     │
     ├── BIAN Service Domain (v14.0)
     │         └── Service Operation
     │
     ├── Microservice
     │         └── Database / Schema
     │
     ├── Kafka Topic (Producer)
     │         └── Consumer Microservices
     │
     ├── ISO 20022 Message
     │
     ├── Legacy System Integration
     │
     └── Security Policy (OAuth2 / mTLS / API Key)
```

**Graph views available:**
- **API → BIAN Domain** — primary mapping topology
- **Service → Service** — synchronous REST dependency chain
- **BIAN Domain → Kafka** — event-driven architecture links
- **Domain Isolation** — per-BIAN domain cluster view

**Graph node types:**

| Node Type | Color | Content |
|---|---|---|
| API Endpoint | Indigo | Method, path, service name |
| BIAN Service Domain | Cyan | Domain code, name, pattern |
| Kafka Topic | Amber | Topic name, schema type, partitions |
| Database | Emerald | Technology, owner domain |
| Legacy System | Rose | System name, integration type |

---

### Module 4 — Kafka Event Bus Topology

A dedicated **AsyncAPI-aware** Kafka event architecture browser that maps event topics to BIAN Service Domain producers and downstream consumer microservices.

**For each Kafka topic, Nexus shows:**

| Field | Description |
|---|---|
| Topic Name | Kafka topic identifier |
| BIAN Domain | Owning BIAN Service Domain |
| Producer Service | Originating microservice |
| Consumer Services | All downstream subscribers |
| Schema Type | Avro / JSON Schema / Protobuf |
| Partition Count | Topic partition configuration |
| TLS Encryption | Wire encryption status |
| PII Flag | Whether topic carries customer PII |

**Pre-configured Kafka topics in the demo:**

| Topic | Producer | Schema | PII | Encrypted |
|---|---|---|---|---|
| `payment.order.initiated.v1` | payment-service | Avro | ✅ | ✅ |
| `account.ledger.posted.v1` | account-service | Avro | ❌ | ✅ |
| `customer.profile.updated.raw` | customer-service | JSON Schema | ✅ | ❌ ⚠️ |

> ⚠️ The `customer.profile.updated.raw` topic intentionally demonstrates a **PII-on-unencrypted-Kafka violation** to trigger the Architecture Rule Validator (`ARCH-SEC-01`).

---

### Module 5 — Capability Gap Analyzer

Nexus computes a **BIAN Service Domain coverage matrix** from your mapped APIs and generates risk-rated gap findings for every unmapped or partially-covered domain.

**Coverage classification:**

| Status | Meaning |
|---|---|
| `MAPPED` | ≥ 2 API endpoints successfully mapped |
| `PARTIAL` | 1 API endpoint mapped; remaining operations uncovered |
| `UNMAPPED` | No internal API covers this BIAN domain |

**Risk levels:**

| Risk | Trigger |
|---|---|
| `HIGH` | Domain is unmapped AND is Financial Crime / Compliance critical |
| `MEDIUM` | Domain is partially mapped |
| `LOW` | Domain mapped but missing operations |
| `NONE` | Domain fully covered with verified mappings |

**Example Gap Report:**

```
BIAN Coverage Analysis (BIAN 14.0 · Dec 2025)
─────────────────────────────────────────────
Verified Mapped:     2  domains  ████████░░░░░░  25%
Partially Mapped:    2  domains  ████░░░░░░░░░░  25%
Unmapped Gaps:       4  domains  ████████░░░░░░  50%

CRITICAL GAPS:
  ✗ Fraud Evaluation (FM-04)        — HIGH RISK
  ✗ Regulatory Reporting (RR-06)    — HIGH RISK
  ✗ Customer Agreement (CA-07)      — MEDIUM RISK
  ✗ Credit Facility (CF-08)         — MEDIUM RISK
```

---

### Module 6 — ISO 20022 Crosswalk Matrix

Nexus provides an explicit **ISO 20022 → BIAN Service Operation crosswalk** that maps international banking message standards directly to BIAN domain operations and their key XML XPath fields.

**Covered ISO 20022 messages:**

| Message ID | Name | BIAN Domain | BIAN Operation |
|---|---|---|---|
| `pain.001.001.11` | Customer Credit Transfer Initiation | Payment Order | Initiate Payment Order |
| `pacs.008.001.10` | FI to FI Customer Credit Transfer | Financial Gateway | Transmit Outbound Clearing Message |
| `pacs.002.001.12` | Payment Status Report | Payment Order | Retrieve Payment Order Status |
| `camt.053.001.10` | Bank to Customer Account Statement | Current Account | Execute Account Postings |
| `camt.052.001.10` | Bank to Customer Account Report | Current Account | Retrieve Account Balance |

**ISO Business Areas covered:**
- `pain` — Payments Initiation
- `pacs` — Payments Clearing & Settlement
- `camt` — Cash Management
- `auth` — Authorities & Reporting

> BIAN 14.0 (December 2025) significantly expanded ISO 20022 interoperability links. The crosswalk in Nexus directly reflects those new standardization bridges.

---

### Module 7 — Architecture Rule Validator

A **static compliance engine** that evaluates your loaded API catalog, Kafka topics, and mapping results against a set of enterprise architecture policy rules.

**Rule catalog:**

| Rule Code | Severity | Category | Description |
|---|---|---|---|
| `ARCH-BIAN-01` | 🔴 CRITICAL | BIAN Alignment | Every business API must be mapped to a BIAN Service Domain |
| `ARCH-SEC-01` | 🔴 CRITICAL | Security | Kafka topics with PII must enforce TLS wire encryption |
| `ARCH-DATA-01` | 🔴 CRITICAL | Data Ownership | Microservices must not directly access databases owned by another domain |
| `ARCH-DEP-01` | 🟡 WARNING | Dependency | Synchronous REST chains exceeding 2 hops must convert to async events |
| `ARCH-SEC-02` | 🟡 WARNING | Security | APIs with security policy `None` violate Zero Trust requirements |

**Example violation findings detected in demo data:**

```
✗ ARCH-DATA-01 [CRITICAL]
  Legacy account-posting-service performs raw database writes
  bypassing the Current Account domain API boundary.
  
  Remediation: Refactor direct DB writes to emit BIAN
  AccountPostingExecuted domain events over Kafka.

⚠ ARCH-SEC-01 [CRITICAL]
  Kafka topic "customer.profile.updated.raw" carries
  unencrypted PII customer payload.
  
  Remediation: Enable Kafka SSL/TLS wire encryption and
  configure field-level payload hashing.

⚠ ARCH-DEP-01 [WARNING]
  Synchronous chain payment-service → risk-fraud-service
  → swift-gateway exceeds 2 REST hops.
  
  Remediation: Convert fraud evaluation to async Kafka stream
  consumer on payment.order.initiated.v1.
```

---

### Module 8 — AI Architecture Advisor

A natural language **RAG (Retrieval Augmented Generation)** powered advisor that generates complete target architecture blueprints from a banking requirement description.

**How it works:**

```
User Input
  "We need a real-time international payment platform."
                    │
                    ▼
          AI Gateway / RAG Engine
                    │
          Retrieves BIAN 14.0 Knowledge:
          - Service Domain candidates
          - Service Operations required
          - Business Objects needed
          - ISO 20022 message linkage
          - Kafka event topology
          - Security controls
                    │
                    ▼
          Structured JSON Output (not prose)
                    │
                    ▼
          Platform validates & renders:
          - Required BIAN Domains
          - Target API endpoints
          - Kafka event topics
          - ISO 20022 messages
          - Security blueprint
          - Step-by-step roadmap
```

**Example blueprint generated:**

```
Requirement: "Real-time international instant payments"

Required BIAN 14.0 Domains:
  • Payment Order (PO-01)
  • Current Account (CA-02)
  • Fraud Evaluation (FM-04)
  • Financial Gateway (FG-05)

Target APIs:
  POST /api/v1/payments/international-instant → Payment Order
  GET  /api/v1/accounts/{id}/balance         → Current Account
  POST /api/v1/fraud/screen                  → Fraud Evaluation
  POST /api/v1/clearing/swift/pacs008        → Financial Gateway

Kafka Event Topics:
  payment.order.initiated.v1   (Avro, Encrypted)
  fraud.assessment.completed.v1 (Avro, Encrypted)
  swift.clearing.dispatched.v1  (Avro, Encrypted)

ISO 20022:
  pain.001.001.11 → pacs.008.001.10 → camt.054.001.10

Implementation Steps:
  1. Deploy Payment Order microservice with idempotent POST.
  2. Publish payment.order.initiated.v1 event on submission.
  3. Fraud service subscribes async for ML risk evaluation.
  4. On approved score, dispatch pacs.008 over Financial Gateway.
```

> ⚠️ All AI-generated output is treated as **draft scaffolding requiring human architect review**. The platform explicitly labels artifacts as drafts and does not auto-deploy.

---

### Module 9 — Target Artifact Exporter

Generates downloadable, production-ready draft artifacts from the live mapping session.

**Artifact types:**

| Format | Description |
|---|---|
| **OpenAPI 3.0 JSON** | Full API specification with all mapped endpoints |
| **Mermaid Architecture Diagram** | Graph topology diagram (API → BIAN → Kafka) |
| **Spring Boot 4 / Java 25 Controller** | `@RestController` skeleton for each BIAN domain |
| **AsyncAPI Spec** *(roadmap)* | Kafka topic schema definitions |
| **Terraform** *(roadmap)* | Infrastructure-as-Code scaffolding |
| **ADR** *(roadmap)* | Architecture Decision Records |

---

## 📚 BIAN 14.0 Service Domains Covered

| Code | Domain Name | Asset Type | Functional Pattern | Operations |
|---|---|---|---|---|
| `PO-01` | Payment Order | Payment & Clearing | Process | 4 |
| `CA-02` | Current Account | Loans & Deposits | Fulfill | 4 |
| `CP-03` | Customer Profile | Customer Relationship | Register | 3 |
| `FM-04` | Fraud Evaluation | Treasury & Risk | Evaluate | 2 |
| `FG-05` | Financial Gateway | Payment & Clearing | Process | 2 |
| `RR-06` | Regulatory Reporting | Treasury & Risk | Register | 1 |
| `CA-07` | Customer Agreement | Customer Relationship | Agree | 1 |
| `CF-08` | Credit Facility | Loans & Deposits | Authorize | 1 |

**BIAN Functional Patterns supported:**

| Pattern | Description |
|---|---|
| `Fulfill` | Ongoing provision of a capability (e.g., account maintenance) |
| `Process` | Step-by-step execution of a procedure (e.g., payment processing) |
| `Authorize` | Decision-based authorization (e.g., credit drawdown) |
| `Register` | Maintain a record of events or entities (e.g., customer master) |
| `Evaluate` | Assessment or analysis activity (e.g., fraud scoring) |
| `Agree` | Negotiation and agreement process (e.g., customer contracts) |

---

## 🔢 Mapping Algorithm: Multi-Signal Engine

The mapping engine combines **four independent scoring signals** to produce a transparent, explainable confidence metric:

```
Signal 1 — Terminology Match (up to 35 pts)
  Checks endpoint path, summary, tags, and service name
  against BIAN domain name, code, and related keywords.

Signal 2 — Business Object Correlation (up to 25 pts)
  Correlates request/response schema field names against
  BIAN Business Objects owned by each domain.

Signal 3 — HTTP Method → Action Type Alignment (up to 20 pts)
  POST  → Initiate / Execute
  GET   → Retrieve / Evaluate
  PUT   → Update
  DELETE → Control

Signal 4 — Tag & Capability Context (up to 20 pts)
  Matches API tags against BIAN Business Capability strings.
```

**Final score interpretation:**

| Score | Status | Meaning |
|---|---|---|
| 80–100% | `VERIFIED` | High confidence. Architect review recommended before production. |
| 60–79% | `CANDIDATE` | Moderate confidence. Domain plausible but verify manually. |
| 45–59% | `NEEDS_REVIEW` | Low confidence. May be cross-domain or missing metadata. |
| 0–44% | `UNMAPPED` | No reliable BIAN domain match found. |

> The score is a **transparent platform-generated heuristic**, not an official BIAN certification metric.

---

## 📡 ISO 20022 Message Coverage

```
Payments Rail:
  Customer     →  pain.001.001.11  →  Payment Order         (Initiate)
  FI-to-FI     →  pacs.008.001.10  →  Financial Gateway      (Execute)
  Status       →  pacs.002.001.12  →  Payment Order         (Retrieve Status)

Cash Management:
  Account Stmt →  camt.053.001.10  →  Current Account        (Execute Postings)
  Account Rpt  →  camt.052.001.10  →  Current Account        (Retrieve Balance)

Compliance:
  Transactions →  auth.016.001.02  →  Regulatory Reporting   (Generate AML)

Mandates:
  Mandate Init →  pain.009.001.07  →  Customer Agreement     (Retrieve)
```

---

## 🛡️ Architecture Validation Rules

```
BIAN Alignment Rules:
  ARCH-BIAN-01 [CRITICAL]  — Every API must have a verified BIAN domain mapping

Security Rules:
  ARCH-SEC-01  [CRITICAL]  — PII Kafka topics must enforce TLS encryption
  ARCH-SEC-02  [WARNING]   — APIs with securityPolicy "None" violate Zero Trust

Data Ownership Rules:
  ARCH-DATA-01 [CRITICAL]  — No direct cross-domain database access

Dependency Rules:
  ARCH-DEP-01  [WARNING]   — Synchronous REST chains > 2 hops must go async
```

---

## 🛠️ Technology Stack

### Frontend

| Component | Technology | Version |
|---|---|---|
| Framework | React | 19.x |
| Language | TypeScript | 5.7 |
| Build Tool | Vite | 6.x |
| Styling | Vanilla CSS + Tailwind CSS v4 | 4.x |
| Graph Visualization | @xyflow/react (React Flow) | 12.x |
| Icons | Lucide React | 0.475+ |
| Typography | Plus Jakarta Sans, JetBrains Mono | Google Fonts |

### Design System

| Feature | Implementation |
|---|---|
| Theme | Dark glassmorphism (`rgba` layers + backdrop-filter) |
| Color System | HSL-tuned cyan / indigo / emerald / amber / rose palette |
| Background | Animated radial mesh gradient (CSS-only) |
| Cards | Gradient border cards with `::before` mask |
| Animations | `fadeInUp`, `pulse-ring`, `shimmer` keyframes |
| Buttons | Gradient primary with hover lift + shadow bloom |
| Scrollbars | Custom thin cyan scrollbars |

### Target Backend Stack (Planned — Java 25 / Spring Boot 4)

| Layer | Technology |
|---|---|
| Language | Java 25 |
| Framework | Spring Boot 4 |
| API | REST + OpenAPI 3.0 (Swagger UI) |
| Async | AsyncAPI + Apache Kafka + Schema Registry |
| Security | Spring Security + OAuth2 / OIDC + Keycloak + mTLS |
| Database | PostgreSQL 17 + pgvector (vector search) |
| ORM | Hibernate 7 / Jakarta JPA |
| Caching | Redis 8 |
| Search | OpenSearch |
| Mapping | MapStruct |
| Boilerplate | Lombok |
| AI/RAG | Spring AI + LLM (OpenAI / local) |
| Messaging | Apache Kafka 4 + Avro + Confluent Schema Registry |
| Observability | OpenTelemetry + Prometheus + Grafana + Loki + Tempo |
| Containers | Docker + Kubernetes + Helm |
| IaC | Terraform |
| CI/CD | GitHub Actions |
| Testing | JUnit 5 + Mockito + Testcontainers + WireMock + ArchUnit |

---

## 📁 Project Structure

```
BIAN Nexus — Intelligent Banking Architecture Platform/
│
├── index.html                        # App shell + Google Fonts
├── package.json                      # npm dependencies
├── vite.config.ts                    # Vite + Tailwind CSS v4 config
├── tsconfig.json                     # TypeScript strict mode config
│
└── src/
    ├── main.tsx                      # React entrypoint
    ├── App.tsx                       # Root shell: tab router + state
    ├── index.css                     # Global design system (glassmorphism)
    │
    ├── types/
    │   └── bian.ts                   # All TypeScript interfaces & domain types
    │
    ├── data/
    │   └── bian14Data.ts             # BIAN 14.0 domains, APIs, Kafka, ISO, rules
    │
    ├── services/
    │   ├── mapperEngine.ts           # Multi-signal NLP mapping algorithm
    │   ├── gapAnalyzer.ts            # Coverage matrix & gap detection
    │   ├── architectureValidator.ts  # Compliance rules execution engine
    │   └── artifactGenerator.ts     # OpenAPI / Mermaid / Java code generation
    │
    └── components/
        ├── Navbar.tsx                # Sticky header + metric pills + tabs
        ├── BianKnowledgeRepo.tsx     # Module 1: BIAN domain browser
        ├── ApiImporterMapper.tsx     # Module 2: API import & mapping UI
        ├── ArchitectureGraphView.tsx # Module 3: React Flow topology graph
        ├── EventTopologyView.tsx     # Module 4: Kafka event bus browser
        ├── GapAnalyzerView.tsx       # Module 5: Coverage gap matrix
        ├── Iso20022MapperView.tsx    # Module 6: ISO 20022 crosswalk table
        ├── ArchitectureValidatorView.tsx # Module 7: Rule compliance findings
        ├── AiAdvisorModal.tsx        # Module 8: AI blueprint advisor modal
        └── ArtifactGeneratorView.tsx # Module 9: Code & spec exporter
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (tested with Node 25.6.0)
- **npm** 8+ (tested with npm 11.8.0)
- Modern browser (Chrome, Firefox, Edge — requires ES2022 + CSS backdrop-filter)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/bian-nexus.git
cd "bian-nexus"

# Install dependencies
npm install

# Start development server
npm run dev
```

The platform will be available at **http://localhost:3000**

### Production Build

```bash
# Compile TypeScript + bundle with Vite
npm run build

# Preview production bundle locally
npm run preview
```

### Build output

```
dist/
├── index.html                  ~0.93 kB
├── assets/index-*.css          ~75 kB (gzip: ~13 kB)
└── assets/index-*.js           ~504 kB (gzip: ~154 kB)
```

---

## 📋 Usage Guide

### 1. Explore the BIAN 14.0 Knowledge Repository

Navigate to the **BIAN Repository** tab.

- Use the search box to find domains by name, code, or business capability.
- Filter by Asset Type (Customer Relationship, Payment & Clearing, etc.).
- Click any domain card to inspect its Service Operations, Control Record, Business Objects, and ISO 20022 crosswalk links.

### 2. Import and Map Your APIs

Navigate to the **API Mapper** tab.

- Pre-loaded with 6 sample banking APIs (payment, account, customer, fraud, clearing, legacy).
- Click **"Import API"** and paste a JSON endpoint snippet to add your own endpoint:

```json
{
  "serviceName": "card-service",
  "path": "/api/v1/cards/capture",
  "method": "POST",
  "summary": "Process POS card authorization and capture",
  "description": "Fulfills credit card merchant payment capture and settlement",
  "tags": ["Cards", "Payments"],
  "securityPolicy": "OAuth2"
}
```

- Click **"Run Mapper Engine"** to re-execute all mappings.
- Select any API from the catalog to see the full evidence breakdown, confidence score, ISO 20022 link, and warnings.
- Use the **Override** dropdown to manually assign a different BIAN domain.

### 3. Explore the Architecture Graph

Navigate to the **Arch Graph** tab.

- Pan and zoom the interactive React Flow graph.
- Blue (indigo) nodes = internal API endpoints
- Cyan nodes = BIAN Service Domains
- Amber nodes = Kafka event topics
- Animated edges show mapping confidence percentages.

### 4. Inspect Kafka Event Bus

Navigate to the **Kafka Events** tab.

- View all Kafka topics, their producers, consumer services, schema types, and encryption status.
- Topics with PII + no encryption are flagged in red.

### 5. Run Gap Analysis

Navigate to the **Gap Analysis** tab.

- View a coverage matrix of all BIAN 14.0 domains with coverage status, risk level, and recommended action.
- The animated progress bar shows overall API-to-BIAN coverage percentage.

### 6. Check ISO 20022 Crosswalk

Navigate to the **ISO 20022** tab.

- Browse the crosswalk table mapping ISO 20022 messages to BIAN Service Operations.
- View the key XML XPath fields associated with each message.

### 7. Run Architecture Validator

Navigate to the **Validator** tab.

- View all compliance violations found in the current API catalog and Kafka topic set.
- Each finding includes a remediation recommendation.
- Issue counts are shown live in the Navbar metric bar.

### 8. Generate Target Architecture (AI Advisor)

Click the **"AI Advisor"** button in the top navigation.

- Enter a natural language banking requirement.
- Click **"Generate Target Architecture Blueprint"**.
- Review the synthesized blueprint: BIAN domains, target APIs, Kafka topics, ISO 20022 messages, and implementation roadmap.

### 9. Export Artifacts

Navigate to the **Exporter** tab.

- Select format: OpenAPI 3.0 JSON, Mermaid Diagram, or Spring Boot 4 Controller.
- Click **"Copy Artifact"** to copy to clipboard.
- Review and adapt the generated draft code.

---

## ☕ Target Backend Architecture (Java 25 / Spring Boot 4)

The platform is designed as the **frontend workspace** for a full Java microservices backend. The planned backend follows this architecture:

```
                    API Gateway (Spring Cloud Gateway)
                              │
         ┌────────────────────┼───────────────────────┐
         ▼                    ▼                       ▼
  Identity Service      API Catalog Service    Project Service
  (Keycloak / OIDC)     (OpenAPI import)       (CQRS + Saga)
         │                    │                       │
         └────────────────────┼───────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
       BIAN Service     Mapping Service  Architecture Service
       (Domain KB)      (NLP Engine)     (Graph DB / Neo4j)
              │               │               │
              └───────────────┼───────────────┘
                              ▼
                       Analysis Service
                              │
                 ┌────────────┴──────────────┐
                 ▼                           ▼
           Search Engine               AI Service
           (OpenSearch)                (Spring AI + RAG)
                 │                           │
                 ▼                           ▼
           PostgreSQL                 LLM + pgvector
                 │
        ┌────────┴──────────┐
        ▼                   ▼
      Redis               Kafka
```

**Planned microservices:**

| Service | Responsibility |
|---|---|
| `nexus-api-gateway` | Spring Cloud Gateway + rate limiting + JWT validation |
| `nexus-identity-service` | Keycloak integration + RBAC + user management |
| `nexus-project-service` | Architecture project workspace + CQRS + Saga |
| `nexus-bian-service` | BIAN 14.0 knowledge base + domain search |
| `nexus-api-catalog-service` | OpenAPI import, parsing, normalization |
| `nexus-mapping-service` | NLP mapping engine + confidence scoring |
| `nexus-architecture-service` | Graph topology + relationship management |
| `nexus-event-service` | Kafka AsyncAPI catalog + event dependency map |
| `nexus-analysis-service` | Gap analysis + dependency analysis + validation |
| `nexus-ai-service` | Spring AI + RAG engine + LLM orchestration |

**RBAC Roles:**

| Role | Permissions |
|---|---|
| `ADMIN` | Full platform administration |
| `ARCHITECT` | Create/edit architecture projects, run mappings |
| `ANALYST` | Run analysis, view all results |
| `DEVELOPER` | View API specs and generated artifacts |
| `VIEWER` | Read-only access to all resources |

---

## 🗺️ Roadmap

### Phase 1 — BIAN Repository (✅ Complete in UI)
- [x] BIAN 14.0 December 2025 domain knowledge base
- [x] Service Operations, Control Records, Business Objects
- [x] ISO 20022 crosswalk matrix
- [x] Domain search and filtering

### Phase 2 — API Mapper (✅ Complete in UI)
- [x] OpenAPI JSON import
- [x] Multi-signal NLP mapping engine
- [x] Transparent confidence scoring with evidence
- [x] Manual domain override
- [x] ISO 20022 signal integration

### Phase 3 — Architecture Graph (✅ Complete in UI)
- [x] React Flow interactive topology
- [x] API → BIAN → Kafka relationship mesh
- [x] Animated dependency edges

### Phase 4 — Event Architecture (✅ Complete in UI)
- [x] Kafka topic browser with AsyncAPI metadata
- [x] Producer/consumer topology
- [x] PII + encryption status detection

### Phase 5 — Gap Analysis & Validation (✅ Complete in UI)
- [x] BIAN coverage matrix with risk rating
- [x] Architecture compliance rule engine
- [x] Remediation recommendations

### Phase 6 — AI Architecture Advisor (✅ Complete in UI prototype)
- [x] Natural language blueprint generation
- [x] Structured JSON output (not prose)
- [x] BIAN domain retrieval with ISO 20022 links
- [ ] Live LLM integration (Spring AI / OpenAI)
- [ ] pgvector semantic search over BIAN knowledge base

### Phase 7 — Backend Microservices (🔲 Planned)
- [ ] Java 25 + Spring Boot 4 microservices
- [ ] PostgreSQL + pgvector + Redis + OpenSearch
- [ ] Apache Kafka 4 + Avro + Confluent Schema Registry
- [ ] Spring Security + Keycloak RBAC
- [ ] OpenTelemetry + Prometheus + Grafana
- [ ] Kubernetes + Helm + Terraform
- [ ] GitHub Actions CI/CD pipeline

### Phase 8 — Enterprise Features (🔲 Planned)
- [ ] AsyncAPI full export
- [ ] Architecture Decision Records (ADR) generation
- [ ] PlantUML + C4 Model diagrams
- [ ] Terraform IaC scaffolding
- [ ] Git repository API auto-discovery
- [ ] API versioning & lifecycle management
- [ ] Architecture policy custom rule engine
- [ ] Multi-tenant workspace support

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

```bash
# 1. Fork the repository
# 2. Create a feature branch
git checkout -b feature/add-bian-domain-xyz

# 3. Make your changes
# 4. Ensure TypeScript builds cleanly
npm run build

# 5. Submit a Pull Request
```

**Good first contributions:**
- Add more BIAN 14.0 Service Domains to `src/data/bian14Data.ts`
- Expand the ISO 20022 crosswalk matrix
- Add new architecture validation rules
- Improve the mapping algorithm signal logic in `src/services/mapperEngine.ts`

---

## 📎 References & Standards

| Resource | Link |
|---|---|
| BIAN Official Website | https://bian.org |
| BIAN Service Landscape 14.0 | https://bian.org/deliverables/service-landscape |
| BIAN Semantic API Practitioner Guide v8.1 | https://bian.org/semantic-apis |
| BIAN API Align Portal | https://bian.org/bian-portal |
| ISO 20022 Standard | https://www.iso20022.org |
| ISO 20022 Message Catalogue | https://www.iso20022.org/iso-20022-message-definitions |
| React Flow | https://reactflow.dev |
| Spring AI | https://spring.io/projects/spring-ai |
| Apache Kafka | https://kafka.apache.org |
| AsyncAPI | https://www.asyncapi.com |

---

## 📄 License

```
MIT License

Copyright (c) 2025 BIAN Nexus

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

<div align="center">

**BIAN Nexus** · BIAN 14.0 December 2025 Specification · Built with React 19 + TypeScript + Vite

*Intelligent Enterprise Banking Architecture & API Modernization Platform*

</div>
