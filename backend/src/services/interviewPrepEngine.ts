export interface HRQuestionItem {
  id: string;
  question: string;
  category: 'Behavioral' | 'Culture Fit' | 'Leadership' | 'Conflict Resolution' | 'Motivation' | 'Salary & Goals';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  starBreakdown: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  sampleAnswerHint: string;
  commonPitfalls: string[];
}

export interface TechnicalQuestionItem {
  id: string;
  question: string;
  category: 'System Design' | 'Databases & SQL' | 'Algorithms' | 'Web & Frameworks' | 'Cloud & DevOps' | 'AI & ML Systems';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  keyConcepts: string[];
  architecturalHint: string;
  sampleAnswerHint: string;
}

export interface CodingProblemItem {
  id: string;
  title: string;
  category: 'Arrays & Hashing' | 'Two Pointers' | 'Trees & Graphs' | 'Dynamic Programming' | 'SQL & Aggregations' | 'System Design Code';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  inputFormat: string;
  outputFormat: string;
  examples: { input: string; output: string; explanation?: string }[];
  starterCode: {
    javascript: string;
    python: string;
    cpp: string;
    java: string;
    sql: string;
  };
  testCases: { input: string; expectedOutput: string; isHidden?: boolean }[];
  timeComplexity: string;
  spaceComplexity: string;
  solutionExplanation: string;
}

export interface InterviewEvaluationReport {
  overallScore: number; // 0 - 100
  technicalAccuracyScore: number;
  starAlignmentScore: number;
  communicationClarityScore: number;
  strengths: string[];
  improvements: string[];
  exemplarAnswer: string;
  detailedFeedback: string;
}

export const CATALOG_HR_QUESTIONS: HRQuestionItem[] = [
  {
    id: 'hr_1',
    question: 'Tell me about a time you faced a major technical challenge or project conflict, and how you resolved it.',
    category: 'Conflict Resolution',
    difficulty: 'Medium',
    starBreakdown: {
      situation: 'Describe a specific high-stakes project or engineering disagreement with deadlines looming.',
      task: 'Explain your explicit responsibility and the goal you needed to achieve.',
      action: 'Detail the collaborative actions you took, data-driven trade-offs presented, and active listening.',
      result: 'Quantify the outcome (e.g. project delivered 2 days early, 99.9% uptime, restored team alignment).',
    },
    sampleAnswerHint: 'Focus on empathy, data-driven decision making, trade-off matrix evaluation, and quantifiable results rather than placing blame.',
    commonPitfalls: ['Being vague about your individual contribution', 'Complaining about team members', 'Failing to mention measurable results'],
  },
  {
    id: 'hr_2',
    question: 'Why do you want to join our engineering team over other tech opportunities?',
    category: 'Motivation',
    difficulty: 'Easy',
    starBreakdown: {
      situation: 'Identify the company’s product mission, architecture, or recent technology stack expansion.',
      task: 'Relate your personal career vision and technical passion to their specific engineering challenges.',
      action: 'Highlight projects you built or skills you developed that directly align with their tech stack.',
      result: 'Express enthusiasm for making immediate impact in their product roadmap.',
    },
    sampleAnswerHint: 'Reference specific product features, engineering blog articles, or open-source initiatives from the target company.',
    commonPitfalls: ['Giving a generic answer applicable to any company', 'Focusing solely on salary/perks', 'Not researching company products'],
  },
  {
    id: 'hr_3',
    question: 'Describe a situation where a project or release failed or missed deadlines. What did you learn?',
    category: 'Behavioral',
    difficulty: 'Hard',
    starBreakdown: {
      situation: 'Select a real project bump or deployment bug without catastrophic personal fault.',
      task: 'Outline the original target and what caused the bottleneck (e.g., unexpected scope creep, third-party API latency).',
      action: 'Describe how you conducted a blameless post-mortem, communicated proactively with stakeholders, and deployed hotfixes.',
      result: 'Explain automated regression tests or monitoring alerts you put in place to prevent recurring failures.',
    },
    sampleAnswerHint: 'Demonstrate extreme accountability, resilience under pressure, and systematic process improvements.',
    commonPitfalls: ['Blaming external dependencies completely', 'Claiming you never failed', 'Failing to share learnings'],
  },
  {
    id: 'hr_4',
    question: 'How do you prioritize competing deadlines when managing multiple technical deliverables?',
    category: 'Leadership',
    difficulty: 'Medium',
    starBreakdown: {
      situation: 'Working on multiple features simultaneously with overlapping delivery dates.',
      task: 'Evaluate impact vs effort for each deliverable.',
      action: 'Utilize Eisenhower Matrix or Agile sprint backlog grooming to align with product manager priorities.',
      result: 'Delivered core high-value features on time while setting realistic timelines for lower-priority tasks.',
    },
    sampleAnswerHint: 'Emphasize clear asynchronous communication, trade-off alignment with product managers, and transparent status updates.',
    commonPitfalls: ['Saying you just work 80 hours a week', 'Not communicating delays to stakeholders'],
  },
  {
    id: 'hr_5',
    question: 'Where do you see yourself in 3 to 5 years in your software engineering career?',
    category: 'Salary & Goals',
    difficulty: 'Easy',
    starBreakdown: {
      situation: 'Career progression vision.',
      task: 'Continuous technical mastery and team mentorship.',
      action: 'Mastering distributed systems, mentoring junior engineers, and taking ownership of end-to-end technical architecture.',
      result: 'Becoming a trusted Staff Engineer or Technical Lead.',
    },
    sampleAnswerHint: 'Combine depth in technical domain (e.g. AI systems, distributed backend) with growth in technical leadership and mentorship.',
    commonPitfalls: ['Saying you want your manager’s job', 'Indicating you plan to leave software engineering soon'],
  },
];

export const CATALOG_TECHNICAL_QUESTIONS: TechnicalQuestionItem[] = [
  {
    id: 'tech_1',
    question: 'How would you design a scalable URL shortener service (like Bitly) handling 100M daily active users?',
    category: 'System Design',
    difficulty: 'Medium',
    keyConcepts: ['Base62 Encoding', 'MD5/SHA256 Hashing', 'Redis Caching', 'Database Sharding', 'HTTP 301 vs 302 Redirection'],
    architecturalHint: 'Client -> API Gateway / Load Balancer -> Service Cluster -> Redis Cache (80/20 read/write) -> Sharded PostgreSQL/Cassandra DB.',
    sampleAnswerHint: 'Calculate QPS (Reads ~11,600 QPS, Writes ~1,160 QPS), discuss Base62 encoding (62^7 = ~3.5 Trillion unique short URLs), and explain HTTP 301 (permanent) vs 302 (temporary for analytics capture).',
  },
  {
    id: 'tech_2',
    question: 'Explain how the React Virtual DOM works, Reconciliation, and Fiber architecture vs Direct DOM manipulation.',
    category: 'Web & Frameworks',
    difficulty: 'Medium',
    keyConcepts: ['Virtual DOM Tree', 'Diffing Algorithm O(N)', 'React Fiber Tree', 'Reconciliation', 'Batching & Priority Scheduling'],
    architecturalHint: 'Virtual DOM is an in-memory lightweight Javascript tree object representation of the real DOM.',
    sampleAnswerHint: 'Explain how React builds a virtual tree, compares state updates using heuristic diffing (key props, component type checks), and batches DOM updates asynchronously via Fiber nodes for 60fps responsiveness.',
  },
  {
    id: 'tech_3',
    question: 'What is Database Indexing (B-Tree vs Hash Index), EXPLAIN ANALYZE, and how do you optimize slow SQL queries?',
    category: 'Databases & SQL',
    difficulty: 'Medium',
    keyConcepts: ['B-Tree Index', 'Composite Indexes', 'Index Scan vs Sequential Scan', 'EXPLAIN ANALYZE', 'N+1 Query Problem'],
    architecturalHint: 'B-Tree indexes maintain sorted self-balancing trees providing O(log N) lookup, insertion, and range queries.',
    sampleAnswerHint: 'Discuss inspecting execution plans with EXPLAIN ANALYZE, creating covering or composite indexes matching WHERE/JOIN clauses, avoiding SELECT *, and fixing N+1 queries using JOINs or batch fetching.',
  },
  {
    id: 'tech_4',
    question: 'How do you handle race conditions and concurrency issues when processing payments or inventory updates in microservices?',
    category: 'Cloud & DevOps',
    difficulty: 'Hard',
    keyConcepts: ['Pessimistic Locking (SELECT FOR UPDATE)', 'Optimistic Locking (Version Column)', 'Distributed Locks (Redlock/Redis)', 'Idempotency Keys', 'Saga Pattern'],
    architecturalHint: 'Use Unique Idempotency Keys at API Gateway + Optimistic Concurrency Control (Version column in DB).',
    sampleAnswerHint: 'Explain Idempotency Keys to prevent duplicate charges, Optimistic Locking (`UPDATE inventory SET stock = stock - 1, version = version + 1 WHERE id = x AND version = current_version`), and distributed locks for distributed transactions.',
  },
  {
    id: 'tech_5',
    question: 'Explain the Transformer architecture, Self-Attention mechanism, and how vector embeddings enable semantic search.',
    category: 'AI & ML Systems',
    difficulty: 'Hard',
    keyConcepts: ['Self-Attention (Q, K, V matrices)', 'Multi-Head Attention', 'Vector Embeddings', 'Cosine Similarity', 'Vector DBs (pgvector, Pinecone)'],
    architecturalHint: 'Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V.',
    sampleAnswerHint: 'Describe Query, Key, and Value matrices allowing tokens to dynamically attend to contextual tokens in parallel, and how dense vector embeddings map semantic similarity into high-dimensional vector space.',
  },
];

export const CATALOG_CODING_PROBLEMS: CodingProblemItem[] = [
  {
    id: 'code_1',
    title: 'Two Sum Problem',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution.',
    inputFormat: 'nums = [2, 7, 11, 15], target = 9',
    outputFormat: '[0, 1]',
    examples: [
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' },
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
      python: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []`,
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> mp;
    for (int i = 0; i < nums.size(); i++) {
        int diff = target - nums[i];
        if (mp.count(diff)) return {mp[diff], i};
        mp[nums[i]] = i;
    }
    return {};
}`,
      java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int diff = target - nums[i];
        if (map.containsKey(diff)) {
            return new int[] { map.get(diff), i };
        }
        map.put(nums[i], i);
    }
    return new int[]{};
}`,
      sql: `SELECT a.id AS index1, b.id AS index2
FROM numbers a
JOIN numbers b ON a.id < b.id
WHERE a.val + b.val = 9;`,
    },
    testCases: [
      { input: '[2,7,11,15], 9', expectedOutput: '[0,1]' },
      { input: '[3,2,4], 6', expectedOutput: '[1,2]' },
      { input: '[3,3], 6', expectedOutput: '[0,1]' },
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    solutionExplanation: 'By maintaining a Hash Map storing value -> index pairs, we can check if the complementary difference exists in constant O(1) time during a single pass traversal.',
  },
  {
    id: 'code_2',
    title: 'LRU Cache (Least Recently Used)',
    category: 'System Design Code',
    difficulty: 'Hard',
    description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement LRUCache with `get(key)` and `put(key, value)` in O(1) average time complexity.',
    inputFormat: 'LRUCache(2) -> put(1,1), put(2,2), get(1)->1, put(3,3) evicts 2',
    outputFormat: 'get(1) => 1, get(2) => -1',
    examples: [
      { input: 'capacity = 2, put(1,1), put(2,2), get(1), put(3,3)', output: 'get(2) returns -1 (evicted)' },
    ],
    starterCode: {
      javascript: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }
}`,
      python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)`,
      cpp: `// Doubly Linked List + Hash Map structure`,
      java: `// LinkedHashMap implementation`,
      sql: `-- SQL cache simulation`,
    },
    testCases: [
      { input: 'cap=2, put(1,1), put(2,2), get(1)', expectedOutput: '1' },
      { input: 'cap=2, put(3,3) after max cap', expectedOutput: 'Evicted least recent' },
    ],
    timeComplexity: 'O(1) for both get and put',
    spaceComplexity: 'O(Capacity)',
    solutionExplanation: 'Combining a Doubly Linked List for O(1) node relocation and eviction with a Hash Map for O(1) key node lookup guarantees strict constant time performance.',
  },
  {
    id: 'code_3',
    title: 'Valid Parentheses String Matching',
    category: 'Two Pointers',
    difficulty: 'Easy',
    description: 'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid. Open brackets must be closed by the same type of brackets in correct order.',
    inputFormat: 's = "()[]{}"',
    outputFormat: 'true',
    examples: [
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    starterCode: {
      javascript: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (let char of s) {
    if (char in map) {
      if (stack.length === 0 || stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }
  return stack.length === 0;
}`,
      python: `def is_valid(s: str) -> bool:
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.push(char)
    return not stack`,
      cpp: `bool isValid(string s) { ... }`,
      java: `public boolean isValid(String s) { ... }`,
      sql: `-- SQL String pattern validation`,
    },
    testCases: [
      { input: '"()[]{}"', expectedOutput: 'true' },
      { input: '"(]"', expectedOutput: 'false' },
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    solutionExplanation: 'Push open brackets onto a LIFO Stack. When encountering a closing bracket, pop the top element from stack and verify if it matches the corresponding opening bracket.',
  },
];

export class InterviewPrepEngine {
  /**
   * Evaluate user's practice response or mock interview answer
   */
  public evaluateAnswer(params: {
    questionText: string;
    questionCategory: string;
    userAnswer: string;
    targetRole?: string;
  }): InterviewEvaluationReport {
    const answer = params.userAnswer.trim();
    const wordCount = answer.split(/\s+/).length;

    if (wordCount < 10) {
      return {
        overallScore: 35,
        technicalAccuracyScore: 30,
        starAlignmentScore: 25,
        communicationClarityScore: 40,
        strengths: ['Prompt attempt made.'],
        improvements: [
          'Answer is too concise. Elaborate with concrete examples.',
          'Utilize the STAR framework (Situation, Task, Action, Result) for behavioral questions or mention architectural components for technical questions.',
        ],
        exemplarAnswer: 'A strong answer should span 3-4 structured paragraphs detailing context, actions taken, tech stack, and measurable impact.',
        detailedFeedback: 'Your response lacked depth and specific technical details. Try incorporating real-world trade-offs, metrics, and step-by-step methodologies.',
      };
    }

    // Evaluate keywords & structure
    const hasStarKeywords = /situation|task|action|result|impact|achieved|led|built|resolved/i.test(answer);
    const hasTechKeywords = /architecture|scalable|database|api|performance|cache|latency|security|microservices|test/i.test(answer);
    const hasQuantifiableResult = /\d+%|\d+ms|\d+k|\$|\d+x|reduced|increased|improved/i.test(answer);

    let starScore = hasStarKeywords ? 85 : 65;
    let techScore = hasTechKeywords ? 88 : 68;
    if (hasQuantifiableResult) {
      starScore += 10;
      techScore += 7;
    }

    const commScore = Math.min(95, 70 + Math.min(25, wordCount / 4));
    const overallScore = Math.round((starScore * 0.35) + (techScore * 0.45) + (commScore * 0.20));

    const strengths: string[] = [];
    const improvements: string[] = [];

    if (hasTechKeywords) strengths.push('Strong reference to technical concepts and architectural components.');
    if (hasStarKeywords) strengths.push('Effective usage of STAR structured storytelling principles.');
    if (hasQuantifiableResult) strengths.push('Includes valuable quantifiable impact metrics (percentages, throughput, or time savings).');

    if (!hasQuantifiableResult) improvements.push('Add explicit metrics or outcomes (e.g. "reduced latency by 40%", "handled 10k QPS").');
    if (!hasStarKeywords && params.questionCategory.toLowerCase().includes('behavioral')) {
      improvements.push('Format your response clearly into Situation -> Task -> Action -> Result stages.');
    }
    if (wordCount < 40) improvements.push('Expand on technical trade-offs and alternative solutions you considered.');

    return {
      overallScore: Math.min(98, Math.max(40, overallScore)),
      technicalAccuracyScore: Math.min(98, techScore),
      starAlignmentScore: Math.min(98, starScore),
      communicationClarityScore: Math.min(98, commScore),
      strengths: strengths.length > 0 ? strengths : ['Clear articulation of intent.'],
      improvements: improvements.length > 0 ? improvements : ['Maintain concise presentation while keeping high density of technical details.'],
      exemplarAnswer: `In my previous role, I addressed a high-concurrency bottleneck (Situation). I was tasked with reducing API latency under 200ms for 50k active sessions (Task). I implemented Redis caching layer with optimistic DB locking and database indexing (Action). As a result, P99 response time dropped by 65% and zero race conditions occurred (Result).`,
      detailedFeedback: `Good effort! Your response scores ${overallScore}/100. Incorporating concrete technical trade-offs and quantifiable metrics will make your interview answers stand out to hiring managers.`,
    };
  }
}

export const interviewPrepEngine = new InterviewPrepEngine();
