import { CareerPrediction, ResumeData, SkillGap, SkillItem, RoadmapStage, ProjectRecommendation } from '../types';

export interface CareerProfile {
  id: string;
  title: string;
  description: string;
  avgSalary: string;
  demandGrowth: string;
  coreSkillWeights: Record<string, number>; // skillName -> weight (0 to 1)
  suitableRoles: string[];
}

export const CAREER_PROFILES: CareerProfile[] = [
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Extract actionable insights from complex datasets using machine learning, statistical modeling, and data visualization.',
    avgSalary: '$125,000 - $160,000',
    demandGrowth: '+22% (Very High)',
    coreSkillWeights: {
      'Python': 1.0,
      'Machine Learning': 0.95,
      'SQL': 0.9,
      'Statistics': 0.85,
      'Data Visualization': 0.8,
      'Pandas': 0.85,
      'Scikit-Learn': 0.8,
      'Deep Learning': 0.7,
      'R': 0.6,
      'Feature Engineering': 0.75,
      'A/B Testing': 0.65,
      'Communication': 0.7,
    },
    suitableRoles: ['Senior Data Scientist', 'Applied Scientist', 'Quantitative Analyst', 'Data Science Consultant'],
  },
  {
    id: 'ml-engineer',
    title: 'ML Engineer',
    description: 'Design, build, deploy, and scale machine learning systems and AI pipelines in production environments.',
    avgSalary: '$135,000 - $175,000',
    demandGrowth: '+28% (Extreme)',
    coreSkillWeights: {
      'Python': 1.0,
      'Machine Learning': 1.0,
      'PyTorch': 0.9,
      'TensorFlow': 0.85,
      'Docker': 0.8,
      'MLOps': 0.85,
      'System Architecture': 0.75,
      'Git': 0.7,
      'Kubernetes': 0.65,
      'AWS': 0.7,
      'REST APIs': 0.65,
      'C++': 0.6,
    },
    suitableRoles: ['AI Systems Engineer', 'ML Infrastructure Engineer', 'Deep Learning Engineer', 'MLOps Specialist'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    description: 'Analyze operational data, craft interactive dashboards, and deliver business intelligence to guide decision-making.',
    avgSalary: '$85,000 - $115,000',
    demandGrowth: '+18% (High)',
    coreSkillWeights: {
      'SQL': 1.0,
      'Excel': 0.9,
      'Tableau': 0.85,
      'Power BI': 0.8,
      'Data Visualization': 0.85,
      'Python': 0.7,
      'Communication': 0.9,
      'Problem Solving': 0.85,
      'A/B Testing': 0.6,
      'Statistics': 0.65,
    },
    suitableRoles: ['BI Analyst', 'Product Analyst', 'Business Data Analyst', 'Operations Analyst'],
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    description: 'Build applications powered by Large Language Models, generative AI pipelines, retrieval-augmented systems, and foundation models.',
    avgSalary: '$140,000 - $185,000',
    demandGrowth: '+35% (Explosive)',
    coreSkillWeights: {
      'Python': 1.0,
      'Generative AI / LLMs': 1.0,
      'LangChain': 0.85,
      'Vector Databases': 0.85,
      'PyTorch': 0.8,
      'REST APIs': 0.8,
      'Docker': 0.75,
      'Cloud Architecture': 0.7,
      'Prompt Engineering': 0.75,
      'Machine Learning': 0.8,
    },
    suitableRoles: ['GenAI Engineer', 'LLM Systems Architect', 'Cognitive Solutions Engineer'],
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    description: 'Architect, build, and maintain scalable data ingestion pipelines, data warehouses, and distributed processing infrastructure.',
    avgSalary: '$120,000 - $155,000',
    demandGrowth: '+24% (Very High)',
    coreSkillWeights: {
      'SQL': 1.0,
      'Python': 0.9,
      'Spark': 0.85,
      'Kafka': 0.8,
      'Airflow': 0.8,
      'Docker': 0.75,
      'AWS': 0.8,
      'PostgreSQL': 0.8,
      'Data Modeling': 0.85,
      'Git': 0.7,
    },
    suitableRoles: ['Big Data Engineer', 'ETL Developer', 'Data Platform Engineer', 'Analytics Engineer'],
  },
  {
    id: 'fullstack-dev',
    title: 'Full Stack Developer',
    description: 'Develop responsive frontend interfaces and high-performance backend microservices using modern web frameworks.',
    avgSalary: '$110,000 - $145,000',
    demandGrowth: '+20% (High)',
    coreSkillWeights: {
      'JavaScript': 1.0,
      'TypeScript': 0.9,
      'React': 0.95,
      'Node.js': 0.9,
      'SQL': 0.75,
      'REST APIs': 0.85,
      'Git': 0.8,
      'HTML/CSS': 0.8,
      'Docker': 0.65,
      'PostgreSQL': 0.7,
    },
    suitableRoles: ['Senior Frontend Engineer', 'Backend Specialist', 'Software Engineer', 'Web Architect'],
  },
];

/**
 * Supervised ML Similarity Calculation Engine
 */
export function calculateCareerPredictions(userSkills: SkillItem[]): {
  predictions: CareerPrediction[];
  overallMatch: CareerPrediction | null;
  skillGaps: SkillGap[];
} {
  const userSkillMap = new Map<string, number>();
  userSkills.forEach((s) => {
    userSkillMap.set(s.name.toLowerCase(), s.proficiency / 100);
  });

  const predictions: CareerPrediction[] = CAREER_PROFILES.map((profile) => {
    let weightedSum = 0;
    let maxPossibleWeight = 0;
    const matchingSkills: string[] = [];
    const missingSkills: string[] = [];
    const featureImportance: CareerPrediction['featureImportance'] = [];

    Object.entries(profile.coreSkillWeights).forEach(([skillName, weight]) => {
      maxPossibleWeight += weight;
      const userProficiency = userSkillMap.get(skillName.toLowerCase());

      if (userProficiency !== undefined && userProficiency > 0.1) {
        matchingSkills.push(skillName);
        const contribution = userProficiency * weight;
        weightedSum += contribution;

        const boostPct = Math.round((contribution / maxPossibleWeight) * 100 * 3.5);
        featureImportance.push({
          feature: skillName,
          weight: Math.min(boostPct, 30),
          description: `Strong proficiency in ${skillName} (${Math.round(userProficiency * 100)}%) aligns directly with key role expectations.`,
          type: 'positive',
        });
      } else {
        missingSkills.push(skillName);
        if (weight >= 0.75) {
          featureImportance.push({
            feature: `${skillName} (Missing)`,
            weight: -Math.round(weight * 12),
            description: `Core requirement ${skillName} is missing or low proficiency in current skill profile.`,
            type: 'gap',
          });
        }
      }
    });

    const rawMatch = maxPossibleWeight > 0 ? (weightedSum / maxPossibleWeight) * 100 : 0;
    // Scale match score nicely for students while preserving relative accuracy
    const matchPercentage = Math.min(98, Math.max(15, Math.round(rawMatch * 1.15 + 10)));

    featureImportance.sort((a, b) => Math.abs(b.weight) - Math.abs(a.weight));

    const topPositives = featureImportance.filter((f) => f.type === 'positive').slice(0, 3);
    const whyThisCareer = topPositives.length > 0
      ? `High score driven by strong alignment in ${topPositives.map((p) => p.feature).join(', ')}. Matches ${matchingSkills.length} of ${Object.keys(profile.coreSkillWeights).length} key competency areas.`
      : `Matches general foundational concepts, but key technical competencies in ${missingSkills.slice(0, 3).join(', ')} need strengthening.`;

    return {
      id: profile.id,
      title: profile.title,
      matchPercentage,
      description: profile.description,
      avgSalary: profile.avgSalary,
      demandGrowth: profile.demandGrowth,
      featureImportance: featureImportance.slice(0, 5),
      matchingSkills,
      missingSkills,
      whyThisCareer,
      suitableRoles: profile.suitableRoles,
    };
  });

  // Sort by match percentage descending
  predictions.sort((a, b) => b.matchPercentage - a.matchPercentage);

  const topPrediction = predictions[0] || null;

  // Generate skill gaps for the top career match
  const skillGaps: SkillGap[] = [];
  if (topPrediction) {
    topPrediction.missingSkills.forEach((skillName, idx) => {
      const profileWeight = CAREER_PROFILES.find((p) => p.id === topPrediction.id)?.coreSkillWeights[skillName] || 0.5;
      const priority = profileWeight >= 0.85 ? 'High' : profileWeight >= 0.7 ? 'Medium' : 'Low';
      
      skillGaps.push({
        id: `gap-${idx}`,
        requiredSkill: skillName,
        gapDescription: `Required for ${topPrediction.title}. Currently missing from extracted profile.`,
        priority,
        recommendedAction: `Complete a practical project or hands-on certification focusing on ${skillName}.`,
        targetCareer: topPrediction.title,
      });
    });
  }

  return {
    predictions,
    overallMatch: topPrediction,
    skillGaps,
  };
}

/**
 * Generate roadmap stages tailored to top target career.
 */
export function generateDefaultRoadmap(targetCareerTitle: string = 'Data Scientist'): RoadmapStage[] {
  const normalized = targetCareerTitle.toLowerCase();

  if (normalized.includes('full stack') || normalized.includes('web') || normalized.includes('frontend')) {
    return [
      {
        id: 'fs-stage-1',
        stepNumber: 1,
        title: '01 Modern JavaScript & TypeScript Architecture',
        description: 'Deepen asynchronous programming, ESNext features, TypeScript type safety, and DOM optimization.',
        skillsToMaster: ['JavaScript', 'TypeScript', 'Data Structures', 'ES6+'],
        status: 'completed',
        estimatedTime: '3 Weeks',
        resourcesCount: 14,
      },
      {
        id: 'fs-stage-2',
        stepNumber: 2,
        title: '02 Component Architecture & State Management (React)',
        description: 'Master modular React component design, custom hooks, context, state management, and Tailwind design systems.',
        skillsToMaster: ['React', 'HTML/CSS', 'Responsive Design', 'State Management'],
        status: 'completed',
        estimatedTime: '4 Weeks',
        resourcesCount: 16,
      },
      {
        id: 'fs-stage-3',
        stepNumber: 3,
        title: '03 Backend APIs & Relational Schemas (Node / PostgreSQL)',
        description: 'Architect scalable REST microservices, database transactions, connection pooling, and JWT authentication.',
        skillsToMaster: ['Node.js', 'PostgreSQL', 'SQL', 'REST APIs'],
        status: 'in_progress',
        estimatedTime: '4 Weeks',
        resourcesCount: 18,
      },
      {
        id: 'fs-stage-4',
        stepNumber: 4,
        title: '04 Cloud Containerization & DevOps (Docker)',
        description: 'Multi-stage Docker builds, docker-compose orchestration, environment variables, and CI/CD pipelines.',
        skillsToMaster: ['Docker', 'Git', 'CI/CD Pipelines', 'Cloud Deployment'],
        status: 'upcoming',
        estimatedTime: '3 Weeks',
        resourcesCount: 12,
      },
      {
        id: 'fs-stage-5',
        stepNumber: 5,
        title: '05 Real-time Systems & Caching (WebSockets / Redis)',
        description: 'Implement real-time bidirectional streaming with WebSockets and in-memory Redis caching layers.',
        skillsToMaster: ['WebSockets', 'Redis', 'Performance Optimization', 'Caching'],
        status: 'upcoming',
        estimatedTime: '3 Weeks',
        resourcesCount: 10,
      },
      {
        id: 'fs-stage-6',
        stepNumber: 6,
        title: '06 Distributed System Design & Full Stack Defense',
        description: 'Master high-availability architectural patterns, load balancing, API security, and mock interview defense.',
        skillsToMaster: ['System Design', 'API Security', 'Testing', 'Communication'],
        status: 'upcoming',
        estimatedTime: '2 Weeks',
        resourcesCount: 15,
      },
    ];
  }

  if (normalized.includes('data engineer') || normalized.includes('stream') || normalized.includes('etl')) {
    return [
      {
        id: 'de-stage-1',
        stepNumber: 1,
        title: '01 Data Modeling & Advanced SQL Optimization',
        description: 'Master star/snowflake schemas, dimensional modeling, indexing strategies, and complex window queries.',
        skillsToMaster: ['SQL', 'Data Modeling', 'PostgreSQL', 'Python'],
        status: 'completed',
        estimatedTime: '3 Weeks',
        resourcesCount: 12,
      },
      {
        id: 'de-stage-2',
        stepNumber: 2,
        title: '02 Distributed Computing & Big Data (Apache Spark)',
        description: 'Design distributed resilient datasets, Spark SQL transformations, partition tuning, and memory caching.',
        skillsToMaster: ['Spark', 'Distributed Computing', 'PySpark', 'Parquet / Iceberg'],
        status: 'completed',
        estimatedTime: '4 Weeks',
        resourcesCount: 15,
      },
      {
        id: 'de-stage-3',
        stepNumber: 3,
        title: '03 Real-time Event Streaming (Apache Kafka)',
        description: 'Build fault-tolerant event streams with Kafka topics, consumer groups, partition keys, and schema registries.',
        skillsToMaster: ['Kafka', 'Event-Driven Systems', 'Stream Processing'],
        status: 'in_progress',
        estimatedTime: '4 Weeks',
        resourcesCount: 14,
      },
      {
        id: 'de-stage-4',
        stepNumber: 4,
        title: '04 Pipeline Orchestration (Apache Airflow)',
        description: 'Author automated DAGs with dependency sensors, custom operators, retry policies, and telemetry alerts.',
        skillsToMaster: ['Airflow', 'Pipeline Orchestration', 'Monitoring'],
        status: 'upcoming',
        estimatedTime: '3 Weeks',
        resourcesCount: 12,
      },
      {
        id: 'de-stage-5',
        stepNumber: 5,
        title: '05 Cloud Data Warehousing & Containerization (Docker / AWS)',
        description: 'Deploy containerized pipelines with Docker, connect BigQuery/Redshift/Snowflake, and enforce data governance.',
        skillsToMaster: ['Docker', 'AWS', 'Data Warehouses', 'Security'],
        status: 'upcoming',
        estimatedTime: '3 Weeks',
        resourcesCount: 10,
      },
      {
        id: 'de-stage-6',
        stepNumber: 6,
        title: '06 Data Platform Reliability & Capstone Defense',
        description: 'Simulate disaster recovery, backfill strategies, pipeline idempotency, and present end-to-end data architecture.',
        skillsToMaster: ['Reliability Engineering', 'Testing', 'Communication'],
        status: 'upcoming',
        estimatedTime: '2 Weeks',
        resourcesCount: 15,
      },
    ];
  }

  // Default: Data Science / Machine Learning
  return [
    {
      id: 'stage-1',
      stepNumber: 1,
      title: '01 Mathematical & Programming Foundations',
      description: 'Solidify Linear Algebra, Multivariable Calculus, Probability Distributions, and Advanced Python scripting.',
      skillsToMaster: ['Python', 'Linear Algebra', 'NumPy', 'Data Structures'],
      status: 'completed',
      estimatedTime: '3 Weeks',
      resourcesCount: 12,
    },
    {
      id: 'stage-2',
      stepNumber: 2,
      title: '02 Data Manipulation & Exploratory Analysis',
      description: 'Master data cleaning, advanced SQL window functions, schema design, and interactive statistical visualization.',
      skillsToMaster: ['Pandas', 'PostgreSQL', 'Data Cleaning', 'Seaborn / Plotly'],
      status: 'completed',
      estimatedTime: '4 Weeks',
      resourcesCount: 15,
    },
    {
      id: 'stage-3',
      stepNumber: 3,
      title: '03 Supervised & Unsupervised Machine Learning',
      description: 'Implement regression, classification, clustering, cross-validation, and ensemble methods like XGBoost and Random Forests.',
      skillsToMaster: ['Scikit-Learn', 'Feature Engineering', 'Model Evaluation', 'Hyperparameter Tuning'],
      status: 'in_progress',
      estimatedTime: '5 Weeks',
      resourcesCount: 18,
    },
    {
      id: 'stage-4',
      stepNumber: 4,
      title: '04 Deep Learning & Modern Frameworks',
      description: 'Explore neural networks, transfer learning, computer vision, and transformer models using PyTorch.',
      skillsToMaster: ['PyTorch', 'Transformers', 'CNNs', 'NLP Embeddings'],
      status: 'upcoming',
      estimatedTime: '4 Weeks',
      resourcesCount: 14,
    },
    {
      id: 'stage-5',
      stepNumber: 5,
      title: '05 MLOps, Containerization & Production Deployment',
      description: 'Build REST APIs, containerize models using Docker, and set up CI/CD model monitoring in cloud infrastructure.',
      skillsToMaster: ['FastAPI', 'Docker', 'MLflow', 'Cloud Deployment'],
      status: 'upcoming',
      estimatedTime: '3 Weeks',
      resourcesCount: 10,
    },
    {
      id: 'stage-6',
      stepNumber: 6,
      title: '06 Technical Interview & Portfolio Defense',
      description: 'Practice system design, live coding assessments, behavioral STAR method, and portfolio presentation.',
      skillsToMaster: ['System Design', 'Mock Coding', 'Portfolio Review', 'Communication'],
      status: 'upcoming',
      estimatedTime: '2 Weeks',
      resourcesCount: 20,
    },
  ];
}

/**
 * Generate comprehensive working portfolio project recommendations tailored to individual roles and skill gaps.
 */
export function generateProjectRecommendations(targetCareer: string, missingSkills: string[]): ProjectRecommendation[] {
  const roleLower = targetCareer.toLowerCase();

  // Role 1: Full Stack Developer
  if (roleLower.includes('full stack') || roleLower.includes('software') || roleLower.includes('web')) {
    return [
      {
        id: 'fs-proj-1',
        title: 'High-Concurrency Real-Time Collaboration Canvas & Code Workspace',
        description: 'Architect a collaborative multi-user live workspace with synchronized text/canvas editing using WebSockets, Operational Transforms / CRDTs, React 19, TypeScript, and Redis pub/sub.',
        difficulty: 'Advanced',
        duration: '3 - 4 Weeks',
        keySkillsLearned: ['TypeScript', 'React', 'Node.js', 'WebSockets', 'Redis', 'Docker'],
        targetRole: targetCareer,
        rationale: 'Demonstrates mastery of full-stack asynchronous state synchronization, concurrency handling, and enterprise socket clustering.',
        steps: [
          'Design relational schema in PostgreSQL for document revision history and user permissions.',
          'Implement WebSocket room multiplexing on Node.js / Express backend with Redis adapter.',
          'Build responsive React frontend with optimistic UI updates and live cursor coordinates.',
          'Containerize client, API gateway, and caching tiers with automated Docker Compose orchestrations.',
        ],
      },
      {
        id: 'fs-proj-2',
        title: 'Distributed E-Commerce Microservices Platform with Saga Pattern',
        description: 'Develop an event-driven order processing, inventory reservation, and payment gateway simulation across independent Dockerized microservices.',
        difficulty: 'Intermediate',
        duration: '2 - 3 Weeks',
        keySkillsLearned: ['Node.js', 'REST APIs', 'PostgreSQL', 'Docker', 'System Architecture', 'Kafka'],
        targetRole: targetCareer,
        rationale: 'Shows production competence in designing decoupled distributed transaction flows, idempotency, and resilient API boundaries.',
        steps: [
          'Model domain events for OrderCreated, PaymentAuthorized, and InventoryDeducted.',
          'Implement transactional outbox pattern to prevent partial database failure states.',
          'Deploy an API Gateway with rate-limiting, JWT authentication, and Swagger OpenAPI documentation.',
        ],
      },
      {
        id: 'fs-proj-3',
        title: 'Serverless Developer Portfolio CMS with Webhook Automated Deployments',
        description: 'Build a JAMstack developer publication engine with markdown AST parsing, dynamic theme switcher, and instant search indexing.',
        difficulty: 'Beginner',
        duration: '1 - 2 Weeks',
        keySkillsLearned: ['React', 'TypeScript', 'TailwindCSS', 'REST APIs', 'Git'],
        targetRole: targetCareer,
        rationale: 'Essential proof of modern frontend craft, clean component decomposition, and mobile-first responsive styling.',
        steps: [
          'Implement accessible design system using TailwindCSS and semantic HTML5.',
          'Build full-text client search with fuzzy indexing across technical blog articles.',
          'Set up automated GitHub Actions CI/CD pipeline deploying to cloud hosting.',
        ],
      },
    ];
  }

  // Role 2: ML Engineer / AI Systems
  if (roleLower.includes('ml engineer') || roleLower.includes('machine learning')) {
    return [
      {
        id: 'ml-proj-1',
        title: 'Distributed Model Inference Gateway with Dynamic Batching & Triton/vLLM',
        description: 'Build a production-grade inference service that exposes low-latency gRPC and REST endpoints, dynamically batches requests, and tracks real-time GPU/CPU latency telemetry.',
        difficulty: 'Advanced',
        duration: '3 - 4 Weeks',
        keySkillsLearned: ['Python', 'PyTorch', 'Docker', 'Kubernetes', 'MLOps', 'REST APIs'],
        targetRole: targetCareer,
        rationale: 'Critical for top ML Engineering roles needing evidence of deploying deep learning models to high-throughput production clusters.',
        steps: [
          'Benchmark model throughput across varying concurrency levels using PyTorch C++ extensions.',
          'Implement dynamic request queue batching reducing p99 latency by 40%.',
          'Deploy Prometheus metrics monitoring token-per-second latency and memory utilization.',
        ],
      },
      {
        id: 'ml-proj-2',
        title: 'Automated Continuous Model Training & Feature Store Pipeline',
        description: 'Construct an end-to-end MLOps pipeline using Feast feature store, MLflow experiment tracking, and automated drift detection triggering model retraining.',
        difficulty: 'Intermediate',
        duration: '2 - 3 Weeks',
        keySkillsLearned: ['Python', 'Scikit-Learn', 'MLflow', 'Feature Engineering', 'Docker'],
        targetRole: targetCareer,
        rationale: 'Demonstrates deep familiarity with data drift, reproducibility, and automated lifecycle management.',
        steps: [
          'Engineer automated data validation checks using Great Expectations.',
          'Log model weights, hyperparameters, and ROC-AUC curves in centralized MLflow registry.',
          'Simulate production concept drift and trigger automated rollback strategies.',
        ],
      },
      {
        id: 'ml-proj-3',
        title: 'Computer Vision Defect Inspection System with On-Device Quantization',
        description: 'Train a lightweight convolutional neural network for real-time edge defect classification, applying INT8 quantization with ONNX Runtime.',
        difficulty: 'Intermediate',
        duration: '2 Weeks',
        keySkillsLearned: ['PyTorch', 'Computer Vision', 'Python', 'Model Optimization'],
        targetRole: targetCareer,
        rationale: 'Highlights model optimization skills and practical understanding of deployment hardware constraints.',
        steps: [
          'Collect and augment image dataset with photometric distortions.',
          'Fine-tune pre-trained MobileNetV3 with custom classification heads.',
          'Export and benchmark ONNX quantized model achieving 3x speedup on CPU.',
        ],
      },
    ];
  }

  // Role 3: Data Engineer
  if (roleLower.includes('data engineer') || roleLower.includes('big data') || roleLower.includes('cloud')) {
    return [
      {
        id: 'de-proj-1',
        title: 'Petabyte-Scale Real-Time Streaming Lakehouse with Spark & Kafka',
        description: 'Architect a lambda data streaming platform consuming 20,000 events/sec via Apache Kafka, windowing micro-batches in Spark Streaming, and writing to Delta Lake / Iceberg.',
        difficulty: 'Advanced',
        duration: '3 - 4 Weeks',
        keySkillsLearned: ['Apache Spark', 'Kafka', 'Python', 'SQL', 'Docker', 'AWS'],
        targetRole: targetCareer,
        rationale: 'Direct benchmark for Data Engineering roles at Tier-1 tech firms handling massive telemetry streams.',
        steps: [
          'Configure distributed Kafka broker cluster with partition balancing.',
          'Implement structured streaming aggregations with watermarking to handle out-of-order records.',
          'Establish ACID transaction guarantees and schema evolution using Delta Lake on object storage.',
        ],
      },
      {
        id: 'de-proj-2',
        title: 'Enterprise Airflow Orchestration & Data Quality Testing Framework',
        description: 'Build production Airflow DAGs extracting heterogeneous financial datasets, running dbt transformations in PostgreSQL, and automated Slack alert notifications.',
        difficulty: 'Intermediate',
        duration: '2 - 3 Weeks',
        keySkillsLearned: ['Airflow', 'Python', 'PostgreSQL', 'SQL', 'Data Modeling'],
        targetRole: targetCareer,
        rationale: 'Proves capability to manage resilient workflow dependencies, SLA monitoring, and data warehouse modeling.',
        steps: [
          'Define dimensional star schema models with fact and dimension tables.',
          'Implement custom Airflow operators with automatic exponential backoff retries.',
          'Integrate automated SQL regression tests verifying primary key uniqueness and non-null constraints.',
        ],
      },
      {
        id: 'de-proj-3',
        title: 'Automated Cloud Data Migration & CDC Ingestion Pipeline',
        description: 'Set up Change Data Capture (CDC) replicating PostgreSQL transactional updates into an analytical data warehouse with sub-minute sync.',
        difficulty: 'Intermediate',
        duration: '2 Weeks',
        keySkillsLearned: ['SQL', 'PostgreSQL', 'Docker', 'ETL Pipelines', 'AWS'],
        targetRole: targetCareer,
        rationale: 'Demonstrates modern data replication architectures without overloading primary production databases.',
        steps: [
          'Enable logical decoding on PostgreSQL write-ahead logs (WAL).',
          'Deploy containerized consumer translating binlog events into analytical append streams.',
          'Benchmark replica consistency and verify zero data-loss during failovers.',
        ],
      },
    ];
  }

  // Role 4: AI Engineer / GenAI
  if (roleLower.includes('ai engineer') || roleLower.includes('generative') || roleLower.includes('llm')) {
    return [
      {
        id: 'ai-proj-1',
        title: 'Enterprise Multimodal RAG Knowledge Engine with Hybrid Vector Search',
        description: 'Build a production Retrieval-Augmented Generation platform indexing technical PDFs, codebases, and audio recordings using Qdrant vector database, LangChain, and Gemini API.',
        difficulty: 'Advanced',
        duration: '3 - 4 Weeks',
        keySkillsLearned: ['Python', 'Generative AI / LLMs', 'Vector Databases', 'LangChain', 'REST APIs'],
        targetRole: targetCareer,
        rationale: 'The definitive project for AI Engineers building next-generation contextual enterprise copilot tools.',
        steps: [
          'Implement semantic chunking with metadata filtering across document hierarchies.',
          'Execute Reciprocal Rank Fusion (RRF) combining dense vector embeddings with BM25 lexical search.',
          'Build hallucination evaluation guardrails using automated LLM-as-a-Judge test suites.',
        ],
      },
      {
        id: 'ai-proj-2',
        title: 'Autonomous Multi-Agent Task Orchestrator with Function Calling',
        description: 'Develop an agentic multi-tool system where collaborative LLM agents break down complex technical goals, execute sandboxed Python code, and summarize findings.',
        difficulty: 'Advanced',
        duration: '2 - 3 Weeks',
        keySkillsLearned: ['Python', 'Generative AI / LLMs', 'FastAPI', 'Docker', 'REST APIs'],
        targetRole: targetCareer,
        rationale: 'Demonstrates state-of-the-art proficiency with agent loops, memory persistence, and sandboxed code execution.',
        steps: [
          'Define structured JSON schemas for function-calling tool registries.',
          'Implement memory retention across conversational turns using Redis key-value stores.',
          'Safely execute dynamic analysis scripts in isolated ephemeral Docker containers.',
        ],
      },
      {
        id: 'ai-proj-3',
        title: 'Fine-Tuned Domain Specialist LLM with LoRA & DPO Alignment',
        description: 'Fine-tune an open-source 7B parameter model on legal/medical query datasets using QLoRA, evaluating domain accuracy against baseline models.',
        difficulty: 'Intermediate',
        duration: '2 Weeks',
        keySkillsLearned: ['PyTorch', 'Generative AI / LLMs', 'Python', 'Transformers'],
        targetRole: targetCareer,
        rationale: 'Shows deep technical grasp of parameter-efficient adaptation, tokenization, and loss convergence.',
        steps: [
          'Curate and clean instruction-response pairs with prompt formatting templates.',
          'Configure 4-bit quantized QLoRA training run on GPU with HuggingFace PEFT.',
          'Evaluate perplexity and generate comparative benchmark reports against standard models.',
        ],
      },
    ];
  }

  // Default: Data Scientist
  return [
    {
      id: 'ds-proj-1',
      title: 'Production Customer Lifetime Value & Churn Prediction System',
      description: 'Engineer an end-to-end ML prediction pipeline ingesting customer behavioral metrics, generating SHAP explainability values, and serving live scored probabilities via FastAPI.',
      difficulty: 'Advanced',
      duration: '3 - 4 Weeks',
      keySkillsLearned: ['Python', 'Scikit-Learn', 'Feature Engineering', 'Docker', 'FastAPI', 'Statistics'],
      targetRole: targetCareer,
      rationale: `Directly targets high-visibility production competencies and addresses missing skills in ${missingSkills.slice(0, 2).join(' & ') || 'Deployment'}.`,
      steps: [
        'Perform exploratory data analysis and hypothesis testing on 50k+ user transaction logs.',
        'Engineer temporal lag, frequency, and monetary (RFM) feature aggregations.',
        'Train LightGBM and XGBoost classifiers with Bayesian hyperparameter optimization.',
        'Produce waterfall SHAP charts explaining model decisions for enterprise compliance.',
      ],
    },
    {
      id: 'ds-proj-2',
      title: 'Real-Time Financial Sentiment & Market Momentum Classifier',
      description: 'Construct an NLP sentiment analysis pipeline processing live stock news streams with fine-tuned FinBERT and interactive Plotly visualization.',
      difficulty: 'Intermediate',
      duration: '2 - 3 Weeks',
      keySkillsLearned: ['Python', 'NLP', 'Pandas', 'REST APIs', 'Data Visualization'],
      targetRole: targetCareer,
      rationale: 'Demonstrates strong applied NLP and quantitative statistical validation capabilities.',
      steps: [
        'Ingest news API webhooks and clean financial article text data.',
        'Tokenize and infer contextual sentiment embeddings using Transformer models.',
        'Backtest sentiment score correlation against price volatility using historical timeseries.',
      ],
    },
    {
      id: 'ds-proj-3',
      title: 'Interactive A/B Testing & Causal Inference Analytics Platform',
      description: 'Design a statistical hypothesis testing dashboard calculating sample size requirements, confidence intervals, p-values, and statistical power.',
      difficulty: 'Beginner',
      duration: '1 - 2 Weeks',
      keySkillsLearned: ['Statistics', 'Python', 'A/B Testing', 'Data Visualization', 'Pandas'],
      targetRole: targetCareer,
      rationale: 'Crucial for passing Product Data Science and Business Intelligence quantitative interview rounds.',
      steps: [
        'Simulate randomized control experiment telemetry across control and treatment groups.',
        'Calculate two-tailed t-tests, Mann-Whitney U non-parametric tests, and Bonferroni corrections.',
        'Deploy an interactive web calculator providing go/no-go product recommendations.',
      ],
    },
  ];
}

/**
 * Preset Profile 1: Data Science & ML Candidate (Alex Chen)
 */
export const SAMPLE_RESUME: ResumeData = {
  fileName: 'Alex_Chen_DataScience_Resume.pdf',
  uploadedAt: 'Just now',
  summary: 'Final year Computer Science student with strong foundations in Machine Learning, Python data analytics, and full-stack software development. Passionate about building predictive AI platforms and scalable data pipelines.',
  education: [
    {
      degree: 'B.S. in Computer Science (Data Science Track)',
      institution: 'University of Technology',
      year: '2022 - 2026',
      gpa: '3.85 / 4.0',
    },
  ],
  skills: [
    { id: 's1', name: 'Python', category: 'Programming', proficiency: 94, level: 'Expert', source: 'Extracted' },
    { id: 's2', name: 'SQL', category: 'Programming', proficiency: 88, level: 'Advanced', source: 'Extracted' },
    { id: 's3', name: 'Machine Learning', category: 'Machine Learning', proficiency: 90, level: 'Expert', source: 'Extracted' },
    { id: 's4', name: 'Pandas', category: 'Data Science', proficiency: 92, level: 'Expert', source: 'Extracted' },
    { id: 's5', name: 'Scikit-Learn', category: 'Machine Learning', proficiency: 86, level: 'Advanced', source: 'Extracted' },
    { id: 's6', name: 'TensorFlow', category: 'Machine Learning', proficiency: 75, level: 'Intermediate', source: 'Extracted' },
    { id: 's7', name: 'Data Visualization', category: 'Data Science', proficiency: 82, level: 'Advanced', source: 'Extracted' },
    { id: 's8', name: 'Statistics', category: 'Data Science', proficiency: 80, level: 'Advanced', source: 'Extracted' },
    { id: 's9', name: 'Git', category: 'Tools', proficiency: 88, level: 'Advanced', source: 'Extracted' },
    { id: 's10', name: 'REST APIs', category: 'Tools', proficiency: 84, level: 'Advanced', source: 'Extracted' },
    { id: 's11', name: 'Docker', category: 'Cloud', proficiency: 65, level: 'Intermediate', source: 'Extracted' },
    { id: 's12', name: 'Communication', category: 'Soft Skills', proficiency: 88, level: 'Advanced', source: 'Extracted' },
    { id: 's13', name: 'JavaScript', category: 'Programming', proficiency: 72, level: 'Intermediate', source: 'Extracted' },
    { id: 's14', name: 'C++', category: 'Programming', proficiency: 68, level: 'Intermediate', source: 'Extracted' },
  ],
  projects: [
    {
      title: 'Predictive Student Retention Analytics',
      techStack: ['Python', 'Scikit-Learn', 'Pandas', 'Streamlit'],
      description: 'Developed supervised classification model predicting academic retention with 89% accuracy across 5,000 student records.',
    },
    {
      title: 'Real-time Stock Sentiment Engine',
      techStack: ['Python', 'TensorFlow', 'BERT', 'FastAPI', 'React'],
      description: 'Engineered NLP sentiment analysis tool processing live financial news streams with interactive dashboard visualization.',
    },
  ],
  certifications: [
    { name: 'Google Data Analytics Professional Certificate', issuer: 'Coursera / Google', year: '2025' },
    { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2025' },
  ],
  experience: [
    {
      role: 'Data Science Intern',
      company: 'Nexus AI Solutions',
      period: 'Summer 2025',
      highlights: [
        'Automated feature extraction pipelines using Pandas & SQL, reducing data prep time by 35%.',
        'Built XGBoost model for customer segmentation, presenting findings to VP of Engineering.',
      ],
    },
  ],
  extractedKeywords: [
    'Python', 'Machine Learning', 'SQL', 'Pandas', 'Scikit-Learn', 'TensorFlow',
    'Data Analytics', 'Feature Engineering', 'REST APIs', 'Git', 'Docker',
    'Data Visualization', 'Statistics', 'NLP', 'BERT', 'Classification'
  ],
  resumeScore: 84,
  scoreBreakdown: {
    formatting: 90,
    keywords: 86,
    impact: 78,
    completeness: 82,
  },
};

/**
 * Preset Profile 2: Full Stack & Cloud Candidate (Sarah Jenkins)
 */
export const SAMPLE_RESUME_FULLSTACK: ResumeData = {
  fileName: 'Sarah_Jenkins_FullStack_Resume.pdf',
  uploadedAt: 'Just now',
  summary: 'Software Engineer specializing in modern JavaScript/TypeScript web architectures, scalable backend REST microservices, React, and containerized cloud deployment.',
  education: [
    {
      degree: 'B.S. in Software Engineering',
      institution: 'State Polytechnic University',
      year: '2022 - 2026',
      gpa: '3.90 / 4.0',
    },
  ],
  skills: [
    { id: 'fs1', name: 'JavaScript', category: 'Programming', proficiency: 95, level: 'Expert', source: 'Extracted' },
    { id: 'fs2', name: 'TypeScript', category: 'Programming', proficiency: 92, level: 'Expert', source: 'Extracted' },
    { id: 'fs3', name: 'React', category: 'Programming', proficiency: 94, level: 'Expert', source: 'Extracted' },
    { id: 'fs4', name: 'Node.js', category: 'Programming', proficiency: 90, level: 'Expert', source: 'Extracted' },
    { id: 'fs5', name: 'SQL', category: 'Programming', proficiency: 82, level: 'Advanced', source: 'Extracted' },
    { id: 'fs6', name: 'PostgreSQL', category: 'Programming', proficiency: 85, level: 'Advanced', source: 'Extracted' },
    { id: 'fs7', name: 'REST APIs', category: 'Tools', proficiency: 92, level: 'Expert', source: 'Extracted' },
    { id: 'fs8', name: 'HTML/CSS', category: 'Programming', proficiency: 90, level: 'Expert', source: 'Extracted' },
    { id: 'fs9', name: 'Docker', category: 'Cloud', proficiency: 78, level: 'Intermediate', source: 'Extracted' },
    { id: 'fs10', name: 'Git', category: 'Tools', proficiency: 90, level: 'Expert', source: 'Extracted' },
    { id: 'fs11', name: 'Communication', category: 'Soft Skills', proficiency: 88, level: 'Advanced', source: 'Extracted' },
    { id: 'fs12', name: 'Python', category: 'Programming', proficiency: 70, level: 'Intermediate', source: 'Extracted' },
  ],
  projects: [
    {
      title: 'Cloud-Native Collaborative Kanban Platform',
      techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
      description: 'Engineered real-time collaboration workspace with WebSocket synchronizations and role-based permissions.',
    },
  ],
  certifications: [
    { name: 'Meta Front-End Developer Certificate', issuer: 'Meta', year: '2025' },
  ],
  experience: [
    {
      role: 'Full Stack Engineering Intern',
      company: 'CloudScale Labs',
      period: 'Summer 2025',
      highlights: [
        'Architected React component library adopted across 3 engineering teams.',
        'Optimized PostgreSQL queries reducing average API latency by 42%.',
      ],
    },
  ],
  extractedKeywords: [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs',
    'HTML/CSS', 'Docker', 'Git', 'Frontend Architecture', 'WebSockets'
  ],
  resumeScore: 89,
  scoreBreakdown: {
    formatting: 92,
    keywords: 90,
    impact: 85,
    completeness: 88,
  },
};

/**
 * Preset Profile 3: Data Engineer & MLOps (Marcus Rivera)
 */
export const SAMPLE_RESUME_DATA_ENGINEER: ResumeData = {
  fileName: 'Marcus_Rivera_DataEngineer_Resume.pdf',
  uploadedAt: 'Just now',
  summary: 'Data Engineer focused on distributed batch/streaming pipelines, Kafka messaging, Apache Spark, PostgreSQL data warehouses, and Dockerized infrastructure.',
  education: [
    {
      degree: 'B.S. in Computer Information Systems',
      institution: 'Institute of Applied Technology',
      year: '2022 - 2026',
      gpa: '3.78 / 4.0',
    },
  ],
  skills: [
    { id: 'de1', name: 'SQL', category: 'Programming', proficiency: 96, level: 'Expert', source: 'Extracted' },
    { id: 'de2', name: 'Python', category: 'Programming', proficiency: 90, level: 'Expert', source: 'Extracted' },
    { id: 'de3', name: 'Spark', category: 'Cloud', proficiency: 85, level: 'Advanced', source: 'Extracted' },
    { id: 'de4', name: 'Kafka', category: 'Cloud', proficiency: 82, level: 'Advanced', source: 'Extracted' },
    { id: 'de5', name: 'Airflow', category: 'Cloud', proficiency: 80, level: 'Advanced', source: 'Extracted' },
    { id: 'de6', name: 'PostgreSQL', category: 'Programming', proficiency: 92, level: 'Expert', source: 'Extracted' },
    { id: 'de7', name: 'Docker', category: 'Cloud', proficiency: 85, level: 'Advanced', source: 'Extracted' },
    { id: 'de8', name: 'AWS', category: 'Cloud', proficiency: 80, level: 'Advanced', source: 'Extracted' },
    { id: 'de9', name: 'Data Modeling', category: 'Data Science', proficiency: 88, level: 'Advanced', source: 'Extracted' },
    { id: 'de10', name: 'Git', category: 'Tools', proficiency: 86, level: 'Advanced', source: 'Extracted' },
    { id: 'de11', name: 'Machine Learning', category: 'Machine Learning', proficiency: 65, level: 'Intermediate', source: 'Extracted' },
  ],
  projects: [
    {
      title: 'High-Throughput Financial Stream Ingestion',
      techStack: ['Python', 'Kafka', 'Spark', 'PostgreSQL', 'Docker'],
      description: 'Constructed streaming architecture processing 20k events/sec with sub-second aggregate window updates.',
    },
  ],
  certifications: [
    { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: '2025' },
  ],
  experience: [
    {
      role: 'Data Engineering Intern',
      company: 'Streamline Data Corp',
      period: 'Summer 2025',
      highlights: [
        'Built Airflow DAGs managing daily ETL jobs transforming 50GB+ telemetry logs.',
        'Containerized pipeline workers reducing deployment cycle times by 50%.',
      ],
    },
  ],
  extractedKeywords: [
    'SQL', 'Python', 'Spark', 'Kafka', 'Airflow', 'PostgreSQL', 'Docker',
    'AWS', 'Data Modeling', 'ETL Pipelines', 'Streaming'
  ],
  resumeScore: 86,
  scoreBreakdown: {
    formatting: 88,
    keywords: 88,
    impact: 82,
    completeness: 86,
  },
};

export interface DemoProfileItem {
  id: string;
  label: string;
  studentName: string;
  targetRole: string;
  field: string;
  university: string;
  cgpa: string;
  resume: ResumeData;
}

export const DEMO_PROFILES: DemoProfileItem[] = [
  {
    id: 'alex',
    label: 'Data Science & AI',
    studentName: 'Alex Chen',
    targetRole: 'Data Scientist',
    field: 'Artificial Intelligence & Statistics',
    university: 'University of Technology',
    cgpa: '3.85 / 4.0 (8.9 CGPA)',
    resume: SAMPLE_RESUME,
  },
  {
    id: 'sarah',
    label: 'Full Stack & Cloud',
    studentName: 'Sarah Jenkins',
    targetRole: 'Full Stack Developer',
    field: 'Web & Distributed Systems',
    university: 'State Polytechnic University',
    cgpa: '3.90 / 4.0 (9.1 CGPA)',
    resume: SAMPLE_RESUME_FULLSTACK,
  },
  {
    id: 'marcus',
    label: 'Data Engineering & MLOps',
    studentName: 'Marcus Rivera',
    targetRole: 'Data Engineer',
    field: 'Big Data & Cloud Pipelines',
    university: 'Institute of Applied Technology',
    cgpa: '3.78 / 4.0 (8.7 CGPA)',
    resume: SAMPLE_RESUME_DATA_ENGINEER,
  },
  {
    id: 'priya',
    label: 'AI & GenAI Systems',
    studentName: 'Priya Sharma',
    targetRole: 'AI Engineer',
    field: 'Generative AI & LLMs',
    university: 'National Institute of Technology',
    cgpa: '9.4 / 10.0',
    resume: {
      fileName: 'Priya_Sharma_AIEngineer_Resume.pdf',
      summary: 'Specialized in Large Language Models, agent orchestration, fine-tuning LLaMA models with QLoRA, and multimodal RAG vector search pipelines.',
      education: [{ degree: 'B.Tech in Computer Science (AI Specialization)', institution: 'National Institute of Technology', year: '2022 - 2026', gpa: '9.4 / 10.0' }],
      skills: [
        { id: 'ps1', name: 'Python', category: 'Programming', proficiency: 96, level: 'Expert', source: 'Extracted' },
        { id: 'ps2', name: 'Generative AI / LLMs', category: 'Machine Learning', proficiency: 95, level: 'Expert', source: 'Extracted' },
        { id: 'ps3', name: 'LangChain', category: 'Machine Learning', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'ps4', name: 'Vector Databases', category: 'Tools', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'ps5', name: 'PyTorch', category: 'Machine Learning', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'ps6', name: 'REST APIs', category: 'Tools', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'ps7', name: 'Docker', category: 'Cloud', proficiency: 82, level: 'Advanced', source: 'Extracted' },
        { id: 'ps8', name: 'Prompt Engineering', category: 'Machine Learning', proficiency: 94, level: 'Expert', source: 'Extracted' },
      ],
      projects: [{ title: 'Autonomous Multi-Agent Legal Document Analyzer', techStack: ['Python', 'LangChain', 'Qdrant', 'Gemini API'], description: 'Multi-agent LLM workflow cross-examining enterprise contracts with grounded citation verification.' }],
      certifications: [{ name: 'DeepLearning.AI Generative AI with LLMs', issuer: 'Coursera', year: '2025' }],
      experience: [{ role: 'Generative AI Research Intern', company: 'DeepCognition Labs', period: 'Summer 2025', highlights: ['Fine-tuned 7B parameter reasoning model reducing hallucination by 42%.'] }],
      extractedKeywords: ['Python', 'LLMs', 'LangChain', 'Vector Databases', 'PyTorch', 'Prompt Engineering', 'Docker'],
      resumeScore: 92,
      scoreBreakdown: { formatting: 94, keywords: 95, impact: 90, completeness: 90 },
    },
  },
  {
    id: 'vikram',
    label: 'Cybersecurity & Defense',
    studentName: 'Vikram Malhotra',
    targetRole: 'Cybersecurity Engineer',
    field: 'Network Security & Penetration Testing',
    university: 'IIT Madras',
    cgpa: '8.8 / 10.0',
    resume: {
      fileName: 'Vikram_Malhotra_Security_Resume.pdf',
      summary: 'Cybersecurity researcher with deep focus on application security auditing, reverse engineering, SIEM event correlation, and cloud zero-trust architectures.',
      education: [{ degree: 'B.Tech in Information Security', institution: 'IIT Madras', year: '2022 - 2026', gpa: '8.8 / 10.0' }],
      skills: [
        { id: 'vm1', name: 'Python', category: 'Programming', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'vm2', name: 'Linux', category: 'Tools', proficiency: 95, level: 'Expert', source: 'Extracted' },
        { id: 'vm3', name: 'Networking', category: 'Tools', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'vm4', name: 'Cryptography', category: 'Programming', proficiency: 86, level: 'Advanced', source: 'Extracted' },
        { id: 'vm5', name: 'C++', category: 'Programming', proficiency: 84, level: 'Advanced', source: 'Extracted' },
        { id: 'vm6', name: 'Docker', category: 'Cloud', proficiency: 80, level: 'Advanced', source: 'Extracted' },
      ],
      projects: [{ title: 'Automated Vulnerability Scanner & Threat Intelligence Hub', techStack: ['Python', 'Snort', 'Wireshark', 'Docker'], description: 'Network packet inspector capturing anomalies and matching against CVE database.' }],
      certifications: [{ name: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council', year: '2025' }],
      experience: [{ role: 'SOC Analyst Intern', company: 'SecureNet Global', period: 'Summer 2025', highlights: ['Triaged 200+ security alerts daily and authored automated incident playbooks.'] }],
      extractedKeywords: ['Security', 'Linux', 'Networking', 'Python', 'Cryptography', 'SIEM'],
      resumeScore: 88,
      scoreBreakdown: { formatting: 90, keywords: 90, impact: 85, completeness: 87 },
    },
  },
  {
    id: 'elena',
    label: 'Quantitative Finance & Trading',
    studentName: 'Elena Rostova',
    targetRole: 'Quantitative Analyst',
    field: 'Financial Mathematics & Low-Latency C++',
    university: 'Oxford University / CMU',
    cgpa: '3.96 / 4.0 (9.6 CGPA)',
    resume: {
      fileName: 'Elena_Rostova_Quant_Resume.pdf',
      summary: 'Mathematical finance specialist building algorithmic trading backtesting engines, stochastic volatility models, and high-performance execution systems.',
      education: [{ degree: 'B.S. in Mathematics & Computational Finance', institution: 'Carnegie Mellon University', year: '2022 - 2026', gpa: '3.96 / 4.0' }],
      skills: [
        { id: 'er1', name: 'C++', category: 'Programming', proficiency: 95, level: 'Expert', source: 'Extracted' },
        { id: 'er2', name: 'Python', category: 'Programming', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'er3', name: 'Probability & Statistics', category: 'Data Science', proficiency: 96, level: 'Expert', source: 'Extracted' },
        { id: 'er4', name: 'Algorithms', category: 'Programming', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'er5', name: 'SQL', category: 'Programming', proficiency: 86, level: 'Advanced', source: 'Extracted' },
        { id: 'er6', name: 'Linux', category: 'Tools', proficiency: 88, level: 'Advanced', source: 'Extracted' },
      ],
      projects: [{ title: 'Order Book Matching Engine & High-Frequency Backtester', techStack: ['C++20', 'Python', 'Boost.Asio'], description: 'Simulated sub-microsecond electronic trading exchange matching engine processing L2 market data.' }],
      certifications: [{ name: 'CQF Certificate in Quantitative Finance', issuer: 'Fitch Learning', year: '2025' }],
      experience: [{ role: 'Quantitative Trading Summer Intern', company: 'Hudson River Trading', period: 'Summer 2025', highlights: ['Implemented statistical arbitrage signal yielding 1.8 Sharpe ratio in backtests.'] }],
      extractedKeywords: ['C++', 'Python', 'Probability', 'Algorithms', 'Low Latency', 'Finance'],
      resumeScore: 95,
      scoreBreakdown: { formatting: 96, keywords: 96, impact: 94, completeness: 95 },
    },
  },
  {
    id: 'arjun',
    label: 'DevOps & Cloud Architect',
    studentName: 'Arjun Patel',
    targetRole: 'DevOps Engineer',
    field: 'Site Reliability & Kubernetes Infrastructure',
    university: 'BITS Pilani',
    cgpa: '8.6 / 10.0',
    resume: {
      fileName: 'Arjun_Patel_DevOps_Resume.pdf',
      summary: 'Infrastructure engineer automating multi-cloud Kubernetes clusters, GitOps pipelines with ArgoCD, and infrastructure as code with Terraform.',
      education: [{ degree: 'B.E. in Computer Science', institution: 'BITS Pilani', year: '2022 - 2026', gpa: '8.6 / 10.0' }],
      skills: [
        { id: 'ap1', name: 'Kubernetes', category: 'Cloud', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'ap2', name: 'Docker', category: 'Cloud', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'ap3', name: 'AWS', category: 'Cloud', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'ap4', name: 'Terraform', category: 'Cloud', proficiency: 86, level: 'Advanced', source: 'Extracted' },
        { id: 'ap5', name: 'Linux', category: 'Tools', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'ap6', name: 'Python', category: 'Programming', proficiency: 85, level: 'Advanced', source: 'Extracted' },
        { id: 'ap7', name: 'Git', category: 'Tools', proficiency: 92, level: 'Expert', source: 'Extracted' },
      ],
      projects: [{ title: 'Multi-Region GitOps Kubernetes Deployment Pipeline', techStack: ['Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus', 'AWS'], description: 'Automated blue-green canary deployment framework across hybrid cloud clusters.' }],
      certifications: [{ name: 'Certified Kubernetes Administrator (CKA)', issuer: 'Cloud Native Computing Foundation', year: '2025' }],
      experience: [{ role: 'Cloud Platform Intern', company: 'CloudScale Technologies', period: 'Summer 2025', highlights: ['Cut AWS cluster provisioning time by 65% using modular Terraform code.'] }],
      extractedKeywords: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'Linux', 'GitOps', 'CI/CD'],
      resumeScore: 90,
      scoreBreakdown: { formatting: 92, keywords: 94, impact: 86, completeness: 88 },
    },
  },
  {
    id: 'chloe',
    label: 'Mobile iOS / Swift Specialist',
    studentName: 'Chloe Dubois',
    targetRole: 'Mobile iOS Engineer',
    field: 'Native Mobile Engineering',
    university: 'McGill University',
    cgpa: '3.82 / 4.0',
    resume: {
      fileName: 'Chloe_Dubois_iOS_Resume.pdf',
      summary: 'iOS developer with 3 published App Store applications using SwiftUI, Combine reactive pipelines, CoreData, and Apple CoreML on-device vision.',
      education: [{ degree: 'B.S. in Software Engineering', institution: 'McGill University', year: '2022 - 2026', gpa: '3.82 / 4.0' }],
      skills: [
        { id: 'cd1', name: 'Swift', category: 'Programming', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'cd2', name: 'SwiftUI', category: 'Programming', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'cd3', name: 'iOS SDK', category: 'Tools', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'cd4', name: 'REST APIs', category: 'Tools', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'cd5', name: 'Git', category: 'Tools', proficiency: 90, level: 'Expert', source: 'Extracted' },
      ],
      projects: [{ title: 'PulseTrack - On-Device Health Analytics iOS App', techStack: ['SwiftUI', 'CoreData', 'HealthKit', 'CoreML'], description: 'App Store product analyzing cardiac telemetry with 25,000+ monthly active users.' }],
      certifications: [{ name: 'Apple Certified App Developer', issuer: 'Apple', year: '2025' }],
      experience: [{ role: 'iOS Developer Intern', company: 'AppWorks Studio', period: 'Summer 2025', highlights: ['Refactored UIKit legacy screens into declarative SwiftUI reducing codebase by 30%.'] }],
      extractedKeywords: ['Swift', 'SwiftUI', 'iOS SDK', 'CoreData', 'REST APIs', 'Mobile Architecture'],
      resumeScore: 89,
      scoreBreakdown: { formatting: 90, keywords: 90, impact: 88, completeness: 88 },
    },
  },
  {
    id: 'zain',
    label: 'Robotics & Autonomous Systems',
    studentName: 'Zain Al-Mansoor',
    targetRole: 'Robotics Software Engineer',
    field: 'Autonomous Driving & ROS2',
    university: 'Georgia Tech',
    cgpa: '3.88 / 4.0 (9.0 CGPA)',
    resume: {
      fileName: 'Zain_Mansoor_Robotics_Resume.pdf',
      summary: 'Autonomous systems engineer developing ROS2 navigation stacks, SLAM point-cloud algorithms, Kalman filtering, and real-time C++ robot control.',
      education: [{ degree: 'B.S. in Mechanical & Computer Engineering', institution: 'Georgia Institute of Technology', year: '2022 - 2026', gpa: '3.88 / 4.0' }],
      skills: [
        { id: 'zm1', name: 'C++', category: 'Programming', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'zm2', name: 'Python', category: 'Programming', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'zm3', name: 'ROS2', category: 'Tools', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'zm4', name: 'Computer Vision', category: 'Machine Learning', proficiency: 85, level: 'Advanced', source: 'Extracted' },
        { id: 'zm5', name: 'Linux', category: 'Tools', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'zm6', name: 'Docker', category: 'Cloud', proficiency: 82, level: 'Advanced', source: 'Extracted' },
      ],
      projects: [{ title: 'Autonomous LiDAR SLAM Ground Vehicle Navigation', techStack: ['ROS2', 'C++', 'OpenCV', 'Gazebo'], description: 'Mobile robot navigating dynamic obstacles with real-time occupancy grid mapping.' }],
      certifications: [{ name: 'Robotics Specialization', issuer: 'University of Pennsylvania / Coursera', year: '2025' }],
      experience: [{ role: 'Autonomous Vehicle Intern', company: 'Wayve Autonomy', period: 'Summer 2025', highlights: ['Optimized trajectory planning node running at 100Hz on Nvidia Jetson Orin.'] }],
      extractedKeywords: ['C++', 'ROS2', 'Python', 'Robotics', 'Computer Vision', 'Linux'],
      resumeScore: 91,
      scoreBreakdown: { formatting: 92, keywords: 92, impact: 88, completeness: 90 },
    },
  },
  {
    id: 'ananya',
    label: 'Product Analytics & BI Specialist',
    studentName: 'Ananya Reddy',
    targetRole: 'Data Analyst',
    field: 'Business Intelligence & Experimentation',
    university: 'Delhi University / ISB',
    cgpa: '8.9 / 10.0',
    resume: {
      fileName: 'Ananya_Reddy_DataAnalyst_Resume.pdf',
      summary: 'Data analyst expert in SQL complex queries, Tableau executive dashboards, A/B hypothesis testing, and user funnel cohort analysis.',
      education: [{ degree: 'B.Sc. in Statistics & Economics', institution: 'Delhi University', year: '2022 - 2026', gpa: '8.9 / 10.0' }],
      skills: [
        { id: 'ar1', name: 'SQL', category: 'Programming', proficiency: 95, level: 'Expert', source: 'Extracted' },
        { id: 'ar2', name: 'Tableau', category: 'Data Science', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'ar3', name: 'Python', category: 'Programming', proficiency: 84, level: 'Advanced', source: 'Extracted' },
        { id: 'ar4', name: 'Data Visualization', category: 'Data Science', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'ar5', name: 'Statistics', category: 'Data Science', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'ar6', name: 'Excel', category: 'Tools', proficiency: 92, level: 'Expert', source: 'Extracted' },
      ],
      projects: [{ title: 'SaaS Churn Attribution & Conversion Funnel Dashboard', techStack: ['SQL', 'Tableau', 'BigQuery', 'Python'], description: 'Multi-tab business intelligence dashboard tracking MRR cohort retention and CAC.' }],
      certifications: [{ name: 'Tableau Certified Data Analyst', issuer: 'Salesforce', year: '2025' }],
      experience: [{ role: 'Business Intelligence Intern', company: 'Swiggy', period: 'Summer 2025', highlights: ['Analyzed 500k customer order records, identifying order drop-off bottlenecks.'] }],
      extractedKeywords: ['SQL', 'Tableau', 'Python', 'Data Visualization', 'A/B Testing', 'Excel'],
      resumeScore: 89,
      scoreBreakdown: { formatting: 92, keywords: 90, impact: 86, completeness: 88 },
    },
  },
  {
    id: 'daniel',
    label: 'Backend & Distributed Systems',
    studentName: 'Daniel Kim',
    targetRole: 'Backend Engineer',
    field: 'High-Concurrency Golang Microservices',
    university: 'University of Washington',
    cgpa: '3.86 / 4.0',
    resume: {
      fileName: 'Daniel_Kim_Backend_Resume.pdf',
      summary: 'Backend software engineer architecting Go and Java microservices, Kafka event queues, and low-latency PostgreSQL database caches.',
      education: [{ degree: 'B.S. in Computer Science', institution: 'University of Washington', year: '2022 - 2026', gpa: '3.86 / 4.0' }],
      skills: [
        { id: 'dk1', name: 'Go', category: 'Programming', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'dk2', name: 'Distributed Systems', category: 'Cloud', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'dk3', name: 'PostgreSQL', category: 'Programming', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'dk4', name: 'Kafka', category: 'Cloud', proficiency: 86, level: 'Advanced', source: 'Extracted' },
        { id: 'dk5', name: 'Docker', category: 'Cloud', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'dk6', name: 'REST APIs', category: 'Tools', proficiency: 92, level: 'Expert', source: 'Extracted' },
      ],
      projects: [{ title: 'Distributed Key-Value Store with Raft Consensus', techStack: ['Go', 'gRPC', 'Protobuf', 'Raft'], description: 'Linearizable fault-tolerant key-value store with leader election and log compaction.' }],
      certifications: [{ name: 'AWS Certified Developer Associate', issuer: 'Amazon Web Services', year: '2025' }],
      experience: [{ role: 'Backend Engineering Intern', company: 'Lyft', period: 'Summer 2025', highlights: ['Built driver location geohashing service serving 15,000 queries per second.'] }],
      extractedKeywords: ['Go', 'Distributed Systems', 'PostgreSQL', 'Kafka', 'Docker', 'gRPC'],
      resumeScore: 91,
      scoreBreakdown: { formatting: 92, keywords: 93, impact: 88, completeness: 90 },
    },
  },
  {
    id: 'fatima',
    label: 'Bioinformatics & Computational Biology',
    studentName: 'Fatima Zahra',
    targetRole: 'Bioinformatics Scientist',
    field: 'Genomics & Biostatistics',
    university: 'Imperial College London',
    cgpa: '3.91 / 4.0 (9.2 CGPA)',
    resume: {
      fileName: 'Fatima_Zahra_Bioinformatics_Resume.pdf',
      summary: 'Computational biologist analyzing genomic variant callsets, RNA-seq differential expression, and AlphaFold protein structural docking.',
      education: [{ degree: 'B.Sc. in Bioinformatics', institution: 'Imperial College London', year: '2022 - 2026', gpa: '3.91 / 4.0' }],
      skills: [
        { id: 'fz1', name: 'Python', category: 'Programming', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'fz2', name: 'R', category: 'Programming', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'fz3', name: 'Biostatistics', category: 'Data Science', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'fz4', name: 'Machine Learning', category: 'Machine Learning', proficiency: 85, level: 'Advanced', source: 'Extracted' },
        { id: 'fz5', name: 'SQL', category: 'Programming', proficiency: 82, level: 'Advanced', source: 'Extracted' },
      ],
      projects: [{ title: 'Genomic Single-Nucleotide Polymorphism Variant Classifier', techStack: ['Python', 'Biopython', 'Scikit-Learn', 'NCBI API'], description: 'Classified functional pathogenicity of non-coding cancer variants across ClinVar datasets.' }],
      certifications: [{ name: 'Genomic Data Science Specialization', issuer: 'Johns Hopkins University', year: '2025' }],
      experience: [{ role: 'Bioinformatics Intern', company: 'Wellcome Sanger Institute', period: 'Summer 2025', highlights: ['Automated Nextflow variant annotation pipeline processing 100+ whole-exome samples.'] }],
      extractedKeywords: ['Python', 'R', 'Bioinformatics', 'Genomics', 'Biostatistics', 'Machine Learning'],
      resumeScore: 90,
      scoreBreakdown: { formatting: 90, keywords: 92, impact: 88, completeness: 90 },
    },
  },
  {
    id: 'lucas',
    label: 'Embedded Systems & IoT Firmware',
    studentName: 'Lucas Silva',
    targetRole: 'Embedded Firmware Engineer',
    field: 'Microcontrollers & Real-Time OS',
    university: 'University of Waterloo',
    cgpa: '3.84 / 4.0',
    resume: {
      fileName: 'Lucas_Silva_Embedded_Resume.pdf',
      summary: 'Low-level engineer programming ARM Cortex microcontrollers, FreeRTOS scheduling, SPI/I2C peripheral drivers, and low-power BLE protocols.',
      education: [{ degree: 'B.A.Sc in Computer Engineering', institution: 'University of Waterloo', year: '2022 - 2026', gpa: '3.84 / 4.0' }],
      skills: [
        { id: 'ls1', name: 'C', category: 'Programming', proficiency: 96, level: 'Expert', source: 'Extracted' },
        { id: 'ls2', name: 'C++', category: 'Programming', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'ls3', name: 'Linux', category: 'Tools', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'ls4', name: 'Git', category: 'Tools', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'ls5', name: 'Python', category: 'Programming', proficiency: 82, level: 'Advanced', source: 'Extracted' },
      ],
      projects: [{ title: 'FreeRTOS Multi-Sensor Industrial Telemetry Node', techStack: ['C', 'STM32', 'FreeRTOS', 'SPI', 'BLE'], description: 'Low-power industrial sensor hub with DMA ring buffers and over-the-air firmware updates.' }],
      certifications: [{ name: 'Embedded Systems Architecture', issuer: 'Arm Education', year: '2025' }],
      experience: [{ role: 'Firmware Engineering Intern', company: 'Qualcomm', period: 'Summer 2025', highlights: ['Wrote low-level I2C bus device drivers for next-generation power management chips.'] }],
      extractedKeywords: ['C', 'C++', 'ARM', 'FreeRTOS', 'Embedded', 'Firmware'],
      resumeScore: 88,
      scoreBreakdown: { formatting: 90, keywords: 90, impact: 86, completeness: 87 },
    },
  },
  {
    id: 'sophia',
    label: 'Frontend UI/UX & Graphics Engineer',
    studentName: 'Sophia Martinez',
    targetRole: 'Frontend UI Engineer',
    field: 'Design Systems & 3D WebGL',
    university: 'Stanford University',
    cgpa: '3.92 / 4.0 (9.3 CGPA)',
    resume: {
      fileName: 'Sophia_Martinez_Frontend_Resume.pdf',
      summary: 'Frontend specialist crafting fluid 60FPS browser experiences, micro-animations, accessible design tokens, and Three.js 3D shaders.',
      education: [{ degree: 'B.S. in Symbolic Systems & HCI', institution: 'Stanford University', year: '2022 - 2026', gpa: '3.92 / 4.0' }],
      skills: [
        { id: 'sm1', name: 'TypeScript', category: 'Programming', proficiency: 95, level: 'Expert', source: 'Extracted' },
        { id: 'sm2', name: 'React', category: 'Programming', proficiency: 96, level: 'Expert', source: 'Extracted' },
        { id: 'sm3', name: 'HTML/CSS', category: 'Programming', proficiency: 96, level: 'Expert', source: 'Extracted' },
        { id: 'sm4', name: 'Three.js / WebGL', category: 'Tools', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'sm5', name: 'TailwindCSS', category: 'Tools', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'sm6', name: 'Git', category: 'Tools', proficiency: 90, level: 'Expert', source: 'Extracted' },
      ],
      projects: [{ title: 'Cosmic 3D Spatial Knowledge Explorer', techStack: ['React', 'Three.js', 'TypeScript', 'TailwindCSS', 'Framer Motion'], description: 'Interactive browser universe mapping Wikipedia concept connections in 3D WebGL space.' }],
      certifications: [{ name: 'Modern React Deep Dive & Architecture', issuer: 'Frontend Masters', year: '2025' }],
      experience: [{ role: 'Design Technologist Intern', company: 'Figma', period: 'Summer 2025', highlights: ['Built accessible component variants used across Figma Community web portals.'] }],
      extractedKeywords: ['TypeScript', 'React', 'Three.js', 'HTML/CSS', 'Design Systems', 'Framer Motion'],
      resumeScore: 94,
      scoreBreakdown: { formatting: 96, keywords: 95, impact: 92, completeness: 93 },
    },
  },
  {
    id: 'rahul',
    label: 'Database Internals & Storage Engines',
    studentName: 'Rahul Verma',
    targetRole: 'Database Systems Engineer',
    field: 'Query Execution & Distributed Storage',
    university: 'IIT Bombay',
    cgpa: '9.3 / 10.0',
    resume: {
      fileName: 'Rahul_Verma_Database_Resume.pdf',
      summary: 'Systems programmer building B-Tree storage engines, write-ahead logging mechanisms, and vectorized SQL execution pipelines in C++ and Rust.',
      education: [{ degree: 'B.Tech in Computer Science', institution: 'IIT Bombay', year: '2022 - 2026', gpa: '9.3 / 10.0' }],
      skills: [
        { id: 'rv1', name: 'C++', category: 'Programming', proficiency: 95, level: 'Expert', source: 'Extracted' },
        { id: 'rv2', name: 'Rust', category: 'Programming', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'rv3', name: 'SQL', category: 'Programming', proficiency: 92, level: 'Expert', source: 'Extracted' },
        { id: 'rv4', name: 'Database Internals', category: 'Programming', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'rv5', name: 'Linux', category: 'Tools', proficiency: 90, level: 'Expert', source: 'Extracted' },
      ],
      projects: [{ title: 'Embedded LSM-Tree Key-Value Engine with Write Ahead Log', techStack: ['C++17', 'Linux System Calls', 'CMake'], description: 'Fast embedded key-value storage engine implementing Bloom filters and compaction.' }],
      certifications: [{ name: 'Database Systems Specialization', issuer: 'Carnegie Mellon University Database Group', year: '2025' }],
      experience: [{ role: 'Database Intern', company: 'Snowflake', period: 'Summer 2025', highlights: ['Optimized columnar parquet query decompression routine yielding 25% speedup.'] }],
      extractedKeywords: ['C++', 'Rust', 'Database Internals', 'SQL', 'Algorithms', 'Storage'],
      resumeScore: 92,
      scoreBreakdown: { formatting: 94, keywords: 92, impact: 90, completeness: 91 },
    },
  },
  {
    id: 'maya',
    label: 'Cloud Solutions & Distributed Architecture',
    studentName: 'Maya Lin',
    targetRole: 'Cloud Solutions Architect',
    field: 'Enterprise Cloud & Microservices',
    university: 'UC Berkeley',
    cgpa: '3.89 / 4.0',
    resume: {
      fileName: 'Maya_Lin_CloudArchitect_Resume.pdf',
      summary: 'Enterprise cloud architect designing fault-tolerant multi-region VPC topologies, IAM security perimeters, and asynchronous microservices on AWS and GCP.',
      education: [{ degree: 'B.S. in Electrical Engineering & Computer Science', institution: 'UC Berkeley', year: '2022 - 2026', gpa: '3.89 / 4.0' }],
      skills: [
        { id: 'ml1', name: 'AWS', category: 'Cloud', proficiency: 94, level: 'Expert', source: 'Extracted' },
        { id: 'ml2', name: 'Docker', category: 'Cloud', proficiency: 90, level: 'Expert', source: 'Extracted' },
        { id: 'ml3', name: 'Kubernetes', category: 'Cloud', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'ml4', name: 'Python', category: 'Programming', proficiency: 86, level: 'Advanced', source: 'Extracted' },
        { id: 'ml5', name: 'Terraform', category: 'Cloud', proficiency: 88, level: 'Advanced', source: 'Extracted' },
        { id: 'ml6', name: 'System Architecture', category: 'Tools', proficiency: 90, level: 'Expert', source: 'Extracted' },
      ],
      projects: [{ title: 'Multi-Tenant Disaster Recovery Cloud Architecture', techStack: ['AWS', 'Terraform', 'Lambda', 'Route53', 'DynamoDB'], description: 'Multi-region failover cluster ensuring 99.99% service availability during regional cloud outages.' }],
      certifications: [{ name: 'AWS Certified Solutions Architect Professional', issuer: 'Amazon Web Services', year: '2025' }],
      experience: [{ role: 'Solutions Architecture Intern', company: 'Amazon Web Services', period: 'Summer 2025', highlights: ['Architected serverless ingestion pipelines for Fortune 500 enterprise clients.'] }],
      extractedKeywords: ['AWS', 'Cloud', 'Terraform', 'Kubernetes', 'Docker', 'Architecture'],
      resumeScore: 93,
      scoreBreakdown: { formatting: 94, keywords: 95, impact: 91, completeness: 92 },
    },
  },
];

