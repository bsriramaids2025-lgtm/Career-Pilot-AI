/**
 * CareerPilot AI - Phase 7 Personalized Career Roadmap Engine Test Suite
 */

import { roadmapEngine } from '../roadmapEngine';

async function runTests() {
  console.log('====================================================');
  console.log('🚀 RUNNING PHASE 7 PERSONALIZED ROADMAP ENGINE TESTS');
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

  // Profile A: Candidate with NO Python or ML background applying to ML Engineer
  const beginnerProfile = {
    skills: [
      { name: 'JavaScript', level: 7 },
      { name: 'React', level: 7 },
    ],
    resumeText: 'Frontend Developer skilled in JavaScript and React.',
  };

  // TEST 1: Generate roadmap for beginner profile applying to Machine Learning Engineer
  const mlRoadmap = roadmapEngine.generatePersonalizedRoadmap(beginnerProfile, 'ml_engineer');
  assert(mlRoadmap.targetRole.id === 'ml_engineer', 'Test 1 - Target role resolved to ML Engineer');
  assert(mlRoadmap.phases.length >= 4, 'Test 1 - Generated multi-phase roadmap');

  // Verify Phase 1 contains Python prerequisite
  const phase1Items = mlRoadmap.phases.find((p) => p.phaseNumber === 1)?.items || [];
  const pythonItem = phase1Items.find((i) => i.skill.toLowerCase().includes('python'));
  assert(pythonItem !== undefined, 'Test 1 - Identified Python as Phase 1 foundational prerequisite');

  // Verify PyTorch / Scikit-Learn come AFTER Python in phases
  const p1SkillNames = phase1Items.map((i) => i.skill.toLowerCase());
  const phase3Items = mlRoadmap.phases.find((p) => p.phaseNumber === 3)?.items || [];
  const pytorchInPhase3 = phase3Items.some((i) => i.skill.toLowerCase().includes('pytorch'));
  assert(pytorchInPhase3, 'Test 1 - Advanced framework (PyTorch) placed in Phase 3 after Python foundation');

  // Profile B: Candidate who ALREADY has strong Python & Math skills (Level 9)
  const experiencedMlProfile = {
    skills: [
      { name: 'Python', level: 9 },
      { name: 'NumPy', level: 8 },
      { name: 'Pandas', level: 8 },
    ],
    resumeText: 'Data Analyst expert in Python, Pandas, NumPy, and SQL.',
  };

  // TEST 2: Generate roadmap for experienced Python candidate applying to ML Engineer
  const expMlRoadmap = roadmapEngine.generatePersonalizedRoadmap(experiencedMlProfile, 'ml_engineer');

  // Python should NOT be recommended as a beginner lesson or in Phase 1 gap list
  const expPhase1Python = expMlRoadmap.phases
    .find((p) => p.phaseNumber === 1)
    ?.items.find((i) => i.skill.toLowerCase() === 'python');

  assert(
    expPhase1Python === undefined,
    'Test 2 - Strong Python candidate DOES NOT receive redundant beginner Python lessons'
  );

  // TEST 3: Interactivity & Progress Updating
  // Simulate completing Phase 1 items
  const completedItemIds = [phase1Items[0]?.id || 'rm_task_python'];
  const updatedRoadmap = roadmapEngine.generatePersonalizedRoadmap(
    beginnerProfile,
    'ml_engineer',
    completedItemIds
  );

  assert(updatedRoadmap.completedItemsCount === 1, 'Test 3 - Completed item count updated to 1');
  const completedItem = updatedRoadmap.phases
    .flatMap((p) => p.items)
    .find((i) => i.id === completedItemIds[0]);

  assert(completedItem?.status === 'completed', 'Test 3 - Item status properly updated to completed');

  // TEST 4: Capstone & Interview Preparation Phases present
  const capstonePhase = updatedRoadmap.phases.find((p) => p.phaseNumber === 5);
  const interviewPhase = updatedRoadmap.phases.find((p) => p.phaseNumber === 6);

  assert(capstonePhase !== undefined && capstonePhase.items.length > 0, 'Test 4 - Capstone Portfolio project phase generated');
  assert(interviewPhase !== undefined && interviewPhase.items.length > 0, 'Test 4 - Technical interview prep phase generated');
  assert(updatedRoadmap.interviewPrepModule.sampleQuestions.length >= 3, 'Test 4 - Role-specific sample interview questions generated');

  console.log('\n====================================================');
  console.log(`📊 PHASE 7 SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests();
