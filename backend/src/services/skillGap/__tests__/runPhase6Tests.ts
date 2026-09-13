/**
 * CareerPilot AI - Phase 6 Skill Gap Intelligence Engine Test Suite
 */

import { skillGapEngine } from '../skillGapEngine';

async function runTests() {
  console.log('====================================================');
  console.log('🚀 RUNNING PHASE 6 SKILL GAP INTELLIGENCE ENGINE TESTS');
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

  // Profile A: Fullstack Candidate
  const fullstackProfile = {
    skills: [
      { name: 'JavaScript', level: 8 },
      { name: 'TypeScript', level: 7 },
      { name: 'React', level: 8 },
      { name: 'Node.js', level: 7 },
    ],
    resumeText: 'Experienced Full Stack Engineer skilled in React, TypeScript, Node.js, and Express.',
    projects: [
      { name: 'E-Commerce App', description: 'Built fullstack app with React, Node.js, and PostgreSQL.', techStack: ['React', 'Node.js', 'PostgreSQL'] },
    ],
    certifications: [
      { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon' },
    ],
  };

  // TEST 1: Skill Gap calculation for Fullstack profile -> Full Stack Developer role
  const fsGapResult = skillGapEngine.analyzeSkillGaps(fullstackProfile, 'fullstack_developer');
  assert(fsGapResult.targetRole.id === 'fullstack_developer', 'Test 1 - Target role resolved to Full Stack Developer');
  assert(Array.isArray(fsGapResult.skillGaps), 'Test 1 - skillGaps array returned');
  assert(fsGapResult.skillGaps.length > 0, 'Test 1 - Skill gaps returned');

  // Verify priority sorting
  for (let i = 0; i < fsGapResult.skillGaps.length - 1; i++) {
    assert(
      fsGapResult.skillGaps[i].priorityScore >= fsGapResult.skillGaps[i + 1].priorityScore,
      `Test 1 - Gaps sorted descending by priorityScore (${fsGapResult.skillGaps[i].priorityScore} >= ${fsGapResult.skillGaps[i + 1].priorityScore})`
    );
  }

  // TEST 2: Skill Gap calculation for Fullstack candidate -> Machine Learning Engineer role
  const mlGapResult = skillGapEngine.analyzeSkillGaps(fullstackProfile, 'ml_engineer');
  assert(mlGapResult.targetRole.id === 'ml_engineer', 'Test 2 - Target role resolved to Machine Learning Engineer');
  
  // Verify Python / PyTorch / Scikit-Learn gaps identified
  const pythonGap = mlGapResult.skillGaps.find((g) => g.canonical === 'python');
  const pytorchGap = mlGapResult.skillGaps.find((g) => g.canonical === 'pytorch');

  assert(pythonGap !== undefined, 'Test 2 - Identified Python requirement for ML Engineer');
  assert(pytorchGap !== undefined && pytorchGap.isMissing, 'Test 2 - Identified PyTorch as MISSING for Fullstack candidate applying to ML');
  assert(pytorchGap?.currentLevel === 0, 'Test 2 - Missing skill currentLevel = 0');
  assert(pytorchGap?.gap === pytorchGap?.requiredLevel, 'Test 2 - Gap formula gap = requiredLevel - 0');

  // TEST 3: Formula verification
  const testItem = mlGapResult.skillGaps[0];
  const expectedPriorityScore = Number((testItem.gap * testItem.importance * testItem.industryRelevance).toFixed(2));
  assert(
    testItem.priorityScore === expectedPriorityScore,
    `Test 3 - Formula gap × roleImportance × industryRelevance correct (${testItem.priorityScore} === ${expectedPriorityScore})`
  );

  // TEST 4: Profile B - AI / ML Candidate applying to AI Engineer
  const mlProfile = {
    skills: [
      { name: 'Python', level: 9 },
      { name: 'PyTorch', level: 8 },
      { name: 'LLM', level: 7 },
      { name: 'RAG', level: 7 },
      { name: 'Scikit-Learn', level: 8 },
    ],
    resumeText: 'AI Researcher specializing in LLMs, RAG, Transformers, PyTorch, and Python.',
    projects: [
      { name: 'RAG Agent', description: 'Built LLM retrieval pipeline using Python, Vector DB, and HuggingFace Transformers.', techStack: ['Python', 'Transformers', 'Vector DB'] },
    ],
    certifications: [
      { name: 'Deep Learning Specialization', issuer: 'Coursera' },
    ],
  };

  const aiGapResult = skillGapEngine.analyzeSkillGaps(mlProfile, 'ai_engineer');
  assert(aiGapResult.readinessPercentage >= 60, `Test 4 - High readiness percentage (${aiGapResult.readinessPercentage}%) for ML profile -> AI Engineer`);
  const pythonItem = aiGapResult.skillGaps.find((g) => g.canonical === 'python');
  assert(pythonItem?.gap === 0 && pythonItem?.priority === 'Mastered', 'Test 4 - Python marked as Mastered (gap = 0)');

  // TEST 5: Verify results change dynamically when target role changes
  assert(
    fsGapResult.readinessPercentage !== mlGapResult.readinessPercentage,
    'Test 5 - Readiness score changes dynamically when target role changes for same candidate'
  );

  console.log('\n====================================================');
  console.log(`📊 PHASE 6 SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests();
