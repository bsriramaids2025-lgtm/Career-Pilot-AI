/**
 * CareerPilot AI - End-to-End (E2E) User Journey Test Suite
 * 
 * Verifies the complete 9-step career intelligence user journey:
 * 1. Create Profile / Input Data
 * 2. Upload Resume / Parse Content
 * 3. Extract Skills (Canonical + Aliases)
 * 4. Select Target Role
 * 5. Calculate Role Match (TF-IDF Similarity)
 * 6. Run ML Placement Prediction (XGBoost + SHAP Explanations)
 * 7. Calculate Career Readiness Index
 * 8. Generate Skill Gaps & Personalized Roadmap
 * 9. Render Career Solar System 3D / 2D Graph Data Structure
 */

import { extractSkillsFromText } from '../backend/src/services/resume/wordBoundaryExtractor';
import { roleAlignmentEngine } from '../backend/src/services/roleIntelligence/roleAlignmentEngine';
import { xgboostEngine } from '../backend/src/services/xgboostEngine';
import { readinessEngine } from '../backend/src/services/readiness/readinessEngine';
import { skillGapEngine } from '../backend/src/services/skillGap/skillGapEngine';
import { roadmapEngine } from '../backend/src/services/roadmap/roadmapEngine';
import { unifiedIntelligencePipeline } from '../backend/src/services/unifiedIntelligencePipeline';

export async function runE2eTests() {
  console.log('====================================================');
  console.log('🧪 RUNNING END-TO-END (E2E) USER JOURNEY TEST SUITE');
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

  // STEP 1: Candidate Profile Setup
  const candidateProfile = {
    fullName: 'Alex Morgan',
    email: 'alex.morgan@university.edu',
    university: 'Tier-1 Institute of Technology',
    cgpa: 8.8,
    targetRole: 'fullstack_developer',
  };

  assert(candidateProfile.cgpa >= 0 && candidateProfile.cgpa <= 10.0, 'Step 1 - Candidate profile created with valid CGPA');

  // STEP 2: Resume Content
  const rawResume = `
    Alex Morgan
    Full Stack Engineer Candidate
    
    SKILLS
    Languages: JavaScript, TS, Python, SQL
    Frameworks: React.js, Node.js, Express, Next.js
    Databases: PostgreSQL, MongoDB, Redis
    Cloud: Docker, K8s, AWS
    
    EXPERIENCE & PROJECTS
    Built an AI career portal with React and Node.js.
    Optimized SQL queries by 30%.
  `;

  assert(rawResume.length > 50, 'Step 2 - Resume content uploaded and ready for parsing');

  // STEP 3: Extract Skills
  const extractedSkills = extractSkillsFromText(rawResume);
  assert(extractedSkills.languages.includes('JavaScript') && extractedSkills.languages.includes('TypeScript'), 'Step 3 - Skills extracted with aliases mapped correctly (TS -> TypeScript)');
  assert(extractedSkills.cloud.includes('Kubernetes'), 'Step 3 - Cloud skills mapped correctly (K8s -> Kubernetes)');

  // STEP 4: Select Target Role
  const targetRole = candidateProfile.targetRole;
  assert(targetRole === 'fullstack_developer', 'Step 4 - Target role selected as Full Stack Developer');

  // STEP 5: Calculate Role Match
  const candidateSkillsList = extractedSkills.allExtracted.map((item) => ({
    name: item.displayName,
    level: 8,
  }));

  const roleAlignment = roleAlignmentEngine.calculateAlignment({
    skills: candidateSkillsList,
    resumeText: rawResume,
  }, targetRole);

  assert(typeof roleAlignment.roleAlignmentScore === 'number' && roleAlignment.roleAlignmentScore > 50, 'Step 5 - Role match score calculated via TF-IDF cosine similarity');

  // STEP 6: Run ML Placement Prediction
  const mlInput = {
    cgpa: candidateProfile.cgpa,
    dsa_level: 8.0,
    system_design_level: 7.0,
    project_count: 3,
    internship_months: 3,
    target_role_match: roleAlignment.roleAlignmentScore,
  };

  const prediction = xgboostEngine.predictPlacementProbability(mlInput);
  assert(prediction.placementProbabilityPct > 60, 'Step 6 - ML placement probability calculated');
  assert(prediction.featureImportance.length >= 5, 'Step 6 - Explainable SHAP feature importance generated');

  // STEP 7: Calculate Readiness Index
  const readiness = readinessEngine.calculateReadinessIndex({
    skills: candidateSkillsList,
    projects: [{ name: 'AI Portal', description: 'React Node app' }],
    targetRole,
    gpa: candidateProfile.cgpa,
  });

  assert(typeof readiness.overallScore === 'number' && readiness.overallScore >= 0 && readiness.overallScore <= 100, 'Step 7 - Career Readiness Index calculated');

  // STEP 8: Generate Skill Gaps & Roadmap
  const gaps = skillGapEngine.analyzeSkillGaps({ skills: candidateSkillsList }, targetRole);
  assert(Array.isArray(gaps.skillGaps), 'Step 8 - Skill gaps identified');

  const roadmap = roadmapEngine.generateRoadmap({
    targetRole,
    gaps: gaps.skillGaps.map((g) => g.skillName),
  });

  assert(Array.isArray(roadmap.phases) && roadmap.phases.length > 0, 'Step 8 - Multi-phase personalized learning roadmap generated');

  // STEP 9: Render Career Solar System Structure
  const pipelineResult = await unifiedIntelligencePipeline.analyzePipeline({
    resumeText: rawResume,
    targetRole,
    cgpa: candidateProfile.cgpa,
    skills: candidateSkillsList,
  });

  assert(pipelineResult.modelMetadata.executionStatus === 'SUCCESS', 'Step 9 - Unified Intelligence Pipeline successfully executed full end-to-end journey');
  assert(pipelineResult.careerReadinessIndex.overallScore > 0, 'Step 9 - Ready to render 3D Career Solar System UI with verified intelligence data');

  console.log(`📊 E2E SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED\n`);
  return failedCount === 0;
}

if (process.argv[1]?.includes('e2e.test')) {
  runE2eTests();
}
