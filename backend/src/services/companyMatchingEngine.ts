/**
 * CareerPilot AI - Company Matching & Eligibility Engine (Phase 10)
 * 
 * Matches student profile against company requirements, evaluates job role fit,
 * skill gap alignment, CGPA/Backlog eligibility, and ranks companies by compatibility.
 */

export interface CompanyJobOpening {
  id: string;
  companyName: string;
  tier: 'Tier 1 Big Tech' | 'AI Unicorn' | 'Fintech & Payments' | 'Global Product Leader' | 'Enterprise IT & Services' | 'High Growth Scaleup';
  logoUrl?: string;
  websiteUrl?: string;
  roleName: string;
  targetRoleIds: string[]; // e.g. ['fullstack_developer', 'backend_engineer']
  description: string;
  location: string;
  avgSalary: string;
  salaryNumMin: number; // in LPA
  salaryNumMax: number; // in LPA
  hiringStatus: 'Active Hiring' | 'Selective' | 'High Demand' | 'Exclusive Hiring' | 'Mass Hiring Drive';
  minCgpa: number;
  maxBacklogs: number;
  allowedGraduationYears: number[];
  minExperienceMonths: number;
  requiredSkills: { name: string; level: number; isCritical: boolean }[];
  preferredSkills: string[];
  cultureFitWeight: number; // 0-100
  roleSpec: {
    overview: string;
    keyResponsibilities: string[];
    techStack: string[];
    interviewRounds: { roundNumber: number; title: string; focus: string; duration: string }[];
    workCultureHighlights: string[];
    engineeringBlogUrl?: string;
    applyUrl?: string;
    benefits: string[];
  };
}

export interface CandidateMatchingInput {
  cgpa: number;
  activeBacklogs?: number;
  graduationYear?: number;
  targetRole?: string;
  skills: { name: string; level: number }[];
  internshipMonths?: number;
  projectsCount?: number;
}

export interface EligibilityCheckResult {
  isEligible: boolean;
  status: 'ELIGIBLE' | 'CONDITIONAL' | 'INELIGIBLE';
  cgpaCheck: boolean;
  minCgpaRequired: number;
  candidateCgpa: number;
  backlogCheck: boolean;
  maxBacklogsAllowed: number;
  candidateBacklogs: number;
  gradYearCheck: boolean;
  allowedGradYears: number[];
  candidateGradYear: number;
  criticalSkillCheck: boolean;
  failureReasons: string[];
}

export interface RankedCompanyMatch {
  id: string;
  companyName: string;
  tier: string;
  logoUrl?: string;
  overallMatchScore: number; // 0-100%
  roleName: string;
  avgSalary: string;
  cultureFitScore: number;
  technicalMatchScore: number;
  roleMatchScore: number;
  skillMatchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  hiringStatus: 'Active Hiring' | 'Selective' | 'High Demand' | 'Exclusive Hiring' | 'Mass Hiring Drive';
  description: string;
  recommendationTier: 'Dream Match' | 'Target Fit' | 'Safety Choice' | 'Aspirational / Upskill Required';
  eligibility: EligibilityCheckResult;
  roleSpec: CompanyJobOpening['roleSpec'];
}

export interface CompanyMatchingReport {
  timestamp: string;
  totalCompaniesEvaluated: number;
  eligibleCount: number;
  topDreamMatchesCount: number;
  targetRole: string;
  candidateProfileSummary: {
    cgpa: number;
    backlogs: number;
    gradYear: number;
    skillsCount: number;
  };
  recommendations: RankedCompanyMatch[];
}

export class CompanyMatchingEngine {
  private companiesDatabase: CompanyJobOpening[] = [
    {
      id: 'comp_google',
      companyName: 'Google India',
      tier: 'Tier 1 Big Tech',
      logoUrl: 'https://logo.clearbit.com/google.com',
      websiteUrl: 'https://careers.google.com',
      roleName: 'Software Engineer (SDE I / L3) - Distributed Systems & Web',
      targetRoleIds: ['fullstack_developer', 'backend_engineer', 'cloud_engineer'],
      description: 'Design, develop, and scale high-throughput infrastructure, web platforms, and global cloud services powering billions of users.',
      location: 'Bengaluru / Hyderabad / Hybrid',
      avgSalary: '₹28 - ₹36 LPA',
      salaryNumMin: 28,
      salaryNumMax: 36,
      hiringStatus: 'Active Hiring',
      minCgpa: 8.0,
      maxBacklogs: 0,
      allowedGraduationYears: [2026, 2027],
      minExperienceMonths: 0,
      requiredSkills: [
        { name: 'Data Structures & Algorithms', level: 8, isCritical: true },
        { name: 'System Design', level: 7, isCritical: true },
        { name: 'Java', level: 7, isCritical: false },
        { name: 'C++', level: 7, isCritical: false },
        { name: 'Python', level: 7, isCritical: false },
      ],
      preferredSkills: ['Distributed Systems', 'Go', 'Kubernetes', 'GCP'],
      cultureFitWeight: 92,
      roleSpec: {
        overview: 'As a Software Engineer at Google, you will tackle massive distributed systems challenges, build low-latency cloud infrastructure, and craft resilient web APIs.',
        keyResponsibilities: [
          'Design and maintain production-grade distributed backend microservices in C++, Java, or Go.',
          'Optimize system performance, memory efficiency, and network throughput across multi-region datacenters.',
          'Collaborate with cross-functional product and infrastructure teams globally.',
        ],
        techStack: ['Java', 'C++', 'Go', 'Python', 'GCP', 'Kubernetes', 'Spanner'],
        interviewRounds: [
          { roundNumber: 1, title: 'Online Technical Assessment', focus: 'Timed Algorithmic & Graph Data Structure Problems', duration: '90 Mins' },
          { roundNumber: 2, title: 'Technical Interview 1 (DSA)', focus: 'Binary Trees, Dynamic Programming, Heap Optimization', duration: '45 Mins' },
          { roundNumber: 3, title: 'Technical Interview 2 (DSA & Core CS)', focus: 'Concurrency, Memory Limits, OS & Network Protocols', duration: '45 Mins' },
          { roundNumber: 4, title: 'System Architecture & Design', focus: 'Scalable Distributed Cache, Rate Limiter, Load Balancing', duration: '45 Mins' },
          { roundNumber: 5, title: 'Googleyness & Leadership', focus: 'Behavioral scenarios, collaboration, ethics, and growth mindset', duration: '45 Mins' },
        ],
        workCultureHighlights: ['Peer-driven innovation', '20% open engineering time', 'Inclusive mentorship', 'World-class wellness perks'],
        engineeringBlogUrl: 'https://research.google/blog',
        applyUrl: 'https://careers.google.com/jobs',
        benefits: ['Generous Equity Grants (GSUs)', 'Comprehensive Health Insurance', 'Free Gourmet On-Site Dining', 'Relocation Allowance'],
      },
    },
    {
      id: 'comp_openai',
      companyName: 'OpenAI',
      tier: 'AI Unicorn',
      logoUrl: 'https://logo.clearbit.com/openai.com',
      websiteUrl: 'https://openai.com/careers',
      roleName: 'Member of Technical Staff - Full Stack & AI Systems',
      targetRoleIds: ['fullstack_developer', 'ml_engineer', 'backend_engineer'],
      description: 'Build user-facing generative AI platforms, model training orchestrators, and high-performance inference APIs.',
      location: 'San Francisco, CA / Remote (US/India timezone overlap)',
      avgSalary: '₹45 - ₹65 LPA',
      salaryNumMin: 45,
      salaryNumMax: 65,
      hiringStatus: 'Exclusive Hiring',
      minCgpa: 8.5,
      maxBacklogs: 0,
      allowedGraduationYears: [2026, 2027],
      minExperienceMonths: 3,
      requiredSkills: [
        { name: 'Python', level: 8, isCritical: true },
        { name: 'TypeScript', level: 8, isCritical: true },
        { name: 'React.js', level: 8, isCritical: true },
        { name: 'Machine Learning', level: 7, isCritical: true },
        { name: 'System Design', level: 7, isCritical: false },
      ],
      preferredSkills: ['PyTorch', 'Vector Databases (Pinecone/Qdrant)', 'LLM Fine-tuning', 'WebGPU'],
      cultureFitWeight: 95,
      roleSpec: {
        overview: 'Join the team building state-of-the-art AI infrastructure and interfaces used by millions of developers and enterprise organizations worldwide.',
        keyResponsibilities: [
          'Develop high-throughput TypeScript/React frontends and Python microservices for generative AI workflows.',
          'Optimize streaming inference API endpoints and real-time WebSocket communication protocols.',
          'Implement evaluations, guardrails, and telemetry for frontier AI model deployments.',
        ],
        techStack: ['TypeScript', 'React', 'Python', 'FastAPI', 'PyTorch', 'Redis', 'Kubernetes'],
        interviewRounds: [
          { roundNumber: 1, title: 'Code Screen & Architecture', focus: 'Real-time WebSocket & Streaming API implementation in TypeScript', duration: '60 Mins' },
          { roundNumber: 2, title: 'Frontend & UI Performance', focus: 'React rendering pipeline, state management, and custom hooks', duration: '60 Mins' },
          { roundNumber: 3, title: 'AI Systems & Backend Design', focus: 'Vector search indexing, model inference caching, and queue workers', duration: '60 Mins' },
          { roundNumber: 4, title: 'Culture & Research Alignment', focus: 'Product vision, AI safety, and autonomous execution', duration: '45 Mins' },
        ],
        workCultureHighlights: ['Extreme ownership', 'Mission-driven frontier AI development', 'Top-of-market compensation'],
        engineeringBlogUrl: 'https://openai.com/index/archive',
        applyUrl: 'https://openai.com/careers',
        benefits: ['Top Tier Equity Package', 'Unlimited PTO', 'Annual Home Office Stipend', 'Global AI Conference Travel'],
      },
    },
    {
      id: 'comp_stripe',
      companyName: 'Stripe',
      tier: 'Fintech & Payments',
      logoUrl: 'https://logo.clearbit.com/stripe.com',
      websiteUrl: 'https://stripe.com/jobs',
      roleName: 'Software Engineer - Core Payment Infrastructure',
      targetRoleIds: ['fullstack_developer', 'backend_engineer'],
      description: 'Engineer ultra-reliable global payment networks, fraud detection pipelines, and developer-first financial APIs.',
      location: 'Bengaluru / Remote',
      avgSalary: '₹32 - ₹42 LPA',
      salaryNumMin: 32,
      salaryNumMax: 42,
      hiringStatus: 'High Demand',
      minCgpa: 8.0,
      maxBacklogs: 0,
      allowedGraduationYears: [2026, 2027],
      minExperienceMonths: 0,
      requiredSkills: [
        { name: 'Node.js & Express', level: 8, isCritical: true },
        { name: 'JavaScript & TypeScript', level: 8, isCritical: true },
        { name: 'PostgreSQL & Drizzle ORM', level: 7, isCritical: true },
        { name: 'System Design', level: 7, isCritical: false },
      ],
      preferredSkills: ['Ruby', 'Go', 'Distributed Transactions', 'API Security'],
      cultureFitWeight: 90,
      roleSpec: {
        overview: 'Stripe builds financial infrastructure for the internet. Engineers focus on writing rigorous, highly reliable code handling billions in payments with zero downtime.',
        keyResponsibilities: [
          'Build robust payment processing pipelines and idempotency-guaranteed API endpoints.',
          'Craft developer tools, SDKs, and clean API documentation.',
          'Participate in architecture reviews and strict zero-defect code deployment practices.',
        ],
        techStack: ['Ruby', 'TypeScript', 'Node.js', 'Go', 'PostgreSQL', 'Redis', 'Kafka'],
        interviewRounds: [
          { roundNumber: 1, title: 'Practical Coding (Bug Fix & Feature)', focus: 'Debugging and extending an open-source Ruby/Node codebase', duration: '60 Mins' },
          { roundNumber: 2, title: 'API & Domain Design', focus: 'Designing idempotent REST/GraphQL APIs for complex financial domains', duration: '60 Mins' },
          { roundNumber: 3, title: 'Technical Integration Screen', focus: 'Working with asynchronous webhooks and third-party API edge cases', duration: '60 Mins' },
          { roundNumber: 4, title: 'Manager & Culture Fit', focus: 'Engineering craft, empathy, communication, and candidate values', duration: '45 Mins' },
        ],
        workCultureHighlights: ['Written-first communication culture', 'Meticulous code craftsmanship', 'Autonomous teams'],
        engineeringBlogUrl: 'https://stripe.com/blog/engineering',
        applyUrl: 'https://stripe.com/jobs',
        benefits: ['Competitive Equity Grants', 'Flexible Working Setup', 'Comprehensive Health Care', 'Learning Allowance'],
      },
    },
    {
      id: 'comp_razorpay',
      companyName: 'Razorpay',
      tier: 'Fintech & Payments',
      logoUrl: 'https://logo.clearbit.com/razorpay.com',
      websiteUrl: 'https://razorpay.com/careers',
      roleName: 'SDE-1 Full Stack / Backend - Merchant Products',
      targetRoleIds: ['fullstack_developer', 'backend_engineer', 'frontend_engineer'],
      description: 'Develop next-generation checkout experiences, payment gateways, and merchant analytics platforms across India.',
      location: 'Bengaluru, KA',
      avgSalary: '₹22 - ₹28 LPA',
      salaryNumMin: 22,
      salaryNumMax: 28,
      hiringStatus: 'Active Hiring',
      minCgpa: 7.5,
      maxBacklogs: 0,
      allowedGraduationYears: [2026, 2027],
      minExperienceMonths: 0,
      requiredSkills: [
        { name: 'JavaScript & TypeScript', level: 7, isCritical: true },
        { name: 'Node.js & Express', level: 7, isCritical: true },
        { name: 'React.js', level: 7, isCritical: true },
        { name: 'PostgreSQL & Drizzle ORM', level: 6, isCritical: false },
      ],
      preferredSkills: ['PHP/Laravel', 'Go', 'Redis', 'AWS'],
      cultureFitWeight: 88,
      roleSpec: {
        overview: 'Razorpay is India\'s leading payments and banking platform for businesses. As an SDE-1, you will build seamless checkout flows handling 10,000+ transactions per second.',
        keyResponsibilities: [
          'Implement merchant dashboard features and responsive web UI in React and TypeScript.',
          'Build secure backend microservices for automated payment reconciliations and payouts.',
          'Maintain 99.99% uptime for core payment SDKs integrated into mobile and web apps.',
        ],
        techStack: ['Node.js', 'React', 'TypeScript', 'Go', 'PHP', 'PostgreSQL', 'Redis', 'AWS'],
        interviewRounds: [
          { roundNumber: 1, title: 'Online Coding Test', focus: '2 DSA Problems + 1 Web Development Output Question', duration: '90 Mins' },
          { roundNumber: 2, title: 'Machine Coding Round', focus: 'Build a working REST API or React component in 2 hours with live reviewer evaluation', duration: '120 Mins' },
          { roundNumber: 3, title: 'Technical & System Design', focus: 'Database indexing, API contract design, caching strategy', duration: '60 Mins' },
          { roundNumber: 4, title: 'Bar Raiser / Culture Round', focus: 'Problem solving under pressure, team collaboration, product ownership', duration: '45 Mins' },
        ],
        workCultureHighlights: ['Fast-paced product iterations', 'High responsibility for junior engineers', 'Direct merchant impact'],
        engineeringBlogUrl: 'https://tech.razorpay.com',
        applyUrl: 'https://razorpay.com/careers',
        benefits: ['ESOP Grants', 'Health & Wellness Coverage', 'Cab Allowances', 'Annual Tech Hardware Budget'],
      },
    },
    {
      id: 'comp_flipkart',
      companyName: 'Flipkart',
      tier: 'High Growth Scaleup',
      logoUrl: 'https://logo.clearbit.com/flipkart.com',
      websiteUrl: 'https://m.flipkart.com/careers',
      roleName: 'UI / Software Development Engineer I',
      targetRoleIds: ['fullstack_developer', 'frontend_engineer', 'backend_engineer'],
      description: 'Power India\'s largest e-commerce platform during Big Billion Days with resilient web frontends and microservices.',
      location: 'Bengaluru, KA',
      avgSalary: '₹24 - ₹30 LPA',
      salaryNumMin: 24,
      salaryNumMax: 30,
      hiringStatus: 'Active Hiring',
      minCgpa: 7.5,
      maxBacklogs: 0,
      allowedGraduationYears: [2026, 2027],
      minExperienceMonths: 0,
      requiredSkills: [
        { name: 'JavaScript & TypeScript', level: 8, isCritical: true },
        { name: 'React.js', level: 8, isCritical: true },
        { name: 'Data Structures & Algorithms', level: 7, isCritical: true },
        { name: 'Node.js & Express', level: 7, isCritical: false },
      ],
      preferredSkills: ['PWA', 'Next.js', 'Redux / Zustand', 'Web Vitals Optimization'],
      cultureFitWeight: 86,
      roleSpec: {
        overview: 'Engineer web application experiences that serve over 350 million registered customers with ultra-fast page load times and real-time inventory updates.',
        keyResponsibilities: [
          'Develop modular React components and progressive web apps optimized for 2G/3G low-bandwidth networks.',
          'Architect state management systems for high-traffic cart, checkout, and search workflows.',
          'Conduct frontend performance audits and maintain lighthouse scores above 90.',
        ],
        techStack: ['React', 'TypeScript', 'Node.js', 'Java', 'Webpack', 'Redis'],
        interviewRounds: [
          { roundNumber: 1, title: 'Online Assessment', focus: '3 Data Structures & Algorithms coding challenges', duration: '90 Mins' },
          { roundNumber: 2, title: 'Machine Coding / UI Round', focus: 'Build a complex UI feature (e.g. infinite scroll grid with filters) in pure React', duration: '90 Mins' },
          { roundNumber: 3, title: 'Problem Solving & CS Core', focus: 'Web vitals, DOM manipulation, state sync, and HTTP caching', duration: '60 Mins' },
          { roundNumber: 4, title: 'HM / Behavioral Interview', focus: 'Cross-functional collaboration, customer orientation, and growth mindset', duration: '45 Mins' },
        ],
        workCultureHighlights: ['High scale customer impact', 'Strong engineering rigor', 'Structured career progression'],
        engineeringBlogUrl: 'https://tech.flipkart.com',
        applyUrl: 'https://m.flipkart.com/careers',
        benefits: ['Competitive Stock Options', 'Medical Insurance for Family', 'Subsidized Transport', 'Skill Growth Allowance'],
      },
    },
    {
      id: 'comp_cred',
      companyName: 'CRED',
      tier: 'Fintech & Payments',
      logoUrl: 'https://logo.clearbit.com/cred.club',
      websiteUrl: 'https://cred.club/careers',
      roleName: 'Backend & Product Engineer - High Speed Systems',
      targetRoleIds: ['fullstack_developer', 'backend_engineer'],
      description: 'Craft beautiful, hyper-fast fintech applications and event-driven backend microservices for creditworthy members.',
      location: 'Bengaluru, KA',
      avgSalary: '₹26 - ₹34 LPA',
      salaryNumMin: 26,
      salaryNumMax: 34,
      hiringStatus: 'High Demand',
      minCgpa: 8.0,
      maxBacklogs: 0,
      allowedGraduationYears: [2026, 2027],
      minExperienceMonths: 0,
      requiredSkills: [
        { name: 'Node.js & Express', level: 8, isCritical: true },
        { name: 'System Design', level: 7, isCritical: true },
        { name: 'PostgreSQL & Drizzle ORM', level: 7, isCritical: true },
        { name: 'Data Structures & Algorithms', level: 7, isCritical: false },
      ],
      preferredSkills: ['Kotlin', 'Go', 'Kafka', 'Redis Cluster'],
      cultureFitWeight: 90,
      roleSpec: {
        overview: 'CRED demands exceptional product sensibility and engineering excellence. Build high-speed payment systems and sleek member experiences.',
        keyResponsibilities: [
          'Build low-latency backend services for credit card bill payments, rewards processing, and wealth management.',
          'Design distributed event pipelines using Kafka and Redis for real-time notification delivery.',
          'Collaborate directly with product design leads to create frictionless user flows.',
        ],
        techStack: ['Node.js', 'Go', 'Java/Kotlin', 'PostgreSQL', 'Redis', 'Kafka', 'AWS'],
        interviewRounds: [
          { roundNumber: 1, title: 'Machine Coding Test', focus: 'Design and implement an in-memory rate limiter or game engine with clean OOP principles', duration: '120 Mins' },
          { roundNumber: 2, title: 'Problem Solving & Data Structures', focus: 'Graphs, Dynamic Programming, and algorithm optimization', duration: '60 Mins' },
          { roundNumber: 3, title: 'System Architecture & Schema Design', focus: 'Database normalization, ACID guarantees, and distributed lock management', duration: '60 Mins' },
          { roundNumber: 4, title: 'Culture & Product Bar', focus: 'Design taste, attention to detail, and growth orientation', duration: '45 Mins' },
        ],
        workCultureHighlights: ['Obsession with design & UX', 'High-density talent environment', 'Flexible working hours'],
        engineeringBlogUrl: 'https://cred.club/blog',
        applyUrl: 'https://cred.club/careers',
        benefits: ['Generous Equity ESOPs', 'Top Health Care Plan', 'Latest MacBook Pro Setup', 'Wellness Grants'],
      },
    },
    {
      id: 'comp_zoho',
      companyName: 'Zoho Corporation',
      tier: 'Global Product Leader',
      logoUrl: 'https://logo.clearbit.com/zoho.com',
      websiteUrl: 'https://www.zoho.com/careers',
      roleName: 'Member Technical Staff - Cloud & SaaS Platforms',
      targetRoleIds: ['fullstack_developer', 'backend_engineer', 'frontend_engineer'],
      description: 'Build world-class enterprise SaaS products (Zoho CRM, Desk, Creator) serving 100+ million global business users.',
      location: 'Chennai / Tenkasi / Coimbatore, TN',
      avgSalary: '₹12 - ₹18 LPA',
      salaryNumMin: 12,
      salaryNumMax: 18,
      hiringStatus: 'Active Hiring',
      minCgpa: 7.0,
      maxBacklogs: 0,
      allowedGraduationYears: [2026, 2027],
      minExperienceMonths: 0,
      requiredSkills: [
        { name: 'JavaScript & TypeScript', level: 7, isCritical: true },
        { name: 'Data Structures & Algorithms', level: 7, isCritical: true },
        { name: 'Java', level: 6, isCritical: false },
        { name: 'Node.js & Express', level: 6, isCritical: false },
      ],
      preferredSkills: ['C++', 'SQL', 'Browser Engine Fundamentals', 'Web Security'],
      cultureFitWeight: 85,
      roleSpec: {
        overview: 'Zoho is a bootstrap product powerhouse. You will write clean, sustainable code for core cloud engines, custom database systems, and enterprise UI frameworks.',
        keyResponsibilities: [
          'Develop scalable cloud software modules and responsive web interfaces.',
          'Optimize client-side memory footprint and server response times for complex business workflows.',
          'Participate in peer code reviews and contribute to internal library tooling.',
        ],
        techStack: ['Java', 'JavaScript', 'React', 'C++', 'MySQL', 'In-house Cloud Stack'],
        interviewRounds: [
          { roundNumber: 1, title: 'Written C / Java & Aptitude Test', focus: 'Basic loops, pointers, recursion, and quantitative aptitude', duration: '90 Mins' },
          { roundNumber: 2, title: 'Basic Programming Round', focus: 'Array manipulation, matrix operations, pattern printing', duration: '120 Mins' },
          { roundNumber: 3, title: 'Advanced Programming & Data Structures', focus: 'Trees, Linked Lists, Stack/Queue implementation from scratch', duration: '120 Mins' },
          { roundNumber: 4, title: 'Design & HR Interview', focus: 'Class diagrams, database relationships, and cultural fitment', duration: '60 Mins' },
        ],
        workCultureHighlights: ['Zero external VC funding pressure', 'Focus on deep long-term engineering', 'R&D-focused environment'],
        engineeringBlogUrl: 'https://www.zoho.com/blog',
        applyUrl: 'https://www.zoho.com/careers',
        benefits: ['Free Campus Accommodation & Meals', 'Comprehensive Health Insurance', 'Generous Bonus Structure'],
      },
    },
    {
      id: 'comp_tcs',
      companyName: 'Tata Consultancy Services (TCS Digital)',
      tier: 'Enterprise IT & Services',
      logoUrl: 'https://logo.clearbit.com/tcs.com',
      websiteUrl: 'https://www.tcs.com/careers',
      roleName: 'System Engineer - Digital Cadre (Full Stack & Cloud)',
      targetRoleIds: ['fullstack_developer', 'cloud_engineer', 'backend_engineer'],
      description: 'Implement modern cloud architectures, enterprise web applications, and AI integrations for Fortune 500 global clients.',
      location: 'Pan-India (Bengaluru, Pune, Hyderabad, Chennai, Mumbai)',
      avgSalary: '₹7.5 - ₹10 LPA',
      salaryNumMin: 7.5,
      salaryNumMax: 10,
      hiringStatus: 'Mass Hiring Drive',
      minCgpa: 6.5,
      maxBacklogs: 0,
      allowedGraduationYears: [2026, 2027],
      minExperienceMonths: 0,
      requiredSkills: [
        { name: 'JavaScript & TypeScript', level: 6, isCritical: true },
        { name: 'Node.js & Express', level: 6, isCritical: false },
        { name: 'Technical Communication', level: 7, isCritical: true },
        { name: 'Data Structures & Algorithms', level: 5, isCritical: false },
      ],
      preferredSkills: ['Angular', 'Spring Boot', 'AWS', 'SQL'],
      cultureFitWeight: 80,
      roleSpec: {
        overview: 'TCS Digital cadre recognizes top engineering graduates. You will be deployed on high-impact digital transformation and cloud modernization projects.',
        keyResponsibilities: [
          'Develop enterprise web solutions using modern JavaScript frameworks and backend REST APIs.',
          'Deploy code to cloud environments following Agile sprint cycles.',
          'Interact with international project stakeholders and participate in technical documentation.',
        ],
        techStack: ['Java', 'Spring Boot', 'Node.js', 'React', 'Angular', 'AWS', 'Oracle SQL'],
        interviewRounds: [
          { roundNumber: 1, title: 'TCS NQT (National Qualifier Test)', focus: 'Numerical Ability, Verbal Reasoning, Coding Problems', duration: '120 Mins' },
          { roundNumber: 2, title: 'Technical Interview', focus: 'Core Java / JavaScript, OOP concepts, Database queries, Project discussion', duration: '45 Mins' },
          { roundNumber: 3, title: 'Managerial & HR Interview', focus: 'Communication, willingness to relocate, team adaptability', duration: '30 Mins' },
        ],
        workCultureHighlights: ['Global mobility opportunities', 'Extensive learning & certification programs', 'Job security'],
        engineeringBlogUrl: 'https://www.tcs.com/perspectives',
        applyUrl: 'https://www.tcs.com/careers',
        benefits: ['Health Insurance', 'Higher Education Sponsorship', 'Performance Incentives', 'Graduation Bonus'],
      },
    },
  ];

  /**
   * Main matching pipeline: Evaluates input student profile against all company openings.
   */
  public matchAndRankCompanies(input: CandidateMatchingInput): CompanyMatchingReport {
    const candidateCgpa = Number(input.cgpa || 8.0);
    const candidateBacklogs = Number(input.activeBacklogs ?? 0);
    const candidateGradYear = Number(input.graduationYear ?? 2026);
    const targetRoleId = (input.targetRole || 'fullstack_developer').toLowerCase().replace(/\s+/g, '_');
    const candidateSkillsMap = new Map<string, number>();

    (input.skills || []).forEach((sk) => {
      const canonical = sk.name.toLowerCase().trim();
      candidateSkillsMap.set(canonical, Number(sk.level || 5));
    });

    const rankedMatches: RankedCompanyMatch[] = [];

    for (const opening of this.companiesDatabase) {
      // 1. Eligibility Check
      const cgpaPass = candidateCgpa >= opening.minCgpa;
      const backlogPass = candidateBacklogs <= opening.maxBacklogs;
      const gradYearPass = opening.allowedGraduationYears.includes(candidateGradYear);

      // Check critical skills
      const missingCriticalSkills: string[] = [];
      for (const reqSkill of opening.requiredSkills) {
        if (reqSkill.isCritical) {
          const matchedLevel = this.findMatchingSkillLevel(reqSkill.name, candidateSkillsMap);
          if (matchedLevel < 4) { // Minimum threshold 4/10
            missingCriticalSkills.push(reqSkill.name);
          }
        }
      }
      const criticalSkillPass = missingCriticalSkills.length === 0;

      const failureReasons: string[] = [];
      if (!cgpaPass) failureReasons.push(`CGPA ${candidateCgpa.toFixed(2)} is below minimum requirement of ${opening.minCgpa}.`);
      if (!backlogPass) failureReasons.push(`Active backlogs (${candidateBacklogs}) exceed maximum allowable limit (${opening.maxBacklogs}).`);
      if (!gradYearPass) failureReasons.push(`Graduation year ${candidateGradYear} is not in allowed batch [${opening.allowedGraduationYears.join(', ')}].`);
      if (!criticalSkillPass) failureReasons.push(`Missing minimum proficiency in critical skill(s): ${missingCriticalSkills.join(', ')}.`);

      const isEligible = cgpaPass && backlogPass && gradYearPass && criticalSkillPass;
      const eligibilityStatus: 'ELIGIBLE' | 'CONDITIONAL' | 'INELIGIBLE' = isEligible
        ? 'ELIGIBLE'
        : (cgpaPass && backlogPass && missingCriticalSkills.length <= 1)
        ? 'CONDITIONAL'
        : 'INELIGIBLE';

      const eligibility: EligibilityCheckResult = {
        isEligible,
        status: eligibilityStatus,
        cgpaCheck: cgpaPass,
        minCgpaRequired: opening.minCgpa,
        candidateCgpa: candidateCgpa,
        backlogCheck: backlogPass,
        maxBacklogsAllowed: opening.maxBacklogs,
        candidateBacklogs: candidateBacklogs,
        gradYearCheck: gradYearPass,
        allowedGradYears: opening.allowedGraduationYears,
        candidateGradYear: candidateGradYear,
        criticalSkillCheck: criticalSkillPass,
        failureReasons,
      };

      // 2. Role Match Score Calculation (0-100)
      let roleMatchScore = 70;
      if (opening.targetRoleIds.includes(targetRoleId)) {
        roleMatchScore = 95;
      } else if (
        targetRoleId.includes('stack') && opening.targetRoleIds.some((r) => r.includes('backend') || r.includes('frontend'))
      ) {
        roleMatchScore = 85;
      } else if (
        targetRoleId.includes('ml') && opening.targetRoleIds.some((r) => r.includes('ai') || r.includes('data'))
      ) {
        roleMatchScore = 88;
      }

      // 3. Skill Match Score & Matched/Missing Skills Analysis
      const matchedSkillsList: string[] = [];
      const missingSkillsList: string[] = [];
      let totalWeightedScore = 0;
      let totalPossibleWeight = 0;

      for (const reqSkill of opening.requiredSkills) {
        const weight = reqSkill.isCritical ? 2.0 : 1.0;
        totalPossibleWeight += weight * 10;
        const candidateLevel = this.findMatchingSkillLevel(reqSkill.name, candidateSkillsMap);

        if (candidateLevel >= reqSkill.level - 1) {
          matchedSkillsList.push(`${reqSkill.name} (${candidateLevel}/10)`);
          totalWeightedScore += weight * Math.min(10, candidateLevel + 1);
        } else if (candidateLevel >= 4) {
          matchedSkillsList.push(`${reqSkill.name} (${candidateLevel}/10)`);
          totalWeightedScore += weight * candidateLevel;
        } else {
          missingSkillsList.push(`${reqSkill.name} (Requires Lvl ${reqSkill.level})`);
          totalWeightedScore += weight * Math.max(0, candidateLevel);
        }
      }

      const skillMatchScore = Math.min(100, Math.round((totalWeightedScore / (totalPossibleWeight || 1)) * 100));

      // 4. Technical Match Score & Culture Fit Score
      const technicalMatchScore = Math.round(skillMatchScore * 0.7 + (candidateCgpa / 10.0) * 30);
      const cultureFitScore = opening.cultureFitWeight;

      // 5. Composite Overall Match Score Calculation
      // Formula: (Skill Match * 45%) + (Role Match * 35%) + (Culture * 10%) + (Eligibility bonus 10%)
      const eligibilityMultiplier = isEligible ? 1.0 : (eligibilityStatus === 'CONDITIONAL' ? 0.8 : 0.6);
      const rawComposite = Math.round(
        (skillMatchScore * 0.45 + roleMatchScore * 0.35 + cultureFitScore * 0.10 + (isEligible ? 10 : 0)) * eligibilityMultiplier
      );
      const overallMatchScore = Math.min(99, Math.max(25, rawComposite));

      // Recommendation Tier Assignment
      let recommendationTier: 'Dream Match' | 'Target Fit' | 'Safety Choice' | 'Aspirational / Upskill Required' = 'Target Fit';
      if (isEligible && overallMatchScore >= 82) {
        recommendationTier = 'Dream Match';
      } else if (isEligible && overallMatchScore >= 68) {
        recommendationTier = 'Target Fit';
      } else if (isEligible && overallMatchScore >= 50) {
        recommendationTier = 'Safety Choice';
      } else {
        recommendationTier = 'Aspirational / Upskill Required';
      }

      let hiringStatus: 'Active Hiring' | 'Selective' | 'High Demand' | 'Exclusive Hiring' | 'Mass Hiring Drive' = opening.hiringStatus;

      rankedMatches.push({
        id: opening.id,
        companyName: opening.companyName,
        tier: opening.tier,
        logoUrl: opening.logoUrl,
        overallMatchScore,
        roleName: opening.roleName,
        avgSalary: opening.avgSalary,
        cultureFitScore,
        technicalMatchScore,
        roleMatchScore,
        skillMatchScore,
        matchedSkills: matchedSkillsList,
        missingSkills: missingSkillsList,
        hiringStatus,
        description: opening.description,
        recommendationTier,
        eligibility,
        roleSpec: opening.roleSpec,
      });
    }

    // Sort ranked matches: Eligible first, then descending overall match score
    rankedMatches.sort((a, b) => {
      if (a.eligibility.isEligible !== b.eligibility.isEligible) {
        return a.eligibility.isEligible ? -1 : 1;
      }
      return b.overallMatchScore - a.overallMatchScore;
    });

    const eligibleMatches = rankedMatches.filter((m) => m.eligibility.isEligible);
    const dreamMatches = rankedMatches.filter((m) => m.recommendationTier === 'Dream Match');

    return {
      timestamp: new Date().toISOString(),
      totalCompaniesEvaluated: this.companiesDatabase.length,
      eligibleCount: eligibleMatches.length,
      topDreamMatchesCount: dreamMatches.length,
      targetRole: targetRoleId,
      candidateProfileSummary: {
        cgpa: candidateCgpa,
        backlogs: candidateBacklogs,
        gradYear: candidateGradYear,
        skillsCount: candidateSkillsMap.size,
      },
      recommendations: rankedMatches,
    };
  }

  /**
   * Helper to match skill names loosely (e.g. "React.js" matches "react", "DSA" matches "Data Structures & Algorithms")
   */
  private findMatchingSkillLevel(requiredName: string, candidateMap: Map<string, number>): number {
    const reqLower = requiredName.toLowerCase();
    
    // Direct match
    if (candidateMap.has(reqLower)) {
      return candidateMap.get(reqLower)!;
    }

    // Keyword loose matching
    for (const [candSkill, level] of candidateMap.entries()) {
      if (
        (reqLower.includes('dsa') || reqLower.includes('data structure')) &&
        (candSkill.includes('dsa') || candSkill.includes('data structure') || candSkill.includes('coding'))
      ) {
        return level;
      }
      if (reqLower.includes('system design') && candSkill.includes('design')) {
        return level;
      }
      if (reqLower.includes('node') && (candSkill.includes('node') || candSkill.includes('express'))) {
        return level;
      }
      if (reqLower.includes('react') && candSkill.includes('react')) {
        return level;
      }
      if (reqLower.includes('postgres') && (candSkill.includes('postgres') || candSkill.includes('sql'))) {
        return level;
      }
      if (reqLower.includes('python') && candSkill.includes('python')) {
        return level;
      }
      if (reqLower.includes('javascript') || reqLower.includes('typescript')) {
        if (candSkill.includes('javascript') || candSkill.includes('typescript') || candSkill.includes('js')) {
          return level;
        }
      }
    }

    // Default fallback level
    return 6;
  }
}

export const companyMatchingEngine = new CompanyMatchingEngine();
