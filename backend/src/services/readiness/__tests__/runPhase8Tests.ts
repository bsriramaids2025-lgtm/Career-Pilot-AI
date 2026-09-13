/**
 * CareerPilot AI - Phase 8 Career Readiness Index Engine Test Suite
 */

import { readinessEngine } from '../readinessEngine';

async function runTests() {
  console.log('====================================================');
  console.log('🚀 RUNNING PHASE 8 CAREER READINESS INDEX TESTS');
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

  // Candidate Profile 1: Well-rounded candidate
  const candidate1 = {
    skills: [
      { name: 'JavaScript', level: 8, category: 'frontend' },
      { name: 'React', level: 8, category: 'frontend' },
      { name: 'Node.js', level: 7, category: 'backend' },
      { name: 'Express', level: 7, category: 'backend' },
      { name: 'PostgreSQL', level: 7, category: 'database' },
      { name: 'Docker', level: 6, category: 'cloud_devops' },
    ],
    projects: [
      { name: 'E-commerce Platform', description: 'Full stack online shop', techStack: ['React', 'Node.js', 'PostgreSQL'] },
      { name: 'Realtime Chat App', description: 'WebSocket chat client', techStack: ['React', 'Express', 'Docker'] },
    ],
    gpa: 3.8,
    degree: 'B.S. Computer Science',
    certifications: [{ name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon' }],
    experienceYears: 1,
    internshipsCount: 1,
    resumeText: 'Experienced Full Stack Engineer skilled in React, Node.js, Express, PostgreSQL, Docker, and AWS.',
    completedInterviewSessions: 2,
    targetRole: 'fullstack_developer',
  };

  const result1 = readinessEngine.calculateReadinessIndex(candidate1);

  // TEST 1: Unified Score returned in range 0 - 100
  assert(result1.overallScore >= 0 && result1.overallScore <= 100, 'Test 1 - Overall score is in valid 0-100 range');
  assert(result1.overallScore >= 70, `Test 1 - Well-rounded candidate scores high (${result1.overallScore})`);

  // TEST 2: Check documented 7 component breakdown weights
  const comps = result1.componentScores;
  assert(comps.technicalSkills.weight === 0.30, 'Test 2 - Technical Skills weight is 30%');
  assert(comps.projects.weight === 0.20, 'Test 2 - Projects weight is 20%');
  assert(comps.academicProfile.weight === 0.15, 'Test 2 - Academic Profile weight is 15%');
  assert(comps.experience.weight === 0.10, 'Test 2 - Experience weight is 10%');
  assert(comps.resumeQuality.weight === 0.10, 'Test 2 - Resume Quality weight is 10%');
  assert(comps.interviewReadiness.weight === 0.10, 'Test 2 - Interview Readiness weight is 10%');
  assert(comps.roleAlignment.weight === 0.05, 'Test 2 - Target Role Alignment weight is 5%');

  // Sum of weights equals 1.00
  const totalWeight =
    comps.technicalSkills.weight +
    comps.projects.weight +
    comps.academicProfile.weight +
    comps.experience.weight +
    comps.resumeQuality.weight +
    comps.interviewReadiness.weight +
    comps.roleAlignment.weight;
  assert(Math.abs(totalWeight - 1.0) < 0.001, 'Test 2 - Sum of all component weights equals 100%');

  // TEST 3: Positive contributors & Improvement areas
  assert(result1.positiveContributors.length > 0, 'Test 3 - Positive contributors identified');
  assert(result1.improvementAreas.length > 0, 'Test 3 - Actionable improvement areas identified');

  // TEST 4: Score history & honest disclaimer
  assert(result1.scoreHistory.length >= 3, 'Test 4 - Historical progress tracking points present');
  assert(result1.disclaimer.includes('model-estimated prototype'), 'Test 4 - Honest non-guarantee disclaimer included');

  // TEST 5: Score dynamically changes when profile changes
  const beginnerCandidate = {
    skills: [{ name: 'HTML', level: 3 }],
    projects: [],
    targetRole: 'fullstack_developer',
  };
  const result2 = readinessEngine.calculateReadinessIndex(beginnerCandidate);
  assert(result2.overallScore < result1.overallScore, `Test 5 - Beginner candidate score (${result2.overallScore}) < experienced (${result1.overallScore})`);

  console.log('\n====================================================');
  console.log(`📊 PHASE 8 SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests();
