<h1 align="center">
  Re-Acquaintance
</h1>

<!-- Project Activity and Conformance -->
<p align="center">
  <a href="https://github.com/zabronax/re-acquaintance/commits/main"><img alt="Last commit" src="https://img.shields.io/github/last-commit/zabronax/re-acquaintance?style=for-the-badge&labelColor=282828&color=458588"></a>
  <a href="https://github.com/zabronax/re-acquaintance/blob/main/flake.nix"><img alt="Nix Flakes" src="https://img.shields.io/static/v1?logo=nixos&logoColor=e0e0e0&label=Nix%20Flakes&labelColor=282828&message=Ready&color=458588&style=for-the-badge"></a>
</p>

<!-- Project Status -->
<p align="center">
  <a href="https://github.com/zabronax/re-acquaintance/actions/workflows/continuous-integration.yml"><img alt="Continuous Integration" src="https://img.shields.io/github/actions/workflow/status/zabronax/re-acquaintance/continuous-integration.yml?style=for-the-badge&label=CI&labelColor=282828"></a>
</p>

<!-- External resources -->
<p align="center">
  <a href="https://homepage-web-application.re-acquaintance.workers.dev"><img alt="Homepage" src="https://img.shields.io/badge/Homepage-888888?style=for-the-badge&logo=googlehome&logoColor=e0e0e0&labelColor=282828"></a>
</p>

A fresh project to brush of coding skills as well as systems development.

## General Idea

The project should include a diverse set of components to ensure my skills are appreciatively up to scratch. The quality and exhaustiveness is not the aim, but rather the presence of, and the readiness for iterable development. To that end the example project will incorporate many, simple, components and consist of a full system.

The short service workflows that should be supported is:

- As a **User**, I want to **register** a new **event**:
  1. A user register an event on their wearable
  2. The wearable app agggregates sensor data and forwards it to the phone hub and config manager
  3. The phone app parses, enriches, and triggers additional sensor readings and package it into an event
  4. The phone app forwards this event to the cloud backend
  5. The phone app and the wearable piece retrieves the updated data
- As a **User**, I want to **adjust** my **workflow** and define relevant **context**
  1. A user starts to configure the workflow interface and context
  2. They open the phone app and adjust the knobs, while observing and testing the wearable app
  3. Changes are commited or rolled back
- As a **User**, I want to **share** my **logged data**
  1. A user selects some data to share
  2. They determine for how long and how others might find it
  3. The system makes it reachable by others
  4. The system verifies inquerries
  5. The system removes the data once sharing is over
- As a **User**, I want to have **others** provide **services** on my **data**
  1. A user discovers a service provider they want to use
  2. The service provider provides a service description along with a price
  3. The user agrees to the requirements and commits to the price
  4. The service provider releases a WASM module that executes over the data
  5. The WASM module provides the conclusion along with service logs
  6. The service log is audited for privacy breaches before released to the provider
  7. The user reviews the conclusion, possibly contests the service rendered
- As a **Service Provider**, I want to **govern** my provided **services**
  1. A Service Provider reviews their service portfolio
  2. They inspect the usage as well as the platform charge individually and holistically
  3. They review their services logs as well as feedback
  4. They manage the lifecycle of their services programatically
  5. They compare their services to what's available on the platform
- As an **Operator**, I want to **bound** ongoing **operating costs** by **customer**
  1. An operator logs into the system and enters the cost center
  2. They review the total cost along with summaries for each customer
  3. They have a projected estimate for costs and suggested customer groupings
  4. They can update and adjust rate limits based on customer groups and subscribed service level
- As a **Designer**, I want to **understand** how the various **interfaces** are leveraged for which **intent**
  1. A designer reviews the design system, components, flows, screens, and journeys
  2. The designer can design and review user feedback and replays for every piece

## Components

What should be covered to ensure decently practiced capabilities.

- Nix defined
  - Environments for development and testing
  - Test rapports are Nix derivations
  - Artefacts are Nix derivations
- Every piece has invariants and constraints described and automatically checked
  - Unit tests
  - User Journey checks
  - Verifiable Compliance proofs
  - Chaos and recovery exercises
  - Data flow integrity and privacy fuzzing
- Continuous Integration is defined in code and enforced
- User Interfaces
  - Shared Design and Workflow language
  - Marketing Web Page
  - Customer Dashboard
  - Administrative Dashboard
  - Native Hub/Configuration Application
  - WearOS Primary User Interface
  - System Operator and Management API and UI
- Services
  - Event Store/Event Journal
  - OLAP over persisted data
  - Controlled Sharing of data
  - Hosted WASM execution over data for ownership control and zero-data-exposure services
  - IAM for customers, service providers, and operators
- System Parts
  - IaC project lifecycle transitions: Bootstrap -> Rollover -> Sunset -> Purge
  - Kubernetes runtime governor for applications, services, and 3rd party vendor management
  - GitOps with progressive delivery and runtime feedback
