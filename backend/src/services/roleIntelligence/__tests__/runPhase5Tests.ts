/**
 * CareerPilot AI - Phase 5 Role Intelligence Engine Test Suite
 */

import { roleAlignmentEngine } from '../roleAlignmentEngine';
import { ROLE_KNOWLEDGE_BASE } from '../roleKnowledgeBase';

async function runTests() {
  console.log('====================================================');
  console.log('🚀 RUNNING PHASE 5 ROLE INTELLIGENCE ENGINE TESTS');
  console.log('====================================================\n');

  let passedCount = 0;
  let failedCount = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    if (condition) {
      console.log(`✅ PASS: ${testName}`);
      passedCount++;
    } else {
      console.error(`❌ FAIL: ${testName} - ${detail || 'Assertion failed'}`);
      failedCount++;
    }
  }

  // Sample ML / Data Focused Resume
  const mlResumeText = `
    Alex Rivera
    Machine Learning Specialist & AI Researcher
    
    SKILLS:
    Python, PyTorch, Scikit-Learn, TensorFlow, SQL, Machine Learning, Deep Learning, Docker, AWS, Pandas, NumPy
    
    EXPERIENCE:
    ML Engineer at AI Research Lab (2022 - Present)
    - Trained deep neural network models with PyTorch for computer vision.
    - Optimized machine learning model training pipelines using Scikit-Learn and Pandas.
    - Deployed containerized ML inference services using Docker and AWS.
  `;

  // Sample Full Stack Focused Resume
  const fullstackResumeText = `
    Jordan Lee
    Senior Full Stack Engineer
    
    SKILLS:
    JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, HTML, CSS, Tailwind CSS, Next.js, Docker
    
    EXPERIENCE:
    Full Stack Developer at WebTech Solutions
    - Built reactive single page web applications using React, TypeScript, and Tailwind CSS.
    - Designed scalable RESTful API backend microservices using Node.js, Express, and PostgreSQL.
  `;

  // TEST 1: Role Knowledge Base check
  assert(Object.keys(ROLE_KNOWLEDGE_BASE).length >= 6, 'Test 1 - Knowledge base contains all required 6 target roles');

  // TEST 2: ML Resume evaluated against Machine Learning Engineer role
  const mlResForMLRole = roleAlignmentEngine.analyzeRoleAlignment(mlResumeText, 'ml_engineer');
  assert(mlResForMLRole.targetRole.id === 'ml_engineer', 'Test 2 - Correct target role resolved (ML Engineer)');
  assert(mlResForMLRole.roleAlignmentScore > 75, 'Test 2 - High alignment score for ML resume -> ML role');
  assert(mlResForMLRole.matchedSkills.some((s) => s.canonical === 'python'), 'Test 2 - Matched Python skill');
  assert(mlResForMLRole.matchedSkills.some((s) => s.canonical === 'pytorch'), 'Test 2 - Matched PyTorch skill');

  // TEST 3: ML Resume evaluated against Full Stack Developer role
  const mlResForFSRole = roleAlignmentEngine.analyzeRoleAlignment(mlResumeText, 'fullstack_developer');
  assert(mlResForFSRole.targetRole.id === 'fullstack_developer', 'Test 3 - Correct target role resolved (Fullstack)');
  assert(
    mlResForMLRole.roleAlignmentScore !== mlResForFSRole.roleAlignmentScore,
    'Test 3 - Score CHANGES when target role changes for same resume'
  );
  assert(
    mlResForFSRole.missingSkills.some((s) => s.canonical === 'javascript' || s.canonical === 'react'),
    'Test 3 - Identified missing web skills (JavaScript/React) for ML candidate applying to Fullstack'
  );

  // TEST 4: Fullstack Resume evaluated against Full Stack Developer role
  const fsResForFSRole = roleAlignmentEngine.analyzeRoleAlignment(fullstackResumeText, 'fullstack_developer');
  assert(fsResForFSRole.roleAlignmentScore > 80, 'Test 4 - High alignment score for Fullstack resume -> Fullstack role');
  assert(fsResForFSRole.matchedSkills.some((s) => s.canonical === 'react'), 'Test 4 - Matched React skill');
  assert(fsResForFSRole.matchedSkills.some((s) => s.canonical === 'typescript'), 'Test 4 - Matched TypeScript skill');

  // TEST 5: Fullstack Resume evaluated against AI Engineer role
  const fsResForAIRole = roleAlignmentEngine.analyzeRoleAlignment(fullstackResumeText, 'ai_engineer');
  assert(
    fsResForAIRole.missingSkills.some((s) => s.canonical === 'llm' || s.canonical === 'rag'),
    'Test 5 - Identified missing GenAI skills (LLM / RAG) when applying for AI Engineer'
  );

  // TEST 6: Verify Score Breakdown & Formula transparency
  assert(fsResForFSRole.scoreBreakdown.calculationFormula.includes('Score ='), 'Test 6 - Transparent calculation formula returned');
  assert(typeof fsResForFSRole.scoreBreakdown.tfidfSimilarityPct === 'number', 'Test 6 - TF-IDF percentage calculated');
  assert(fsResForFSRole.recommendations.length > 0, 'Test 6 - Actionable recommendations generated');

  console.log('\n====================================================');
  console.log(`📊 PHASE 5 SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests();
