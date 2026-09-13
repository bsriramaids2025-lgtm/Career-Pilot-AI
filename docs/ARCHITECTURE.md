# CareerPilot AI - Architecture & System Design Document

## 1. Executive Summary
**CareerPilot AI** is a production-ready, full-stack AI career intelligence platform. It provides automated resume ATS scoring, machine learning placement probability predictions (with explainable SHAP feature importance), multi-phase skill gap roadmaps, and an interactive 2D vector Career Intelligence Hub.

---

## 2. System Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                                  CLIENT LAYER                                     |
|  React 18 + TypeScript + Vite + Tailwind CSS + Lucide Icons                       |
|                                                                                   |
|  [ Navbar ] <---> [ Sidebar Nav ] <---> [ User Journey Step Bar ]                 |
|                                                                                   |
|  +-------------------------- Views & Modules ----------------------------------+  |
|  | - 2D Career Intelligence Hub (Orbital Skill Map & Inspector HUD)              |  |
|  | - Placement Predictor (ML Model Probability Engine + SHAP Attribution)       |  |
|  | - Skill Gap Analyzer & Interactive Skill Tree Matrix                           |  |
|  | - Resume ATS Analyzer & Real-Time Parser                                       |  |
|  | - Target Role Alignment & TF-IDF Vectorization View                          |  |
|  | - Company Match Showcase & ATS Requirements                                    |  |
|  | - Multi-Phase Learning Roadmap & Milestone Progress Tracker                    |  |
|  | - AI Career Mentor & Conversational Advisor                                    |  |
|  | - Interview Preparation Suite & System Analytics                               |  |
|  +----------------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------------+
                                         |
                                         | HTTP / REST API Calls
                                         v
+-----------------------------------------------------------------------------------+
|                                 SERVER BACKEND LAYER                              |
|  Express.js + TypeScript + Node.js (Port 3000)                                    |
|                                                                                   |
|  +--------------------------- Middleware -------------------------------------+  |
|  | - JWT Authentication & Bcrypt Password Hashing                             |  |
|  | - Server-Side Gemini AI Secret Key Protection                                  |  |
|  | - CORS, Request Logger, Error Handler                                          |  |
|  +----------------------------------------------------------------------------+  |
|                                                                                   |
|  +-------------------------- Service Engine -----------------------------------+  |
|  | - Unified Intelligence Pipeline Router (/api/pipeline/run)                 |  |
|  | - Resume Parsing & Canonical Skill Normalization                               |  |
|  | - TF-IDF Vectorization & Cosine Similarity Engine                             |  |
|  | - Placement ML Prediction & SHAP Explainability Bridge                         |  |
|  +----------------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                              DATABASE & ML ENGINE                                 |
|  - Drizzle ORM / JSON Schema Persistence (/database/schema/relational_db.json)    |
|  | - Python Machine Learning Engine (/ml_service)                                  |
|  |   - Logistic Regression, Random Forest, Gradient Boosted Trees                 |
|  |   - SHAP Attribution & Feature Importance Pipeline                             |
+-----------------------------------------------------------------------------------+
```

---

## 3. Directory & Folder Structure

```
├── frontend/                     # Client-Side Application (React 18 + TS + Tailwind)
│   ├── src/
│   │   ├── components/           # Reusable UI & Interactive Module Components
│   │   │   ├── AchievementBadgeSystem.tsx
│   │   │   ├── CareerIntelligenceHub.tsx   # Primary 2D Vector Intelligence Core
│   │   │   ├── CreateProjectWizard.tsx
│   │   │   ├── RoleAlignmentView.tsx
│   │   │   ├── SkillTreeVisualization.tsx
│   │   │   └── UserJourneyBar.tsx
│   │   ├── data/                 # Data Models & Pre-populated Student Datasets
│   │   │   ├── companyResumeModels.ts
│   │   │   ├── initialData.ts
│   │   │   └── solarSystemAdapter.ts
│   │   ├── layouts/              # Main Container Layouts
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── pages/                # Main Application Views
│   │   │   ├── AiMentorView.tsx
│   │   │   ├── AnalyticsView.tsx
│   │   │   ├── CareerReadinessView.tsx
│   │   │   ├── CompanyMatchView.tsx
│   │   │   ├── InterviewPrepView.tsx
│   │   │   ├── PlacementPredictor.tsx
│   │   │   ├── ResumeAnalyzer.tsx
│   │   │   ├── RoadmapView.tsx
│   │   │   ├── SettingsView.tsx
│   │   │   └── SkillGapView.tsx
│   │   ├── services/             # Client REST API Proxy
│   │   │   └── apiService.ts
│   │   ├── types.ts              # Global TypeScript Interfaces
│   │   ├── App.tsx               # Root Component & Tab State Manager
│   │   ├── main.tsx              # Application Entry Point
│   │   └── index.css             # Tailwind CSS Base Styling
│
├── backend/                      # Server Application (Express + TS)
│   ├── src/
│   │   ├── config/               # JWT & Environment Configurations
│   │   ├── controllers/          # API Route Request Controllers
│   │   ├── database/             # Relational Database Seeders & ORM Helpers
│   │   ├── middleware/           # Auth, Error & Logger Middlewares
│   │   ├── repositories/         # Data Access Repositories
│   │   ├── routes/               # Express Router Definitions
│   │   ├── services/             # Skill Parser, TF-IDF & Intelligence Services
│   │   └── server.ts             # Express Entry Point & Middleware Integrator
│
├── ml_service/                   # Python Machine Learning Subsystem
│   ├── models/                   # Trained Placement Classifiers (Logistic, RF, GBT)
│   ├── predictor.py              # ML Inference Engine & SHAP Attribution Calculator
│   └── tests/                    # ML Model Unit Test Suite
│
├── tests/                        # Comprehensive Automated Test Suites
│   ├── backend.test.ts
│   ├── frontend.test.ts
│   ├── ml.test.ts
│   ├── three.test.ts             # 2D Intelligence Core Adapter Tests
│   ├── e2e.test.ts
│   └── runAllTests.ts            # Test Suite Orchestrator
│
├── database/                     # Schema Blueprints & Seed Data
│   └── schema/
│       ├── db.json
│       └── relational_db.json
│
├── docs/                         # Architecture & Technical Documentation
│   └── ARCHITECTURE.md
│
├── metadata.json                 # AI Studio Application Manifest
├── package.json                  # NPM Project Manifest & Script Definitions
└── tsconfig.json                 # TypeScript Configuration
```

---

## 4. Key Engineering Design Principles
1. **Zero Dead Code & Pure Type Safety**: Strict TypeScript interfaces shared across frontend modules with zero leftover or orphaned legacy components.
2. **Server-Side API Key Isolation**: All AI & Gemini model invocations are proxied through express `/api/*` endpoints.
3. **High-Performance 2D Vector Rendering**: Responsive SVG/Flexbox orbital visualization for zero WebGL initialization overhead and fast multi-device compatibility.
4. **Comprehensive Test Coverage**: Integrated 5-suite automated verification runner (`npm test`) covering Frontend, Backend, ML, 2D Vector Intelligence, and E2E journeys.
