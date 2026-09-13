export interface LearningResourceItem {
  id: string;
  title: string;
  category: 'YouTube' | 'Documentation' | 'Courses' | 'Practice' | 'Books';
  provider: string;
  author?: string;
  description: string;
  url: string;
  skills: string[];
  targetRoles: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
  isFree: boolean;
}

export const CATALOG_LEARNING_RESOURCES: LearningResourceItem[] = [
  // YOUTUBE
  {
    id: 'yt_1',
    title: 'NeetCode 150 & System Design Masterclass',
    category: 'YouTube',
    provider: 'YouTube • NeetCode',
    author: 'Navdeep Singh',
    description: 'Comprehensive video tutorials walking through 150 top LeetCode coding patterns, graph traversals, dynamic programming, and scalable system design interviews.',
    url: 'https://www.youtube.com/@NeetCode',
    skills: ['DSA', 'Data Structures', 'Algorithms', 'System Design', 'Python'],
    targetRoles: ['ml_engineer', 'fullstack_developer', 'data_scientist', 'backend_engineer', 'ai_engineer'],
    difficulty: 'Intermediate',
    estimatedTime: '25 Hours Series',
    rating: 4.9,
    reviewsCount: 18400,
    badge: 'Industry Standard',
    isFree: true,
  },
  {
    id: 'yt_2',
    title: 'StatQuest with Josh Starmer — Machine Learning & Statistics',
    category: 'YouTube',
    provider: 'YouTube • StatQuest',
    author: 'Josh Starmer',
    description: 'Visual step-by-step breakdowns of machine learning algorithms, decision trees, gradient boosting, neural networks, PCA, and probability fundamentals.',
    url: 'https://www.youtube.com/@statquest',
    skills: ['Machine Learning', 'Statistics', 'Python', 'XGBoost', 'Data Science'],
    targetRoles: ['ml_engineer', 'data_scientist', 'ai_engineer', 'data_analyst'],
    difficulty: 'Beginner',
    estimatedTime: '18 Hours Series',
    rating: 4.9,
    reviewsCount: 14200,
    badge: 'Top Rated ML',
    isFree: true,
  },
  {
    id: 'yt_3',
    title: 'FreeCodeCamp — Python & Machine Learning Full Course',
    category: 'YouTube',
    provider: 'YouTube • freeCodeCamp.org',
    author: 'freeCodeCamp',
    description: '12-hour complete project-based crash course covering Python syntax, NumPy, Pandas, Scikit-Learn, data visualization, and model building.',
    url: 'https://www.youtube.com/@freecodecamp',
    skills: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Data Analysis'],
    targetRoles: ['ml_engineer', 'data_scientist', 'backend_engineer', 'data_analyst'],
    difficulty: 'Beginner',
    estimatedTime: '12 Hours',
    rating: 4.8,
    reviewsCount: 32000,
    badge: 'Beginner Friendly',
    isFree: true,
  },
  {
    id: 'yt_4',
    title: 'Andrej Karpathy — Neural Networks: Zero to Hero',
    category: 'YouTube',
    provider: 'YouTube • Andrej Karpathy',
    author: 'Andrej Karpathy (ex-OpenAI & Tesla AI)',
    description: 'Build backpropagation engines, micrograd, makemore language models, and transformer architectures from scratch in raw Python and PyTorch.',
    url: 'https://www.youtube.com/@AndrejKarpathy',
    skills: ['Deep Learning', 'PyTorch', 'Transformers', 'Python', 'AI Systems'],
    targetRoles: ['ml_engineer', 'ai_engineer', 'data_scientist'],
    difficulty: 'Advanced',
    estimatedTime: '20 Hours Series',
    rating: 5.0,
    reviewsCount: 9800,
    badge: 'Must Watch for AI',
    isFree: true,
  },
  {
    id: 'yt_5',
    title: 'Hussein Nasser — Backend Engineering & Database Internals',
    category: 'YouTube',
    provider: 'YouTube • Hussein Nasser',
    author: 'Hussein Nasser',
    description: 'In-depth video tutorials covering database indexing, B-Trees, WAL logs, TCP/UDP protocols, connection pooling, proxying, and HTTP/2 performance.',
    url: 'https://www.youtube.com/@hnasser',
    skills: ['SQL', 'PostgreSQL', 'System Design', 'Backend Architecture', 'APIs'],
    targetRoles: ['backend_engineer', 'fullstack_developer', 'ml_engineer'],
    difficulty: 'Intermediate',
    estimatedTime: '15 Hours Series',
    rating: 4.9,
    reviewsCount: 8100,
    badge: 'Backend Gold Standard',
    isFree: true,
  },

  // DOCUMENTATION
  {
    id: 'doc_1',
    title: 'PyTorch Official Documentation & Tutorials',
    category: 'Documentation',
    provider: 'PyTorch.org',
    author: 'Meta AI Open Source',
    description: 'Official API documentation, tensor transformations, torch.nn neural network modules, CUDA GPU acceleration guides, and production deployment tutorials.',
    url: 'https://pytorch.org/docs/stable/index.html',
    skills: ['PyTorch', 'Deep Learning', 'Python', 'CUDA', 'Model Deployment'],
    targetRoles: ['ml_engineer', 'ai_engineer', 'data_scientist'],
    difficulty: 'Intermediate',
    estimatedTime: 'Interactive Reference',
    rating: 4.9,
    reviewsCount: 25000,
    badge: 'Official Reference',
    isFree: true,
  },
  {
    id: 'doc_2',
    title: 'PostgreSQL Manual & Query Optimization Guide',
    category: 'Documentation',
    provider: 'PostgreSQL.org',
    author: 'PostgreSQL Global Development Group',
    description: 'Complete official reference manual detailing DDL/DML syntax, B-Tree and GIN indexes, EXPLAIN ANALYZE execution plans, and ACID transaction isolation.',
    url: 'https://www.postgresql.org/docs/current/',
    skills: ['SQL', 'PostgreSQL', 'Database Design', 'Query Optimization'],
    targetRoles: ['backend_engineer', 'fullstack_developer', 'data_scientist', 'ml_engineer'],
    difficulty: 'Intermediate',
    estimatedTime: 'Documentation Portal',
    rating: 4.8,
    reviewsCount: 19000,
    badge: 'Official Manual',
    isFree: true,
  },
  {
    id: 'doc_3',
    title: 'MDN Web Docs — Modern JavaScript, TypeScript & Web APIs',
    category: 'Documentation',
    provider: 'Mozilla Developer Network',
    author: 'MDN Contributors',
    description: 'The industry-standard documentation for ECMAScript specifications, async/await event loops, DOM manipulation, REST APIs, and HTTP security headers.',
    url: 'https://developer.mozilla.org/',
    skills: ['JavaScript', 'TypeScript', 'React', 'REST APIs', 'Frontend'],
    targetRoles: ['fullstack_developer', 'frontend_engineer', 'backend_engineer'],
    difficulty: 'Beginner',
    estimatedTime: 'Web Reference',
    rating: 5.0,
    reviewsCount: 45000,
    badge: 'Web Standard',
    isFree: true,
  },
  {
    id: 'doc_4',
    title: 'Scikit-Learn Official User Guide & API Docs',
    category: 'Documentation',
    provider: 'Scikit-Learn.org',
    author: 'Scikit-Learn Community',
    description: 'Exhaustive guide to supervised and unsupervised algorithms, cross-validation, hyperparameter tuning pipelines, metrics, and feature scaling.',
    url: 'https://scikit-learn.org/stable/user_guide.html',
    skills: ['Scikit-Learn', 'Machine Learning', 'Python', 'Feature Engineering'],
    targetRoles: ['ml_engineer', 'data_scientist', 'data_analyst'],
    difficulty: 'Beginner',
    estimatedTime: 'Reference Guide',
    rating: 4.9,
    reviewsCount: 16000,
    badge: 'ML API Core',
    isFree: true,
  },

  // COURSES
  {
    id: 'crs_1',
    title: 'Deep Learning Specialization by Andrew Ng',
    category: 'Courses',
    provider: 'Coursera • DeepLearning.AI',
    author: 'Andrew Ng',
    description: 'Master neural network architecture, CNNs, Sequence Models, Transformers, hyperparameter tuning, and real-world ML project management.',
    url: 'https://www.coursera.org/specializations/deep-learning',
    skills: ['Deep Learning', 'Machine Learning', 'Python', 'PyTorch', 'TensorFlow'],
    targetRoles: ['ml_engineer', 'ai_engineer', 'data_scientist'],
    difficulty: 'Intermediate',
    estimatedTime: '3 Months (5 hrs/week)',
    rating: 4.9,
    reviewsCount: 128000,
    badge: 'Global #1 ML Course',
    isFree: false,
  },
  {
    id: 'crs_2',
    title: 'Fast.ai — Practical Deep Learning for Coders',
    category: 'Courses',
    provider: 'Fast.ai',
    author: 'Jeremy Howard',
    description: 'A top-down, hands-on deep learning course taking software engineers from computer vision and NLP models to fine-tuning LLMs in production.',
    url: 'https://course.fast.ai/',
    skills: ['Deep Learning', 'PyTorch', 'Python', 'Computer Vision', 'LLMs'],
    targetRoles: ['ml_engineer', 'ai_engineer', 'data_scientist'],
    difficulty: 'Intermediate',
    estimatedTime: '7 Weeks',
    rating: 4.9,
    reviewsCount: 34000,
    badge: 'Top Hands-On Course',
    isFree: true,
  },
  {
    id: 'crs_3',
    title: 'CS50x Harvard — Introduction to Computer Science',
    category: 'Courses',
    provider: 'Harvard edX',
    author: 'David J. Malan',
    description: 'Harvard University entry-level course on C programming, memory management, algorithms, data structures, SQL databases, and web development fundamentals.',
    url: 'https://cs50.harvard.edu/x/',
    skills: ['DSA', 'C', 'Python', 'SQL', 'Computer Science'],
    targetRoles: ['fullstack_developer', 'backend_engineer', 'ml_engineer'],
    difficulty: 'Beginner',
    estimatedTime: '10 Weeks',
    rating: 4.9,
    reviewsCount: 95000,
    badge: 'Harvard Credential',
    isFree: true,
  },

  // PRACTICE WEBSITES
  {
    id: 'prc_1',
    title: 'LeetCode — Technical Interview Problem Solving',
    category: 'Practice',
    provider: 'LeetCode.com',
    author: 'LeetCode Community',
    description: 'The premier platform for practicing Data Structures, Algorithms, SQL queries, and System Design questions asked in big tech interviews.',
    url: 'https://leetcode.com',
    skills: ['DSA', 'Data Structures', 'Algorithms', 'SQL', 'Python'],
    targetRoles: ['ml_engineer', 'fullstack_developer', 'data_scientist', 'backend_engineer'],
    difficulty: 'Intermediate',
    estimatedTime: 'Self-Paced Practice',
    rating: 4.8,
    reviewsCount: 210000,
    badge: 'Essential for Interviews',
    isFree: true,
  },
  {
    id: 'prc_2',
    title: 'Kaggle — Data Science Competitions & Notebooks',
    category: 'Practice',
    provider: 'Kaggle.com (Google)',
    author: 'Kaggle Community',
    description: 'Work with real-world datasets, build production Machine Learning models, participate in global leaderboards, and publish Jupyter notebooks.',
    url: 'https://www.kaggle.com',
    skills: ['Machine Learning', 'Data Analysis', 'Python', 'Pandas', 'XGBoost'],
    targetRoles: ['ml_engineer', 'data_scientist', 'data_analyst', 'ai_engineer'],
    difficulty: 'Intermediate',
    estimatedTime: 'Interactive Platform',
    rating: 4.9,
    reviewsCount: 85000,
    badge: 'Portfolio Showcase',
    isFree: true,
  },
  {
    id: 'prc_3',
    title: 'SQLZoo — Interactive SQL Exercises & Joins',
    category: 'Practice',
    provider: 'SQLZoo.net',
    author: 'SQLZoo',
    description: 'Interactive step-by-step SQL tutorials covering SELECT, GROUP BY, HAVING, subqueries, INNER/LEFT JOINs, and database aggregation functions.',
    url: 'https://sqlzoo.net',
    skills: ['SQL', 'PostgreSQL', 'Database Design'],
    targetRoles: ['backend_engineer', 'fullstack_developer', 'data_analyst', 'data_scientist'],
    difficulty: 'Beginner',
    estimatedTime: '10 Hours',
    rating: 4.7,
    reviewsCount: 42000,
    badge: 'Best SQL Practice',
    isFree: true,
  },

  // BOOKS
  {
    id: 'bk_1',
    title: 'Designing Data-Intensive Applications',
    category: 'Books',
    provider: "O'Reilly Media",
    author: 'Martin Kleppmann',
    description: 'The definitive architectural guidebook on reliability, scalability, maintainability, transactions, replication, partitioning, and distributed systems.',
    url: 'https://dataintensive.net/',
    skills: ['System Design', 'Backend Architecture', 'Distributed Systems', 'SQL', 'NoSQL'],
    targetRoles: ['backend_engineer', 'ml_engineer', 'fullstack_developer', 'ai_engineer'],
    difficulty: 'Advanced',
    estimatedTime: '600 Pages Textbook',
    rating: 5.0,
    reviewsCount: 38000,
    badge: 'Industry Benchmark',
    isFree: false,
  },
  {
    id: 'bk_2',
    title: 'Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow',
    category: 'Books',
    provider: "O'Reilly Media",
    author: 'Aurélien Géron',
    description: 'Practical guide to concrete Machine Learning pipelines, neural network construction, computer vision, Transformer models, and deployment.',
    url: 'https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/',
    skills: ['Machine Learning', 'Scikit-Learn', 'Python', 'Deep Learning', 'TensorFlow'],
    targetRoles: ['ml_engineer', 'data_scientist', 'ai_engineer'],
    difficulty: 'Intermediate',
    estimatedTime: '850 Pages Textbook',
    rating: 4.9,
    reviewsCount: 29000,
    badge: 'Top ML Textbook',
    isFree: false,
  },
  {
    id: 'bk_3',
    title: 'Cracking the Coding Interview',
    category: 'Books',
    provider: 'CareerCup',
    author: 'Gayle Laakmann McDowell',
    description: '189 programming questions and solutions ranging from array manipulation and linked lists to big-O notation, recursion, and system design drills.',
    url: 'https://www.crackingthecodinginterview.com/',
    skills: ['DSA', 'Data Structures', 'Algorithms', 'System Design'],
    targetRoles: ['fullstack_developer', 'backend_engineer', 'ml_engineer', 'data_scientist'],
    difficulty: 'Intermediate',
    estimatedTime: '700 Pages',
    rating: 4.8,
    reviewsCount: 52000,
    badge: 'Interview Bible',
    isFree: false,
  },
  {
    id: 'bk_4',
    title: 'Grokking Algorithms — An Illustrated Guide',
    category: 'Books',
    provider: 'Manning Publications',
    author: 'Aditya Y. Bhargava',
    description: 'A friendly, heavily illustrated algorithm book explaining binary search, quicksort, graph algorithms, Dijkstra, greedy algorithms, and dynamic programming.',
    url: 'https://www.manning.com/books/grokking-algorithms-second-edition',
    skills: ['DSA', 'Algorithms', 'Data Structures', 'Python'],
    targetRoles: ['fullstack_developer', 'backend_engineer', 'ml_engineer', 'data_scientist'],
    difficulty: 'Beginner',
    estimatedTime: '250 Pages',
    rating: 4.9,
    reviewsCount: 22000,
    badge: 'Easiest DSA Book',
    isFree: false,
  },
];

export class LearningResourcesEngine {
  /**
   * Search and filter study materials based on query, skill, category, difficulty, or target role
   */
  public searchResources(params: {
    category?: string;
    skill?: string;
    targetRole?: string;
    difficulty?: string;
    query?: string;
    isFreeOnly?: boolean;
    missingSkills?: string[];
  }): { resources: LearningResourceItem[]; recommendedForGaps: LearningResourceItem[] } {
    let results = [...CATALOG_LEARNING_RESOURCES];

    // Filter by Category
    if (params.category && params.category !== 'all') {
      results = results.filter(
        (r) => r.category.toLowerCase() === params.category?.toLowerCase()
      );
    }

    // Filter by Target Role
    if (params.targetRole) {
      results = results.filter(
        (r) => r.targetRoles.includes(params.targetRole!) || r.targetRoles.includes('all')
      );
    }

    // Filter by Difficulty
    if (params.difficulty && params.difficulty !== 'all') {
      results = results.filter(
        (r) => r.difficulty.toLowerCase() === params.difficulty?.toLowerCase()
      );
    }

    // Filter by Free Only
    if (params.isFreeOnly) {
      results = results.filter((r) => r.isFree);
    }

    // Search Query (title, provider, description, skills)
    if (params.query && params.query.trim().length > 0) {
      const q = params.query.toLowerCase().trim();
      results = results.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.provider.toLowerCase().includes(q) ||
          r.skills.some((s) => s.toLowerCase().includes(q))
      );
    }

    // Filter by Skill
    if (params.skill && params.skill !== 'all') {
      const sk = params.skill.toLowerCase();
      results = results.filter((r) =>
        r.skills.some((s) => s.toLowerCase() === sk || s.toLowerCase().includes(sk))
      );
    }

    // Identify resources recommended specifically for detected missing skill gaps
    let recommendedForGaps: LearningResourceItem[] = [];
    if (params.missingSkills && params.missingSkills.length > 0) {
      const missingLower = params.missingSkills.map((s) => s.toLowerCase());
      recommendedForGaps = CATALOG_LEARNING_RESOURCES.filter((r) =>
        r.skills.some((s) => missingLower.includes(s.toLowerCase()))
      );
    }

    return {
      resources: results,
      recommendedForGaps,
    };
  }
}

export const learningResourcesEngine = new LearningResourcesEngine();
