/**
 * CareerPilot AI - Role-Skill Knowledge Base
 */

export interface RoleSkillRequirement {
  canonical: string;
  displayName: string;
  weight: number; // 1.0 (Critical) to 0.5 (Secondary)
  recommendedLevel: number; // 1 to 10
}

export interface RoleDefinition {
  id: string;
  roleName: string;
  category: string;
  description: string;
  requiredSkills: RoleSkillRequirement[];
  preferredSkills: RoleSkillRequirement[];
  keyResponsibilities: string[];
}

export const ROLE_KNOWLEDGE_BASE: Record<string, RoleDefinition> = {
  ml_engineer: {
    id: 'ml_engineer',
    roleName: 'Machine Learning Engineer',
    category: 'AI & Data',
    description: 'Engineers, trains, deploys, and monitors machine learning and deep learning pipelines at production scale with high reliability and low latency.',
    requiredSkills: [
      { canonical: 'python', displayName: 'Python', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'scikit_learn', displayName: 'Scikit-Learn', weight: 0.9, recommendedLevel: 7 },
      { canonical: 'pytorch', displayName: 'PyTorch', weight: 0.9, recommendedLevel: 7 },
      { canonical: 'machine_learning', displayName: 'Machine Learning', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'sql', displayName: 'SQL', weight: 0.8, recommendedLevel: 6 },
    ],
    preferredSkills: [
      { canonical: 'tensorflow', displayName: 'TensorFlow', weight: 0.7, recommendedLevel: 6 },
      { canonical: 'docker', displayName: 'Docker', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'kubernetes', displayName: 'Kubernetes', weight: 0.6, recommendedLevel: 5 },
      { canonical: 'xgboost', displayName: 'XGBoost', weight: 0.7, recommendedLevel: 7 },
      { canonical: 'aws', displayName: 'AWS', weight: 0.6, recommendedLevel: 6 },
      { canonical: 'deep_learning', displayName: 'Deep Learning', weight: 0.8, recommendedLevel: 7 },
    ],
    keyResponsibilities: [
      'Architect robust feature engineering and training pipelines',
      'Optimize neural networks and tree ensemble models for real-time inference',
      'Containerize and deploy ML microservices using Docker & Kubernetes',
    ],
  },
  data_scientist: {
    id: 'data_scientist',
    roleName: 'Data Scientist',
    category: 'AI & Data',
    description: 'Translates complex raw data into actionable predictive insights, statistical models, and experimental business frameworks.',
    requiredSkills: [
      { canonical: 'python', displayName: 'Python', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'pandas', displayName: 'Pandas', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'numpy', displayName: 'NumPy', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'sql', displayName: 'SQL', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'scikit_learn', displayName: 'Scikit-Learn', weight: 0.8, recommendedLevel: 7 },
    ],
    preferredSkills: [
      { canonical: 'r', displayName: 'R', weight: 0.6, recommendedLevel: 5 },
      { canonical: 'machine_learning', displayName: 'Machine Learning', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'd3', displayName: 'D3.js', weight: 0.5, recommendedLevel: 5 },
      { canonical: 'postgresql', displayName: 'PostgreSQL', weight: 0.7, recommendedLevel: 6 },
    ],
    keyResponsibilities: [
      'Perform exploratory data analysis and hypothesis testing',
      'Build statistical regression, classification, and clustering models',
      'Communicate data-driven recommendations to executive stakeholders',
    ],
  },
  data_analyst: {
    id: 'data_analyst',
    roleName: 'Data Analyst',
    category: 'AI & Data',
    description: 'Queries, cleans, and visualizes structured relational data to track business KPIs and deliver executive dashboards.',
    requiredSkills: [
      { canonical: 'sql', displayName: 'SQL', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'pandas', displayName: 'Pandas', weight: 0.8, recommendedLevel: 6 },
      { canonical: 'postgresql', displayName: 'PostgreSQL', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'problem_solving', displayName: 'Problem Solving', weight: 0.8, recommendedLevel: 7 },
    ],
    preferredSkills: [
      { canonical: 'python', displayName: 'Python', weight: 0.7, recommendedLevel: 6 },
      { canonical: 'd3', displayName: 'D3.js', weight: 0.6, recommendedLevel: 5 },
      { canonical: 'mysql', displayName: 'MySQL', weight: 0.7, recommendedLevel: 6 },
    ],
    keyResponsibilities: [
      'Write complex multi-table SQL joins and aggregations',
      'Design interactive analytical reporting dashboards',
      'Audit data quality and automate daily metric reporting',
    ],
  },
  ai_engineer: {
    id: 'ai_engineer',
    roleName: 'AI Engineer',
    category: 'AI & Data',
    description: 'Builds state-of-the-art Generative AI applications, RAG pipelines, fine-tuned LLM agents, and vector database integrations.',
    requiredSkills: [
      { canonical: 'python', displayName: 'Python', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'llm', displayName: 'Large Language Models (LLMs)', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'rag', displayName: 'RAG (Retrieval-Augmented Gen)', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'transformers', displayName: 'Transformers & HuggingFace', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'typescript', displayName: 'TypeScript', weight: 0.7, recommendedLevel: 6 },
    ],
    preferredSkills: [
      { canonical: 'pytorch', displayName: 'PyTorch', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'fastapi', displayName: 'FastAPI', weight: 0.7, recommendedLevel: 7 },
      { canonical: 'vector_db', displayName: 'Vector DB / Pinecone', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'docker', displayName: 'Docker', weight: 0.7, recommendedLevel: 6 },
    ],
    keyResponsibilities: [
      'Develop retrieval-augmented generation (RAG) agent systems',
      'Fine-tune foundation models and integrate semantic vector search',
      'Optimize LLM prompt context windows and token latency',
    ],
  },
  backend_engineer: {
    id: 'backend_engineer',
    roleName: 'Backend Engineer',
    category: 'Software Engineering',
    description: 'Designs scalable distributed server architectures, RESTful APIs, microservices, and high-performance database layers.',
    requiredSkills: [
      { canonical: 'nodejs', displayName: 'Node.js', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'express', displayName: 'Express.js', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'typescript', displayName: 'TypeScript', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'postgresql', displayName: 'PostgreSQL', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'sql', displayName: 'SQL', weight: 0.8, recommendedLevel: 7 },
    ],
    preferredSkills: [
      { canonical: 'redis', displayName: 'Redis', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'docker', displayName: 'Docker', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'python', displayName: 'Python', weight: 0.7, recommendedLevel: 6 },
      { canonical: 'aws', displayName: 'AWS', weight: 0.7, recommendedLevel: 6 },
      { canonical: 'kubernetes', displayName: 'Kubernetes', weight: 0.6, recommendedLevel: 5 },
    ],
    keyResponsibilities: [
      'Architect resilient REST and gRPC API microservices',
      'Manage database migrations, query indexing, and connection pooling',
      'Implement OAuth2 authentication, rate limiting, and caching layers',
    ],
  },
  fullstack_developer: {
    id: 'fullstack_developer',
    roleName: 'Full Stack Developer',
    category: 'Software Engineering',
    description: 'Builds end-to-end web applications combining modern reactive frontends with robust RESTful backend microservices.',
    requiredSkills: [
      { canonical: 'javascript', displayName: 'JavaScript', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'typescript', displayName: 'TypeScript', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'react', displayName: 'React', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'nodejs', displayName: 'Node.js', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'html', displayName: 'HTML', weight: 0.8, recommendedLevel: 8 },
      { canonical: 'css', displayName: 'CSS', weight: 0.8, recommendedLevel: 8 },
    ],
    preferredSkills: [
      { canonical: 'nextjs', displayName: 'Next.js', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'tailwindcss', displayName: 'Tailwind CSS', weight: 0.8, recommendedLevel: 8 },
      { canonical: 'postgresql', displayName: 'PostgreSQL', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'express', displayName: 'Express.js', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'docker', displayName: 'Docker', weight: 0.6, recommendedLevel: 6 },
    ],
    keyResponsibilities: [
      'Develop pixel-perfect responsive web UIs using React & Tailwind',
      'Construct server-side REST API routes and state management stores',
      'Integrate databases, third-party APIs, and CI/CD deployment pipelines',
    ],
  },
  software_engineer: {
    id: 'software_engineer',
    roleName: 'Software Engineer',
    category: 'Software Engineering',
    description: 'Engineers robust software applications, data structures, algorithms, object-oriented systems, and scalable backend platforms.',
    requiredSkills: [
      { canonical: 'dsa', displayName: 'Data Structures & Algorithms', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'problem_solving', displayName: 'Problem Solving', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'system_design', displayName: 'System Design', weight: 0.9, recommendedLevel: 7 },
      { canonical: 'python', displayName: 'Python', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'java', displayName: 'Java', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'cpp', displayName: 'C++', weight: 0.7, recommendedLevel: 6 },
    ],
    preferredSkills: [
      { canonical: 'sql', displayName: 'SQL', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'git', displayName: 'Git', weight: 0.8, recommendedLevel: 8 },
      { canonical: 'docker', displayName: 'Docker', weight: 0.7, recommendedLevel: 6 },
    ],
    keyResponsibilities: [
      'Design time- and space-optimized algorithmic software solutions',
      'Architect object-oriented modules and distributed backend systems',
      'Write clean, maintainable unit tests and execute automated code reviews',
    ],
  },
  web_developer: {
    id: 'web_developer',
    roleName: 'Web Developer',
    category: 'Software Engineering',
    description: 'Crafts dynamic responsive user interfaces, accessible web layouts, and interactive client-side web experiences.',
    requiredSkills: [
      { canonical: 'html', displayName: 'HTML5', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'css', displayName: 'CSS3', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'javascript', displayName: 'JavaScript', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'react', displayName: 'React', weight: 0.9, recommendedLevel: 7 },
      { canonical: 'tailwindcss', displayName: 'Tailwind CSS', weight: 0.8, recommendedLevel: 7 },
    ],
    preferredSkills: [
      { canonical: 'typescript', displayName: 'TypeScript', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'nextjs', displayName: 'Next.js', weight: 0.7, recommendedLevel: 6 },
      { canonical: 'git', displayName: 'Git', weight: 0.7, recommendedLevel: 7 },
    ],
    keyResponsibilities: [
      'Build responsive, cross-browser compatible web page interfaces',
      'Optimize Web Vitals, page rendering performance, and DOM load times',
      'Integrate frontend applications with RESTful backend endpoints',
    ],
  },
  cybersecurity_analyst: {
    id: 'cybersecurity_analyst',
    roleName: 'Cybersecurity Analyst',
    category: 'Infosec & Cloud',
    description: 'Monitors, protects, and hardens enterprise systems, networks, and databases against vulnerabilities, threats, and unauthorized access.',
    requiredSkills: [
      { canonical: 'networking', displayName: 'Computer Networking (TCP/IP)', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'security', displayName: 'Cybersecurity Fundamentals', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'linux', displayName: 'Linux Systems Administration', weight: 0.9, recommendedLevel: 8 },
      { canonical: 'python', displayName: 'Python Scripting', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'sql', displayName: 'SQL Security', weight: 0.7, recommendedLevel: 6 },
    ],
    preferredSkills: [
      { canonical: 'docker', displayName: 'Container Security (Docker)', weight: 0.7, recommendedLevel: 6 },
      { canonical: 'cloud', displayName: 'Cloud Security (AWS/GCP)', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'cryptography', displayName: 'Cryptography & TLS', weight: 0.7, recommendedLevel: 6 },
    ],
    keyResponsibilities: [
      'Audit system architecture for OWASP Top 10 security vulnerabilities',
      'Configure firewalls, intrusion detection systems, and access controls',
      'Perform threat monitoring, penetration testing, and incident response',
    ],
  },
  cloud_engineer: {
    id: 'cloud_engineer',
    roleName: 'Cloud Engineer',
    category: 'Infosec & Cloud',
    description: 'Architects, provisions, and manages cloud infrastructure, container orchestration, CI/CD pipelines, and serverless architectures.',
    requiredSkills: [
      { canonical: 'aws', displayName: 'AWS / Cloud Infrastructure', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'docker', displayName: 'Docker Containers', weight: 1.0, recommendedLevel: 8 },
      { canonical: 'kubernetes', displayName: 'Kubernetes', weight: 0.9, recommendedLevel: 7 },
      { canonical: 'linux', displayName: 'Linux Admin', weight: 0.8, recommendedLevel: 8 },
      { canonical: 'python', displayName: 'Python / Bash Automation', weight: 0.8, recommendedLevel: 7 },
    ],
    preferredSkills: [
      { canonical: 'terraform', displayName: 'Terraform (IaC)', weight: 0.8, recommendedLevel: 7 },
      { canonical: 'ci_cd', displayName: 'CI/CD Pipelines (GitHub Actions)', weight: 0.8, recommendedLevel: 8 },
      { canonical: 'postgresql', displayName: 'Cloud Databases', weight: 0.7, recommendedLevel: 6 },
    ],
    keyResponsibilities: [
      'Provision scalable Infrastructure-as-Code using Cloud platforms',
      'Manage container deployment clusters with Docker & Kubernetes',
      'Automate zero-downtime CI/CD deployment pipelines',
    ],
  },
};
