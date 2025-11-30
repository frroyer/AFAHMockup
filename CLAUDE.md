# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AccountingSniffer** is a SaaS application designed to reverse-engineer accounting interface logic by analyzing data flows between ERP systems. It helps migration teams reconstruct accounting rules, mappings, and schemas from transaction data without requiring access to source code.

**Current Status:** This is a greenfield project initialized with spec-kit v2.0. The product specification is complete, but implementation has not yet begun.

## Spec-Kit v2.0 Framework

This project uses the spec-kit v2.0 workflow for specification-driven development. The framework provides structured commands for managing specifications, planning, and implementation.

### Key Spec-Kit Commands

- `/speckit.specify` - Create or update the feature specification
- `/speckit.clarify` - Identify underspecified areas and ask targeted clarification questions
- `/speckit.plan` - Execute implementation planning workflow to generate design artifacts
- `/speckit.tasks` - Generate actionable, dependency-ordered tasks.md for implementation
- `/speckit.implement` - Execute the implementation plan by processing tasks.md
- `/speckit.analyze` - Perform cross-artifact consistency and quality analysis
- `/speckit.checklist` - Generate custom checklists for current features
- `/speckit.constitution` - Create or update project constitution with core principles

### Spec-Kit Directory Structure

- `.claude/commands/` - Slash command definitions for the spec-kit workflow
- `.specify/memory/` - Project constitution and constraints
- `.specify/templates/` - Templates for spec, plan, tasks, and checklists
- `.specify/scripts/` - PowerShell automation scripts

## Technical Architecture

### Planned Tech Stack

- **Frontend:** React + shadcn/ui + FontAwesome
- **Backend:** Node.js with Java/Python services for data processing
- **Database:** PostgreSQL with JSONB for flexible schema storage
- **AI Layer:** Gemini or Mistral LLM APIs with RAG capabilities
- **Integration:** JSON export to MODEL and Axway Financial Accounting Hub
- **Hosting:** Cloud-based SaaS deployment

### Core Domain Model

The application is built around these key entities:

1. **Collection** - Container for datasets and patterns related to one interface
2. **Dataset** - One processing session within a collection (Session Dataset or Reference Dataset)
3. **File** - Uploaded or generated data (Input, Accounting Output, Other Output, Repository)
4. **Table** - In-memory data structures
5. **Pattern Template** - Defines structure for extracting accounting patterns
6. **Accounting Pattern** - Reconstructed accounting rules for export

### Data Flow Architecture

```
Input Files → Data Upload → Structure Definition → Formula Fields →
Data Matching → Visualization → Sampling → Reference Dataset →
Pattern Extraction → Knowledge Base → Export (JSON)
```

### General Settings Components

The application relies on centralized configuration:

- **Key Concepts:** Business data identifiers (Currency, Product, Account, etc.)
- **Data Structures:** File layouts and schema definitions
- **Formula Fields:** Computed or lookup fields based on reference tables
- **Matching Keys:** Define how input/output records are linked
- **Sampling Keys:** Define deduplication and analysis subsets
- **Accounting Keys:** GL account segment structures
- **Repositories:** Reference datasets (Chart of Accounts, mappings)

## Development Workflow

Since this is a spec-kit project, follow this workflow:

1. **Before Implementation:** Always review [accounting-sniffer-spec.md](accounting-sniffer-spec.md) for requirements
2. **Planning Phase:** Use `/speckit.plan` to create detailed design artifacts
3. **Task Generation:** Use `/speckit.tasks` to generate implementation tasks
4. **Implementation:** Use `/speckit.implement` to execute tasks systematically
5. **Quality Checks:** Use `/speckit.analyze` to verify consistency

## Key Requirements

### Performance
- Must handle datasets with several hundred thousand records
- Excel-like tabular navigation performance

### Data Processing Capabilities
- File upload and structure definition
- Formula field calculation and lookup enrichment
- Record matching across input/output files
- Data sampling and deduplication
- Pattern extraction and classification

### Export Formats
- JSON export compatible with Axway FAH and MODEL
- Accounting pattern signatures with GAAP framework identification

### Future AI Integration
- Pattern Recognition: Compare extracted patterns to existing schemas
- LLM-based data enrichment for schema completion
- Chatbot assistant for contextual documentation search
- Vector-based similarity search for schema identification

## Important Constraints

### Security
- Data isolation per user/organization
- Encrypted storage for sensitive financial data
- Traceability of all transformations and schema generation

### Extensibility
- Support for multiple ERP structures
- Support for different GAAP frameworks (FR, US, IFRS, etc.)
- Pluggable pattern templates

## Architecture Patterns to Follow

1. **Formula Fields:** Implement as a composable computation engine with support for lookups, calculations, and conditional logic
2. **Matching Engine:** Design for flexibility - matching keys should be configurable and support complex multi-field matching
3. **Pattern Templates:** Use JSON Schema for template validation; support both formula fields and free fields
4. **Knowledge Base:** Design for vector similarity search and pattern comparison from the start
5. **Export System:** Build adapters for different target systems (MODEL, Axway FAH) using strategy pattern

## File Naming Conventions

Based on the spec, follow these conventions:
- Feature specs: `{feature-name}-spec.md`
- Implementation plans: `{feature-name}-plan.md`
- Task lists: `{feature-name}-tasks.md`
- Constitution: `.specify/memory/constitution.md`
