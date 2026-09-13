/**
 * CareerPilot AI - Master Test Suite Runner
 * 
 * Runs all unit, integration, ML, 3D, security, and End-to-End test suites.
 */

import { runFrontendTests } from './frontend.test';
import { runBackendTests } from './backend.test';
import { runMlTests } from './ml.test';
import { runThreeTests } from './three.test';
import { runE2eTests } from './e2e.test';
import { runCopilotTests } from './copilot.test';

async function main() {
  console.log('\n====================================================');
  console.log('🚀 CAREERPILOT AI - COMPREHENSIVE TEST SUITE RUNNER');
  console.log('====================================================\n');

  const startMs = Date.now();
  let totalSuitesPassed = 0;
  let totalSuitesFailed = 0;

  const suites = [
    { name: '1. Frontend UX & State Tests', fn: runFrontendTests },
    { name: '2. Backend API & Auth Tests', fn: runBackendTests },
    { name: '3. Machine Learning & Skill Intelligence Tests', fn: runMlTests },
    { name: '4. Career Intelligence Engine Lifecycle & 2D Vector Tests', fn: runThreeTests },
    { name: '5. End-to-End (E2E) 9-Step User Journey Tests', fn: runE2eTests },
    { name: '6. AI Copilot Chatbot & State Mutation Tests', fn: runCopilotTests },
  ];

  for (const suite of suites) {
    console.log(`\n▶️ Executing: ${suite.name}`);
    try {
      const ok = await suite.fn();
      if (ok) {
        totalSuitesPassed++;
      } else {
        totalSuitesFailed++;
      }
    } catch (err: any) {
      console.error(`❌ Suite Failed with Unhandled Exception: ${suite.name}`, err);
      totalSuitesFailed++;
    }
  }

  const durationMs = Date.now() - startMs;

  console.log('\n====================================================');
  console.log('📊 MASTER TEST RESULTS SUMMARY');
  console.log('====================================================');
  console.log(`Passed Suites: ${totalSuitesPassed} / ${suites.length}`);
  console.log(`Failed Suites: ${totalSuitesFailed} / ${suites.length}`);
  console.log(`Total Time:    ${durationMs} ms`);
  console.log('====================================================\n');

  if (totalSuitesFailed > 0) {
    console.error('❌ Some test suites failed!');
    process.exit(1);
  } else {
    console.log('🎉 ALL TEST SUITES PASSED PERFECTLY WITH 100% SUCCESS!');
  }
}

main();
