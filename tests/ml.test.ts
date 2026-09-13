/**
 * CareerPilot AI - Machine Learning & Intelligence Test Suite
 * 
 * Verifies core ML components:
 * - Skill extraction
 * - Aliases (e.g., React.js -> React, TS -> TypeScript)
 * - Java versus JavaScript strict isolation
 * - Role similarity (TF-IDF)
 * - ML Placement Prediction
 * - Missing skill detection
 * - Roadmap generation
 * - Score calculation
 */

import { extractSkillsFromText } from '../backend/src/services/resume/wordBoundaryExtractor';
import { roleAlignmentEngine } from '../backend/src/services/roleIntelligence/roleAlignmentEngine';
import { xgboostEngine } from '../backend/src/services/xgboostEngine';
import { skillGapEngine } from '../backend/src/services/skillGap/skillGapEngine';
import { roadmapEngine } from '../backend/src/services/roadmap/roadmapEngine';
import { readinessEngine } from '../backend/src/services/readiness/readinessEngine';

export async function runMlTests() {
  console.log('====================================================');
  console.log('🧪 RUNNING MACHINE LEARNING TEST SUITE');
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

  // 1. SKILL EXTRACTION
  try {
    const rawResumeText = 'Proficient in Python, PostgreSQL, Docker, AWS, PyTorch, and React.';
    const extracted = extractSkillsFromText(rawResumeText);

    assert(extracted.languages.includes('Python'), 'Test 1 - Extracted language Python');
    assert(extracted.databases.includes('PostgreSQL'), 'Test 1 - Extracted database PostgreSQL');
    assert(extracted.cloud.includes('Docker'), 'Test 1 - Extracted cloud tech Docker');
    assert(extracted.libraries.includes('PyTorch') || extracted.ml_ai.includes('PyTorch') || extracted.allExtracted.some((s) => s.displayName === 'PyTorch'), 'Test 1 - Extracted ML framework / library PyTorch');
  } catch (err: any) {
    assert(false, 'Test 1 - Skill Extraction', err.message);
  }

  // 2. ALIASES (e.g. React.js -> React, TS -> TypeScript, K8s -> Kubernetes)
  try {
    const aliasText = 'Stack: JS, TS, React.js, K8s, Postgres, DL';
    const extracted = extractSkillsFromText(aliasText);

    assert(extracted.languages.includes('JavaScript'), 'Test 2 - Alias JS -> JavaScript');
    assert(extracted.languages.includes('TypeScript'), 'Test 2 - Alias TS -> TypeScript');
    assert(extracted.frameworks.includes('React'), 'Test 2 - Alias React.js -> React');
    assert(extracted.cloud.includes('Kubernetes'), 'Test 2 - Alias K8s -> Kubernetes');
    assert(extracted.databases.includes('PostgreSQL'), 'Test 2 - Alias Postgres -> PostgreSQL');
  } catch (err: any) {
    assert(false, 'Test 2 - Skill Aliases', err.message);
  }

  // 3. JAVA VS JAVASCRIPT STRICT ISOLATION
  try {
    const jsOnlyText = 'Expert in JavaScript, Node.js, and React.';
    const jsResult = extractSkillsFromText(jsOnlyText);

    assert(jsResult.languages.includes('JavaScript'), 'Test 3a - JavaScript extracted correctly');
    assert(!jsResult.languages.includes('Java'), 'Test 3b - Java NOT extracted when text only has JavaScript');

    const javaOnlyText = 'Experienced Java Spring Boot backend engineer.';
    const javaResult = extractSkillsFromText(javaOnlyText);

    assert(javaResult.languages.includes('Java'), 'Test 3c - Java extracted correctly');
    assert(!javaResult.languages.includes('JavaScript'), 'Test 3d - JavaScript NOT extracted when text only has Java');

    const bothText = 'Full stack dev knowing both Java and JavaScript.';
    const bothResult = extractSkillsFromText(bothText);

    assert(bothResult.languages.includes('Java') && bothResult.languages.includes('JavaScript'), 'Test 3e - Both Java and JavaScript extracted when both are explicitly mentioned');
  } catch (err: any) {
    assert(false, 'Test 3 - Java vs JavaScript Isolation', err.message);
  }

  // 4. ROLE SIMILARITY (TF-IDF)
  try {
    const candidateProfile = {
      skills: [
        { name: 'JavaScript', level: 8 },
        { name: 'TypeScript', level: 8 },
        { name: 'React', level: 8 },
        { name: 'Node.js', level: 7 },
        { name: 'PostgreSQL', level: 7 },
        { name: 'Docker', level: 7 },
      ],
      resumeText: 'Full stack web software engineer proficient in JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, Docker, AWS, HTML, CSS, and REST API microservices.',
    };

    const alignment = roleAlignmentEngine.calculateAlignment(candidateProfile, 'fullstack_developer');

    assert(typeof alignment.roleAlignmentScore === 'number', 'Test 4 - Role similarity score calculated');
    assert(alignment.roleAlignmentScore > 60, 'Test 4 - High match score for fullstack candidate targeting fullstack role');
    assert(Array.isArray(alignment.missingSkills), 'Test 4 - Missing skills list populated');
  } catch (err: any) {
    assert(false, 'Test 4 - Role Similarity', err.message);
  }

  // 5. ML PREDICTION (XGBoost Placement Model)
  try {
    const mlInput = {
      cgpa: 8.9,
      dsa_level: 8.5,
      system_design_level: 7.5,
      project_count: 3,
      internship_months: 6,
      target_role_match: 88.0,
    };

    const pred = xgboostEngine.predictPlacementProbability(mlInput);

    assert(pred.placementProbabilityPct > 70, 'Test 5 - High probability predicted for top profile');
    assert(pred.classificationLabel === 'High Placement Probability', 'Test 5 - Correct classification label assigned');
    assert(pred.featureImportance.length >= 5, 'Test 5 - Feature importance list returned');
  } catch (err: any) {
    assert(false, 'Test 5 - ML Prediction', err.message);
  }

  // 6. MISSING SKILL DETECTION
  try {
    const sparseCandidate = {
      skills: [{ name: 'HTML', level: 5 }],
    };

    const gaps = skillGapEngine.analyzeSkillGaps(sparseCandidate, 'fullstack_developer');

    assert(Array.isArray(gaps.skillGaps) && gaps.skillGaps.length > 0, 'Test 6 - Identified missing skills for fullstack role');
    assert(gaps.skillGaps.some((g) => g.skillName.toLowerCase().includes('design') || g.skillName.toLowerCase().includes('cloud') || g.skillName.toLowerCase().includes('sql')), 'Test 6 - Key missing technical gaps listed with priority');
  } catch (err: any) {
    assert(false, 'Test 6 - Missing Skill Detection', err.message);
  }

  // 7. ROADMAP GENERATION
  try {
    const roadmapRes = roadmapEngine.generateRoadmap({
      targetRole: 'fullstack_developer',
      gaps: ['System Design', 'Docker', 'Kubernetes'],
    });

    assert(Array.isArray(roadmapRes.phases) && roadmapRes.phases.length > 0, 'Test 7 - Multi-phase roadmap generated');
    assert(roadmapRes.interviewPrepModule !== undefined, 'Test 7 - Interview preparation module attached');
  } catch (err: any) {
    assert(false, 'Test 7 - Roadmap Generation', err.message);
  }

  // 8. SCORE CALCULATION (Readiness Index Formula)
  try {
    const readiness = readinessEngine.calculateReadinessIndex({
      skills: [{ name: 'React', level: 8 }],
      projects: [{ name: 'App', description: 'React project' }],
      targetRole: 'fullstack_developer',
      gpa: 8.5,
    });

    assert(typeof readiness.overallScore === 'number' && readiness.overallScore >= 0 && readiness.overallScore <= 100, 'Test 8 - Readiness score calculated in valid range');
    assert(readiness.positiveContributors.length > 0, 'Test 8 - Positive drivers identified in readiness index');
    assert(readiness.improvementAreas.length > 0, 'Test 8 - Improvement areas identified in readiness index');
  } catch (err: any) {
    assert(false, 'Test 8 - Score Calculation', err.message);
  }

  console.log(`📊 ML SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED\n`);
  return failedCount === 0;
}

if (process.argv[1]?.includes('ml.test')) {
  runMlTests();
}
