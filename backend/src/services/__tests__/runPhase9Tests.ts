/**
 * CareerPilot AI - Phase 9 Explainable Machine Learning Engine Test Suite
 */

import { explainableMlEngine } from '../explainableMlEngine';

async function runTests() {
  console.log('====================================================');
  console.log('🚀 RUNNING PHASE 9 EXPLAINABLE MACHINE LEARNING TESTS');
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

  // Sample candidate features
  const candidateInput = {
    cgpa: 8.7,
    dsa_level: 8.0,
    system_design_level: 7.0,
    project_count: 2,
    internship_months: 0,
    target_role_match: 82.0,
  };

  const result = await explainableMlEngine.explainPrediction(candidateInput);

  // TEST 1: Explanation Method is explicitly returned and clearly labeled
  assert(
    typeof result.explanationMethod === 'string' && result.explanationMethod.length > 5,
    'Test 1 - Explanation method clearly labeled',
    result.explanationMethod
  );
  assert(
    result.explanationMethod.includes('Tree') || result.explanationMethod.includes('SHAP') || result.explanationMethod.includes('Importance'),
    'Test 1 - Honest non-false SHAP labeling method'
  );

  // TEST 2: Returns required feature attributes (feature, value, contribution, direction, explanation)
  assert(result.features.length >= 5, 'Test 2 - Features list contains all model input features');
  const cgpaFeat = result.features.find((f) => f.feature === 'CGPA');
  assert(cgpaFeat !== undefined, 'Test 2 - CGPA feature present in explanation');
  if (cgpaFeat) {
    assert(cgpaFeat.value === 8.7, 'Test 2 - Correct CGPA value returned');
    assert(cgpaFeat.direction === 'Positive', 'Test 2 - Correct positive direction for 8.7 CGPA');
    assert(cgpaFeat.explanation.includes('Strong academic profile') || cgpaFeat.explanation.includes('CGPA'), 'Test 2 - Human-readable explanation text returned');
  }

  // TEST 3: Internships with 0 months marked as negative contributor
  const internFeat = result.features.find((f) => f.feature === 'Internships');
  assert(internFeat !== undefined, 'Test 3 - Internships feature present');
  if (internFeat) {
    assert(internFeat.direction === 'Negative', 'Test 3 - 0 months internship correctly identified as Negative contributor');
    assert(internFeat.explanation.includes('0 months internship'), 'Test 3 - Actionable explanation for 0 months internship');
  }

  // TEST 4: Top positive contributors and top improvement areas populated
  assert(result.topPositiveContributors.length > 0, 'Test 4 - Top positive contributors list populated');
  assert(result.topImprovementAreas.length > 0, 'Test 4 - Top improvement areas list populated');

  // TEST 5: Feature importance visualization array returned with scores
  assert(result.featureImportanceVisualization.length >= 5, 'Test 5 - Feature importance visualization array present');
  const topImportance = result.featureImportanceVisualization[0];
  assert(topImportance.importanceScore > 0, 'Test 5 - Importance scores populated');

  console.log('\n====================================================');
  console.log(`📊 PHASE 9 SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests();
