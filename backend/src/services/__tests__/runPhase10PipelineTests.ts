/**
 * CareerPilot AI - Phase 10 Unified Intelligence Pipeline Test Suite
 * 
 * Verifies the complete end-to-end intelligence pipeline execution:
 * Resume -> Skills -> Role Match -> ML -> Readiness -> Skill Gaps -> Roadmap
 */

import { unifiedIntelligencePipeline } from '../unifiedIntelligencePipeline';

async function runTests() {
  console.log('====================================================');
  console.log('🚀 RUNNING PHASE 10 UNIFIED INTELLIGENCE PIPELINE TESTS');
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

  // 1. Full Complete Pipeline Request Payload
  const fullRequest = {
    resumeText: `
      Senior Software Engineer with 3 years of experience.
      Proficient in JavaScript, TypeScript, React, Node.js, PostgreSQL, Docker, AWS.
      Built microservices architectures, optimized SQL queries, implemented REST & GraphQL APIs.
    `,
    targetRole: 'fullstack_developer',
    cgpa: 8.8,
    projectsCount: 4,
    internshipsDone: 2,
    codingScore: 820,
    skills: [
      { name: 'JavaScript', level: 8, category: 'languages' },
      { name: 'React', level: 8, category: 'frameworks' },
      { name: 'Node.js', level: 7, category: 'frameworks' },
      { name: 'PostgreSQL', level: 7, category: 'databases' },
    ],
    certifications: [
      { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services' },
    ],
  };

  const pipelineResult = await unifiedIntelligencePipeline.analyzePipeline(fullRequest);

  // TEST 1: Pipeline Execution Metadata
  assert(
    pipelineResult.modelMetadata !== undefined && pipelineResult.modelMetadata.executionStatus === 'SUCCESS',
    'Test 1 - Pipeline metadata returns SUCCESS status'
  );
  assert(
    typeof pipelineResult.modelMetadata.pipelineLatencyMs === 'number' && pipelineResult.modelMetadata.pipelineLatencyMs >= 0,
    'Test 1 - Pipeline latency tracked in ms'
  );
  assert(
    typeof pipelineResult.modelMetadata.modelVersion === 'string' && pipelineResult.modelMetadata.modelVersion.length > 0,
    'Test 1 - Model version present in response'
  );

  // TEST 2: Extracted Skills Pipeline Step
  assert(
    pipelineResult.extractedSkills !== undefined && Array.isArray(pipelineResult.extractedSkills.languages),
    'Test 2 - Extracted skills object contains categorized arrays'
  );
  assert(
    pipelineResult.extractedSkills.languages.includes('JavaScript') || pipelineResult.extractedSkills.languages.includes('TypeScript'),
    'Test 2 - Correctly extracted JavaScript / TypeScript programming languages'
  );
  assert(
    pipelineResult.extractedSkills.frameworks.includes('React'),
    'Test 2 - Correctly extracted React framework'
  );

  // TEST 3: Role Match Alignment Engine Step
  assert(
    pipelineResult.roleMatch !== undefined && typeof pipelineResult.roleMatch.roleAlignmentScore === 'number',
    'Test 3 - Role match alignment score calculated'
  );
  assert(
    pipelineResult.roleMatch.roleAlignmentScore >= 0 && pipelineResult.roleMatch.roleAlignmentScore <= 100,
    'Test 3 - Role alignment score in valid 0-100 range'
  );
  assert(
    pipelineResult.roleMatch.scoreBreakdown !== undefined && typeof pipelineResult.roleMatch.scoreBreakdown.calculationFormula === 'string',
    'Test 3 - Transparent role match calculation formula returned'
  );

  // TEST 4: ML Placement Prediction & Explainability Step
  assert(
    pipelineResult.placementReadiness !== undefined && typeof pipelineResult.placementReadiness.placementProbabilityPct === 'number',
    'Test 4 - ML placement readiness probability calculated'
  );
  assert(
    pipelineResult.placementReadiness.placementProbabilityPct >= 0 && pipelineResult.placementReadiness.placementProbabilityPct <= 100,
    'Test 4 - ML placement probability in valid 0-100 percentage range'
  );
  assert(
    pipelineResult.explanations !== undefined && Array.isArray(pipelineResult.explanations.features),
    'Test 4 - Explainable feature contributions present'
  );
  assert(
    pipelineResult.explanations.topPositiveContributors.length > 0,
    'Test 4 - Top positive drivers identified in explanations'
  );

  // TEST 5: Career Readiness Index Step
  assert(
    pipelineResult.careerReadinessIndex !== undefined && typeof pipelineResult.careerReadinessIndex.overallScore === 'number',
    'Test 5 - Unified Career Readiness Index overall score calculated'
  );
  assert(
    pipelineResult.careerReadinessIndex.overallScore >= 0 && pipelineResult.careerReadinessIndex.overallScore <= 100,
    'Test 5 - Career Readiness Index score in valid 0-100 range'
  );

  // TEST 6: Skill Gap Intelligence Step
  assert(
    Array.isArray(pipelineResult.skillGaps),
    'Test 6 - Skill gaps list returned as array'
  );

  // TEST 7: Personalized Roadmap Engine Step
  assert(
    pipelineResult.roadmap !== undefined && Array.isArray(pipelineResult.roadmap.phases),
    'Test 7 - Multi-phase personalized learning roadmap generated'
  );
  assert(
    pipelineResult.roadmap.interviewPrepModule !== undefined && Array.isArray(pipelineResult.roadmap.interviewPrepModule.sampleQuestions),
    'Test 7 - Role-specific interview prep questions included in roadmap'
  );

  // TEST 8: Input Sanitation & Bounds Recovery Test
  const messyInput = {
    cgpa: 12.5, // out of bounds (will be clamped)
    projectsCount: -3, // negative (will be clamped to 0)
    internshipsDone: -1, // negative (will be clamped to 0)
    codingScore: -500, // negative (will be clamped to 0)
    targetRole: '   ml_engineer   ',
  };

  const sanitizedResult = await unifiedIntelligencePipeline.analyzePipeline(messyInput);
  assert(
    sanitizedResult.modelMetadata.executionStatus === 'SUCCESS',
    'Test 8 - Messy out-of-bounds input sanitized and executed successfully without crashing'
  );
  assert(
    sanitizedResult.roleMatch.targetRole.id === 'ml_engineer' || sanitizedResult.roleMatch.targetRole.roleName.toLowerCase().includes('machine learning'),
    'Test 8 - Target role string trimmed and correctly resolved to ML Engineer'
  );

  console.log('\n====================================================');
  console.log(`📊 PHASE 10 SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests();
