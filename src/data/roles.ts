/**
 * SPECIFIC_ROLES - Master list of career roles for CareerPilot AI
 * Extracted to its own module so Vite Fast Refresh works cleanly in AICareerAssistantView.tsx
 */
export interface RoleInfo {
  title: string;
  icon: string;
  field: string;
  avgPay: string;
  topSkills: string[];
}

export const SPECIFIC_ROLES: RoleInfo[] = [
  { title: 'Full Stack Developer', icon: '💻', field: 'Software & Distributed Systems', avgPay: '$125k', topSkills: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'TypeScript'] },
  { title: 'Machine Learning Engineer', icon: '🤖', field: 'AI & Deep Learning Systems', avgPay: '$145k', topSkills: ['PyTorch', 'Python', 'MLOps', 'Vector DBs', 'FastAPI'] },
  { title: 'Data Scientist', icon: '📊', field: 'Statistical Analytics & Predictive ML', avgPay: '$135k', topSkills: ['Python', 'SQL', 'Scikit-Learn', 'Pandas', 'A/B Testing'] },
  { title: 'Data Engineer', icon: '⚡', field: 'Big Data & Pipeline Engineering', avgPay: '$138k', topSkills: ['Spark', 'Kafka', 'Airflow', 'SQL', 'Snowflake'] },
  { title: 'AI Research Engineer', icon: '🧠', field: 'LLMs & Generative Architectures', avgPay: '$165k', topSkills: ['Transformers', 'PyTorch', 'CUDA', 'LangChain', 'RLHF'] },
  { title: 'Cloud Architect', icon: '☁️', field: 'Cloud & Distributed Infrastructure', avgPay: '$150k', topSkills: ['AWS', 'Kubernetes', 'Terraform', 'Microservices', 'Linux'] },
  { title: 'Quantitative Analyst', icon: '📈', field: 'Algorithmic Trading & Financial Math', avgPay: '$175k', topSkills: ['C++', 'Python', 'Stochastic Calculus', 'Time-Series', 'Risk Models'] },
  { title: 'Cybersecurity Engineer', icon: '🛡️', field: 'Security, Pen Testing & Cryptography', avgPay: '$140k', topSkills: ['Penetration Testing', 'Cryptography', 'SIEM', 'Zero-Trust', 'OAuth'] },
  { title: 'DevOps Engineer', icon: '🚀', field: 'CI/CD, Kubernetes & Reliability', avgPay: '$135k', topSkills: ['Docker', 'Kubernetes', 'CI/CD', 'Prometheus', 'Terraform'] },
  { title: 'Mobile App Engineer', icon: '📱', field: 'Cross-Platform & Native Mobile', avgPay: '$128k', topSkills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'REST APIs'] },
  { title: 'Backend Systems Engineer', icon: '🔧', field: 'Distributed Systems & High-Throughput APIs', avgPay: '$140k', topSkills: ['Go', 'Rust', 'C++', 'PostgreSQL', 'Redis', 'gRPC'] },
  { title: 'Bioinformatics Scientist', icon: '🧬', field: 'Computational Biology & Genomics', avgPay: '$130k', topSkills: ['Python', 'R', 'Bioconductor', 'NGS Pipelines', 'Statistical Modeling', 'HPC'] },
];
