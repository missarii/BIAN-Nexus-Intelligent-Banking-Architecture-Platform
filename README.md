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

