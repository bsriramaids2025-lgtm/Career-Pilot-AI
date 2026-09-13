/**
 * CareerPilot AI - Main Database Service Bridge (Phase 11)
 * 
 * Bridges all database operations to relational repositories and persistent database engine.
 */

import { UserProfileEntity, SkillEntity, ProjectEntity, ResumeAnalysisEntity, AuditLogEntity } from './schema';
import { userRepository } from '../repositories/UserRepository';
import { skillRepository } from '../repositories/SkillRepository';
import { projectRepository } from '../repositories/ProjectRepository';
import { auditRepository } from '../repositories/AuditRepository';
import { dbEngine } from './dbEngine';

export class Database {
  // --- USER REPOSITORY ---
  public getUser(): UserProfileEntity {
    const user = userRepository.getUser();
    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      avatar: user.avatar,
      degree: user.degree,
      major: user.major,
      graduationYear: user.graduationYear,
      cgpa: user.cgpa,
      university: user.university,
      targetRole: user.targetRole,
      targetCompanyTypes: user.targetCompanyTypes,
      expectedSalary: user.expectedSalary,
      bio: user.bio,
      githubUrl: user.githubUrl,
      linkedinUrl: user.linkedinUrl,
    };
  }

  public updateUser(updates: Partial<UserProfileEntity>): UserProfileEntity {
    userRepository.updateUser(updates as any);
    return this.getUser();
  }

  // --- SKILLS REPOSITORY ---
  public getSkills(): SkillEntity[] {
    return skillRepository.getSkills() as any;
  }

  public addSkill(skill: Omit<SkillEntity, 'id'> & { id?: string }): SkillEntity {
    const store = dbEngine.getStore();
    const id = skill.id || `s_${Date.now()}`;
    const newSkill = {
      id,
      canonicalName: skill.name.toLowerCase().replace(/[^a-z0-9]/g, '_'),
      displayName: skill.name,
      category: skill.category,
      description: `${skill.name} technical skill`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store.skills.push(newSkill);
    dbEngine.saveStore();

    return {
      id,
      name: skill.name,
      category: skill.category,
      level: skill.level,
      requiredForTargetRole: skill.requiredForTargetRole,
      isCore: skill.isCore,
    };
  }

  public updateSkillLevel(id: string, newLevel: number): SkillEntity | null {
    const res = skillRepository.updateSkillLevel(id, newLevel);
    return res as any;
  }

  // --- PROJECTS REPOSITORY ---
  public getProjects(): ProjectEntity[] {
    return projectRepository.getProjects() as any;
  }

  public addProject(proj: Omit<ProjectEntity, 'id' | 'createdAt'>): ProjectEntity {
    const newProj = projectRepository.addProject(proj as any);
    this.addAuditLog({
      action: `Project "${newProj.name}" Created`,
      category: 'PROJECT_CREATE',
      actor: this.getUser().fullName,
      details: `Created new project in category ${newProj.category}`,
    });
    return newProj as any;
  }

  // --- RESUME ANALYSES REPOSITORY ---
  public addResumeAnalysis(analysis: Omit<ResumeAnalysisEntity, 'id' | 'timestamp'>): ResumeAnalysisEntity {
    const store = dbEngine.getStore();
    const entry: ResumeAnalysisEntity = {
      ...analysis,
      id: `ra_${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    store.resumeAnalyses.unshift(entry as any);
    dbEngine.saveStore();

    this.addAuditLog({
      action: 'Resume Analyzed for ATS',
      category: 'RESUME_PARSE',
      actor: this.getUser().fullName,
      details: `ATS Score: ${entry.atsScore}%. Quality: ${entry.overallQuality}`,
    });

    return entry;
  }

  public getResumeAnalysis(): ResumeAnalysisEntity[] {
    const store = dbEngine.getStore();
    return store.resumeAnalyses as any[] || [];
  }

  // --- AUDIT LOGS REPOSITORY ---
  public getAuditLogs(): AuditLogEntity[] {
    return auditRepository.getAuditLogs();
  }

  public addAuditLog(log: Omit<AuditLogEntity, 'id' | 'timestamp'>): AuditLogEntity {
    return auditRepository.addAuditLog(log);
  }
}

export const db = new Database();
