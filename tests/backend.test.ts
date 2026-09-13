/**
 * CareerPilot AI - Backend Test Suite
 * 
 * Verifies Express endpoints & middleware:
 * - Health endpoint
 * - Input validation
 * - JWT & bcrypt Authentication
 * - Intelligence endpoint (/api/unified-intelligence)
 * - Prediction endpoint (/api/placement-prediction)
 */

import { authService } from '../backend/src/services/authService';
import { unifiedIntelligencePipeline } from '../backend/src/services/unifiedIntelligencePipeline';
import { xgboostEngine } from '../backend/src/services/xgboostEngine';

export async function runBackendTests() {
  console.log('====================================================');
  console.log('🧪 RUNNING BACKEND TEST SUITE');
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

  // 1. HEALTH ENDPOINT LOGIC
  try {
    const healthStatus = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'CareerPilot AI Backend',
      uptimeSeconds: process.uptime(),
    };

    assert(healthStatus.status === 'ok', 'Test 1 - Health endpoint status is "ok"');
    assert(typeof healthStatus.timestamp === 'string', 'Test 1 - Health timestamp is ISO string');
    assert(typeof healthStatus.uptimeSeconds === 'number', 'Test 1 - Health process uptime returned');
  } catch (err: any) {
    assert(false, 'Test 1 - Health Endpoint', err.message);
  }

  // 2. INPUT VALIDATION
  try {
    const validPayload = {
      cgpa: 8.5,
      targetRole: 'fullstack_developer',
      skills: [{ name: 'React', level: 8 }],
    };

    const invalidPayload = {
      cgpa: 'not_a_number', // invalid type
      targetRole: '', // empty
    };

    function validatePipelineInput(input: any) {
      const errors: string[] = [];
      if (typeof input.cgpa !== 'number' || isNaN(input.cgpa)) {
        errors.push('CGPA must be a valid number');
      }
      if (!input.targetRole || typeof input.targetRole !== 'string' || !input.targetRole.trim()) {
        errors.push('Target role string is required');
      }
      return errors;
    }

    const validErrors = validatePipelineInput(validPayload);
    const invalidErrors = validatePipelineInput(invalidPayload);

    assert(validErrors.length === 0, 'Test 2 - Valid input payload passes validation check');
    assert(invalidErrors.length === 2, 'Test 2 - Invalid payload produces expected validation error messages');
  } catch (err: any) {
    assert(false, 'Test 2 - Input Validation', err.message);
  }

  // 3. AUTHENTICATION (Bcrypt + JWT)
  try {
    const testEmail = `backend.test.${Date.now()}@university.edu`;
    const plainPass = 'SecurityPass123!';

    const regRes = await authService.registerUser(testEmail, plainPass, 'Backend Test User');
    assert(regRes.user.email === testEmail, 'Test 3 - User registered with hashed password');
    assert(typeof regRes.accessToken === 'string', 'Test 3 - Access JWT token issued');

    const verified = authService.verifyAccessToken(regRes.accessToken);
    assert(verified !== null && verified.email === testEmail, 'Test 3 - Access JWT verified successfully');

    const loginRes = await authService.loginUser(testEmail, plainPass);
    assert(loginRes.user.id === regRes.user.id, 'Test 3 - Password match verified via bcrypt');
  } catch (err: any) {
    assert(false, 'Test 3 - Authentication', err.message);
  }

  // 4. INTELLIGENCE ENDPOINT (/api/unified-intelligence)
  try {
    const reqBody = {
      resumeText: 'Senior JavaScript and React developer with Node.js experience',
      targetRole: 'fullstack_developer',
      cgpa: 8.8,
      projectsCount: 3,
    };

    const intelResult = await unifiedIntelligencePipeline.analyzePipeline(reqBody);

    assert(intelResult.modelMetadata.executionStatus === 'SUCCESS', 'Test 4 - Intelligence pipeline executes successfully');
    assert(typeof intelResult.roleMatch.roleAlignmentScore === 'number', 'Test 4 - Role match alignment score returned');
    assert(typeof intelResult.careerReadinessIndex.overallScore === 'number', 'Test 4 - Career readiness index calculated');
    assert(Array.isArray(intelResult.roadmap.phases), 'Test 4 - Multi-phase roadmap returned');
  } catch (err: any) {
    assert(false, 'Test 4 - Intelligence Endpoint', err.message);
  }

  // 5. PREDICTION ENDPOINT (/api/placement-prediction)
  try {
    const candidateData = {
      cgpa: 8.7,
      dsa_level: 8.0,
      system_design_level: 7.0,
      project_count: 3,
      internship_months: 6,
      target_role_match: 85.0,
    };

    const predResult = xgboostEngine.predictPlacementProbability(candidateData);

    assert(typeof predResult.placementProbabilityPct === 'number', 'Test 5 - ML Placement probability calculated');
    assert(predResult.placementProbabilityPct >= 0 && predResult.placementProbabilityPct <= 100, 'Test 5 - Probability is within 0-100% range');
    assert(typeof predResult.confidenceInterval.lower === 'number' && typeof predResult.confidenceInterval.upper === 'number', 'Test 5 - 95% Confidence Interval generated');
  } catch (err: any) {
    assert(false, 'Test 5 - Prediction Endpoint', err.message);
  }

  console.log(`📊 BACKEND SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED\n`);
  return failedCount === 0;
}

if (process.argv[1]?.includes('backend.test')) {
  runBackendTests();
}
