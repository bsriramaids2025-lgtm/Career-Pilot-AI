/**
 * CareerPilot AI - PostgreSQL Relational Database Schema (Phase 11)
 * 
 * Defines 20 core relational tables with strict constraints, foreign keys, 
 * composite indexes, primary keys, and timestamp audit fields.
 */

import {
  pgTable,
  text,
  varchar,
  integer,
  real,
  doublePrecision,
  boolean,
  timestamp,
  jsonb,
  uuid,
  index,
  uniqueIndex,
  primaryKey,
  foreignKey,
  check,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

// 1. Users Table
export const users = pgTable(
  'users',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`),
    email: varchar('email', { length: 255 }).notNull().unique(),
    passwordHash: text('password_hash'),
    role: varchar('role', { length: 32 }).notNull().default('student'),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    emailIdx: index('users_email_idx').on(table.email),
    roleIdx: index('users_role_idx').on(table.role),
  })
);

// 2. User Profiles Table
export const profiles = pgTable(
  'profiles',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `prof_${Date.now()}`),
    userId: varchar('user_id', { length: 64 }).notNull().unique().references(() => users.id, { onDelete: 'cascade' }),
    fullName: varchar('full_name', { length: 255 }).notNull(),
    avatar: text('avatar'),
    degree: varchar('degree', { length: 255 }).notNull().default('Bachelor of Technology'),
    major: varchar('major', { length: 255 }).notNull().default('Computer Science'),
    graduationYear: integer('graduation_year').notNull().default(2026),
    cgpa: doublePrecision('cgpa').notNull().default(8.5),
    university: varchar('university', { length: 255 }).notNull().default('Technology Institute'),
    targetRoleId: varchar('target_role_id', { length: 64 }),
    targetCompanyTypes: jsonb('target_company_types').$type<string[]>().default(['Tier 1 Tech', 'AI Startups']),
    expectedSalary: varchar('expected_salary', { length: 128 }).default('$120,000 - $150,000'),
    bio: text('bio'),
    githubUrl: text('github_url'),
    linkedinUrl: text('linkedin_url'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index('profiles_user_id_idx').on(table.userId),
    cgpaIdx: index('profiles_cgpa_idx').on(table.cgpa),
  })
);

// 3. Skills Catalog Table
export const skills = pgTable(
  'skills',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `sk_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`),
    canonicalName: varchar('canonical_name', { length: 128 }).notNull().unique(),
    displayName: varchar('display_name', { length: 128 }).notNull(),
    category: varchar('category', { length: 64 }).notNull().default('general'),
    description: text('description'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    categoryIdx: index('skills_category_idx').on(table.category),
    canonicalIdx: index('skills_canonical_idx').on(table.canonicalName),
  })
);

// 4. User Skills Table
export const userSkills = pgTable(
  'user_skills',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `usk_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    skillId: varchar('skill_id', { length: 64 }).notNull().references(() => skills.id, { onDelete: 'cascade' }),
    level: integer('level').notNull().default(5),
    verified: boolean('verified').notNull().default(false),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    userSkillIdx: uniqueIndex('user_skill_unique_idx').on(table.userId, table.skillId),
    userIdx: index('user_skills_user_id_idx').on(table.userId),
    skillIdx: index('user_skills_skill_id_idx').on(table.skillId),
  })
);

// 5. Target Roles Table
export const roles = pgTable(
  'roles',
  {
    id: varchar('id', { length: 64 }).primaryKey(),
    roleName: varchar('role_name', { length: 255 }).notNull(),
    category: varchar('category', { length: 128 }).notNull(),
    description: text('description'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    categoryIdx: index('roles_category_idx').on(table.category),
  })
);

// 6. Role Skills Requirement Table
export const roleSkills = pgTable(
  'role_skills',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `rsk_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`),
    roleId: varchar('role_id', { length: 64 }).notNull().references(() => roles.id, { onDelete: 'cascade' }),
    skillId: varchar('skill_id', { length: 64 }).notNull().references(() => skills.id, { onDelete: 'cascade' }),
    requiredLevel: integer('required_level').notNull().default(7),
    isCritical: boolean('is_critical').notNull().default(false),
    weight: doublePrecision('weight').notNull().default(1.0),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    roleSkillIdx: uniqueIndex('role_skill_unique_idx').on(table.roleId, table.skillId),
    roleIdx: index('role_skills_role_id_idx').on(table.roleId),
  })
);

// 7. Resumes Table
export const resumes = pgTable(
  'resumes',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `res_${Date.now()}`),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    fileName: varchar('file_name', { length: 255 }).notNull(),
    fileType: varchar('file_type', { length: 64 }).notNull().default('application/pdf'),
    rawText: text('raw_text').notNull(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index('resumes_user_id_idx').on(table.userId),
  })
);

// 8. Resume Analyses Table
export const resumeAnalyses = pgTable(
  'resume_analyses',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `ra_${Date.now()}`),
    resumeId: varchar('resume_id', { length: 64 }).references(() => resumes.id, { onDelete: 'set null' }),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    atsScore: integer('ats_score').notNull().default(75),
    overallQuality: varchar('overall_quality', { length: 64 }).notNull().default('Good'),
    wordCount: integer('word_count').notNull().default(450),
    impactVerbCount: integer('impact_verb_count').notNull().default(12),
    quantifiedAchievementsScore: integer('quantified_achievements_score').notNull().default(70),
    strengths: jsonb('strengths').$type<string[]>().default([]),
    improvements: jsonb('improvements').$type<string[]>().default([]),
    missingKeywords: jsonb('missing_keywords').$type<string[]>().default([]),
    suggestedBulletPoints: jsonb('suggested_bullet_points').$type<string[]>().default([]),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index('resume_analyses_user_id_idx').on(table.userId),
    atsIdx: index('resume_analyses_ats_idx').on(table.atsScore),
  })
);

// 9. Projects Table
export const projects = pgTable(
  'projects',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `proj_${Date.now()}`),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    category: varchar('category', { length: 128 }).notNull().default('AI & Full Stack'),
    priority: varchar('priority', { length: 32 }).notNull().default('medium'),
    description: text('description').notNull(),
    techStack: jsonb('tech_stack').$type<string[]>().default([]),
    githubUrl: text('github_url'),
    liveUrl: text('live_url'),
    progress: integer('progress').notNull().default(0),
    budget: varchar('budget', { length: 128 }),
    timelineDeadline: varchar('timeline_deadline', { length: 128 }),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index('projects_user_id_idx').on(table.userId),
    priorityIdx: index('projects_priority_idx').on(table.priority),
  })
);

// 10. Project Skills Table
export const projectSkills = pgTable(
  'project_skills',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `psk_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`),
    projectId: varchar('project_id', { length: 64 }).notNull().references(() => projects.id, { onDelete: 'cascade' }),
    skillId: varchar('skill_id', { length: 64 }).notNull().references(() => skills.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    projectSkillIdx: uniqueIndex('project_skill_unique_idx').on(table.projectId, table.skillId),
  })
);

// 11. Skill Gaps Table
export const skillGaps = pgTable(
  'skill_gaps',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `gap_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    roleId: varchar('role_id', { length: 64 }).notNull().references(() => roles.id, { onDelete: 'cascade' }),
    skillId: varchar('skill_id', { length: 64 }).notNull().references(() => skills.id, { onDelete: 'cascade' }),
    currentLevel: integer('current_level').notNull().default(0),
    requiredLevel: integer('required_level').notNull().default(7),
    gap: integer('gap').notNull().default(7),
    priorityScore: doublePrecision('priority_score').notNull().default(5.0),
    priority: varchar('priority', { length: 32 }).notNull().default('MEDIUM'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    userRoleIdx: index('skill_gaps_user_role_idx').on(table.userId, table.roleId),
    priorityIdx: index('skill_gaps_priority_idx').on(table.priority),
  })
);

// 12. Roadmaps Table
export const roadmaps = pgTable(
  'roadmaps',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `rdm_${Date.now()}`),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    roleId: varchar('role_id', { length: 64 }).notNull().references(() => roles.id, { onDelete: 'cascade' }),
    title: varchar('title', { length: 255 }).notNull(),
    candidateReadiness: integer('candidate_readiness').notNull().default(60),
    totalEstimatedHours: integer('total_estimated_hours').notNull().default(80),
    completedItemsCount: integer('completed_items_count').notNull().default(0),
    totalItemsCount: integer('total_items_count').notNull().default(10),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    userRoleIdx: index('roadmaps_user_role_idx').on(table.userId, table.roleId),
  })
);

// 13. Roadmap Items Table
export const roadmapItems = pgTable(
  'roadmap_items',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `item_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`),
    roadmapId: varchar('roadmap_id', { length: 64 }).notNull().references(() => roadmaps.id, { onDelete: 'cascade' }),
    phaseNumber: integer('phase_number').notNull().default(1),
    phaseTitle: varchar('phase_title', { length: 255 }).notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description').notNull(),
    skillId: varchar('skill_id', { length: 64 }).references(() => skills.id, { onDelete: 'set null' }),
    priority: varchar('priority', { length: 32 }).notNull().default('HIGH'),
    estimatedHours: integer('estimated_hours').notNull().default(10),
    learningObjective: text('learning_objective'),
    projectTask: text('project_task'),
    status: varchar('status', { length: 32 }).notNull().default('NOT_STARTED'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    roadmapIdx: index('roadmap_items_roadmap_id_idx').on(table.roadmapId),
    phaseIdx: index('roadmap_items_phase_idx').on(table.roadmapId, table.phaseNumber),
  })
);

// 14. Roadmap Progress Table
export const roadmapProgress = pgTable(
  'roadmap_progress',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `prog_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    roadmapItemId: varchar('roadmap_item_id', { length: 64 }).notNull().references(() => roadmapItems.id, { onDelete: 'cascade' }),
    completed: boolean('completed').notNull().default(false),
    completedAt: timestamp('completed_at'),
    notes: text('notes'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    userItemIdx: uniqueIndex('user_roadmap_item_unique_idx').on(table.userId, table.roadmapItemId),
  })
);

// 15. Predictions History Table
export const predictions = pgTable(
  'predictions',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `pred_${Date.now()}`),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    roleId: varchar('role_id', { length: 64 }).references(() => roles.id, { onDelete: 'set null' }),
    prediction: integer('prediction').notNull().default(1),
    probability: doublePrecision('probability').notNull().default(0.85),
    readinessBand: varchar('readiness_band', { length: 128 }).notNull().default('High Placement Probability'),
    modelName: varchar('model_name', { length: 128 }).notNull().default('XGBoost Ensemble'),
    modelVersion: varchar('model_version', { length: 64 }).notNull().default('v3.0.0'),
    featureInputs: jsonb('feature_inputs').notNull().default({}),
    explanations: jsonb('explanations').default({}),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index('predictions_user_id_idx').on(table.userId),
    createdAtIdx: index('predictions_created_at_idx').on(table.createdAt),
  })
);

// 16. Model Versions Registry Table
export const modelVersions = pgTable(
  'model_versions',
  {
    id: varchar('id', { length: 64 }).primaryKey(),
    modelName: varchar('model_name', { length: 128 }).notNull(),
    version: varchar('version', { length: 64 }).notNull(),
    accuracy: doublePrecision('accuracy').notNull().default(0.92),
    precision: doublePrecision('precision').notNull().default(0.91),
    recall: doublePrecision('recall').notNull().default(0.93),
    f1Score: doublePrecision('f1_score').notNull().default(0.92),
    isActive: boolean('is_active').notNull().default(true),
    trainedAt: timestamp('trained_at').notNull().defaultNow(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    activeIdx: index('model_versions_active_idx').on(table.isActive),
  })
);

// 17. Target Companies Table
export const companies = pgTable(
  'companies',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `comp_${Date.now()}`),
    name: varchar('name', { length: 255 }).notNull().unique(),
    tier: varchar('tier', { length: 64 }).notNull().default('Tier 1 Tech'),
    category: varchar('category', { length: 128 }).notNull().default('Technology'),
    logoUrl: text('logo_url'),
    websiteUrl: text('website_url'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    tierIdx: index('companies_tier_idx').on(table.tier),
  })
);

// 18. Job Roles Table
export const jobRoles = pgTable(
  'job_roles',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `job_${Date.now()}`),
    companyId: varchar('company_id', { length: 64 }).notNull().references(() => companies.id, { onDelete: 'cascade' }),
    roleId: varchar('role_id', { length: 64 }).notNull().references(() => roles.id, { onDelete: 'cascade' }),
    title: varchar('title', { length: 255 }).notNull(),
    minCgpa: doublePrecision('min_cgpa').notNull().default(7.5),
    minExperienceYears: doublePrecision('min_experience_years').notNull().default(0.0),
    salaryRange: varchar('salary_range', { length: 128 }).notNull().default('$120k - $160k'),
    location: varchar('location', { length: 128 }).notNull().default('Remote / Hybrid'),
    status: varchar('status', { length: 32 }).notNull().default('OPEN'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    companyRoleIdx: index('job_roles_company_role_idx').on(table.companyId, table.roleId),
  })
);

// 19. Interview Attempts Table
export const interviewAttempts = pgTable(
  'interview_attempts',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `int_${Date.now()}`),
    userId: varchar('user_id', { length: 64 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
    roleId: varchar('role_id', { length: 64 }).references(() => roles.id, { onDelete: 'set null' }),
    questionCategory: varchar('question_category', { length: 128 }).notNull().default('Technical Core'),
    score: integer('score').notNull().default(80),
    durationSeconds: integer('duration_seconds').notNull().default(1800),
    feedback: text('feedback'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index('interview_attempts_user_id_idx').on(table.userId),
  })
);

// 20. Audit Logs Table
export const auditLogs = pgTable(
  'audit_logs',
  {
    id: varchar('id', { length: 64 }).primaryKey().$defaultFn(() => `al_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`),
    userId: varchar('user_id', { length: 64 }).references(() => users.id, { onDelete: 'set null' }),
    action: varchar('action', { length: 255 }).notNull(),
    category: varchar('category', { length: 128 }).notNull(),
    actor: varchar('actor', { length: 255 }).notNull(),
    details: text('details').notNull(),
    timestamp: timestamp('timestamp').notNull().defaultNow(),
  },
  (table) => ({
    categoryIdx: index('audit_logs_category_idx').on(table.category),
    timestampIdx: index('audit_logs_timestamp_idx').on(table.timestamp),
  })
);
