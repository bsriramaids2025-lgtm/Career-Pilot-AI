/**
 * CareerPilot AI - Normalized Skill Catalog & Alias Mapping Engine
 */

export interface SkillCategoryDefinition {
  category: string;
  displayName: string;
  items: Array<{
    canonical: string;
    displayName: string;
    aliases: string[];
    // Regex pattern for strict matching
    pattern?: RegExp;
  }>;
}

export const SKILL_CATALOG: SkillCategoryDefinition[] = [
  {
    category: 'languages',
    displayName: 'Programming Languages',
    items: [
      { canonical: 'javascript', displayName: 'JavaScript', aliases: ['js', 'javascript', 'ecmascript'] },
      { canonical: 'typescript', displayName: 'TypeScript', aliases: ['ts', 'typescript'] },
      { canonical: 'python', displayName: 'Python', aliases: ['py', 'python', 'python3'] },
      { canonical: 'java', displayName: 'Java', aliases: ['java'] },
      { canonical: 'cpp', displayName: 'C++', aliases: ['c++', 'cpp', 'c plus plus'] },
      { canonical: 'csharp', displayName: 'C#', aliases: ['c#', 'csharp', 'c sharp'] },
      { canonical: 'c', displayName: 'C', aliases: ['c'] },
      { canonical: 'go', displayName: 'Go (Golang)', aliases: ['go', 'golang'] },
      { canonical: 'rust', displayName: 'Rust', aliases: ['rust'] },
      { canonical: 'ruby', displayName: 'Ruby', aliases: ['ruby'] },
      { canonical: 'php', displayName: 'PHP', aliases: ['php'] },
      { canonical: 'sql', displayName: 'SQL', aliases: ['sql', 'structured query language'] },
      { canonical: 'html', displayName: 'HTML', aliases: ['html', 'html5'] },
      { canonical: 'css', displayName: 'CSS', aliases: ['css', 'css3'] },
      { canonical: 'kotlin', displayName: 'Kotlin', aliases: ['kotlin'] },
      { canonical: 'swift', displayName: 'Swift', aliases: ['swift'] },
      { canonical: 'scala', displayName: 'Scala', aliases: ['scala'] },
      { canonical: 'r', displayName: 'R', aliases: ['r'] },
    ],
  },
  {
    category: 'frameworks',
    displayName: 'Frameworks & Web Engines',
    items: [
      { canonical: 'react', displayName: 'React', aliases: ['react', 'react.js', 'reactjs'] },
      { canonical: 'nextjs', displayName: 'Next.js', aliases: ['next.js', 'nextjs', 'next'] },
      { canonical: 'angular', displayName: 'Angular', aliases: ['angular', 'angularjs', 'angular.js'] },
      { canonical: 'vue', displayName: 'Vue.js', aliases: ['vue', 'vue.js', 'vuejs'] },
      { canonical: 'nodejs', displayName: 'Node.js', aliases: ['node', 'node.js', 'nodejs'] },
      { canonical: 'express', displayName: 'Express.js', aliases: ['express', 'express.js', 'expressjs'] },
      { canonical: 'fastapi', displayName: 'FastAPI', aliases: ['fastapi', 'fast api'] },
      { canonical: 'django', displayName: 'Django', aliases: ['django'] },
      { canonical: 'flask', displayName: 'Flask', aliases: ['flask'] },
      { canonical: 'spring_boot', displayName: 'Spring Boot', aliases: ['spring boot', 'springboot', 'spring'] },
      { canonical: 'tailwindcss', displayName: 'Tailwind CSS', aliases: ['tailwind', 'tailwindcss', 'tailwind css'] },
      { canonical: 'bootstrap', displayName: 'Bootstrap', aliases: ['bootstrap'] },
    ],
  },
  {
    category: 'libraries',
    displayName: 'Libraries & Tools',
    items: [
      { canonical: 'redux', displayName: 'Redux', aliases: ['redux', 'redux toolkit'] },
      { canonical: 'rxjs', displayName: 'RxJS', aliases: ['rxjs'] },
      { canonical: 'pandas', displayName: 'Pandas', aliases: ['pandas'] },
      { canonical: 'numpy', displayName: 'NumPy', aliases: ['numpy'] },
      { canonical: 'scikit_learn', displayName: 'Scikit-Learn', aliases: ['scikit-learn', 'sklearn', 'scikit learn'] },
      { canonical: 'pytorch', displayName: 'PyTorch', aliases: ['pytorch', 'torch'] },
      { canonical: 'tensorflow', displayName: 'TensorFlow', aliases: ['tensorflow', 'tf'] },
      { canonical: 'opencv', displayName: 'OpenCV', aliases: ['opencv'] },
      { canonical: 'd3', displayName: 'D3.js', aliases: ['d3', 'd3.js', 'd3js'] },
      { canonical: 'threejs', displayName: 'Three.js', aliases: ['three.js', 'threejs', 'three'] },
    ],
  },
  {
    category: 'databases',
    displayName: 'Databases & Storage',
    items: [
      { canonical: 'postgresql', displayName: 'PostgreSQL', aliases: ['postgresql', 'postgres', 'pg'] },
      { canonical: 'mysql', displayName: 'MySQL', aliases: ['mysql'] },
      { canonical: 'mongodb', displayName: 'MongoDB', aliases: ['mongodb', 'mongo'] },
      { canonical: 'redis', displayName: 'Redis', aliases: ['redis'] },
      { canonical: 'sqlite', displayName: 'SQLite', aliases: ['sqlite', 'sqlite3'] },
      { canonical: 'dynamodb', displayName: 'DynamoDB', aliases: ['dynamodb', 'dynamo'] },
      { canonical: 'cassandra', displayName: 'Cassandra', aliases: ['cassandra'] },
      { canonical: 'elasticsearch', displayName: 'Elasticsearch', aliases: ['elasticsearch', 'elastic'] },
      { canonical: 'firebase', displayName: 'Firebase / Firestore', aliases: ['firebase', 'firestore'] },
      { canonical: 'supabase', displayName: 'Supabase', aliases: ['supabase'] },
    ],
  },
  {
    category: 'cloud',
    displayName: 'Cloud & Infrastructure',
    items: [
      { canonical: 'aws', displayName: 'AWS', aliases: ['aws', 'amazon web services'] },
      { canonical: 'gcp', displayName: 'Google Cloud Platform', aliases: ['gcp', 'google cloud', 'google cloud platform'] },
      { canonical: 'azure', displayName: 'Microsoft Azure', aliases: ['azure', 'microsoft azure'] },
      { canonical: 'docker', displayName: 'Docker', aliases: ['docker'] },
      { canonical: 'kubernetes', displayName: 'Kubernetes', aliases: ['kubernetes', 'k8s'] },
      { canonical: 'terraform', displayName: 'Terraform', aliases: ['terraform'] },
      { canonical: 'nginx', displayName: 'Nginx', aliases: ['nginx'] },
      { canonical: 'cicd', displayName: 'CI/CD & GitHub Actions', aliases: ['ci/cd', 'cicd', 'github actions', 'jenkins'] },
    ],
  },
  {
    category: 'ml_ai',
    displayName: 'AI & Machine Learning',
    items: [
      { canonical: 'machine_learning', displayName: 'Machine Learning', aliases: ['machine learning', 'ml'] },
      { canonical: 'deep_learning', displayName: 'Deep Learning', aliases: ['deep learning', 'dl'] },
      { canonical: 'nlp', displayName: 'Natural Language Processing', aliases: ['natural language processing', 'nlp'] },
      { canonical: 'llm', displayName: 'Large Language Models (LLMs)', aliases: ['llm', 'llms', 'large language models', 'generative ai'] },
      { canonical: 'computer_vision', displayName: 'Computer Vision', aliases: ['computer vision', 'cv'] },
      { canonical: 'xgboost', displayName: 'XGBoost', aliases: ['xgboost'] },
      { canonical: 'transformers', displayName: 'Transformers & HuggingFace', aliases: ['transformers', 'huggingface', 'hugging face'] },
      { canonical: 'rag', displayName: 'RAG (Retrieval-Augmented Gen)', aliases: ['rag', 'retrieval augmented generation'] },
    ],
  },
  {
    category: 'softSkills',
    displayName: 'Soft Skills & Leadership',
    items: [
      { canonical: 'leadership', displayName: 'Leadership', aliases: ['leadership', 'team lead'] },
      { canonical: 'problem_solving', displayName: 'Problem Solving', aliases: ['problem solving', 'analytical thinking'] },
      { canonical: 'communication', displayName: 'Technical Communication', aliases: ['communication', 'technical communication', 'presentation'] },
      { canonical: 'teamwork', displayName: 'Teamwork & Collaboration', aliases: ['teamwork', 'collaboration', 'cross-functional'] },
      { canonical: 'agile', displayName: 'Agile & Scrum', aliases: ['agile', 'scrum', 'kanban'] },
      { canonical: 'project_management', displayName: 'Project Management', aliases: ['project management', 'sprint planning'] },
    ],
  },
];
