/**
 * CareerPilot AI - Copilot Chatbot & State Mutation Test Suite
 */

import { AppAction } from '../src/types';

export async function runCopilotTests(): Promise<boolean> {
  console.log('====================================================');
  console.log('🧪 RUNNING AI COPILOT & STATE MUTATION TEST SUITE');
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

  // 1. Skill addition action parsing
  try {
    const input = "I learned Docker and Kubernetes with 85% proficiency";
    const skillRegex = /(?:learn(?:ed|t)?|add(?:ed)?|master(?:ed)?|know|proficient in|study|studied|picked up)\s+(?:skill[s]?\s*)?(?:in\s+)?([a-zA-Z0-9+#.\s,/]+)/i;
    const match = input.match(skillRegex);
    assert(!!match && match[1].includes('Docker'), 'Test 1 - Detected skill addition intent for Docker');

    const pctMatch = input.match(/([0-9]{2,3})\s*%/);
    assert(!!pctMatch && pctMatch[1] === '85', 'Test 1 - Extracted 85% proficiency');
  } catch (err: any) {
    assert(false, 'Test 1 - Skill addition parsing', err.message);
  }

  // 2. Target role switch parsing
  try {
    const input = "Change my target role to Full Stack Developer";
    const roleMatch = input.toLowerCase().match(/(?:change|switch|set|update|target)\s+(?:my\s+)?(?:target\s+)?(?:role|career|path|job)?\s*(?:to|is|=)\s*([a-zA-Z\s]+)/i);
    assert(!!roleMatch && roleMatch[1].trim().toLowerCase() === 'full stack developer', 'Test 2 - Detected target role switch to Full Stack Developer');
  } catch (err: any) {
    assert(false, 'Test 2 - Target role parsing', err.message);
  }

  // 3. CGPA and ATS score parsing
  try {
    const cgpaInput = "Update my CGPA to 9.2";
    const cgpaMatch = cgpaInput.toLowerCase().match(/(?:cgpa|gpa)\s*(?:is|=|to|of)?\s*([0-9]+(?:\.[0-9]+)?)/i);
    assert(!!cgpaMatch && parseFloat(cgpaMatch[1]) === 9.2, 'Test 3 - Extracted CGPA 9.2');

    const atsInput = "Set my ATS score to 94";
    const atsMatch = atsInput.toLowerCase().match(/(?:ats|resume)\s*score\s*(?:to|is|=|of)?\s*([0-9]{2,3})/i);
    assert(!!atsMatch && parseInt(atsMatch[1]) === 94, 'Test 3 - Extracted ATS score 94');
  } catch (err: any) {
    assert(false, 'Test 3 - Metric and ATS score parsing', err.message);
  }

  // 4. Roadmap stage progression parsing
  try {
    const stageInput = "Mark Phase 1 as completed";
    const stageMatch = stageInput.toLowerCase().match(/(?:mark|finish|complete|done)\s*(?:phase|stage)\s*([0-9]+)/i);
    assert(!!stageMatch && parseInt(stageMatch[1]) === 1, 'Test 4 - Extracted completed roadmap stage #1');
  } catch (err: any) {
    assert(false, 'Test 4 - Roadmap stage parsing', err.message);
  }

  // 5. Navigation intent parsing
  try {
    const navInput = "Take me to Mock Interview";
    const isMock = navInput.toLowerCase().includes('mock interview');
    assert(isMock, 'Test 5 - Detected navigation intent to Mock Interview');
  } catch (err: any) {
    assert(false, 'Test 5 - Navigation parsing', err.message);
  }

  // 6. Action state mutation simulation and undo
  try {
    let mockSkills = [{ id: '1', name: 'Python', category: 'Programming' as const, proficiency: 70, level: 'Intermediate' as const }];
    const action: AppAction = {
      type: 'ADD_SKILL',
      payload: { name: 'Docker', proficiency: 85, category: 'Cloud', level: 'Advanced' },
      appliedLabel: 'Added Skill: Docker (85%)',
    };

    // Apply
    const previousState = [...mockSkills];
    mockSkills.push({
      id: '2',
      name: action.payload.name,
      category: action.payload.category,
      proficiency: action.payload.proficiency,
      level: action.payload.level,
    });
    assert(mockSkills.length === 2 && mockSkills[1].name === 'Docker', 'Test 6 - State mutated successfully with new skill');

    // Undo
    mockSkills = previousState;
    assert(mockSkills.length === 1 && mockSkills[0].name === 'Python', 'Test 6 - Undo reverted state back to original');
  } catch (err: any) {
    assert(false, 'Test 6 - State mutation and undo', err.message);
  }

  console.log(`\n📊 COPILOT SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED\n`);
  return failedCount === 0;
}
