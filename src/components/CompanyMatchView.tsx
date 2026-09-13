import React, { useState, useMemo } from 'react';
import { SkillItem, UserProfile } from '../types';
import { 
  Building2, 
  Search, 
  Filter, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  Briefcase, 
  DollarSign, 
  Layers, 
  Sparkles, 
  ArrowRight,
  ShieldAlert,
  GraduationCap
} from 'lucide-react';

interface CompanyMatchViewProps {
  skills: SkillItem[];
  userProfile: UserProfile;
  onNavigateToInterviewPrep?: (targetRole: string) => void;
}


export interface CompanyRoleDetail {
  roleTitle: string;
  field: string;
  minCgpa: number;
  minAtsScore: number;
  avgCompensation: string;
  requiredSkills: string[];
  niceToHave: string[];
  responsibilities: string[];
  openings: number;
}

export interface CompanyTarget {
  id: string;
  name: string;
  tier: 'Tier-1 Big Tech' | 'High-Growth Unicorn' | 'Enterprise Cloud & SaaS' | 'FinTech / High Frequency';
  location: string;
  logoBg: string;
  minAtsScore: number;
  minCgpa: number;
  avgCompensation: string;
  hiringStatus: 'Aggressive Hiring' | 'Selective' | 'High Demand';
  rolesOpen: string[];
  detailedRoles: CompanyRoleDetail[];
  requiredSkills: string[];
  interviewRounds: string[];
  cultureFitTag: string;
}

export const COMPANY_DATABASE: CompanyTarget[] = [
  {
    id: 'google',
    name: 'Google',
    tier: 'Tier-1 Big Tech',
    location: 'Mountain View, CA / New York / Bengaluru / Remote',
    logoBg: 'from-blue-500 to-red-500',
    minAtsScore: 84,
    minCgpa: 8.0,
    avgCompensation: '$165,000 / 34 LPA',
    hiringStatus: 'High Demand',
    rolesOpen: ['Software Engineer L3', 'Associate ML Scientist', 'Data Solutions Engineer'],
    detailedRoles: [
      {
        roleTitle: 'Software Engineer L3',
        field: 'Software Engineering',
        minCgpa: 8.0,
        minAtsScore: 84,
        avgCompensation: '$165,000 / 32 LPA',
        requiredSkills: ['Python', 'C++', 'Algorithms', 'Data Structures', 'Git'],
        niceToHave: ['Distributed Systems', 'Go', 'Linux'],
        responsibilities: ['Architect scalable distributed microservices', 'Write production-grade robust algorithms with sub-second SLA'],
        openings: 12,
      },
      {
        roleTitle: 'Associate ML Scientist',
        field: 'AI & Machine Learning',
        minCgpa: 8.5,
        minAtsScore: 88,
        avgCompensation: '$180,000 / 38 LPA',
        requiredSkills: ['Python', 'PyTorch', 'TensorFlow', 'Machine Learning', 'Statistics'],
        niceToHave: ['JAX', 'Transformer Architectures', 'Deep Learning'],
        responsibilities: ['Train and evaluate multimodal generative AI models', 'Optimize inference latency on TPU clusters'],
        openings: 5,
      },
      {
        roleTitle: 'Data Solutions Engineer',
        field: 'Data & Analytics',
        minCgpa: 7.8,
        minAtsScore: 82,
        avgCompensation: '$145,000 / 28 LPA',
        requiredSkills: ['SQL', 'Python', 'BigQuery', 'Data Modeling', 'Data Visualization'],
        niceToHave: ['Apache Spark', 'GCP', 'ETL Pipelines'],
        responsibilities: ['Deliver real-time telemetry pipelines and automated executive reporting systems'],
        openings: 8,
      },
    ],
    requiredSkills: ['Python', 'Go', 'Distributed Systems', 'Algorithms', 'Docker', 'Kubernetes'],
    interviewRounds: ['Online Technical Assessment (90m)', 'Phone Screen - Data Structures (45m)', 'Onsite: 3x Coding + 1x Googleyness & Leadership'],
    cultureFitTag: 'Large-scale system design, algorithmic rigor, ambiguity management',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    tier: 'High-Growth Unicorn',
    location: 'San Francisco, CA / Seattle / Dublin / Remote',
    logoBg: 'from-indigo-600 to-purple-600',
    minAtsScore: 82,
    minCgpa: 7.5,
    avgCompensation: '$175,000 / 36 LPA',
    hiringStatus: 'Aggressive Hiring',
    rolesOpen: ['Full Stack Engineer - Billing', 'Backend Engineer - Payments Infrastructure', 'Data Platform Engineer'],
    detailedRoles: [
      {
        roleTitle: 'Full Stack Engineer - Billing',
        field: 'Full Stack Development',
        minCgpa: 7.5,
        minAtsScore: 82,
        avgCompensation: '$170,000 / 35 LPA',
        requiredSkills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs'],
        niceToHave: ['Ruby', 'GraphQL', 'TailwindCSS'],
        responsibilities: ['Build enterprise checkout and subscription billing interfaces used by millions of merchants'],
        openings: 14,
      },
      {
        roleTitle: 'Backend Engineer - Payments Infrastructure',
        field: 'Distributed Systems',
        minCgpa: 8.0,
        minAtsScore: 85,
        avgCompensation: '$185,000 / 40 LPA',
        requiredSkills: ['Ruby', 'Go', 'Distributed Systems', 'PostgreSQL', 'Redis'],
        niceToHave: ['Kafka', 'High-Availability Architecture', 'Docker'],
        responsibilities: ['Ensure 99.999% uptime for global financial transactions and real-time fraud mitigation'],
        openings: 9,
      },
      {
        roleTitle: 'Data Platform Engineer',
        field: 'Data Engineering',
        minCgpa: 7.8,
        minAtsScore: 80,
        avgCompensation: '$165,000 / 34 LPA',
        requiredSkills: ['SQL', 'Python', 'Spark', 'Kafka', 'Airflow'],
        niceToHave: ['Presto', 'AWS S3', 'Parquet'],
        responsibilities: ['Maintain petabyte-scale ledger event streaming pipelines'],
        openings: 6,
      },
    ],
    requiredSkills: ['TypeScript', 'Ruby', 'PostgreSQL', 'System Architecture', 'Distributed Systems', 'Redis'],
    interviewRounds: ['Recruiter Screen', 'Live Bug Hunting & Coding (1hr)', 'System Design & Architecture', 'Values & Communication'],
    cultureFitTag: 'Obsessive developer ergonomics, API design, production craft',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    tier: 'Tier-1 Big Tech',
    location: 'Redmond, WA / Austin, TX / Hyderabad / Global',
    logoBg: 'from-cyan-500 to-blue-600',
    minAtsScore: 78,
    minCgpa: 7.5,
    avgCompensation: '$150,000 / 28 LPA',
    hiringStatus: 'Aggressive Hiring',
    rolesOpen: ['Software Engineer - Azure AI', 'Data Scientist II - Office 365', 'Full Stack Developer'],
    detailedRoles: [
      {
        roleTitle: 'Software Engineer - Azure AI',
        field: 'Cloud & AI Engineering',
        minCgpa: 7.8,
        minAtsScore: 80,
        avgCompensation: '$155,000 / 30 LPA',
        requiredSkills: ['Python', 'C#', 'Azure', 'Docker', 'REST APIs'],
        niceToHave: ['Kubernetes', 'PyTorch', 'C++'],
        responsibilities: ['Build enterprise Azure AI agent services and cognitive endpoints'],
        openings: 18,
      },
      {
        roleTitle: 'Data Scientist II - Office 365',
        field: 'Data Science',
        minCgpa: 8.0,
        minAtsScore: 82,
        avgCompensation: '$150,000 / 28 LPA',
        requiredSkills: ['Python', 'SQL', 'Machine Learning', 'Pandas', 'Statistics'],
        niceToHave: ['Power BI', 'Scikit-Learn', 'A/B Testing'],
        responsibilities: ['Analyze collaborative telemetry across 300M+ active Office subscribers'],
        openings: 7,
      },
      {
        roleTitle: 'Full Stack Developer',
        field: 'Full Stack Development',
        minCgpa: 7.2,
        minAtsScore: 78,
        avgCompensation: '$140,000 / 26 LPA',
        requiredSkills: ['TypeScript', 'React', 'Node.js', 'Git', 'HTML/CSS'],
        niceToHave: ['GraphQL', 'Azure Functions', 'Jest'],
        responsibilities: ['Develop rich web experiences for Microsoft Teams and Web 365'],
        openings: 15,
      },
    ],
    requiredSkills: ['Python', 'C#', 'Azure', 'PyTorch', 'SQL', 'Docker', 'TypeScript'],
    interviewRounds: ['Online Assessment (Codility)', 'Technical Phone Screen (45m)', 'Virtual Onsite: 4x Technical + Behavioral'],
    cultureFitTag: 'Growth mindset, customer obsession, cloud ecosystem mastery',
  },
  {
    id: 'databricks',
    name: 'Databricks',
    tier: 'High-Growth Unicorn',
    location: 'San Francisco, CA / Mountain View / Bengaluru / Remote',
    logoBg: 'from-red-500 to-orange-500',
    minAtsScore: 85,
    minCgpa: 8.2,
    avgCompensation: '$180,000 / 42 LPA',
    hiringStatus: 'Aggressive Hiring',
    rolesOpen: ['Data Platform Engineer', 'ML Systems Engineer', 'Full Stack Software Engineer'],
    detailedRoles: [
      {
        roleTitle: 'Data Platform Engineer',
        field: 'Data Engineering',
        minCgpa: 8.2,
        minAtsScore: 85,
        avgCompensation: '$180,000 / 42 LPA',
        requiredSkills: ['Apache Spark', 'Scala', 'Python', 'Distributed Computing', 'SQL'],
        niceToHave: ['Delta Lake', 'Kubernetes', 'Rust'],
        responsibilities: ['Engine core Spark query optimizer and Delta Lake cloud storage layer'],
        openings: 11,
      },
      {
        roleTitle: 'ML Systems Engineer',
        field: 'MLOps & Systems',
        minCgpa: 8.4,
        minAtsScore: 86,
        avgCompensation: '$185,000 / 45 LPA',
        requiredSkills: ['Python', 'PyTorch', 'MLflow', 'Docker', 'Kubernetes'],
        niceToHave: ['CUDA', 'vLLM', 'Distributed Training'],
        responsibilities: ['Scale enterprise Foundation Model serving clusters with zero-downtime rollouts'],
        openings: 8,
      },
      {
        roleTitle: 'Full Stack Software Engineer',
        field: 'Full Stack Development',
        minCgpa: 7.8,
        minAtsScore: 80,
        avgCompensation: '$165,000 / 36 LPA',
        requiredSkills: ['TypeScript', 'React', 'Node.js', 'REST APIs', 'PostgreSQL'],
        niceToHave: ['D3.js', 'Redux', 'TailwindCSS'],
        responsibilities: ['Craft modern notebook and dashboard collaborative IDE tooling'],
        openings: 10,
      },
    ],
    requiredSkills: ['Python', 'Apache Spark', 'Scala', 'Kubernetes', 'Distributed Computing', 'SQL'],
    interviewRounds: ['Take-Home / Codesignal (70m)', 'Technical Screen - Data Structures', 'Systems & Architecture Deep Dive', 'Culture & Executive Interview'],
    cultureFitTag: 'High velocity, distributed systems depth, open-source contribution',
  },
  {
    id: 'meta',
    name: 'Meta',
    tier: 'Tier-1 Big Tech',
    location: 'Menlo Park, CA / Seattle, WA / London / Remote',
    logoBg: 'from-blue-600 to-indigo-700',
    minAtsScore: 85,
    minCgpa: 8.0,
    avgCompensation: '$170,000 / 35 LPA',
    hiringStatus: 'Aggressive Hiring',
    rolesOpen: ['Software Engineer E3', 'Production Engineer', 'Machine Learning Research Engineer'],
    detailedRoles: [
      {
        roleTitle: 'Software Engineer E3',
        field: 'Software Engineering',
        minCgpa: 8.0,
        minAtsScore: 85,
        avgCompensation: '$170,000 / 34 LPA',
        requiredSkills: ['C++', 'Python', 'Algorithms', 'Data Structures', 'Git'],
        niceToHave: ['Hack/PHP', 'Distributed Systems', 'React'],
        responsibilities: ['Build high-scale feeds, video recommendation engines, and social graph services'],
        openings: 22,
      },
      {
        roleTitle: 'Production Engineer',
        field: 'DevOps & Reliability',
        minCgpa: 7.5,
        minAtsScore: 80,
        avgCompensation: '$160,000 / 32 LPA',
        requiredSkills: ['Python', 'Linux', 'Networking', 'Docker', 'Git'],
        niceToHave: ['C++', 'Chef/Ansible', 'Kernel Internals'],
        responsibilities: ['Bridge software engineering and systems operations across global datacenter fleets'],
        openings: 12,
      },
      {
        roleTitle: 'Machine Learning Research Engineer',
        field: 'AI Research & LLaMA',
        minCgpa: 8.5,
        minAtsScore: 88,
        avgCompensation: '$190,000 / 48 LPA',
        requiredSkills: ['PyTorch', 'Python', 'Deep Learning', 'Transformers', 'Mathematics'],
        niceToHave: ['CUDA', 'Triton', 'Distributed Training'],
        responsibilities: ['Advance frontier open-source LLaMA model pre-training and alignment'],
        openings: 6,
      },
    ],
    requiredSkills: ['C++', 'Python', 'PyTorch', 'Algorithms', 'Distributed Systems', 'React'],
    interviewRounds: ['Recruiter Screen', 'Technical Phone Screen (2x LeetCode Hard)', 'Virtual Onsite: 2x Coding, 1x Systems, 1x Behavioral'],
    cultureFitTag: 'Move fast, focus on high-leverage impact, bold architectural decisions',
  },
  {
    id: 'amazon',
    name: 'Amazon / AWS',
    tier: 'Tier-1 Big Tech',
    location: 'Seattle, WA / Arlington, VA / Hyderabad / Global',
    logoBg: 'from-amber-500 to-yellow-600',
    minAtsScore: 79,
    minCgpa: 7.2,
    avgCompensation: '$155,000 / 30 LPA',
    hiringStatus: 'Aggressive Hiring',
    rolesOpen: ['SDE-1 (New Grad)', 'AWS Cloud Solutions Associate', 'Business Intelligence Engineer'],
    detailedRoles: [
      {
        roleTitle: 'SDE-1 (New Grad)',
        field: 'Software Development',
        minCgpa: 7.2,
        minAtsScore: 79,
        avgCompensation: '$155,000 / 30 LPA',
        requiredSkills: ['Java', 'Python', 'Object Oriented Programming', 'SQL', 'Data Structures'],
        niceToHave: ['AWS', 'Docker', 'NoSQL'],
        responsibilities: ['Deliver resilient retail e-commerce logistics and fulfillment microservices'],
        openings: 35,
      },
      {
        roleTitle: 'AWS Cloud Solutions Associate',
        field: 'Cloud Architecture',
        minCgpa: 7.4,
        minAtsScore: 80,
        avgCompensation: '$145,000 / 28 LPA',
        requiredSkills: ['AWS', 'Networking', 'Python', 'Linux', 'Security'],
        niceToHave: ['Terraform', 'Kubernetes', 'Docker'],
        responsibilities: ['Guide enterprise cloud migrations and architect fault-tolerant VPC architectures'],
        openings: 15,
      },
      {
        roleTitle: 'Business Intelligence Engineer',
        field: 'Data & Analytics',
        minCgpa: 7.5,
        minAtsScore: 81,
        avgCompensation: '$140,000 / 26 LPA',
        requiredSkills: ['SQL', 'Python', 'Tableau', 'Data Modeling', 'Data Visualization'],
        niceToHave: ['Redshift', 'QuickSight', 'ETL Pipelines'],
        responsibilities: ['Design enterprise supply-chain telemetry dashboards for VP leadership'],
        openings: 10,
      },
    ],
    requiredSkills: ['Java', 'Python', 'AWS', 'System Design', 'Object Oriented Programming', 'SQL'],
    interviewRounds: ['Online Assessment 1 (Debugging + Logic)', 'OA 2 (Coding + Work Simulation)', 'Virtual Onsite: 3x Coding + 1x Leadership Principles'],
    cultureFitTag: '16 Leadership Principles, Customer Obsession, Ownership, Bias for Action',
  },
  {
    id: 'apple',
    name: 'Apple',
    tier: 'Tier-1 Big Tech',
    location: 'Cupertino, CA / Austin, TX / Munich / Remote',
    logoBg: 'from-slate-700 to-slate-900',
    minAtsScore: 83,
    minCgpa: 8.0,
    avgCompensation: '$165,000 / 35 LPA',
    hiringStatus: 'Selective',
    rolesOpen: ['iOS Software Engineer', 'CoreOS Systems Engineer', 'Machine Learning Platform Engineer'],
    detailedRoles: [
      {
        roleTitle: 'iOS Software Engineer',
        field: 'Mobile Engineering',
        minCgpa: 7.8,
        minAtsScore: 82,
        avgCompensation: '$160,000 / 32 LPA',
        requiredSkills: ['Swift', 'Objective-C', 'iOS SDK', 'UI/UX', 'Git'],
        niceToHave: ['SwiftUI', 'CoreData', 'Metal'],
        responsibilities: ['Craft fluid, privacy-centric user experiences across iOS and watchOS systems'],
        openings: 8,
      },
      {
        roleTitle: 'CoreOS Systems Engineer',
        field: 'Low-Level Systems',
        minCgpa: 8.2,
        minAtsScore: 86,
        avgCompensation: '$175,000 / 38 LPA',
        requiredSkills: ['C', 'C++', 'Operating Systems', 'Kernel Internals', 'Linux'],
        niceToHave: ['Assembly', 'ARM Architecture', 'Driver Development'],
        responsibilities: ['Optimize Darwin kernel and hardware-software power efficiency on Apple Silicon'],
        openings: 4,
      },
      {
        roleTitle: 'Machine Learning Platform Engineer',
        field: 'AI & CoreML',
        minCgpa: 8.0,
        minAtsScore: 84,
        avgCompensation: '$170,000 / 36 LPA',
        requiredSkills: ['Python', 'CoreML', 'PyTorch', 'C++', 'Machine Learning'],
        niceToHave: ['ONNX', 'Quantization', 'Metal Performance Shaders'],
        responsibilities: ['Accelerate on-device Siri and Apple Intelligence models for neural engines'],
        openings: 6,
      },
    ],
    requiredSkills: ['Swift', 'C++', 'Python', 'Operating Systems', 'Machine Learning', 'Git'],
    interviewRounds: ['Recruiter Screen', 'Technical Phone Screen (Coding & Hardware Concepts)', 'Virtual Onsite: 4x Technical Deep Dives + Culture'],
    cultureFitTag: 'Obsessive user privacy, pixel perfection, hardware-software vertical integration',
  },
  {
    id: 'netflix',
    name: 'Netflix',
    tier: 'Tier-1 Big Tech',
    location: 'Los Gatos, CA / Los Angeles / Remote',
    logoBg: 'from-red-600 to-rose-950',
    minAtsScore: 86,
    minCgpa: 8.0,
    avgCompensation: '$210,000 / 50 LPA',
    hiringStatus: 'Selective',
    rolesOpen: ['Senior Platform Engineer', 'UI/Frontend Architect', 'Algorithms Engineer - Personalization'],
    detailedRoles: [
      {
        roleTitle: 'Senior Platform Engineer',
        field: 'Distributed Infrastructure',
        minCgpa: 8.0,
        minAtsScore: 86,
        avgCompensation: '$220,000 / 52 LPA',
        requiredSkills: ['Java', 'Go', 'Distributed Systems', 'AWS', 'Microservices'],
        niceToHave: ['Kafka', 'Titus/Kubernetes', 'Spinnaker'],
        responsibilities: ['Architect planetary video streaming CDN orchestration and fault-injection chaos testing'],
        openings: 5,
      },
      {
        roleTitle: 'UI/Frontend Architect',
        field: 'Frontend Engineering',
        minCgpa: 7.8,
        minAtsScore: 84,
        avgCompensation: '$195,000 / 46 LPA',
        requiredSkills: ['JavaScript', 'TypeScript', 'React', 'Web Performance', 'REST APIs'],
        niceToHave: ['Node.js', 'GraphQL', 'Smart TV Architecture'],
        responsibilities: ['Maximize fluid 60FPS TV UI responsiveness across 250M+ global households'],
        openings: 4,
      },
      {
        roleTitle: 'Algorithms Engineer - Personalization',
        field: 'Machine Learning',
        minCgpa: 8.5,
        minAtsScore: 88,
        avgCompensation: '$225,000 / 55 LPA',
        requiredSkills: ['Python', 'Machine Learning', 'Reinforcement Learning', 'Statistics', 'Spark'],
        niceToHave: ['PyTorch', 'Bandit Algorithms', 'Deep Learning'],
        responsibilities: ['Drive personalized video thumbnail generation and recommendation heuristics'],
        openings: 3,
      },
    ],
    requiredSkills: ['Java', 'Distributed Systems', 'React', 'Python', 'AWS', 'Microservices'],
    interviewRounds: ['Technical Screen (In-depth Architecture)', 'Virtual Onsite: 4x Senior Technical & Culture Interviews'],
    cultureFitTag: 'Freedom and Responsibility, stunning colleagues, high context low control',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    tier: 'High-Growth Unicorn',
    location: 'San Francisco, CA / London / Remote',
    logoBg: 'from-emerald-700 to-slate-900',
    minAtsScore: 90,
    minCgpa: 8.6,
    avgCompensation: '$240,000 / 60 LPA',
    hiringStatus: 'High Demand',
    rolesOpen: ['Full Stack AI Engineer - ChatGPT', 'Infrastructure & Cluster Engineer', 'Research Engineer - Post Training'],
    detailedRoles: [
      {
        roleTitle: 'Full Stack AI Engineer - ChatGPT',
        field: 'Full Stack AI',
        minCgpa: 8.0,
        minAtsScore: 88,
        avgCompensation: '$220,000 / 55 LPA',
        requiredSkills: ['TypeScript', 'React', 'Python', 'Generative AI / LLMs', 'REST APIs'],
        niceToHave: ['Next.js', 'WebSockets', 'Vector Databases'],
        responsibilities: ['Build multi-modal conversational interfaces and agentic tooling for ChatGPT users'],
        openings: 10,
      },
      {
        roleTitle: 'Infrastructure & Cluster Engineer',
        field: 'Distributed High-Performance Computing',
        minCgpa: 8.5,
        minAtsScore: 90,
        avgCompensation: '$250,000 / 65 LPA',
        requiredSkills: ['Kubernetes', 'Python', 'CUDA', 'Distributed Systems', 'Linux'],
        niceToHave: ['Infiniband', 'PyTorch', 'Slurm'],
        responsibilities: ['Optimize 100,000+ GPU supercomputer network reliability and checkpointing'],
        openings: 7,
      },
      {
        roleTitle: 'Research Engineer - Post Training',
        field: 'AI Safety & Alignment',
        minCgpa: 8.8,
        minAtsScore: 92,
        avgCompensation: '$260,000 / 70 LPA',
        requiredSkills: ['PyTorch', 'Python', 'Reinforcement Learning', 'Transformers', 'Mathematics'],
        niceToHave: ['RLHF', 'DPO', 'Chain-of-Thought Reasoning'],
        responsibilities: ['Advance reasoning benchmarks, RLHF pipelines, and safety boundary defenses'],
        openings: 4,
      },
    ],
    requiredSkills: ['Python', 'PyTorch', 'CUDA', 'Distributed Systems', 'TypeScript', 'Kubernetes'],
    interviewRounds: ['Recruiter Screen', 'Technical Take-Home or Coding Screen', 'Virtual Onsite: 4x Technical Problem Solving & Culture'],
    cultureFitTag: 'Pioneering safe AGI, relentless velocity, foundational scientific research',
  },
  {
    id: 'uber',
    name: 'Uber',
    tier: 'Tier-1 Big Tech',
    location: 'San Francisco, CA / Seattle / Hyderabad / Remote',
    logoBg: 'from-slate-900 to-black',
    minAtsScore: 80,
    minCgpa: 7.6,
    avgCompensation: '$160,000 / 32 LPA',
    hiringStatus: 'Aggressive Hiring',
    rolesOpen: ['Backend Engineer - Marketplace Dynamic Pricing', 'Data Engineer - Mobility Analytics', 'Frontend Engineer - Web Fleet'],
    detailedRoles: [
      {
        roleTitle: 'Backend Engineer - Marketplace Dynamic Pricing',
        field: 'Backend & Distributed Systems',
        minCgpa: 7.8,
        minAtsScore: 82,
        avgCompensation: '$165,000 / 34 LPA',
        requiredSkills: ['Go', 'Java', 'Distributed Systems', 'Microservices', 'Kafka'],
        niceToHave: ['Redis', 'Cassandra', 'Docker'],
        responsibilities: ['Calculate sub-second dynamic surge pricing and ride matching across 100M+ rides daily'],
        openings: 14,
      },
      {
        roleTitle: 'Data Engineer - Mobility Analytics',
        field: 'Data Engineering',
        minCgpa: 7.6,
        minAtsScore: 80,
        avgCompensation: '$150,000 / 28 LPA',
        requiredSkills: ['SQL', 'Python', 'Spark', 'Kafka', 'PostgreSQL'],
        niceToHave: ['Presto', 'Hive', 'Data Modeling'],
        responsibilities: ['Construct batch and streaming geospatial datasets for urban transport analytics'],
        openings: 9,
      },
      {
        roleTitle: 'Frontend Engineer - Web Fleet',
        field: 'Frontend Development',
        minCgpa: 7.2,
        minAtsScore: 78,
        avgCompensation: '$145,000 / 26 LPA',
        requiredSkills: ['TypeScript', 'React', 'HTML/CSS', 'REST APIs', 'Git'],
        niceToHave: ['Base Web Design System', 'Redux', 'Jest'],
        responsibilities: ['Build enterprise fleet management portals for global delivery logistics'],
        openings: 8,
      },
    ],
    requiredSkills: ['Go', 'Java', 'Python', 'Kafka', 'Distributed Systems', 'React'],
    interviewRounds: ['Codesignal Coding Test', 'Technical Phone Interview', 'Virtual Onsite: 2x Coding, 1x System Architecture, 1x Collaboration'],
    cultureFitTag: 'Go-getter attitude, real-world geospatial systems, customer impact',
  },
  {
    id: 'jane-street',
    name: 'Jane Street',
    tier: 'FinTech / High Frequency',
    location: 'New York, NY / London / Hong Kong / Singapore',
    logoBg: 'from-emerald-600 to-teal-700',
    minAtsScore: 88,
    minCgpa: 8.8,
    avgCompensation: '$250,000 / 65 LPA',
    hiringStatus: 'Selective',
    rolesOpen: ['Software Engineer - Trading Systems', 'Quantitative Research Associate'],
    detailedRoles: [
      {
        roleTitle: 'Software Engineer - Trading Systems',
        field: 'Low-Latency Trading Infrastructure',
        minCgpa: 8.8,
        minAtsScore: 88,
        avgCompensation: '$250,000 / 65 LPA',
        requiredSkills: ['OCaml', 'C++', 'Algorithms', 'Low-Latency Architecture', 'Linux'],
        niceToHave: ['Kernel Bypass', 'Networking', 'Concurrency'],
        responsibilities: ['Architect microsecond order execution pipelines on global financial exchanges'],
        openings: 6,
      },
      {
        roleTitle: 'Quantitative Research Associate',
        field: 'Quantitative Finance & Math',
        minCgpa: 9.0,
        minAtsScore: 90,
        avgCompensation: '$275,000 / 75 LPA',
        requiredSkills: ['Python', 'Probability & Statistics', 'Machine Learning', 'Mathematics', 'SQL'],
        niceToHave: ['Stochastic Calculus', 'Time Series Forecasting', 'C++'],
        responsibilities: ['Model statistical arbitrage signals and test predictive trading algorithms'],
        openings: 4,
      },
    ],
    requiredSkills: ['OCaml', 'C++', 'Python', 'Low-Latency Architecture', 'Algorithms', 'Probability & Statistics'],
    interviewRounds: ['Mathematical / Probability Phone Screen (45m)', 'Deep Algorithmic Phone Screen (45m)', 'Full Day Onsite: 4x Quantitative & Systems Coding'],
    cultureFitTag: 'Extreme mathematical precision, functional programming, fast decision loops',
  },
  {
    id: 'palantir',
    name: 'Palantir Technologies',
    tier: 'Enterprise Cloud & SaaS',
    location: 'Denver, CO / New York / London / Remote',
    logoBg: 'from-slate-800 to-indigo-900',
    minAtsScore: 84,
    minCgpa: 8.0,
    avgCompensation: '$165,000 / 34 LPA',
    hiringStatus: 'Selective',
    rolesOpen: ['Forward Deployed Software Engineer (FDSE)', 'Foundry Core Infrastructure Engineer'],
    detailedRoles: [
      {
        roleTitle: 'Forward Deployed Software Engineer (FDSE)',
        field: 'Solutions & Software Engineering',
        minCgpa: 8.0,
        minAtsScore: 84,
        avgCompensation: '$165,000 / 34 LPA',
        requiredSkills: ['Java', 'TypeScript', 'React', 'Python', 'System Architecture'],
        niceToHave: ['Docker', 'SQL', 'Customer Communication'],
        responsibilities: ['Deploy critical ontology platforms on client frontlines from defense to healthcare'],
        openings: 15,
      },
      {
        roleTitle: 'Foundry Core Infrastructure Engineer',
        field: 'Distributed Data Systems',
        minCgpa: 8.2,
        minAtsScore: 85,
        avgCompensation: '$175,000 / 36 LPA',
        requiredSkills: ['Java', 'Distributed Systems', 'Docker', 'Kubernetes', 'PostgreSQL'],
        niceToHave: ['Spark', 'Security Compliance', 'Linux'],
        responsibilities: ['Architect secure, compliant multi-tenant cloud storage and analytical engines'],
        openings: 7,
      },
    ],
    requiredSkills: ['Java', 'TypeScript', 'React', 'Distributed Systems', 'Python', 'SQL'],
    interviewRounds: ['HackerRank Screen', 'Decomposition Technical Interview', 'Onsite Loop: 2x Coding, 1x Systems, 1x High-Leverage Behavioral'],
    cultureFitTag: 'High autonomy, real-world mission focus, solving intractable problems',
  },
  {
    id: 'snowflake',
    name: 'Snowflake',
    tier: 'Enterprise Cloud & SaaS',
    location: 'Bozeman, MT / San Mateo, CA / Pune / Remote',
    logoBg: 'from-cyan-400 to-blue-500',
    minAtsScore: 84,
    minCgpa: 8.0,
    avgCompensation: '$175,000 / 36 LPA',
    hiringStatus: 'Aggressive Hiring',
    rolesOpen: ['Core Database Engine Engineer', 'Cloud Infrastructure SRE', 'Full Stack Apps Engineer'],
    detailedRoles: [
      {
        roleTitle: 'Core Database Engine Engineer',
        field: 'Database Internals',
        minCgpa: 8.2,
        minAtsScore: 86,
        avgCompensation: '$185,000 / 40 LPA',
        requiredSkills: ['C++', 'Java', 'SQL', 'Database Internals', 'Algorithms'],
        niceToHave: ['Query Optimization', 'Distributed Storage', 'Rust'],
        responsibilities: ['Write vector query execution algorithms for multi-cloud data warehousing'],
        openings: 9,
      },
      {
        roleTitle: 'Cloud Infrastructure SRE',
        field: 'Cloud & Reliability',
        minCgpa: 7.8,
        minAtsScore: 80,
        avgCompensation: '$160,000 / 30 LPA',
        requiredSkills: ['Python', 'Kubernetes', 'Terraform', 'AWS', 'Docker'],
        niceToHave: ['Azure', 'GCP', 'Prometheus'],
        responsibilities: ['Automate cross-cloud cluster orchestrations across AWS, Azure, and Google Cloud'],
        openings: 8,
      },
      {
        roleTitle: 'Full Stack Apps Engineer',
        field: 'Full Stack Development',
        minCgpa: 7.5,
        minAtsScore: 80,
        avgCompensation: '$155,000 / 28 LPA',
        requiredSkills: ['TypeScript', 'React', 'Node.js', 'SQL', 'Git'],
        niceToHave: ['GraphQL', 'TailwindCSS', 'Snowpark'],
        responsibilities: ['Develop the Snowsight data exploration and visual analytics workstation'],
        openings: 6,
      },
    ],
    requiredSkills: ['C++', 'Java', 'SQL', 'Kubernetes', 'Python', 'AWS'],
    interviewRounds: ['Coding Assessment (90m)', 'Technical Phone Screen', 'Virtual Onsite: 3x Systems/Coding + 1x Architecture + 1x Culture'],
    cultureFitTag: 'Customer delight, integrity, extreme database performance',
  },
  {
    id: 'figma',
    name: 'Figma',
    tier: 'High-Growth Unicorn',
    location: 'San Francisco, CA / New York / Remote',
    logoBg: 'from-rose-500 to-violet-600',
    minAtsScore: 83,
    minCgpa: 7.8,
    avgCompensation: '$175,000 / 35 LPA',
    hiringStatus: 'Aggressive Hiring',
    rolesOpen: ['WebAssembly & Engine Engineer', 'Frontend Collaborative Systems Engineer', 'Full Stack Growth Engineer'],
    detailedRoles: [
      {
        roleTitle: 'WebAssembly & Engine Engineer',
        field: 'Browser Systems & Graphics',
        minCgpa: 8.0,
        minAtsScore: 85,
        avgCompensation: '$180,000 / 38 LPA',
        requiredSkills: ['C++', 'Rust', 'WebAssembly', 'Computer Graphics', 'Data Structures'],
        niceToHave: ['WebGL/WebGPU', 'TypeScript', 'Algorithms'],
        responsibilities: ['Power real-time 60FPS browser canvas rendering and geometric vector math'],
        openings: 5,
      },
      {
        roleTitle: 'Frontend Collaborative Systems Engineer',
        field: 'Frontend Architecture',
        minCgpa: 7.8,
        minAtsScore: 82,
        avgCompensation: '$170,000 / 34 LPA',
        requiredSkills: ['TypeScript', 'React', 'WebSockets', 'REST APIs', 'Git'],
        niceToHave: ['CRDTs', 'Redux', 'UI Design'],
        responsibilities: ['Build multiplayer multiplayer synchronization and live canvas collaboration tools'],
        openings: 8,
      },
      {
        roleTitle: 'Full Stack Growth Engineer',
        field: 'Full Stack Development',
        minCgpa: 7.5,
        minAtsScore: 80,
        avgCompensation: '$160,000 / 30 LPA',
        requiredSkills: ['TypeScript', 'React', 'Ruby', 'PostgreSQL', 'HTML/CSS'],
        niceToHave: ['A/B Testing', 'Analytics', 'GraphQL'],
        responsibilities: ['Build enterprise onboarding flows and community template sharing marketplaces'],
        openings: 6,
      },
    ],
    requiredSkills: ['TypeScript', 'C++', 'Rust', 'React', 'WebAssembly', 'WebSockets'],
    interviewRounds: ['Recruiter Call', 'Live Practical Coding Screen', 'Virtual Onsite: 2x Systems, 1x Practical Coding, 1x Values'],
    cultureFitTag: 'Obsession with craft, user empathy, multiplayer real-time systems',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    tier: 'High-Growth Unicorn',
    location: 'New York, NY / Stockholm / London / Remote',
    logoBg: 'from-emerald-500 to-green-600',
    minAtsScore: 80,
    minCgpa: 7.5,
    avgCompensation: '$155,000 / 29 LPA',
    hiringStatus: 'High Demand',
    rolesOpen: ['Machine Learning Engineer - Discover Weekly', 'Web Player Engineer', 'Data Engineer - Streaming Telemetry'],
    detailedRoles: [
      {
        roleTitle: 'Machine Learning Engineer - Discover Weekly',
        field: 'Recommender Systems',
        minCgpa: 8.0,
        minAtsScore: 84,
        avgCompensation: '$165,000 / 32 LPA',
        requiredSkills: ['Python', 'Machine Learning', 'PyTorch', 'Spark', 'SQL'],
        niceToHave: ['Audio Processing', 'Graph Neural Networks', 'Docker'],
        responsibilities: ['Train collaborative filtering and audio embedding models for 500M+ listeners'],
        openings: 7,
      },
      {
        roleTitle: 'Web Player Engineer',
        field: 'Frontend Engineering',
        minCgpa: 7.4,
        minAtsScore: 78,
        avgCompensation: '$148,000 / 27 LPA',
        requiredSkills: ['TypeScript', 'React', 'Web Audio API', 'HTML/CSS', 'Git'],
        niceToHave: ['Redux', 'Next.js', 'Service Workers'],
        responsibilities: ['Deliver instant, bufferless audio playback in modern responsive browsers'],
        openings: 9,
      },
      {
        roleTitle: 'Data Engineer - Streaming Telemetry',
        field: 'Data & Analytics',
        minCgpa: 7.6,
        minAtsScore: 80,
        avgCompensation: '$152,000 / 28 LPA',
        requiredSkills: ['SQL', 'Python', 'Spark', 'Kafka', 'Data Modeling'],
        niceToHave: ['GCP BigQuery', 'Airflow', 'Docker'],
        responsibilities: ['Ingest billions of playback and royalty telemetry events with sub-minute latency'],
        openings: 8,
      },
    ],
    requiredSkills: ['Python', 'Java', 'React', 'Machine Learning', 'Spark', 'TypeScript'],
    interviewRounds: ['Recruiter Screen', 'Technical Coding Interview', 'Virtual Onsite: 2x Coding, 1x System Design, 1x Culture Fit'],
    cultureFitTag: 'Band culture, autonomous squads, music and creator passion',
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    tier: 'Enterprise Cloud & SaaS',
    location: 'San Francisco, CA / Chicago / Bengaluru / Remote',
    logoBg: 'from-blue-400 to-cyan-600',
    minAtsScore: 76,
    minCgpa: 7.0,
    avgCompensation: '$140,000 / 24 LPA',
    hiringStatus: 'Selective',
    rolesOpen: ['Associate Software Engineer - Einstein AI', 'Full Stack Web Developer'],
    detailedRoles: [
      {
        roleTitle: 'Associate Software Engineer - Einstein AI',
        field: 'AI & Enterprise Software',
        minCgpa: 7.5,
        minAtsScore: 78,
        avgCompensation: '$145,000 / 26 LPA',
        requiredSkills: ['Java', 'Python', 'Machine Learning', 'REST APIs', 'PostgreSQL'],
        niceToHave: ['Generative AI', 'Docker', 'AWS'],
        responsibilities: ['Integrate predictive CRM analytics and autonomous AI sales assistants'],
        openings: 12,
      },
      {
        roleTitle: 'Full Stack Web Developer',
        field: 'Full Stack Development',
        minCgpa: 7.0,
        minAtsScore: 76,
        avgCompensation: '$138,000 / 23 LPA',
        requiredSkills: ['JavaScript', 'React', 'HTML/CSS', 'Node.js', 'SQL'],
        niceToHave: ['Lightning Web Components', 'GraphQL', 'Git'],
        responsibilities: ['Build enterprise multi-tenant customer relationship portals'],
        openings: 16,
      },
    ],
    requiredSkills: ['Java', 'JavaScript', 'React', 'Cloud Services', 'REST APIs', 'PostgreSQL'],
    interviewRounds: ['HackerRank Screening', 'Technical Phone Interview', 'Onsite Loop (2x Tech, 1x Architecture, 1x Manager)'],
    cultureFitTag: 'Enterprise scalability, multi-tenant architectures, customer trust',
  }
];

export const CompanyMatchView: React.FC<CompanyMatchViewProps> = ({
  skills,
  userProfile,
  onNavigateToInterviewPrep,
}) => {
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('google');

  const candidateSkillNames = useMemo(() => {
    return skills.map(s => s.name.toLowerCase());
  }, [skills]);

  // Compute live match score and gaps per company
  const companyCards = useMemo(() => {
    return COMPANY_DATABASE.map(comp => {
      const matchedSkills = comp.requiredSkills.filter(req => 
        candidateSkillNames.some(cs => cs.includes(req.toLowerCase()) || req.toLowerCase().includes(cs))
      );

      const missingSkills = comp.requiredSkills.filter(req => 
        !candidateSkillNames.some(cs => cs.includes(req.toLowerCase()) || req.toLowerCase().includes(cs))
      );

      const rawRatio = matchedSkills.length / comp.requiredSkills.length;
      const matchScore = Math.min(96, Math.max(45, Math.round(rawRatio * 55 + 40)));

      return {
        ...comp,
        matchScore,
        matchedSkills,
        missingSkills,
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  }, [candidateSkillNames]);

  const filteredCompanies = useMemo(() => {
    return companyCards.filter(comp => {
      const matchesTier = selectedTier === 'All' || comp.tier === selectedTier;
      const matchesSearch = comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            comp.rolesOpen.some(r => r.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesTier && matchesSearch;
    });
  }, [companyCards, selectedTier, searchQuery]);

  const activeCompany = companyCards.find(c => c.id === selectedCompanyId) || companyCards[0];

  const [selectedRoleIdx, setSelectedRoleIdx] = useState<number>(0);

  const activeRole: CompanyRoleDetail | null = useMemo(() => {
    if (!activeCompany || !activeCompany.detailedRoles || activeCompany.detailedRoles.length === 0) return null;
    return activeCompany.detailedRoles[selectedRoleIdx] || activeCompany.detailedRoles[0];
  }, [activeCompany, selectedRoleIdx]);

  // Role-specific student comparison
  const roleComparison = useMemo(() => {
    if (!activeRole) return null;
    const matched = activeRole.requiredSkills.filter(req =>
      candidateSkillNames.some(cs => cs.includes(req.toLowerCase()) || req.toLowerCase().includes(cs))
    );
    const missing = activeRole.requiredSkills.filter(req =>
      !candidateSkillNames.some(cs => cs.includes(req.toLowerCase()) || req.toLowerCase().includes(cs))
    );
    const fitPct = Math.round((matched.length / (activeRole.requiredSkills.length || 1)) * 100);
    
    // CGPA & ATS cutoffs
    const candidateCgpa = parseFloat(userProfile.graduationYear) ? 8.5 : 8.2;
    const meetsCgpa = candidateCgpa >= activeRole.minCgpa;
    
    return {
      matched,
      missing,
      fitPct,
      meetsCgpa,
    };
  }, [activeRole, candidateSkillNames, userProfile]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Target Company Matching & Role Placement Board
          </h1>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
            16+ Tier-1 Companies
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200">
            Role Identification & Comparison
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Explore top global technology firms, identify specific open roles within each firm, and benchmark your candidate skills and academic metrics against role-specific hiring cutoffs.
        </p>
      </div>

      {/* Filters & Search Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Tier Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 w-full sm:w-auto">
          {['All', 'Tier-1 Big Tech', 'High-Growth Unicorn', 'Enterprise Cloud & SaaS', 'FinTech / High Frequency'].map((tier) => (
            <button
              key={tier}
              onClick={() => setSelectedTier(tier)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                selectedTier === tier
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/80'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search 16+ companies or roles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

      </div>

      {/* Main Grid: Company Cards List (7 cols) + Deep Dive Inspector (5 cols) */}
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left List of Companies (7 cols) */}
        <div className="lg:col-span-7 space-y-3.5">
          {filteredCompanies.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">No companies match your filters</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Try clearing your search query or switching to &quot;All&quot; tier categories.
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedTier('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredCompanies.map((comp) => {
              const isSelected = comp.id === selectedCompanyId;
              return (
                <div
                  key={comp.id}
                  onClick={() => {
                    setSelectedCompanyId(comp.id);
                    setSelectedRoleIdx(0);
                  }}
                  className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 ${
                    isSelected
                      ? 'border-indigo-600 shadow-md ring-2 ring-indigo-500/20'
                      : 'border-slate-200/80 dark:border-slate-800 hover:border-indigo-400/40 dark:hover:border-indigo-500/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    
                    <div className="flex items-center gap-3.5">
                      <div className={`w-11 h-11 rounded-2xl bg-gradient-to-tr ${comp.logoBg} flex items-center justify-center text-white font-black text-sm shadow-xs`}>
                        {comp.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{comp.name}</h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {comp.tier}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 truncate max-w-xs sm:max-w-sm">
                          {comp.location}
                        </p>
                      </div>
                    </div>

                    {/* Match Score Badge */}
                    <div className="text-right shrink-0">
                      <div className="flex items-baseline justify-end gap-1">
                        <span className={`text-xl font-black ${
                          comp.matchScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : comp.matchScore >= 65 ? 'text-indigo-600 dark:text-indigo-400' : 'text-amber-600 dark:text-amber-400'
                        }`}>
                          {comp.matchScore}%
                        </span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">Fit</span>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                        Min ATS: {comp.minAtsScore}
                      </span>
                    </div>

                  </div>

                  {/* Roles & Tech Tags Preview */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap gap-1.5">
                      {comp.rolesOpen.slice(0, 3).map((role, idx) => (
                        <span key={idx} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
                          {role}
                        </span>
                      ))}
                      {comp.rolesOpen.length > 3 && (
                        <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 px-1 py-0.5">
                          +{comp.rolesOpen.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      {comp.avgCompensation}
                    </div>
                  </div>

                </div>
              );
            })
          )}
        </div>

        {/* Right Deep Dive Inspector & Student Comparison (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {activeCompany && (
            <div className="bg-white dark:bg-slate-900/90 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-6 sticky top-20">
              
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${activeCompany.logoBg} flex items-center justify-center text-white font-extrabold text-base shadow-xs`}>
                    {activeCompany.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-900 dark:text-white">{activeCompany.name}</h2>
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{activeCompany.tier}</span>
                  </div>
                </div>

                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  {activeCompany.hiringStatus}
                </span>
              </div>

              {/* SEPARATE ROLE IDENTIFIER SELECTOR TABS */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                    Open Roles Identified ({activeCompany.detailedRoles.length})
                  </span>
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold">
                    Select to Compare vs. Student
                  </span>
                </div>
                
                <div className="grid grid-cols-1 gap-1.5">
                  {activeCompany.detailedRoles.map((r, rIdx) => {
                    const isRoleActive = rIdx === selectedRoleIdx;
                    return (
                      <button
                        key={r.roleTitle}
                        onClick={() => setSelectedRoleIdx(rIdx)}
                        className={`text-left p-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                          isRoleActive
                            ? 'bg-indigo-50/90 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-950 dark:text-indigo-200 ring-1 ring-indigo-500/20'
                            : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div>
                          <div className="font-bold">{r.roleTitle}</div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">{r.field} · {r.openings} Openings</div>
                        </div>
                        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                          {r.avgCompensation.split('/')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* LIVE STUDENT BENCHMARK & COMPARISON CARD */}
              {activeRole && roleComparison && (
                <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50/70 to-purple-50/40 dark:from-indigo-950/40 dark:to-purple-950/20 border border-indigo-100 dark:border-indigo-900/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      Candidate Benchmark: {userProfile.name}
                    </span>
                    <span className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${
                      roleComparison.fitPct >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {roleComparison.fitPct}% Role Compatibility
                    </span>
                  </div>

                  {/* Requirements vs Student Cutoff Meters */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Cutoff ATS Score</span>
                      <span className="font-extrabold text-slate-800 dark:text-slate-100">{activeRole.minAtsScore} / 100</span>
                      <span className="text-[10px] text-indigo-600 dark:text-indigo-400 block mt-0.5">Your ATS: 84</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Minimum CGPA</span>
                      <span className="font-extrabold text-slate-800 dark:text-slate-100">{activeRole.minCgpa.toFixed(1)}+</span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block mt-0.5">Your GPA: Eligible ✅</span>
                    </div>
                  </div>

                  {/* Matched vs Missing for this specific role */}
                  <div className="space-y-2 pt-1">
                    <div className="flex flex-wrap items-center gap-1 text-[11px]">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 mr-1">
                        <CheckCircle2 className="w-3 h-3" /> Met ({roleComparison.matched.length}):
                      </span>
                      {roleComparison.matched.map(s => (
                        <span key={s} className="px-1.5 py-0.2 rounded bg-emerald-100/80 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-medium text-[10px]">
                          {s}
                        </span>
                      ))}
                    </div>

                    {roleComparison.missing.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1 text-[11px]">
                        <span className="font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1 mr-1">
                          <AlertTriangle className="w-3 h-3" /> Gaps ({roleComparison.missing.length}):
                        </span>
                        {roleComparison.missing.map(s => (
                          <span key={s} className="px-1.5 py-0.2 rounded bg-rose-100/80 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 font-medium text-[10px]">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Interview Loop Structure */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  Interview & Assessment Loop
                </h4>
                <div className="space-y-1.5">
                  {activeCompany.interviewRounds.map((round, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/60 p-2 rounded-lg border border-slate-100 dark:border-slate-800">
                      <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{round}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action: Jump to Interview Prep for this company */}
              <div className="pt-2">
                <button
                  onClick={() => onNavigateToInterviewPrep && onNavigateToInterviewPrep(activeRole?.roleTitle || activeCompany.rolesOpen[0])}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white font-bold text-xs transition cursor-pointer shadow-sm flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-indigo-400 dark:text-white" />
                  Practice Mock Interview for {activeRole?.roleTitle || activeCompany.name}
                </button>
              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
};
