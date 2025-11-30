# Specification: AccountingSniffer

## Context

**Product Name:** AccountingSniffer  
**Version:** v1.0 (Prototype Specification)  
**Authors:** Product Management  
**Type:** SaaS Application Specification (for GitHub spec-kit v2.0)

### Overview

AccountingSniffer is an intelligent data analysis solution designed to **reverse-engineer accounting interface logic** by observing data flows between systems. It enables ERP migration teams to reconstruct accounting rules, mappings, and schemas from transaction data without access to source code.

### Business Challenge

ERP migrations often suffer from missing documentation and inaccessible legacy logic. AccountingSniffer addresses this by analyzing **input transaction data** and **output accounting entries** to automatically derive transformation rules and accounting schemas.

### Core Value Proposition

- Reduce interface reverse-engineering time from months to weeks.  
- Provide transparent documentation of accounting logic.  
- Enable consistent reimplementation of interfaces on new ERP systems.  
- Reduce consulting dependency and migration risk.

---

## Problem Statement

During ERP transitions, organizations must rebuild or migrate existing accounting interfaces. However:

- Documentation is incomplete or outdated.  
- Source code is inaccessible or proprietary.  
- Manual reverse-engineering is costly and error-prone.  

This results in project delays, budget overruns, and risks in financial reporting. AccountingSniffer provides a **data-driven alternative** to manually decoding legacy logic.

---

## Solution Overview

AccountingSniffer automatically infers the accounting rules embedded in legacy interfaces by comparing **input transaction data** and **output accounting files (journal entries)**.  
It identifies **patterns**, **key concepts**, and **mappings**, then generates structured documentation and exportable accounting schemas.

### Key Capabilities

| Capability | Description |
|-------------|--------------|
| Data-Driven Analysis | Analyze input/output files to reconstruct transformation logic |
| Pattern Recognition | Identify standard accounting schemas (sales, purchase, payroll, etc.) |
| Interactive Documentation | Visualize reconstructed rules and accounting mappings |
| Integration Export | Export schema definitions to Axway Financial Accounting Hub or MODEL |
| Knowledge Base | Store, compare, and enrich discovered accounting schemas |

---

## Functional Scope

### 1. General Settings

The application includes configurable components stored centrally:

- **Key Concepts:** Standardized business data identifiers (e.g., Currency, Product, Account).
- **Data Structures:** File layouts and schema definitions.
- **Formula Fields:** Computed or lookup fields based on reference tables.
- **Matching Keys:** Define how records in input and output files are linked.
- **Sampling Keys:** Define deduplication and analysis subsets.
- **Accounting Keys:** Represent GL account segment structures.
- **Repositories:** Reference datasets such as Chart of Accounts or mappings.

---

### 2. Core Entities

#### Collection
Container for datasets and patterns related to one interface.
```typescript
interface Collection {
  id: number;
  name: string;
  status: 'Active' | 'In Progress' | 'Completed';
  isFavorite: boolean;
  datasets: Dataset[];
  patterns: number;
  lastUpdate: string;
}
```

#### Dataset
Represents one processing session within a collection.
```typescript
interface Dataset {
  id: number;
  name: string;
  sessionDate: string;
  status: 'Processed' | 'Completed' | 'In Progress' | 'Pending';
  files: File[];
  matchRate: string;
}
```

#### File
Represents uploaded or generated data (Input, Output, or Repository).
```typescript
interface File {
  name: string;
  type: 'Input' | 'Accounting Output' | 'Other Output' | 'Repository';
  structure: string;
  records: number;
  status: 'Processed' | 'Matched' | 'Ready' | 'Pending';
}
```

---

## Data Model

### Entity Diagram

```mermaid
graph TD
  %% Top-Level Entities
  Application -->|has one or more| Interface
  Interface -->|has multiple| Session
  Session -->|has| SessionDataset
  Interface -->|is| Collection
  Collection -->|contains several| SessionDataset
  Collection -->|contains a| ReferenceDataset
  ReferenceDataset -->|can be exported to| AccountingPattern
  ReferenceDataset -->|use a| PatternTemplate
  ReferenceDataset -->|can be exported to| MODELDocument
  SessionDataset -->|can be exported to| ReferenceDataset
  AccountingSchemaKB -->|use a| PatternTemplate

  %% Session Dataset Composition
  SessionDataset -->|contains some| Table
  SessionDataset -->|contains some| File
  Table -->|is structured| DataStructure
  File -->|is structured| DataStructure

  %% Data Structure Details
  DataStructure -->|contains| FormulaField
  DataStructure -->|has a| MatchingKey
  DataStructure -->|participate to the| SamplingKey
  DataStructure -->|links| KeyConcept

  %% General Settings Details
  PatternTemplate -->|contains| FormulaFields
  PatternTemplate -->|contains| FreeFields
  PatternTemplate -->|is defined in| GeneralSettings
  KeyConcept -->|is defined in| GeneralSettings
  MatchingKey -->|is defined in| GeneralSettings
  SamplingKey -->|is defined in| GeneralSettings
```

### Key Concepts

- **Input Concepts:** Transaction Type, Date, Product, CustomerID, Amount, Currency  
- **Output Concepts:** Account Number, Accounting Date, Amount, Direction, Label  

---

## Process Flow

### Global Workflow

1. **Initialization:** Create Collection and Dataset.  
2. **Data Upload:** Load input/output/repository files and define structures.  
3. **Populate Formula Fields:** Enrich raw data via calculations and lookups.  
4. **Data Matching:** Link input and output records using defined keys.  
5. **Data Visualization:** Tabular and cross-file browsing.  
6. **Data Sampling:** Deduplicate groups using Sampling Key.  
7. **Reference Dataset Manipulation:** Filter, enrich, classify, and document results.  

---

### Accounting Pattern Extraction

- Groups data from input/output files to identify recurring accounting logic.
- Patterns are structured according to **Pattern Templates** and stored in the **Knowledge Base**.
- Patterns can be exported to external systems (e.g., MODEL) as JSON.

Example JSON Template:
```json
{
  "GenericPart": {
    "ProductName": "{Product}",
    "FinancialEvent": "{Event}",
    "Date": "{Date}"
  },
  "Entries": [
    {
      "Account": "{AccountNumber}",
      "Direction": "{Direction}",
      "Amount": "{Amount}",
      "Label": "{EntryLabel}"
    }
  ]
}
```

---

## Non-Functional Requirements

| Category | Description |
|-----------|--------------|
| **Performance** | Handle datasets up to several hundred thousand records |
| **Usability** | Excel-like tabular navigation, configurable fields |
| **Extensibility** | Support new ERP structures and GAAP frameworks |
| **Security** | Data isolation per user/organization; encrypted storage |
| **Compliance** | Ensure traceability of transformations and schema generation |
| **Interoperability** | JSON export compatible with Axway FAH / MODEL |

---

## Future Extensions

- **Accounting Schema Knowledge Base:** Centralized storage of known patterns.  
- **Pattern Recognition (AI):** Compare extracted patterns to existing schemas.  
- **Data Enrichment:** Integrate LLM-based reasoning for schema completion.  
- **Chatbot Assistant:** Assist users in documentation through contextual AI search.  
- **Similarity Search:** Vector-based matching for schema identification.  

---

## Technical Stack & Integration

| Layer | Technology |
|--------|-------------|
| **Frontend** | React + shadcn/ui + FontAwesome |
| **Backend** | Node.js with Java/Python services for data processing |
| **Database** | PostgreSQL (JSONB for flexible schema storage) |
| **AI Layer** | Gemini or Mistral LLM APIs with RAG capabilities |
| **Integration** | Export to MODEL and Axway FAH via JSON schemas |
| **Hosting** | SaaS deployment on cloud infrastructure |

---

## Acceptance Criteria

- User can configure key concepts, data structures, and formula fields.  
- Files can be uploaded, processed, and matched.  
- Matched datasets can be visualized, filtered, and sampled.  
- Reference Datasets can be exported as Accounting Patterns.  
- Patterns can be saved, edited, and compared within a Knowledge Base.  
- JSON export follows MODEL import specifications.  

---

## Appendix

### Example Accounting Schema Signature
```json
{
  "Gaap": "FR",
  "Postings": 3,
  "Allocation": ["411,C", "701,D", "44571,D"]
}
```

### Chart of Accounts Example
| Account | Name | Type |
|----------|------|------|
| 1000 | Cash | Asset |
| 1200 | Accounts Receivable | Asset |
| 2000 | Accounts Payable | Liability |
| 4000 | Sales Revenue | Revenue |
| 5000 | Rent Expense | Expense |

---

**End of Specification**  
*AccountingSniffer — Product Specification (spec-kit v2.0 condensed edition)*
