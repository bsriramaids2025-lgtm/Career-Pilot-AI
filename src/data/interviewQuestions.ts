/**
 * Master Mock Interview Question Catalog for CareerPilot AI
 * Comprehensive technical, system design, behavioral (STAR), and incident management questions
 * across all major technology roles.
 */

export interface QuestionData {
  id: string;
  role: string;
  category: 'Technical' | 'System Design' | 'Behavioral (STAR)' | 'Coding / Algorithm' | 'Production Incident';
  difficulty: 'Junior' | 'Mid' | 'Senior' | 'Lead';
  question: string;
  targetSkillGap: string;
  keyConcepts: string[];
  exemplaryAnswer: string;
  tips: string;
  recruiterRationale?: string;
}

export const QUESTION_BANK: QuestionData[] = [
  // ==========================================
  // DATA SCIENTIST
  // ==========================================
  {
    id: 'ds-1',
    role: 'Data Scientist',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'How do you detect and handle data leakage in machine learning pipelines, and what specific validation strategies prevent it during time-series or group-stratified splits?',
    targetSkillGap: 'Cross-Validation & Model Evaluation',
    keyConcepts: ['Target Leakage', 'Feature Pipeline Fitting inside Fold', 'TimeSeriesSplit', 'GroupKFold'],
    exemplaryAnswer: 'Data leakage occurs when information from outside the training dataset is used to create the model. In tabular ML, this typically happens when preprocessing (like scaling or target encoding) is fit on the full dataset before cross-validation. To prevent this, all transformers must be wrapped in a scikit-learn Pipeline so fitting occurs strictly within the training fold. For time-series, standard shuffling causes temporal leakage, so TimeSeriesSplit or rolling-origin evaluation must be used. For grouped records (e.g. multiple transactions per user), GroupKFold prevents user data from appearing in both train and validation sets.',
    tips: 'Mention specific pipeline architectures (e.g. Scikit-learn Pipeline or ColumnTransformer) and distinguish between train-test contamination and future lookahead bias.',
    recruiterRationale: 'Evaluates whether the candidate builds models that will truly generalize to production rather than overfitting on validation artifacts.',
  },
  {
    id: 'ds-2',
    role: 'Data Scientist',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'How do you identify, measure, and mitigate algorithmic bias and unfairness in predictive credit scoring or hiring models without destroying predictive performance?',
    targetSkillGap: 'AI Fairness & Model Governance',
    keyConcepts: ['Disparate Impact Ratio', 'Equalized Odds', 'Demographic Parity', 'Adversarial Debiasing', 'SHAP Interaction Values'],
    exemplaryAnswer: 'I first formalize the fairness metric appropriate for the domain. In hiring or credit, Disparate Impact (the 4/5ths rule) and Equalized Odds (equal false positive rates across protected classes) are standard. I measure disparate impact using Fairlearn. Mitigation occurs in three stages: Pre-processing (re-weighting samples or synthetic minority sampling), In-processing (adversarial debiasing where a secondary discriminator penalizes demographic correlation), and Post-processing (optimizing decision thresholds per demographic to equalize TPR/FPR). Finally, I compute SHAP interaction values to verify proxy variables (like zip codes) are not acting as proxies for protected attributes.',
    tips: 'Explain the fundamental trade-off between demographic parity and model calibration. Top candidates cite Fairlearn or AIF360 and mention legal constraints.',
    recruiterRationale: 'Crucial for financial, healthcare, and enterprise analytics roles where compliance and ethical AI are non-negotiable.',
  },
  {
    id: 'ds-3',
    role: 'Data Scientist',
    category: 'Behavioral (STAR)',
    difficulty: 'Mid',
    question: 'Describe a situation where a stakeholder or product manager questioned the business viability of your model or analytics findings. How did you resolve the misalignment?',
    targetSkillGap: 'Business Communication & Stakeholder Management',
    keyConcepts: ['STAR Method', 'Translating Loss to Revenue', 'A/B Testing Validation', 'Empathy & Collaboration'],
    exemplaryAnswer: 'Situation: Our marketing VP was skeptical of a churn prediction model because an 84% ROC-AUC did not translate to marketing spend clarity. Task: I needed to bridge the gap between ML accuracy and business ROI. Action: Instead of showing confusion matrices, I translated predictions into expected profit-per-contact charts and proposed a 2-week controlled A/B test on 5,000 customers. Result: The model group showed a 28% reduction in churn, securing unanimous sign-off and $220k annual retention value.',
    tips: 'Use the STAR format rigorously. Never defend raw technical metrics (like ROC-AUC or F1); translate technical performance directly into financial or operational impact.',
    recruiterRationale: 'Tests the candidate\'s ability to communicate complex mathematical results to C-suite and product executives.',
  },
  {
    id: 'ds-4',
    role: 'Data Scientist',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'How do you design an A/B testing framework that accounts for the peeking problem, sample ratio mismatch (SRM), and network interference / spillover effects?',
    targetSkillGap: 'Causal Inference & A/B Testing',
    keyConcepts: ['Sequential Testing / mSPRT', 'Sample Ratio Mismatch (Chi-Square)', 'Cluster Randomization', 'Switchback Experiments'],
    exemplaryAnswer: 'Continuous monitoring introduces the peeking problem, inflating Type I false positives from 5% to over 30%. To solve this, I implement Sequential Testing using the Mixture Sequential Probability Ratio Test (mSPRT), allowing early stopping without alpha inflation. To guard against Sample Ratio Mismatch (SRM), I execute an automated Chi-Square goodness-of-fit test on incoming traffic allocations. For marketplace network interference (e.g. driver competition in Uber/Lyft), I use Cluster-Based Randomization or Switchback Experiments (alternating treatment by geographic market and time blocks) to eliminate cannibalization spillover.',
    tips: 'Distinguish between standard fixed-horizon t-tests and continuous sequential tests. Mentioning switchback testing demonstrates marketplace expertise.',
    recruiterRationale: 'Distinguishes senior experimentation leads from entry-level data analysts who rely on naive p-value calculators.',
  },
  {
    id: 'ds-5',
    role: 'Data Scientist',
    category: 'Coding / Algorithm',
    difficulty: 'Junior',
    question: 'How do you detect and resolve severe multicollinearity among features in high-dimensional datasets, and how does Ridge (L2) vs Lasso (L1) regression handle correlated features differently?',
    targetSkillGap: 'Feature Engineering & Regularization',
    keyConcepts: ['Variance Inflation Factor (VIF)', 'Condition Number', 'L1 Sparse Feature Selection', 'L2 Coefficient Shrinkage'],
    exemplaryAnswer: 'I detect multicollinearity using correlation heatmaps and the Variance Inflation Factor (VIF), where VIF > 5-10 indicates severe redundancy. Multicollinearity destabilizes Ordinary Least Squares because the feature covariance matrix becomes singular, causing wild coefficient variances. When features are correlated, L1 (Lasso) selects one feature arbitrarily and zeros out the others, performing sparse feature selection. In contrast, L2 (Ridge) shrinks coefficients smoothly and distributes weight equally across correlated features without eliminating them. Elastic Net combines both penalties when groups of correlated variables must be preserved.',
    tips: 'Explain the geometric intuition: L1 contour has diamond sharp corners hitting the axes at zero, while L2 has spherical contours shrinking weights toward the origin.',
    recruiterRationale: 'Verifies core mathematical understanding of linear algebra and loss regularization.',
  },

  // ==========================================
  // MACHINE LEARNING ENGINEER
  // ==========================================
  {
    id: 'mle-1',
    role: 'Machine Learning Engineer',
    category: 'System Design',
    difficulty: 'Senior',
    question: 'Design a low-latency real-time recommendation inference service serving 50,000 requests per second with a p99 latency budget under 35 milliseconds.',
    targetSkillGap: 'Low-Latency ML Serving & Docker/K8s',
    keyConcepts: ['Two-stage Retrieval & Ranking', 'Vector DB / ANN (FAISS/Milvus)', 'Feature Store (Feast/Redis)', 'Triton Inference Server', 'Model Quantization (INT8/TensorRT)'],
    exemplaryAnswer: 'To meet 50k QPS at sub-35ms p99, we decouple candidate generation from heavy ranking. First, approximate nearest neighbor (ANN) retrieval using HNSW indexes in Milvus filters 10 million items down to 200 candidates in under 5ms. Pre-computed embeddings and real-time user features are fetched from Redis in sub-2ms. Second, a quantized INT8 model running on NVIDIA Triton with dynamic batching handles ranking in 15ms. Caching hot queries at the CDN/API gateway absorbs repetitive traffic.',
    tips: 'Break your answer into: (1) Retrieval vs Ranking stages, (2) Feature Store latency, (3) Model optimization (ONNX/TensorRT), and (4) Horizontal scaling with Kubernetes.',
    recruiterRationale: 'Tests real-world production engineering capability where theoretical ML models must execute under strict SLA budgets.',
  },
  {
    id: 'mle-2',
    role: 'Machine Learning Engineer',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'What is a Feature Store, why is it necessary, and how does it prevent online-offline skew and training-serving leakage?',
    targetSkillGap: 'MLOps & Feature Store Architecture',
    keyConcepts: ['Online vs Offline Store', 'Point-in-Time Correctness (Time-Travel)', 'Entity Feature Views', 'Feast / Hopsworks'],
    exemplaryAnswer: 'A Feature Store provides a centralized repository to define, compute, and serve features across training and real-time inference. Without it, data scientists compute features in SQL/Pandas while engineers re-implement them in Java/Go for production, causing online-offline skew. A Feature Store has dual backends: an offline store (e.g. BigQuery/Snowflake) for batch historical training and an online store (e.g. Redis/Cassandra) for low-latency (<5ms) key-value lookup. Crucially, it provides point-in-time correctness ("time-travel" joins), ensuring training sets only observe feature states as they existed prior to the prediction timestamp, preventing future data leakage.',
    tips: 'Draw a clear separation between batch transformation pipelines and real-time streaming pipelines (e.g. Flink/Kafka to Redis).',
    recruiterRationale: 'Validates modern enterprise MLOps architecture readiness.',
  },
  {
    id: 'mle-3',
    role: 'Machine Learning Engineer',
    category: 'Production Incident',
    difficulty: 'Senior',
    question: 'Your production fraud detection model\'s accuracy suddenly plummeted by 25% over the weekend. Walk me through your triage, root cause analysis, and remediation playbook.',
    targetSkillGap: 'Production Incident & Model Monitoring',
    keyConcepts: ['Covariate Shift vs Concept Drift', 'Data Ingestion Bug vs Behavior Shift', 'Evidently AI / Population Stability Index (PSI)', 'Shadow Model Rollback'],
    exemplaryAnswer: 'Step 1: Mitigation & Rollback. I first verify if false positives are locking out legitimate users. If critical, I route traffic to a shadow fallback rule-engine or the previous stable model checkpoint. Step 2: Data Quality Verification. 80% of sudden drops are upstream data corruptions (e.g. null values, schema changes, timezone shifts in transaction logs). I check pipeline metrics in Airflow. Step 3: Drift Analysis. I compute the Population Stability Index (PSI) and Wasserstein Distance on incoming features using Evidently AI. If features shifted (Covariate Shift), an upstream API changed. If labels shifted without feature changes (Concept Drift), fraud rings adopted novel techniques. Step 4: Remediation. Retrain with weighted recent window, validate on shadow traffic, and deploy with an automated canary.',
    tips: 'Prioritize customer impact first (rollback/fallback) before deep-diving into model diagnostics. Interviewers look for operational maturity.',
    recruiterRationale: 'Determines whether the candidate has lived through on-call production fire drills.',
  },
  {
    id: 'mle-4',
    role: 'Machine Learning Engineer',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'Explain post-training quantization (PTQ) vs quantization-aware training (QAT). How do you quantize a PyTorch transformer model to INT8 without losing accuracy on edge or server hardware?',
    targetSkillGap: 'Model Optimization & Inference Acceleration',
    keyConcepts: ['Symmetric vs Asymmetric Quantization', 'KL-Divergence Calibration', 'FakeQuantize Nodes in QAT', 'TensorRT & ONNX Runtime'],
    exemplaryAnswer: 'Quantization maps 32-bit floating point weights and activations to 8-bit integers, yielding a 4x reduction in model size and dramatic memory bandwidth speedups. In Post-Training Quantization (PTQ), we take a trained FP32 model and run representative calibration batches to determine the optimal scale and zero-point parameters using KL-divergence. PTQ is fast but can degrade sensitive layers (like softmax or attention matrices). Quantization-Aware Training (QAT) inserts fake-quantization operators during fine-tuning, allowing gradients to adapt to rounding errors in FP32 while simulating INT8 loss. For transformer models, we export to ONNX and compile with TensorRT, preserving INT8 accuracy within 0.5% of FP32.',
    tips: 'Mention where INT8 is fastest (Tensor Cores with DP4A instructions) and why keeping attention softmax in FP16 avoids numerical instability.',
    recruiterRationale: 'Tests deep systems optimization skills for high-scale LLM and computer vision serving.',
  },

  // ==========================================
  // AI RESEARCH & LLM ENGINEER
  // ==========================================
  {
    id: 'ai-1',
    role: 'AI Research Engineer',
    category: 'System Design',
    difficulty: 'Senior',
    question: 'Design an enterprise-grade Retrieval-Augmented Generation (RAG) system handling millions of technical documents. How do you address chunking strategies, multi-vector retrieval, and hallucination guardrails?',
    targetSkillGap: 'Generative AI & Enterprise RAG',
    keyConcepts: ['Semantic Chunking', 'Hybrid Dense + BM25 Sparse Search', 'Cross-Encoder Re-ranking (Cohere/BGE)', 'Self-RAG & Hallucination Guardrails'],
    exemplaryAnswer: 'An enterprise RAG pipeline begins with intelligent document parsing using layout-aware chunking (preserving markdown headers and code blocks). Rather than fixed-character chunking, we use semantic chunking based on embedding similarity drops between sentences. For retrieval, we combine dense vector search (using HNSW in Milvus with text-embedding-3-large) and sparse keyword search (BM25) via Reciprocal Rank Fusion (RRF) to capture both semantic meaning and exact technical acronyms. Top 50 candidates are re-ranked using a cross-encoder model down to top 5. Finally, we implement NeMo Guardrails and G-Eval to score context faithfulness and prevent hallucinations before streaming tokens to the user.',
    tips: 'Structure your response across Ingestion, Hybrid Indexing, Two-stage Retrieval & Re-ranking, and Evaluation / Guardrails.',
    recruiterRationale: 'Assesses state-of-the-art capability in generative AI systems currently sought by top tech employers.',
  },
  {
    id: 'ai-2',
    role: 'AI Research Engineer',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'Compare Low-Rank Adaptation (LoRA) and QLoRA to full parameter fine-tuning. Walk me through the mathematical decomposition and VRAM memory footprint for an 8B parameter model.',
    targetSkillGap: 'LLM Fine-Tuning & Quantization Math',
    keyConcepts: ['Weight Decomposition W = W0 + B*A', 'Rank r & Scaling Factor alpha', 'NormalFloat4 (NF4) & Double Quantization', 'Paged Optimizers'],
    exemplaryAnswer: 'Full fine-tuning of an 8B model requires storing weights (16GB in FP16), optimizer states (Adam requires 16 bytes/param = 128GB), and gradients (16GB), requiring over 160GB VRAM across multiple A100s. LoRA freezes original weights W0 and represents the update delta as the product of two low-rank matrices B (d x r) and A (r x k), where rank r is typically 8 to 64. This reduces trainable parameters by over 99%. QLoRA pushes this further by quantizing base weights to 4-bit NormalFloat4 (NF4), using Double Quantization to compress quantization constants, and leveraging Paged Optimizers to prevent CUDA out-of-memory spikes during gradient checkpointing. This allows fine-tuning an 8B model on a single 24GB RTX 4090.',
    tips: 'Write out the forward pass: h = W0*x + (alpha/r)*B*A*x, and explain why initialization of A is Gaussian while B is zero to start with identity behavior.',
    recruiterRationale: 'Validates deep mathematical and operational understanding of frontier open-source LLM customization.',
  },
  {
    id: 'ai-3',
    role: 'AI Research Engineer',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'What is the attention mechanism in Transformers, and how does FlashAttention mathematically reduce memory bandwidth bottlenecks from O(N^2) to linear without changing outputs?',
    targetSkillGap: 'Deep Learning Architectures & FlashAttention',
    keyConcepts: ['Scaled Dot-Product Attention', 'HBM vs SRAM Memory Hierarchy', 'Tiling & Online Softmax', 'IO-Aware GPU Kernel'],
    exemplaryAnswer: 'Standard attention computes Softmax((Q*K^T)/sqrt(d))*V. The intermediate attention matrix has size N x N (sequence length squared). In high context windows (e.g. 32k+ tokens), reading and writing this N x N matrix between slow GPU High-Bandwidth Memory (HBM) and fast on-chip SRAM is memory-bandwidth bound, not compute bound. FlashAttention solves this without approximation through IO-Aware Tiling. It splits inputs into blocks, loads them into fast SRAM, and computes attention incrementally using online softmax normalization. By never materializing the full N x N matrix in HBM, it achieves 2-4x speedups and reduces memory footprint drastically.',
    tips: 'Emphasize that FlashAttention is mathematically exact—it produces identical floating-point results while avoiding memory I/O roundtrips.',
    recruiterRationale: 'Distinguishes research engineers who understand hardware-software co-design from practitioners who only use high-level APIs.',
  },

  // ==========================================
  // FULL STACK DEVELOPER
  // ==========================================
  {
    id: 'fs-1',
    role: 'Full Stack Developer',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'Explain how you would architect optimistic UI updates with conflict resolution and background reconciliation in a collaborative real-time web application.',
    targetSkillGap: 'WebSocket Architecture & State Management',
    keyConcepts: ['Optimistic Rendering', 'Rollback Mechanism', 'CRDTs or Operational Transformation', 'WebSockets', 'Idempotency Keys'],
    exemplaryAnswer: 'Optimistic UI immediately commits state mutations to the local client cache before the network request finishes, giving instant sub-50ms user perception. If the server rejects the transaction, the client triggers a rollback using an immutable action history. For multi-user real-time synchronization, we use WebSockets with state vector clocks or Conflict-free Replicated Data Types (CRDTs like Yjs) to mathematically ensure deterministic state convergence without race conditions.',
    tips: 'Address the failure state directly: explain how you roll back without flickering, and how you notify the user if network connectivity drops.',
    recruiterRationale: 'Evaluates architectural mastery in high-interactivity modern web products (e.g. Notion, Figma, Linear).',
  },
  {
    id: 'fs-2',
    role: 'Full Stack Developer',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'Walk me through a bulletproof web authentication architecture: comparing Session Cookies vs JWTs, handling token refresh rotation, and defending against XSS and CSRF.',
    targetSkillGap: 'Web Security & Authentication Architecture',
    keyConcepts: ['HttpOnly SameSite Cookies', 'Short-lived Access Token (15m)', 'Refresh Token Rotation', 'CSRF Tokens vs SameSite=Strict'],
    exemplaryAnswer: 'Storing tokens in localStorage leaves them vulnerable to Cross-Site Scripting (XSS). In a production architecture, I issue short-lived JWT access tokens (15 minutes) and long-lived refresh tokens stored in HttpOnly, Secure, SameSite=Strict cookies, inaccessible to JavaScript. For API calls, the frontend includes the access token in Authorization headers. When expired, an interceptor calls /refresh, which implements Refresh Token Rotation: every time a refresh token is used, a new one is issued and the old one invalidated. If a stolen refresh token is reused, the auth server detects the breach and invalidates the entire token family immediately.',
    tips: 'Do not recommend localStorage for sensitive credentials. Top answers mention token family invalidation and SameSite cookie policies.',
    recruiterRationale: 'Checks whether the candidate writes secure, production-grade applications that protect user data.',
  },
  {
    id: 'fs-3',
    role: 'Full Stack Developer',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'How do you diagnose and eliminate client-side memory leaks, excessive re-render cascades, and optimize Core Web Vitals (LCP, INP, CLS) in a complex React application?',
    targetSkillGap: 'Frontend Performance & Core Web Vitals',
    keyConcepts: ['Chrome DevTools Memory Heap Snapshot', 'Detached DOM Nodes', 'React.memo / useMemo boundaries', 'Interaction to Next Paint (INP)'],
    exemplaryAnswer: 'To identify memory leaks, I take comparative Heap Snapshots in Chrome DevTools before and after user interactions, filtering for "Detached HTMLDivElement" nodes. These are typically caused by uncleaned event listeners, uncleared setIntervals, or retained closures in third-party libraries. For re-render cascades, I inspect the React Profiler to locate components re-rendering due to unstable object references, stabilizing callbacks with useCallback and pushing state down. For Core Web Vitals: LCP is optimized via SSR/Edge caching and preloading hero assets; INP is optimized by breaking long tasks with scheduler.yield() or startTransition; CLS is eliminated by reserving aspect-ratio boxes for dynamic images and ads.',
    tips: 'Mention INP (Interaction to Next Paint) as Google\'s official replacement for FID, proving up-to-date modern web standards knowledge.',
    recruiterRationale: 'Tests whether the engineer can scale web client performance beyond simple tutorial apps.',
  },
  {
    id: 'fs-4',
    role: 'Full Stack Developer',
    category: 'Behavioral (STAR)',
    difficulty: 'Mid',
    question: 'Tell me about a time you had to push a critical hotfix to production during high traffic or after an unexpected deployment failure. How did you manage risk?',
    targetSkillGap: 'Production Incident & Deployment Resilience',
    keyConcepts: ['STAR Method', 'Root Cause Identification', 'Feature Flag Toggles', 'Post-Mortem Culture'],
    exemplaryAnswer: 'Situation: During Black Friday peak traffic, a payment gateway integration began dropping 12% of checkout transactions due to an unhandled gateway response timeout. Task: I needed to stop the revenue hemorrhage immediately without taking down the entire storefront. Action: I first activated our LaunchDarkly feature flag to route checkout traffic to our secondary backup processor (Stripe instead of Adyen). Next, in staging, I reproduced the timeout with synthetic latency, fixed the Promise.race timeout handler, wrote automated regression tests, and deployed via a zero-downtime canary. Result: Transaction success restored within 9 minutes, saving an estimated $85k in lost orders, followed by a blameless post-mortem.',
    tips: 'Highlight the use of feature flags or rollback strategies before rushing code changes directly into production.',
    recruiterRationale: 'Assesses calm problem-solving under intense production pressure.',
  },

  // ==========================================
  // BACKEND SYSTEMS ENGINEER
  // ==========================================
  {
    id: 'be-1',
    role: 'Backend Systems Engineer',
    category: 'System Design',
    difficulty: 'Senior',
    question: 'Design an idempotent payment processing webhook receiver that handles duplicate delivery, out-of-order execution, and transient downstream service outages.',
    targetSkillGap: 'Distributed Systems & Idempotency',
    keyConcepts: ['Idempotency Key in Redis/Postgres', 'Transactional Outbox Pattern', 'Dead Letter Queue (DLQ)', 'Exponential Backoff with Jitter'],
    exemplaryAnswer: 'Payment providers like Stripe guarantee at-least-once delivery, meaning duplicates are guaranteed. To guarantee exactly-once processing semantics: (1) Every incoming webhook is checked against an Idempotency Table in PostgreSQL using the event ID with a unique constraint. If already processed, return HTTP 200 immediately. (2) If new, insert with status "processing" inside a database transaction. (3) Process the account balance update and append to an audit log using the Transactional Outbox Pattern. (4) If downstream banking APIs fail, we publish to an Amazon SQS queue with exponential backoff and randomized full jitter. After 5 retries, unrecoverable messages move to a Dead Letter Queue (DLQ) with PagerDuty alerts.',
    tips: 'Never process financial operations without database transaction isolation (READ COMMITTED or SERIALIZABLE) and unique idempotency keys.',
    recruiterRationale: 'Essential for financial services, e-commerce, and high-throughput backend infrastructure roles.',
  },
  {
    id: 'be-2',
    role: 'Backend Systems Engineer',
    category: 'System Design',
    difficulty: 'Lead',
    question: 'How do you design a horizontally scalable distributed database sharding strategy, and how do you handle cross-shard queries and re-sharding without downtime?',
    targetSkillGap: 'Database Sharding & Distributed Consensus',
    keyConcepts: ['Consistent Hashing (Virtual Nodes)', 'Shard Key Selection', 'Two-Phase Commit vs Saga Pattern', 'Zero-Downtime Dual Writing'],
    exemplaryAnswer: 'Shard key selection is critical: choosing high-cardinality keys with uniform distribution (e.g. hash(company_id) or user_id) avoids hot shards. We map keys to nodes using Consistent Hashing with virtual nodes (e.g. 256 vnodes per physical node) so adding or removing servers only relocates 1/Nth of keys. Cross-shard joins are eliminated by co-locating parent-child tables (e.g. Users and Orders) on the same shard key. For transactions spanning multiple shards, we avoid blocking Two-Phase Commit (2PC) in favor of the Saga Pattern with compensating transactions. Re-sharding is done via dual-writing: write to both old and new shards, backfill historic data in the background, verify data consistency, and cut over reads.',
    tips: 'Explain the difference between range-based sharding and hash-based sharding, detailing why range-based leads to write hotspots on timestamp data.',
    recruiterRationale: 'Evaluates architectural leadership for Tier-1 distributed storage engineering.',
  },
  {
    id: 'be-3',
    role: 'Backend Systems Engineer',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'What are database deadlocks in PostgreSQL/MySQL, how do transaction isolation levels impact them, and how do you prevent them at the application layer?',
    targetSkillGap: 'Relational Database Concurrency & Locking',
    keyConcepts: ['Deadlock Detection Graphs', 'Row-Level Locks (SELECT FOR UPDATE)', 'Strict Lock Ordering', 'MVCC & Isolation Anomalies'],
    exemplaryAnswer: 'A deadlock occurs when two concurrent transactions mutually hold locks that the other requires (e.g. Tx1 locks Row A and requests Row B, while Tx2 locks Row B and requests Row A). The database engine detects cycles in its wait-for graph and aborts one transaction with a serialization error. To prevent this at the application layer: (1) Always acquire locks in a globally deterministic order (e.g. sort row IDs ascending before issuing SELECT FOR UPDATE). (2) Keep database transactions as short as possible, performing external HTTP calls outside transactions. (3) Implement automatic transaction retries with exponential backoff when deadlock error codes (40P01 in Postgres) occur.',
    tips: 'Mention that higher isolation levels (like SERIALIZABLE) do not prevent deadlocks; in fact, they increase serialization conflicts.',
    recruiterRationale: 'Distinguishes engineers who understand low-level database concurrency from those who only write high-level ORM queries.',
  },

  // ==========================================
  // CLOUD & DEVOPS ENGINEER
  // ==========================================
  {
    id: 'devops-1',
    role: 'Cloud & DevOps Engineer',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'What happens under the hood during a Kubernetes rolling update deployment failure, and how do you implement automated canary analysis with Prometheus metrics?',
    targetSkillGap: 'Kubernetes & CI/CD Pipelines',
    keyConcepts: ['Readiness Probes', 'MaxSurge / MaxUnavailable', 'Flagger / Argo Rollouts', 'Prometheus SLI/SLO Analysis'],
    exemplaryAnswer: 'During a rolling update, Kubernetes creates a new ReplicaSet and increments pods while respecting maxSurge and maxUnavailable. If the new pods fail their readiness probes or crash loop, the deployment halts further progression. For automated canary releases, tools like Argo Rollouts or Flagger route 5% traffic to the canary, querying Prometheus every minute for HTTP 5xx error rate and latency percentiles. If error rate exceeds 1% or p95 exceeds 200ms, traffic is immediately shifted back to the stable replica.',
    tips: 'Highlight the difference between liveness and readiness probes, and explain the automated rollback trigger based on error budget consumption.',
    recruiterRationale: 'Evaluates production orchestration and site reliability engineering (SRE) capabilities.',
  },
  {
    id: 'devops-2',
    role: 'Cloud & DevOps Engineer',
    category: 'System Design',
    difficulty: 'Senior',
    question: 'How do you design a secure, compliant multi-region cloud disaster recovery (DR) architecture with RPO < 1 minute and RTO < 5 minutes using Terraform?',
    targetSkillGap: 'Multi-Region Cloud Architecture & Disaster Recovery',
    keyConcepts: ['Active-Passive vs Active-Active Pilot Light', 'Cross-Region Database Replication (Aurora Global)', 'Route53 DNS Health Checks', 'Terraform State & Workspaces'],
    exemplaryAnswer: 'To achieve RPO < 1m and RTO < 5m, we use an Active-Active or Warm-Standby Pilot Light architecture across primary (us-east-1) and secondary (us-west-2) regions. Database tier uses Amazon Aurora Global Database with asynchronous storage-level replication completing in sub-second latency (RPO < 1m). Stateless application pods are orchestrated across EKS clusters in both regions managed via GitOps with ArgoCD. Route53 Application Recovery Controller monitors health checks. If the primary region fails, DNS failover automatically reroutes 100% of ingress traffic to us-west-2 while Aurora promotes the read replica to standalone primary within 2 minutes (RTO < 5m). All infrastructure is declared in modular Terraform with remote state locking in S3/DynamoDB.',
    tips: 'Clarify RPO (Recovery Point Objective - acceptable data loss) vs RTO (Recovery Time Objective - acceptable downtime duration).',
    recruiterRationale: 'Crucial for enterprise cloud architects and infrastructure lead positions.',
  },
  {
    id: 'devops-3',
    role: 'Cloud & DevOps Engineer',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'Explain the principles of Zero-Trust Network Architecture, mutual TLS (mTLS) with Istio service mesh, and secret rotation with HashiCorp Vault.',
    targetSkillGap: 'Cloud Security & Zero-Trust Architecture',
    keyConcepts: ['Never Trust, Always Verify', 'Envoy Sidecar Proxy', 'SPIFFE/SPIRE Identity', 'Dynamic Secret Leases in Vault'],
    exemplaryAnswer: 'Zero-Trust operates on the principle "Never Trust, Always Verify", treating internal network traffic as untrusted as the public internet. With an Istio Service Mesh, an Envoy sidecar runs alongside every Kubernetes pod. When Service A calls Service B, Envoy intercepts traffic and negotiates mutual TLS (mTLS) using ephemeral X.509 certificates rotated automatically every 24 hours. For credentials, applications do not store static passwords; instead, they authenticate via Kubernetes service accounts to HashiCorp Vault, which issues short-lived dynamic credentials (e.g. 1-hour database leases) that automatically revoke upon expiration.',
    tips: 'Describe how sidecars perform mTLS transparently to application code without modifying application repositories.',
    recruiterRationale: 'Tests modern cloud security, DevSecOps practices, and compliance.',
  },

  // ==========================================
  // DATA ENGINEER
  // ==========================================
  {
    id: 'de-1',
    role: 'Data Engineer',
    category: 'System Design',
    difficulty: 'Senior',
    question: 'Architect an end-to-end real-time clickstream data pipeline processing 10 TB/day with exactly-once processing guarantees into an analytics lakehouse.',
    targetSkillGap: 'Big Data Pipeline Architecture & Lakehouse',
    keyConcepts: ['Kafka Partitioning', 'Apache Flink / Spark Streaming', 'Delta Lake / Apache Iceberg', 'Watermarking & Late Data Handling'],
    exemplaryAnswer: 'The architecture uses Apache Kafka as the durable event bus with keys partitioned by user_id to preserve event order. Consumers run Apache Flink using checkpointing backed by RocksDB state backend to ensure exactly-once processing semantics. Flink handles out-of-order events using event-time watermarking with a 10-minute allowed lateness buffer. Cleansed and enriched records are written into an Apache Iceberg lakehouse on AWS S3 via micro-batches, supporting ACID transactions and time-travel querying. Downstream BI queries run on Snowflake or Trino with sub-second dashboard latencies.',
    tips: 'Distinguish between processing time and event time, and explain how watermarks prevent dropped data from mobile devices with clock drift.',
    recruiterRationale: 'Core benchmark question for modern high-scale data platform engineers.',
  },
  {
    id: 'de-2',
    role: 'Data Engineer',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'How do you identify and fix data skew and memory spill-to-disk in Apache Spark jobs during large-scale shuffle joins?',
    targetSkillGap: 'Apache Spark Performance Tuning',
    keyConcepts: ['Salting Keys', 'Broadcast Hash Join', 'Adaptive Query Execution (AQE)', 'Spill (Memory) vs Spill (Disk) in Spark UI'],
    exemplaryAnswer: 'In the Spark UI, data skew appears when 199 tasks finish in 10 seconds while 1 task takes 45 minutes, accompanied by high "Spill (Memory)" and "Spill (Disk)". This happens when a join key (like a null or popular merchant ID) causes millions of rows to hash to a single partition. Solutions: (1) If one table is small (<10-100MB), force a Broadcast Hash Join (broadcast(df)) to eliminate shuffling entirely. (2) For large-large joins, apply Salting: append a random integer (0 to N) to the skewed key on the left table, and explode the matching key N times on the right table to distribute records across multiple executors. (3) Enable Adaptive Query Execution (spark.sql.adaptive.skewJoin.enabled=true) in Spark 3.x to automatically split skewed partitions at runtime.',
    tips: 'Explain the mechanics of Salting with code or step-by-step logic. Mentioning Spark 3 AQE demonstrates up-to-date engine knowledge.',
    recruiterRationale: 'Separates junior scriptwriters from production data engineers who can optimize multi-thousand-dollar cloud compute clusters.',
  },
  {
    id: 'de-3',
    role: 'Data Engineer',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'How do you implement Change Data Capture (CDC) from an operational PostgreSQL database to a Snowflake warehouse with Debezium and Kafka Connect?',
    targetSkillGap: 'CDC & Streaming Ingestion',
    keyConcepts: ['PostgreSQL WAL (Write-Ahead Log)', 'Debezium Connector', 'Kafka Connect Distributed Mode', 'Snowflake Snowpipe Streaming'],
    exemplaryAnswer: 'Change Data Capture (CDC) reads database mutations directly from the PostgreSQL Write-Ahead Log (WAL) via logical decoding (e.g. pgoutput plugin) without running expensive polling SELECT queries against production databases. The Debezium Kafka Connector captures row-level INSERT, UPDATE, and DELETE operations as structured JSON/Avro events published to Kafka topics. For updates, it captures both before and after images. Downstream, Snowflake Snowpipe Streaming ingests events directly from Kafka with sub-second latency, landing in raw landing tables before dbt runs incremental merge transformations.',
    tips: 'Mention why reading the WAL is superior to timestamp polling (which misses hard deletes and causes production database CPU spikes).',
    recruiterRationale: 'Tests real-world database ingestion and data synchronization expertise.',
  },

  // ==========================================
  // CYBERSECURITY ENGINEER
  // ==========================================
  {
    id: 'sec-1',
    role: 'Cybersecurity Engineer',
    category: 'Production Incident',
    difficulty: 'Senior',
    question: 'Your SIEM alerts indicate abnormal outbound traffic from an internal server to an unknown foreign IP, accompanied by elevated PowerShell execution. Walk me through your incident response protocol.',
    targetSkillGap: 'Security Operations & Incident Response',
    keyConcepts: ['NIST Incident Response Framework', 'Containment (Host Isolation)', 'Forensic Memory Dump', 'C2 Beaconing Analysis', 'Post-Mortem & Eradication'],
    exemplaryAnswer: 'I follow the NIST Incident Response Framework: Preparation, Detection & Analysis, Containment, Eradication, and Recovery. (1) Detection & Analysis: Confirm whether traffic pattern matches Command & Control (C2) beaconing (regular heartbeat intervals). Check parent-child process tree (e.g. w3wp.exe spawning powershell.exe with base64-encoded -enc arguments). (2) Containment: Isolate the host from the network at the EDR/firewall level immediately to prevent lateral movement, preserving volatile RAM for forensic analysis. (3) Eradication: Identify persistence mechanisms (scheduled tasks, registry run keys, compromised credentials). Revoke associated service account credentials and rotate all certificates. (4) Recovery: Re-image system from clean golden image, restore data from verified clean backup, and monitor SIEM telemetry for 30 days.',
    tips: 'Never reboot an infected machine immediately—doing so destroys volatile RAM forensic evidence.',
    recruiterRationale: 'Critical evaluation of operational security maturity for SOC, blue team, and threat response positions.',
  },
  {
    id: 'sec-2',
    role: 'Cybersecurity Engineer',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'How do you conduct Threat Modeling using the STRIDE framework for a new cloud microservice architecture with external public APIs?',
    targetSkillGap: 'Threat Modeling & Application Security',
    keyConcepts: ['STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege)', 'Data Flow Diagram (DFD)', 'Trust Boundaries', 'Mitigation Mapping'],
    exemplaryAnswer: 'Threat modeling starts by creating a Data Flow Diagram (DFD) identifying processes, data stores, external entities, and crucially, Trust Boundaries (e.g. between public internet and Kubernetes VPC). We apply STRIDE to each element: (1) Spoofing: Mitigated with mTLS and OAuth2 JWT authentication. (2) Tampering: Mitigated with TLS 1.3 in transit and cryptographic HMAC signatures for API payloads. (3) Repudiation: Mitigated with immutable audit logs shipped to write-once-read-many (WORM) cloud storage. (4) Information Disclosure: Mitigated with field-level envelope encryption (AES-256) for PII. (5) Denial of Service: Mitigated with Cloudflare WAF rate limiting and autoscaling. (6) Elevation of Privilege: Mitigated with strict RBAC and least-privilege IAM roles.',
    tips: 'Walk systematically through each letter of S-T-R-I-D-E with concrete architectural mitigations rather than abstract security slogans.',
    recruiterRationale: 'Tests whether the security engineer can collaborate with developers during the design phase rather than acting as a blocker.',
  },

  // ==========================================
  // QUANTITATIVE ANALYST
  // ==========================================
  {
    id: 'quant-1',
    role: 'Quantitative Analyst',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'Design a statistical arbitrage pairs-trading strategy. How do you test for cointegration (vs correlation), compute optimal hedge ratios, and manage mean-reversion exit rules?',
    targetSkillGap: 'Quantitative Finance & Time-Series Modeling',
    keyConcepts: ['Engle-Granger Two-Step Test', 'Augmented Dickey-Fuller (ADF)', 'Hedge Ratio via OLS/Kalman Filter', 'Z-score Half-Life of Mean Reversion'],
    exemplaryAnswer: 'Correlation measures co-movement in returns but does not prevent divergence over time (two non-stationary series can be correlated yet wander apart). Cointegration means a linear combination of two non-stationary price series produces a stationary series with constant mean and finite variance. I use the Engle-Granger two-step method: regress Asset Y on Asset X via OLS or Kalman Filter to compute the dynamic hedge ratio beta: Spread = Y - beta*X. I test the residuals for stationarity using the Augmented Dickey-Fuller (ADF) test. If stationary, I compute the Ornstein-Uhlenbeck half-life of mean reversion. Trading rules enter positions when the normalized Z-score exceeds +/- 2.0 and exit at the mean (Z = 0) with a hard stop-loss at +/- 3.5.',
    tips: 'Emphasize why Kalman Filters are superior to static rolling OLS because the hedge ratio evolves continuously in changing market regimes.',
    recruiterRationale: 'Benchmark interview question for quantitative research and algorithmic trading hedge funds.',
  },
  {
    id: 'quant-2',
    role: 'Quantitative Analyst',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'Explain Value at Risk (VaR) vs Expected Shortfall (CVaR). Why is VaR not a coherent risk measure, and how do you calculate both using historical vs Monte Carlo simulations?',
    targetSkillGap: 'Risk Modeling & Financial Mathematics',
    keyConcepts: ['Subadditivity Violation in VaR', 'Coherent Risk Measure (CVaR / Expected Shortfall)', 'Monte Carlo Geometric Brownian Motion', 'Fat Tails & Student-t Distribution'],
    exemplaryAnswer: 'Value at Risk (VaR) at 99% confidence measures the maximum loss expected over a horizon such that worse losses occur with only 1% probability. However, VaR is mathematically not a coherent risk measure because it violates the subadditivity axiom: the VaR of a combined portfolio can be greater than the sum of individual VaRs, discouraging diversification in non-normal tail distributions. Expected Shortfall (CVaR) cures this by measuring the conditional expected loss given that loss exceeds the VaR threshold. To compute via Monte Carlo, we simulate 100,000 price paths using Geometric Brownian Motion with stochastic volatility (Heston model) or Student-t distributions to capture fat tails, sorting terminal returns to extract the 1st percentile (VaR) and the average of the lowest 1% (CVaR).',
    tips: 'Mention subadditivity and fat tails. Quantitative interviewers immediately test for understanding of why normal distribution assumptions fail during market crashes.',
    recruiterRationale: 'Evaluates mathematical rigor in quantitative risk management and derivatives pricing.',
  },

  // ==========================================
  // MOBILE APP ENGINEER (iOS / ANDROID)
  // ==========================================
  {
    id: 'mob-1',
    role: 'Mobile App Engineer',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'How do you architect an offline-first mobile application with bidirectional synchronization, local database persistence, and network conflict resolution?',
    targetSkillGap: 'Mobile Architecture & Offline Sync',
    keyConcepts: ['Room / SQLite / Core Data', 'Sync Engine with Exponential Backoff', 'Last-Write-Wins vs Vector Clocks', 'Optimistic UI Updates'],
    exemplaryAnswer: 'An offline-first architecture treats local database storage (Room on Android or SwiftData/CoreData on iOS) as the single source of truth. UI components observe reactive queries (StateFlow / Combine) directly from local tables. When the user creates or edits content, mutations are immediately written locally with a pending_sync=true status flag and optimistic UI updates. A background Sync Engine listening to connectivity changes batches pending records to the backend when online. If network conflicts occur, non-critical fields use Last-Write-Wins based on server timestamp, while critical entities use three-way merge or prompt the user with interactive resolution.',
    tips: 'Mention battery life and data usage constraints—explain why background sync must respect WorkManager or BGTaskScheduler constraints.',
    recruiterRationale: 'Essential for mobile engineering candidates building consumer apps used in fluctuating cellular conditions.',
  },
  {
    id: 'mob-2',
    role: 'Mobile App Engineer',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'How do you achieve 60/120 FPS buttery smooth scrolling in complex feeds with dynamic cell heights, nested media, and heavy image loading?',
    targetSkillGap: 'Mobile Rendering & Frame Budget Optimization',
    keyConcepts: ['16.6ms / 8.3ms Frame Budget', 'View Recycling (RecyclerView / UICollectionView)', 'Off-Main-Thread Image Decoding', 'Prefetching & Async Layout'],
    exemplaryAnswer: 'To maintain 120 FPS (ProMotion / modern Android), each frame must render within 8.3ms on the main UI thread. Any dropped frame causes stutter. Solutions: (1) Off-main-thread image decoding: libraries like Coil or Kingfisher decode, downsample, and cache bitmaps in memory asynchronously so the main thread never touches raw byte decoding. (2) Flatten view hierarchies to avoid expensive nested layout measurement passes. (3) Cache dynamic cell heights or pre-calculate layout attributes off the main thread. (4) Implement prefetching to load items 5-10 rows ahead of the visible viewport.',
    tips: 'Mention the frame budget (16.6ms for 60fps, 8.3ms for 120fps) and how Instruments or Android Studio Profiler identifies CPU layout bottlenecks.',
    recruiterRationale: 'Evaluates mobile UI performance mastery.',
  },

  // ==========================================
  // ROBOTICS & EMBEDDED SYSTEMS ENGINEER
  // ==========================================
  {
    id: 'rob-1',
    role: 'Robotics & Embedded Engineer',
    category: 'Technical',
    difficulty: 'Mid',
    question: 'How do you design a non-blocking Interrupt Service Routine (ISR) for high-frequency sensor telemetry (IMU / LiDAR) over SPI or I2C without corrupting shared memory?',
    targetSkillGap: 'Embedded Systems & Low-Level Concurrency',
    keyConcepts: ['Keep ISR Short', 'Direct Memory Access (DMA)', 'Ring Buffer (Circular Queue)', 'Volatile Variables & Mutex vs Atomic Flags'],
    exemplaryAnswer: 'An Interrupt Service Routine (ISR) must be as short and fast as possible (<10 microseconds) because it blocks other interrupts and starves the RTOS scheduler. Never execute blocking I/O, delays, or memory allocations inside an ISR. For high-frequency telemetry, we configure Direct Memory Access (DMA) to stream bytes from the SPI peripheral directly into a circular ring buffer in RAM without CPU intervention. The ISR simply flags a semaphore or updates the ring buffer head pointer. A worker task in FreeRTOS waiting on the semaphore wakes up to parse the telemetry packet, protecting shared indices using atomic operations or critical sections.',
    tips: 'Explain why printf or malloc inside an ISR will crash embedded microcontrollers due to non-reentrancy.',
    recruiterRationale: 'Core test for real-time firmware, robotics, and IoT hardware engineering.',
  },
  {
    id: 'rob-2',
    role: 'Robotics & Embedded Engineer',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'What is Priority Inversion in a Real-Time Operating System (RTOS), and how do Priority Inheritance and Priority Ceiling protocols solve it?',
    targetSkillGap: 'Real-Time Operating Systems (RTOS)',
    keyConcepts: ['Mars Pathfinder Bug', 'Priority Inversion Scenario', 'Priority Inheritance Protocol', 'Priority Ceiling Protocol'],
    exemplaryAnswer: 'Priority Inversion occurs when a high-priority task (H) is indirectly preempted and blocked by a low-priority task (L). This happens when L acquires a shared mutex, and then a medium-priority task (M) preempts L because M has higher priority than L. If H now requests the mutex, it blocks waiting for L, but L cannot run because M is running! Thus, M effectively blocks H, causing deadline misses (famously seen in the Mars Pathfinder rover). Priority Inheritance solves this by temporarily elevating the priority of L to the priority of H until L releases the mutex. Priority Ceiling assigns each mutex a priority equal to the highest task that can ever lock it, guaranteeing at most one task blocked and eliminating deadlocks.',
    tips: 'Citing the Mars Pathfinder rover bug is a classic hallmark of seasoned embedded systems engineers.',
    recruiterRationale: 'Differentiates hobbyist Arduino developers from safety-critical aerospace and automotive engineers.',
  },

  // ==========================================
  // BIOINFORMATICS SCIENTIST
  // ==========================================
  {
    id: 'bio-1',
    role: 'Bioinformatics Scientist',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'How do you design a reproducible, containerized Next-Generation Sequencing (NGS) variant calling pipeline using Nextflow and Docker on cloud HPC clusters?',
    targetSkillGap: 'Computational Genomics & Workflow Orchestration',
    keyConcepts: ['Nextflow / Snakemake', 'GATK Best Practices', 'BWA-MEM Alignment', 'Slurm / AWS Batch Executor Integration'],
    exemplaryAnswer: 'A production NGS pipeline follows GATK Best Practices structured with Nextflow for reproducible pipeline orchestration. Input FASTQ reads undergo QC via FastQC and adapter trimming with Trimmomatic. Alignment against human reference genome GRCh38 is performed using BWA-MEM with read group tags. Post-alignment, Picard marks duplicate reads, followed by Base Quality Score Recalibration (BQSR). Variant calling is executed with GATK HaplotypeCaller producing GVCFs. Every process runs inside pinned Docker/Singularity containers, allowing seamless portability between on-premise Slurm HPC clusters and AWS Batch without changing pipeline code.',
    tips: 'Mention GATK Best Practices and why Nextflow/Snakemake handles resumption of failed pipeline steps from intermediate checkpoints.',
    recruiterRationale: 'Benchmark test for computational biology and clinical genomics pipeline roles.',
  },
  {
    id: 'bio-2',
    role: 'Bioinformatics Scientist',
    category: 'Technical',
    difficulty: 'Senior',
    question: 'How do you identify and remove batch effects in multi-center single-cell RNA-seq (scRNA-seq) datasets without removing real biological variation?',
    targetSkillGap: 'Single-Cell Genomics & High-Dimensional Correction',
    keyConcepts: ['Harmony / Seurat Integration', 'Mutual Nearest Neighbors (MNN)', 'Batch vs Biology Over-Correction', 'kBET / LISI Metrics'],
    exemplaryAnswer: 'Batch effects arise from differing sequencing depths, library preparation kits, or laboratory operators. Before correction, I inspect PCA and UMAP plots colored by batch versus cell-type markers. If cells cluster by sequencing date rather than cell type, batch effect is confirmed. For correction, I evaluate Harmony or scVI (variational autoencoders). Harmony iteratively projects cells into PCA space, clustering cells across batches and applying soft clustering weights to align shared cell states while preserving condition-specific clusters. To prevent over-correction (erasing true biological differences like disease vs healthy), I quantitatively benchmark integration using the Local Inverse Simpson\'s Index (LISI) and kBET metrics.',
    tips: 'Address the risk of over-correction: explain that naive regression of batch variables can eliminate disease-specific cell populations.',
    recruiterRationale: 'Evaluates advanced data science rigor in biotech and pharma drug discovery teams.',
  }
];
