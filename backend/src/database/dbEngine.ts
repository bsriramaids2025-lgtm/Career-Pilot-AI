/**
 * CareerPilot AI - Relational Database Engine & Persistence Layer (Phase 11)
 * 
 * Manages schema initialization, persistence, and querying across all 20 relational tables:
 * users, profiles, skills, user_skills, roles, role_skills, resumes, resume_analyses,
 * projects, project_skills, skill_gaps, roadmaps, roadmap_items, roadmap_progress,
 * predictions, model_versions, companies, job_roles, interview_attempts, audit_logs.
 */

import fs from 'fs';
import path from 'path';
import { INITIAL_SEED_DATA } from './seed';

const DB_STORE_FILE = path.join(process.cwd(), 'database', 'schema', 'relational_db.json');

export interface RelationalStoreSchema {
  users: Array<Record<string, any>>;
  profiles: Array<Record<string, any>>;
  skills: Array<Record<string, any>>;
  userSkills: Array<Record<string, any>>;
  roles: Array<Record<string, any>>;
  roleSkills: Array<Record<string, any>>;
  resumes: Array<Record<string, any>>;
  resumeAnalyses: Array<Record<string, any>>;
  projects: Array<Record<string, any>>;
  projectSkills: Array<Record<string, any>>;
  skillGaps: Array<Record<string, any>>;
  roadmaps: Array<Record<string, any>>;
  roadmapItems: Array<Record<string, any>>;
  roadmapProgress: Array<Record<string, any>>;
  predictions: Array<Record<string, any>>;
  modelVersions: Array<Record<string, any>>;
  companies: Array<Record<string, any>>;
  jobRoles: Array<Record<string, any>>;
  interviewAttempts: Array<Record<string, any>>;
  auditLogs: Array<Record<string, any>>;
}

export class DatabaseEngine {
  private store: RelationalStoreSchema;

  constructor() {
    this.ensureDirExists();
    this.store = this.loadStore();
  }

  private ensureDirExists() {
    const dir = path.dirname(DB_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  private loadStore(): RelationalStoreSchema {
    try {
      if (fs.existsSync(DB_STORE_FILE)) {
        const raw = fs.readFileSync(DB_STORE_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        const merged: any = { ...INITIAL_SEED_DATA };
        Object.keys(INITIAL_SEED_DATA).forEach((key) => {
          if (parsed[key] && Array.isArray(parsed[key])) {
            merged[key] = parsed[key];
          }
        });
        return merged;
      }
    } catch (err) {
      console.warn('Failed reading relational_db.json, seeding database:', err);
    }
    this.saveStore(INITIAL_SEED_DATA as any);
    return INITIAL_SEED_DATA as any;
  }

  public saveStore(data?: RelationalStoreSchema) {
    try {
      const target = data || this.store;
      fs.writeFileSync(DB_STORE_FILE, JSON.stringify(target, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed saving relational database store to disk:', err);
    }
  }

  public getStore(): RelationalStoreSchema {
    return this.store;
  }
}

export const dbEngine = new DatabaseEngine();
