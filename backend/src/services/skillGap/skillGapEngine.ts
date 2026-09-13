/**
 * CareerPilot AI - Skill Gap Intelligence Engine
 */

import { ROLE_KNOWLEDGE_BASE, RoleDefinition, RoleSkillRequirement } from '../roleIntelligence/roleKnowledgeBase';
import { SKILL_CATALOG } from '../resume/skillCatalog';
import { extractSkillsFromText } from '../resume/wordBoundaryExtractor';

export interface CandidateProfileInput {
  skills?: Array<{ name: string; category?: string; level?: number }>;
  resumeText?: string;
  projects?: Array<{ name: string; description: string; techStack?: string[] }>;
  certifications?: Array<{ name: string; issuer?: string }>;
}

export interface SkillGapAnalysisItem {
  skillName: string;
  canonical: string;
  currentLevel: number; // 0 to 10
  requiredLevel: number; // 1 to 10
  gap: number; // max(requiredLevel - currentLevel, 0)
  importance: number; // 0.5 to 1.0
  industryRelevance: number; // 0.8 to 1.2
  priorityScore: number; // gap × roleImportance × industryRelevance
  priority: 'Critical' | 'High' | 'Medium' | 'Low' | 'Mastered';
  category: string;
  isMissing: boolean;
  explanation: string;
  recommendedAction: string;
}

export interface SkillGapAnalysisResult {
  targetRole: {
    id: string;
    roleName: string;
    category: string;
  };
  totalGapsCount: number;
  criticalGapsCount: number;
  averageGap: number;
  skillGaps: SkillGapAnalysisItem[];
  masteredSkillsCount: number;
  readinessPercentage: number;
  skillGapReport: {
    generatedAt: string;
    targetRoleName: string;
    completionPercentage: number;
    skillsComparedCount: number;
    missingSkills: string[];
    criticalGaps: Array<{ skill: string; currentLevel: number; requiredLevel: number; gap: number; recommendedAction: string }>;
    improvementPlan: string[];
    summary: string;
  };
}

/**
 * Helper to find category from canonical in SKILL_CATALOG
 */
function findSkillCategory(canonical: string): string {
  for (const catDef of SKILL_CATALOG) {
    if (catDef.items.some((item) => item.canonical === canonical)) {
      return catDef.category;
    }
  }
  return 'general';
}

export class SkillGapEngine {
  /**
   * Evaluates candidate skill profile against target role requirements.
   */
  public analyzeSkillGaps(
    candidateProfile: CandidateProfileInput,
    targetRoleIdInput: string
  ): SkillGapAnalysisResult {
    // 1. Resolve Target Role Definition
    const roleDef = this.resolveRole(targetRoleIdInput);

    // 2. Build Candidate Skill Capability Map (canonical -> currentLevel)
    const capabilityMap = this.calculateCandidateCapabilityMap(candidateProfile);

    // 3. Evaluate every role requirement (both required & preferred skills)
    const allRoleRequirements: Array<{ req: RoleSkillRequirement; isRequiredGroup: boolean }> = [
      ...roleDef.requiredSkills.map((req) => ({ req, isRequiredGroup: true })),
      ...roleDef.preferredSkills.map((req) => ({ req, isRequiredGroup: false })),
    ];

    const gapItems: SkillGapAnalysisItem[] = [];
    let totalReqCount = 0;
    let totalMetScore = 0;

    for (const { req, isRequiredGroup } of allRoleRequirements) {
      const canonical = req.canonical;
      const requiredLevel = req.recommendedLevel;
      const currentLevel = capabilityMap[canonical] || 0;
      const gap = Math.max(requiredLevel - currentLevel, 0);

      const importance = req.weight; // e.g. 1.0 (Critical required) down to 0.5
      const industryRelevance = isRequiredGroup ? 1.0 : 0.85;

      // Formula: gap × roleImportance × industryRelevance
      const priorityScore = Number((gap * importance * industryRelevance).toFixed(2));

      // Determine priority level
      let priority: 'Critical' | 'High' | 'Medium' | 'Low' | 'Mastered' = 'Low';
      if (gap === 0) {
        priority = 'Mastered';
      } else if (priorityScore >= 4.5 || (gap >= 5 && isRequiredGroup)) {
        priority = 'Critical';
      } else if (priorityScore >= 3.0) {
        priority = 'High';
      } else if (priorityScore >= 1.5) {
        priority = 'Medium';
      }

      const isMissing = currentLevel === 0;
      const category = findSkillCategory(canonical);

      // Generate transparent explanation
      let explanation = '';
      if (isMissing) {
        explanation = `Skill '${req.displayName}' is completely absent in your profile, projects, and resume. Target role requires Level ${requiredLevel}/10.`;
      } else if (gap > 0) {
        explanation = `Current proficiency evaluated at Level ${currentLevel}/10. Target role requires Level ${requiredLevel}/10 (Gap: ${gap} level points).`;
      } else {
        explanation = `Your evaluated proficiency (Level ${currentLevel}/10) meets or exceeds the required threshold (${requiredLevel}/10).`;
      }

      // Generate actionable recommendation
      let recommendedAction = '';
      if (isMissing) {
        recommendedAction = `Begin foundational coursework and build 1 standalone project demonstrating core ${req.displayName} implementation.`;
      } else if (gap >= 4) {
        recommendedAction = `Accelerate proficiency: Complete advanced practical modules and integrate ${req.displayName} into a production-grade portfolio project.`;
      } else if (gap > 0) {
        recommendedAction = `Refine expertise: Practice complex system design patterns and optimize ${req.displayName} usage in existing projects.`;
      } else {
        recommendedAction = `Maintain mastery: Highlight quantitative achievements using ${req.displayName} in your resume and interview responses.`;
      }

      gapItems.push({
        skillName: req.displayName,
        canonical,
        currentLevel,
        requiredLevel,
        gap,
        importance,
        industryRelevance,
        priorityScore,
        priority,
        category,
        isMissing,
        explanation,
        recommendedAction,
      });

      // Readiness metric calculation
      totalReqCount += requiredLevel * importance;
      totalMetScore += Math.min(currentLevel, requiredLevel) * importance;
    }

    // Sort gap items descending by priorityScore (highest gaps & importance top)
    gapItems.sort((a, b) => b.priorityScore - a.priorityScore);

    const activeGaps = gapItems.filter((g) => g.gap > 0);
    const criticalGapsCount = gapItems.filter((g) => g.priority === 'Critical').length;
    const masteredSkillsCount = gapItems.filter((g) => g.gap === 0).length;

    const averageGap = activeGaps.length > 0
      ? Number((activeGaps.reduce((acc, curr) => acc + curr.gap, 0) / activeGaps.length).toFixed(1))
      : 0;

    const readinessPercentage = totalReqCount > 0
      ? Math.min(99, Math.round((totalMetScore / totalReqCount) * 100))
      : 100;

    // Build Phase 7 Deliverable: Skill Gap Report
    const missingSkills = gapItems.filter((g) => g.isMissing).map((g) => g.skillName);
    const criticalGaps = gapItems
      .filter((g) => g.priority === 'Critical' || g.priority === 'High')
      .slice(0, 5)
      .map((g) => ({
        skill: g.skillName,
        currentLevel: g.currentLevel,
        requiredLevel: g.requiredLevel,
        gap: g.gap,
        recommendedAction: g.recommendedAction,
      }));

    const improvementPlan = [
      ...criticalGaps.map((cg) => `Master ${cg.skill}: ${cg.recommendedAction}`),
      `Build 1 capstone project integrating missing skills (${missingSkills.slice(0, 3).join(', ') || 'Core Stack'}).`,
      `Conduct mock technical interviews targeting ${roleDef.roleName} core competencies.`,
    ];

    const skillGapReport = {
      generatedAt: new Date().toISOString(),
      targetRoleName: roleDef.roleName,
      completionPercentage: readinessPercentage,
      skillsComparedCount: gapItems.length,
      missingSkills,
      criticalGaps,
      improvementPlan,
      summary: `Candidate profile achieves a ${readinessPercentage}% skill completion match for ${roleDef.roleName}. Identified ${activeGaps.length} actionable skill gaps with ${missingSkills.length} un-mastered core competencies.`,
    };

    return {
      targetRole: {
        id: roleDef.id,
        roleName: roleDef.roleName,
        category: roleDef.category,
      },
      totalGapsCount: activeGaps.length,
      criticalGapsCount,
      averageGap,
      skillGaps: gapItems,
      masteredSkillsCount,
      readinessPercentage,
      skillGapReport,
    };
  }

  /**
   * Deterministically combines Candidate's explicit skills, resume text extraction,
   * project tech stack, and certifications into canonical level scores [0..10].
   */
  private calculateCandidateCapabilityMap(profile: CandidateProfileInput): Record<string, number> {
    const map: Record<string, number> = {};

    // 1. Process Explicit Skill Profile items
    if (profile.skills && profile.skills.length > 0) {
      for (const sk of profile.skills) {
        const extracted = extractSkillsFromText(sk.name);
        for (const item of extracted.allExtracted) {
          const userDefinedLevel = sk.level || 5; // Default to 5 if present without level
          map[item.canonical] = Math.max(map[item.canonical] || 0, userDefinedLevel);
        }
      }
    }

    // 2. Process Resume Text Extraction
    if (profile.resumeText) {
      const extracted = extractSkillsFromText(profile.resumeText);
      for (const item of extracted.allExtracted) {
        // Boost level if skill is present in resume
        const current = map[item.canonical] || 0;
        map[item.canonical] = Math.min(10, Math.max(current, current > 0 ? current + 2 : 4));
      }
    }

    // 3. Process Projects (tech stack / description evidence)
    if (profile.projects && profile.projects.length > 0) {
      for (const proj of profile.projects) {
        const combinedText = `${proj.name} ${proj.description} ${proj.techStack ? proj.techStack.join(' ') : ''}`;
        const extracted = extractSkillsFromText(combinedText);
        for (const item of extracted.allExtracted) {
          const current = map[item.canonical] || 0;
          // Practical project experience boosts capability score by +2 (up to max 9)
          map[item.canonical] = Math.min(9, Math.max(current, current > 0 ? current + 2 : 5));
        }
      }
    }

    // 4. Process Certifications
    if (profile.certifications && profile.certifications.length > 0) {
      for (const cert of profile.certifications) {
        const certText = `${cert.name} ${cert.issuer || ''}`;
        const extracted = extractSkillsFromText(certText);
        for (const item of extracted.allExtracted) {
          const current = map[item.canonical] || 0;
          map[item.canonical] = Math.min(10, Math.max(current, current > 0 ? current + 2 : 6));
        }
      }
    }

    return map;
  }

  private resolveRole(roleInput: string): RoleDefinition {
    if (!roleInput) return ROLE_KNOWLEDGE_BASE['fullstack_developer'];
    const normalized = roleInput.toLowerCase().trim().replace(/[^a-z0-9]/g, '_');
    if (ROLE_KNOWLEDGE_BASE[normalized]) {
      return ROLE_KNOWLEDGE_BASE[normalized];
    }
    for (const [key, role] of Object.entries(ROLE_KNOWLEDGE_BASE)) {
      if (
        role.roleName.toLowerCase().includes(roleInput.toLowerCase()) ||
        roleInput.toLowerCase().includes(key.replace('_', ' '))
      ) {
        return role;
      }
    }
    return ROLE_KNOWLEDGE_BASE['fullstack_developer'];
  }
}

export const skillGapEngine = new SkillGapEngine();
