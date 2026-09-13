/**
 * CareerPilot AI - Skill Repository (Phase 11)
 * 
 * Manages queries and operations for skills, user_skills, roles, and role_skills.
 */

import { dbEngine } from '../database/dbEngine';

export interface SkillDTO {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'ml_ai' | 'cloud_devops' | 'soft_skills';
  level: number;
  requiredForTargetRole: number;
  isCore: boolean;
}

export class SkillRepository {
  public getSkills(): SkillDTO[] {
    const store = dbEngine.getStore();
    const allSkills = store.skills || [];
    const uSkills = store.userSkills || [];

    return allSkills.map((s) => {
      const uSkill = uSkills.find((us) => us.skillId === s.id);
      return {
        id: s.id,
        name: s.displayName || s.canonicalName,
        category: (s.category || 'general') as any,
        level: uSkill ? uSkill.level : 6,
        requiredForTargetRole: 8,
        isCore: ['javascript', 'react', 'nodejs', 'python', 'postgresql', 'dsa'].includes(s.canonicalName.toLowerCase()),
      };
    });
  }

  public updateSkillLevel(skillId: string, level: number): SkillDTO | null {
    const store = dbEngine.getStore();
    let uSkill = store.userSkills.find((us) => us.skillId === skillId);

    if (uSkill) {
      uSkill.level = level;
      uSkill.updatedAt = new Date().toISOString();
    } else {
      uSkill = {
        id: `usk_${Date.now()}`,
        userId: 'usr_101',
        skillId,
        level,
        verified: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      store.userSkills.push(uSkill);
    }

    dbEngine.saveStore();
    const skills = this.getSkills();
    return skills.find((s) => s.id === skillId) || null;
  }
}

export const skillRepository = new SkillRepository();
