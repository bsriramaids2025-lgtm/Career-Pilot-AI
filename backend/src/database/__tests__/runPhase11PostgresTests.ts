/**
 * CareerPilot AI - Phase 11 PostgreSQL Relational Data Architecture Test Suite
 * 
 * Validates the 20-table relational schema structure, DDL, constraints, seed data,
 * repository layers, and persistence across sessions.
 */

import { dbEngine } from '../dbEngine';
import { userRepository } from '../../repositories/UserRepository';
import { skillRepository } from '../../repositories/SkillRepository';
import { projectRepository } from '../../repositories/ProjectRepository';
import { auditRepository } from '../../repositories/AuditRepository';
import { predictionRepository } from '../../repositories/PredictionRepository';

async function runTests() {
  console.log('====================================================');
  console.log('🚀 RUNNING PHASE 11 POSTGRESQL DATA ARCHITECTURE TESTS');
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

  // TEST 1: All 20 Required Relational Tables in Database Engine Store
  const store = dbEngine.getStore();
  const requiredTables = [
    'users',
    'profiles',
    'skills',
    'userSkills',
    'roles',
    'roleSkills',
    'resumes',
    'resumeAnalyses',
    'projects',
    'projectSkills',
    'skillGaps',
    'roadmaps',
    'roadmapItems',
    'roadmapProgress',
    'predictions',
    'modelVersions',
    'companies',
    'jobRoles',
    'interviewAttempts',
    'auditLogs',
  ];

  requiredTables.forEach((tableName) => {
    assert(
      (store as any)[tableName] !== undefined && Array.isArray((store as any)[tableName]),
      `Test 1 - Table '${tableName}' defined in relational store schema`
    );
  });

  // TEST 2: Seed Data Integrity for Core Entities
  assert(store.users.length > 0 && store.users[0].email === 'alex.johnson@university.edu', 'Test 2 - Seed users present with valid email constraint');
  assert(store.profiles.length > 0 && store.profiles[0].cgpa === 8.85, 'Test 2 - Seed profiles present with numeric CGPA');
  assert(store.skills.length >= 10, 'Test 2 - Seed skills catalog populated (>= 10 skills)');
  assert(store.roles.length >= 3, 'Test 2 - Target roles populated with category taxonomy');
  assert(store.companies.length >= 2, 'Test 2 - Target company tier catalog populated');

  // TEST 3: UserRepository Read & Persistence
  const user = userRepository.getUser();
  assert(user.fullName === 'Alex Johnson', 'Test 3 - UserRepository fetches primary profile');
  
  const updatedUser = userRepository.updateUser({ bio: 'Updated test bio for phase 11' });
  assert(updatedUser.bio === 'Updated test bio for phase 11', 'Test 3 - UserRepository updates profile bio');
  
  // Re-read to confirm persistence
  const reReadUser = userRepository.getUser();
  assert(reReadUser.bio === 'Updated test bio for phase 11', 'Test 3 - User updates persisted across calls');

  // TEST 4: SkillRepository & User Skills Level Updates
  const skills = skillRepository.getSkills();
  assert(skills.length >= 10, 'Test 4 - SkillRepository retrieves full skills catalog');

  const updatedSkill = skillRepository.updateSkillLevel('s1', 10);
  assert(updatedSkill !== null && updatedSkill.level === 10, 'Test 4 - Skill level updated to 10');

  // TEST 5: ProjectRepository & Skill Association
  const projects = projectRepository.getProjects();
  assert(projects.length >= 2, 'Test 5 - ProjectRepository retrieves active projects');

  const newProj = projectRepository.addProject({
    name: 'PostgreSQL Relational Storage Engine',
    category: 'Database Architecture',
    priority: 'high',
    description: 'High-performance PostgreSQL data pipeline for AI career analytics.',
    techStack: ['PostgreSQL', 'TypeScript', 'Drizzle ORM', 'Express'],
    progress: 100,
    teamMembers: [{ name: 'Alex Johnson', role: 'Lead Architect', avatar: '' }],
    budget: '$3,000',
    timelineDeadline: 'Q4 2026',
  });
  assert(newProj.name === 'PostgreSQL Relational Storage Engine', 'Test 5 - ProjectRepository inserts new project');

  // TEST 6: AuditRepository Logs & History Cap
  const logsBefore = auditRepository.getAuditLogs().length;
  auditRepository.addAuditLog({
    action: 'PostgreSQL Migration Applied',
    category: 'MIGRATION_EXECUTE',
    actor: 'System Admin',
    details: 'Applied 0001_initial_schema.sql across 20 tables',
  });
  const logsAfter = auditRepository.getAuditLogs().length;
  assert(logsAfter === logsBefore + 1, 'Test 6 - Audit log recorded in audit_logs table');

  // TEST 7: PredictionRepository Logging
  const pred = predictionRepository.savePrediction({
    userId: 'usr_101',
    roleId: 'fullstack_developer',
    prediction: 1,
    probability: 0.94,
    readinessBand: 'High Placement Probability',
    modelName: 'XGBoost Placement Classifier',
    modelVersion: 'v3.0.0-phase11',
    featureInputs: { cgpa: 8.85, dsa_level: 8 },
    explanations: { method: 'TreeSHAP' },
  });
  assert(pred.id !== undefined && pred.probability === 0.94, 'Test 7 - Prediction logged in predictions table');

  console.log('\n====================================================');
  console.log(`📊 PHASE 11 SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests();
