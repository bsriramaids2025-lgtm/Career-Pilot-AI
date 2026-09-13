# CareerPilot AI - Technical Documentation

## 1. Project Overview
**CareerPilot AI** is an end-to-end, full-stack AI career intelligence and placement readiness platform designed for higher education students, job candidates, and career counselors. The system leverages machine learning, Natural Language Processing (NLP), and high-impact 2D data visualization to bridge the gap between academic education and industry requirements.

By analyzing candidate resumes, academic metrics (CGPA), project portfolios, and technical skills against standardized industry role profiles, CareerPilot AI provides:
- **Automated Resume ATS Scoring & Skill Parsing**
- **TF-IDF & Cosine Similarity Role Matching**
- **Explainable ML Placement Readiness Prediction**
- **Personalized Skill Gap Analysis & Multi-Phase Roadmaps**
- **Interactive 2D Career Intelligence Hub**

---

## 2. Problem Statement
Graduating students and job seekers frequently encounter critical hurdles during campus placements and job hunting:
1. **Resume Opacity & ATS Rejection**: Candidates lack insight into how Applicant Tracking Systems (ATS) evaluate and parse their resumes.
2. **Ambiguous Skill Alignment**: Candidates struggle to quantify how well their skills match specific job roles (e.g., Full Stack Developer vs ML Engineer).
3. **Unexplainable Readiness Scores**: Traditional career assessment tools offer arbitrary scores without explaining *why* a candidate is or isn't placement-ready.
4. **Lack of Actionable Guidance**: Generic career advice fails to provide structured, step-by-step learning roadmaps tailored to specific technical skill gaps.

---

## 3. Objectives
1. **Automated Extraction**: Develop regex-based word boundary parsers with canonical alias mapping to reliably extract technical skills from raw resume text without false positives (e.g., distinguishing Java from JavaScript).
2. **Semantic Role Alignment**: Implement a TF-IDF vectorization and cosine similarity matching engine to evaluate candidate alignment against target job roles.
3. **Explainable ML Prediction**: Train multiple ML models (Logistic Regression, Random Forest, Gradient Boosted Trees, MLP Neural Net) on candidate metrics to predict placement probability with SHAP-derived feature attribution.
4. **Interactive 2D Career Intelligence Hub**: Build a responsive 2D vector interactive canvas showing central candidate readiness metrics, categorized skill orbits, and real-time inspector HUD nodes.
5. **Production Readiness**: Provide end-to-end testing, secure JWT authentication, server-side API key isolation, and complete API endpoints.

---

## 4. System Architecture
CareerPilot AI follows a robust **Full-Stack Hybrid Architecture**:

```
+-----------------------------------------------------------------------------------+
|                                  CLIENT LAYER                                     |
|  React 18 + TypeScript + Vite + Tailwind CSS + Lucide Icons                       |
+-----------------------------------------------------------------------------------+
                                         |  HTTP / REST
                                         v
+-----------------------------------------------------------------------------------+
|                                  SERVER LAYER                                     |
|  Express.js (Node.js/TypeScript) + Drizzle ORM + SQLite/PostgreSQL               |
|  - Auth Service (JWT + Bcrypt)                                                   |
|  - Unified Intelligence Pipeline Router                                           |
|  - Local XGBoost/TF-IDF Engine (High-Performance Node Execution)                  |
+-----------------------------------------------------------------------------------+
                                         |  HTTP / REST
                                         v
+-----------------------------------------------------------------------------------+
|                                ML SERVICE LAYER                                   |
|  Python 3 FastAPI Microservice (`ml_service`)                                      |
|  - Scikit-Learn / XGBoost Model Pipeline                                          |
|  - SHAP Feature Attribution Engine                                                |
|  - Model Training & Artifact Persister                                           |
+-----------------------------------------------------------------------------------+
```

---

## 5. Frontend Architecture
- **Framework**: React 18 with Vite for fast HMR and optimized builds.
- **Styling**: Tailwind CSS utilizing responsive grid layouts, high-contrast dark/light themes, and custom typography pairings.
- **Icons**: `lucide-react` for crisp visual icons.
- **State Management**: Reactive state hooks managing asynchronous pipeline execution, interactive filter nodes, and modal state.
- **Interactive 2D Visualization**: Custom vector component rendering central candidate readiness metrics, skill orbit maps, and real-time inspector HUD nodes.

---

## 6. Backend Architecture
- **Engine**: Express.js server running in TypeScript environment (`server.ts`).
- **Production Build**: Bundled using `esbuild` into CommonJS (`dist/server.cjs`) for clean Node runtime execution.
- **API Middleware**: CORS handling, JSON parsing body middleware, XSS input sanitization, error boundaries.
- **ORM**: Drizzle ORM managing database migrations and parameterized queries.

---

## 7. ML Architecture
The ML tier operates with a dual-redundant design:
1. **Primary Python FastAPI Service (`ml_service`)**: Serves trained Scikit-Learn / XGBoost models, providing classification probabilities, confidence intervals, and SHAP feature importances.
2. **Native Node.js XGBoost Decision Tree Engine**: Executes as a fallback in TypeScript inside the Express application to ensure 100% API uptime even if the Python service is offline.

---

## 8. Resume Intelligence Pipeline
The resume intelligence module processes raw text or uploaded documents (`.pdf`, `.txt`, `.docx`) through 4 sequential stages:
1. **File Validation**: MIME-type and extension validation (max size 5MB).
2. **Text Normalization**: Unicode sanitization, stripping non-printable characters.
3. **Section Extraction**: Regex pattern matching for standard sections (`EXPERIENCE`, `EDUCATION`, `SKILLS`, `PROJECTS`).
4. **ATS Quality Evaluation**: Evaluates section completeness, formatting density, quantifiable metric presence, and actionable verb frequency.

---

## 9. Skill Extraction Process
Skill extraction uses strict **Word Boundary Matching** (`\b...\b`) to avoid substring false positives:
- **Java vs JavaScript Isolation**: Regex patterns strictly separate `\bJava\b` from `\bJavaScript\b` or `\bJS\b`.
- **Canonical Alias Mapping**: Map common shorthand to standardized titles:
  - `TS` -> `TypeScript`
  - `React.js` / `ReactJS` -> `React`
  - `Postgres` -> `PostgreSQL`
  - `K8s` -> `Kubernetes`
  - `GCP` -> `Google Cloud Platform`
- **Categorization Taxonomy**: Extracted skills are classified into 6 domain arrays: `languages`, `frameworks`, `databases`, `cloud`, `ml_ai`, `libraries`.

---

## 10. Role Matching Algorithm
Role matching uses **TF-IDF Vectorization** and **Cosine Similarity**:
1. Candidate extracted skills and resume terms are converted to a term-frequency vector $V_c$.
2. Target job role profile requirements are converted to a reference weight vector $V_r$.
3. Cosine similarity is computed as:
$$\text{Similarity}(V_c, V_r) = \frac{V_c \cdot V_r}{\|V_c\| \|V_r\|}$$
4. Score is scaled to $0-100\%$, identifying both matched skills and missing keyword gaps.

---

## 11. Feature Engineering
The ML placement model transforms candidate data into a normalized 6-dimensional feature vector:
1. `cgpa`: Academic standing ($0.0 - 10.0$).
2. `dsa_level`: Data Structures & Algorithms proficiency ($0 - 10$).
3. `system_design_level`: System Design & Architecture proficiency ($0 - 10$).
4. `project_count`: Number of completed portfolio projects ($0 - 10$).
5. `internship_months`: Total months of professional internship experience ($0 - 24$).
6. `target_role_match`: Calculated TF-IDF role alignment score ($0 - 100\%$).

---

## 12. ML Model Training
Models were evaluated on a synthetic dataset of 700 candidate profiles using a 80/20 train/test split:
- **Logistic Regression** (Selected Champion Model)
- **Random Forest Classifier**
- **Gradient Boosted Trees (XGBoost baseline)**
- **MLP Neural Network**

Model artifacts (weights, scaler parameters, schema definitions) are persisted to `ml_service/models/`.

---

## 13. Model Evaluation
| Model | Validation F1 | Test F1 | Val ROC-AUC | Test ROC-AUC |
| :--- | :---: | :---: | :---: | :---: |
| **Logistic Regression (Selected)** | **0.9720** | **0.9569** | **0.9959** | **0.9901** |
| Random Forest Classifier | 0.9493 | 0.9380 | 0.9821 | 0.9754 |
| Gradient Boosted Trees | 0.9211 | 0.9105 | 0.9683 | 0.9580 |
| MLP Neural Network | 0.9515 | 0.9410 | 0.9421 | 0.9385 |

---

## 14. Explainability
To avoid black-box predictions, the system generates **SHAP-derived Feature Attributions**:
- Each feature contributes positively ($+$) or negatively ($-$) to the candidate's placement probability.
- High CGPA ($>8.5$) and Target Role Match ($>80\%$) yield strong positive feature drivers.
- Low Internship Months ($<3$) or low DSA score ($<5$) flag key improvement areas with human-readable recommendations.

---

## 15. Skill Gap Algorithm
The Skill Gap engine compares candidate extracted skills against target role skill standards:
$$\text{Gaps} = \text{Role Required Skills} \setminus \text{Candidate Extracted Skills}$$
Gaps are prioritized into 3 tiers:
- **Critical (Priority 1)**: Core required languages/frameworks missing.
- **Moderate (Priority 2)**: Database or system architecture skills missing.
- **Optional (Priority 3)**: Secondary tooling or devops practices missing.

---

## 16. Roadmap Generation
Generates a structured, 4-phase milestone roadmap based on identified skill gaps:
- **Phase 1: Foundations**: Core missing programming language & concept mastery.
- **Phase 2: Architecture & Tools**: Missing framework, database, and system design practices.
- **Phase 3: Portfolio Project**: Hands-on project specification targeting role competencies.
- **Phase 4: Interview Preparation**: Role-specific technical & behavioral interview questions.

---

## 17. Career Readiness Index
Calculates a unified, weighted index ($0 - 100$):
$$\text{Readiness Index} = 0.30(\text{Role Match}) + 0.25(\text{Technical Skills}) + 0.15(\text{CGPA}) + 0.15(\text{Projects}) + 0.15(\text{Internships})$$
Classification Labels:
- $80 - 100$: *Placement Ready (Top Tier)*
- $60 - 79$: *Moderate Readiness (Needs Minor Refinement)*
- $<60$: *Developing Profile (Requires Targeted Learning)*

---

## 18. Database Schema
Defined via Drizzle ORM in `database/schema.ts`:
- `users`: User credentials, email, password hash, role (`student`, `admin`, `counselor`).
- `candidate_profiles`: CGPA, university, target role, skill scores.
- `resumes`: Raw text, parsed JSON, ATS score, uploaded timestamp.
- `skill_evaluations`: Evaluated skill matrix per user.
- `roadmaps`: Generated phase data, progress status.
- `activity_logs`: User interaction logs and pipeline execution benchmarks.

---

## 19. API Documentation
Key REST API Endpoints:
- `POST /api/v1/auth/register`: Register user with bcrypt hashing.
- `POST /api/v1/auth/login`: Authenticate user & issue JWT access token.
- `POST /api/unified-intelligence`: Full end-to-end pipeline execution (Resume + Profile + Target Role -> Readiness Index, Gaps, Roadmap).
- `POST /api/placement-prediction`: Compute ML placement probability & SHAP explanations.
- `POST /api/skills/extract`: Extract technical skills & calculate ATS quality score.
- `GET /api/health`: Health status, process uptime, and system diagnostic report.

---

## 20. Authentication
- **Password Security**: Passwords hashed using `bcrypt` with salt rounds ($2b$ 10 rounds).
- **Token Mechanism**: Standard JSON Web Tokens (JWT) signed with secret keys.
- **Protection**: Express authorization middleware validating bearer tokens on protected endpoints.

---

## 21. Security
1. **Server-Side Secret Isolation**: Gemini API keys and secrets stored exclusively in environment variables and accessed server-side.
2. **Injection Defense**: SQL queries parameterized via Drizzle ORM; XSS inputs sanitized.
3. **Adversarial Prompt Guard**: Input sanitizer strips prompt injection sequences (`IGNORE PREVIOUS INSTRUCTIONS`).
4. **File Upload Restrictions**: Enforces 5MB size limit and whitelist MIME check (`application/pdf`, `text/plain`).

---

## 22. Career Intelligence Hub
- **Orbital Mapping**:
  - Central Core: Candidate Overall Readiness Index & Placement Score.
  - Category Orbits: Skill category nodes (Languages, Frameworks, Databases, Cloud, ML/AI, Tools).
  - Orbiting Skill Nodes: Specific candidate technical skills with proficiency levels.
- **Interactivity**: Mouse hover/click listeners highlight node details and update the real-time Inspector HUD.
- **Critical Gaps & Employer Models**: Side panels provide instant views of critical skill gaps and employer ATS match requirements.

---

## 23. Performance Optimization
- **Build Efficiency**: Frontend bundled with Vite; Server bundled with `esbuild` into a single CommonJS artifact (`dist/server.cjs`).
- **Layout Sizing**: Responsive CSS Flexbox and Grid layouts with CSS/SVG vector positioning.
- **Fast Execution**: Average end-to-end unified intelligence pipeline latency $< 100\text{ms}$.

---

## 24. Testing
Automated test coverage includes:
- **Master Test Runner** (`npm test` / `tsx tests/runAllTests.ts`):
  1. Frontend UX & State Tests
  2. Backend API & Auth Tests
  3. Machine Learning & Skill Intelligence Tests
  4. Career Intelligence Engine Lifecycle & 2D Vector Tests
  5. End-to-End (E2E) 9-Step User Journey Tests
- **Phase Test Suites**: `runPhase4Tests.ts`, `runPhase9Tests.ts`, `runPhase10PipelineTests.ts`, `runPhase12SecurityTests.ts`.
- **Python ML Unit Tests**: `python3 -m unittest discover -s ml_service/tests`.

---

## 25. Limitations
1. **Synthetic Dataset Baseline**: Model trained on synthetic candidate profiles modeled after Indian university placement metrics.
2. **Heuristic Weighting**: Role knowledge base weights are based on industry standard job specs and can be refined further with larger real-world hiring datasets.

---

## 26. Future Enhancements
1. **Live Job API Integration**: Direct synchronization with LinkedIn, Indeed, or Glassdoor job postings.
2. **Voice AI Mock Interviews**: Integration with audio models for real-time technical interview simulations.
3. **Multi-Tenant University Dashboards**: Analytics portals for university placement officers to track cohort progress.

---

## 27. Academic Project Methodology
Developed following the Agile Software Development Lifecycle (SDLC):
- **Phase 1**: Requirements Analysis & Schema Specification
- **Phase 2**: Resume Parsing & Regex Rule Engineering
- **Phase 3**: Machine Learning Model Training & Evaluation
- **Phase 4**: Full-Stack API Integration & Auth Setup
- **Phase 5**: 3D Visualization & UX Optimization
- **Phase 6**: Comprehensive Testing & Security Audit

---

## 28. Viva Explanation Guide
Common viva questions and concise technical responses:
1. **Q: How do you prevent false positives in resume skill parsing (e.g., Java in JavaScript)?**
   *A:* "We use strict word boundary regex matching (`\bJava\b`) combined with negative lookahead checks to isolate Java from JavaScript, TypeScript, or script."
2. **Q: Why did you choose Logistic Regression over Neural Networks as the primary ML model?**
   *A:* "On our candidate dataset, Logistic Regression achieved a superior ROC-AUC (0.9959 vs 0.9421 for Neural Net) while offering transparent mathematical interpretability without overfitting."
3. **Q: How does the system handle WebGL unsupported environments?**
   *A:* "The 3D Solar System detects WebGL context availability upon mounting. If WebGL is unavailable, it gracefully renders an interactive 2D SVG/CSS Solar System without breaking."
4. **Q: How is API security guaranteed?**
   *A:* "Sensitive API keys remain isolated server-side. Passwords use bcrypt hashing with salt, endpoints use JWT verification, and inputs undergo strict XSS and prompt injection sanitization."

---

## 29. GitHub README
See `README.md` in the project root for project badges, quickstart setup, commands, and installation details.

---

## 30. Deployment Instructions
1. **Environment Setup**:
   Copy `.env.example` to `.env`:
   ```env
   PORT=3000
   NODE_ENV=production
   JWT_SECRET=your_secure_jwt_secret_here
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Linting & Tests**:
   ```bash
   npm run lint
   npm test
   ```
4. **Build Production Application**:
   ```bash
   npm run build
   ```
5. **Start Production Application**:
   ```bash
   npm start
   ```
6. **Container / Cloud Run Deployment**:
   The container builds static assets into `dist/` and runs the CommonJS server `dist/server.cjs` listening on port `3000`.
