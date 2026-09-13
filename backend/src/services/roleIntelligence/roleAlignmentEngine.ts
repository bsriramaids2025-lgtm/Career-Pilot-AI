/**
 * CareerPilot AI - Phase 5 Resume-to-Target-Role Alignment Engine
 */

import { ROLE_KNOWLEDGE_BASE, RoleDefinition, RoleSkillRequirement } from './roleKnowledgeBase';
import { TfIdfEngine, TfIdfResult } from './tfidfEngine';
import { extractSkillsFromText } from '../resume/wordBoundaryExtractor';

export interface MatchedSkillInfo {
  canonical: string;
  displayName: string;
  category: 'required' | 'preferred';
  weight: number;
  recommendedLevel: number;
  matchedAlias?: string;
}

export interface MissingSkillInfo {
  canonical: string;
  displayName: string;
  category: 'required' | 'preferred';
  weight: number;
  recommendedLevel: number;
  isCritical: boolean;
}

export interface RoleAlignmentAnalysisResult {
  targetRole: {
    id: string;
    roleName: string;
    category: string;
    description: string;
  };
  resumeSimilarity: number; // 0.00 to 1.00 (Cosine similarity from TF-IDF)
  roleAlignmentScore: number; // 0 to 100
  matchedSkills: MatchedSkillInfo[];
  missingSkills: MissingSkillInfo[];
  scoreBreakdown: {
    requiredSkillMatchPct: number;
    preferredSkillMatchPct: number;
    tfidfSimilarityPct: number;
    calculationFormula: string;
  };
  recommendations: string[];
}

export class RoleAlignmentEngine {
  /**
   * Helper alias method accepting candidate object or resume text string
   */
  public calculateAlignment(candidate: any, targetRoleInput: string): RoleAlignmentAnalysisResult {
    let resumeText = '';
    if (typeof candidate === 'string') {
      resumeText = candidate;
    } else if (candidate && typeof candidate === 'object') {
      resumeText = candidate.resumeText || '';
      if (!resumeText && Array.isArray(candidate.skills)) {
        resumeText = candidate.skills.map((s: any) => typeof s === 'string' ? s : s.name).join(' ');
      }
    }
    const result = this.analyzeRoleAlignment(resumeText, targetRoleInput);
    return {
      ...result,
      missingRoleKeywords: result.missingSkills.map((m) => m.displayName),
    } as any;
  }

  /**
   * Analyzes resume text or profile extracted skills against a target role.
   */
  public analyzeRoleAlignment(
    resumeText: string,
    targetRoleInput: string
  ): RoleAlignmentAnalysisResult {
    // 1. Resolve Target Role
    const roleDef = this.resolveRole(targetRoleInput);

    // 2. Extract Candidate Skills using Phase 4 Word Boundary Extractor
    const extractedMap = extractSkillsFromText(resumeText || '');
    const candidateCanonicals = new Set(extractedMap.allExtracted.map((s) => s.canonical));

    // 3. TF-IDF Cosine Similarity Calculation
    const tfidfResult: TfIdfResult = TfIdfEngine.calculateSimilarity(
      resumeText || '',
      `${roleDef.roleName} ${roleDef.description} ${roleDef.keyResponsibilities.join(' ')} ${roleDef.requiredSkills.map((s) => s.displayName).join(' ')}`
    );

    // 4. Required & Preferred Skill Matching
    const matchedSkills: MatchedSkillInfo[] = [];
    const missingSkills: MissingSkillInfo[] = [];

    let totalRequiredWeight = 0;
    let matchedRequiredWeight = 0;

    for (const reqSkill of roleDef.requiredSkills) {
      totalRequiredWeight += reqSkill.weight;
      if (candidateCanonicals.has(reqSkill.canonical)) {
        matchedRequiredWeight += reqSkill.weight;
        const matchedItem = extractedMap.allExtracted.find((s) => s.canonical === reqSkill.canonical);
        matchedSkills.push({
          canonical: reqSkill.canonical,
          displayName: reqSkill.displayName,
          category: 'required',
          weight: reqSkill.weight,
          recommendedLevel: reqSkill.recommendedLevel,
          matchedAlias: matchedItem?.matchedAlias,
        });
      } else {
        missingSkills.push({
          canonical: reqSkill.canonical,
          displayName: reqSkill.displayName,
          category: 'required',
          weight: reqSkill.weight,
          recommendedLevel: reqSkill.recommendedLevel,
          isCritical: reqSkill.weight >= 0.9,
        });
      }
    }

    let totalPreferredWeight = 0;
    let matchedPreferredWeight = 0;

    for (const prefSkill of roleDef.preferredSkills) {
      totalPreferredWeight += prefSkill.weight;
      if (candidateCanonicals.has(prefSkill.canonical)) {
        matchedPreferredWeight += prefSkill.weight;
        const matchedItem = extractedMap.allExtracted.find((s) => s.canonical === prefSkill.canonical);
        matchedSkills.push({
          canonical: prefSkill.canonical,
          displayName: prefSkill.displayName,
          category: 'preferred',
          weight: prefSkill.weight,
          recommendedLevel: prefSkill.recommendedLevel,
          matchedAlias: matchedItem?.matchedAlias,
        });
      } else {
        missingSkills.push({
          canonical: prefSkill.canonical,
          displayName: prefSkill.displayName,
          category: 'preferred',
          weight: prefSkill.weight,
          recommendedLevel: prefSkill.recommendedLevel,
          isCritical: false,
        });
      }
    }

    // 5. Calculate Score Components
    const requiredSkillMatchPct = totalRequiredWeight > 0
      ? Math.round((matchedRequiredWeight / totalRequiredWeight) * 100)
      : 100;

    const preferredSkillMatchPct = totalPreferredWeight > 0
      ? Math.round((matchedPreferredWeight / totalPreferredWeight) * 100)
      : 100;

    const tfidfSimilarityPct = Math.round(tfidfResult.cosineSimilarity * 100);

    // Formula: 50% Required Skill Match + 25% Preferred Skill Match + 25% TF-IDF Text Cosine Similarity
    const roleAlignmentScore = Math.min(
      99,
      Math.max(
        15,
        Math.round(
          0.50 * requiredSkillMatchPct +
          0.25 * preferredSkillMatchPct +
          0.25 * tfidfSimilarityPct
        )
      )
    );

    // 6. Actionable & Transparent Recommendations
    const recommendations: string[] = [];

    const criticalMissing = missingSkills.filter((m) => m.isCritical);
    if (criticalMissing.length > 0) {
      const missingNames = criticalMissing.map((m) => m.displayName).join(', ');
      recommendations.push(
        `Critical Required Skills Missing: Target role requires demonstrated proficiency in ${missingNames}.`
      );
    } else {
      recommendations.push(
        `Core Skill Match Satisfied: Your resume contains all critical mandatory skills required for a ${roleDef.roleName}.`
      );
    }

    const nonCriticalMissing = missingSkills.filter((m) => !m.isCritical);
    if (nonCriticalMissing.length > 0) {
      const secondaryNames = nonCriticalMissing.slice(0, 3).map((m) => m.displayName).join(', ');
      recommendations.push(
        `Expand Competitive Edge: Adding ${secondaryNames} will elevate your candidacy score.`
      );
    }

    if (tfidfSimilarityPct < 40) {
      recommendations.push(
        `Enhance Domain Terminology: Align project descriptions with ${roleDef.roleName} keywords (e.g. ${roleDef.keyResponsibilities[0]}).`
      );
    } else {
      recommendations.push(
        `Strong Text Alignment: High TF-IDF text similarity (${tfidfSimilarityPct}%) with typical ${roleDef.roleName} job descriptions.`
      );
    }

    return {
      targetRole: {
        id: roleDef.id,
        roleName: roleDef.roleName,
        category: roleDef.category,
        description: roleDef.description,
      },
      resumeSimilarity: tfidfResult.cosineSimilarity,
      roleAlignmentScore,
      matchedSkills,
      missingSkills,
      scoreBreakdown: {
        requiredSkillMatchPct,
        preferredSkillMatchPct,
        tfidfSimilarityPct,
        calculationFormula: 'Score = (50% x Required Skill Match) + (25% x Preferred Skill Match) + (25% x TF-IDF Cosine Similarity)',
      },
      recommendations,
    };
  }

  /**
   * Phase 8 Deliverable: Generate Career Path Recommendations across all knowledge base roles
   */
  public generateCareerRecommendations(candidateInput: any): {
    generatedAt: string;
    topCareerPath: string;
    totalRolesEvaluated: number;
    recommendedCareers: Array<{
      roleId: string;
      roleName: string;
      category: string;
      matchScore: number;
      fitBand: 'Strong Fit' | 'Good Fit' | 'Moderate Fit' | 'Emerging Opportunity';
      matchedSkillsCount: number;
      missingSkillsCount: number;
      keyMissingSkills: string[];
      description: string;
      growthPotential: string;
      recommendationReasoning: string;
    }>;
    summary: string;
  } {
    let resumeText = '';
    if (typeof candidateInput === 'string') {
      resumeText = candidateInput;
    } else if (candidateInput && typeof candidateInput === 'object') {
      resumeText = candidateInput.resumeText || '';
      if (!resumeText && Array.isArray(candidateInput.skills)) {
        resumeText = candidateInput.skills.map((s: any) => typeof s === 'string' ? s : s.name).join(' ');
      }
    }

    const allRoleKeys = Object.keys(ROLE_KNOWLEDGE_BASE);
    const evaluatedList = allRoleKeys.map((roleKey) => {
      const alignment = this.analyzeRoleAlignment(resumeText, roleKey);
      const score = alignment.roleAlignmentScore;

      let fitBand: 'Strong Fit' | 'Good Fit' | 'Moderate Fit' | 'Emerging Opportunity' = 'Emerging Opportunity';
      if (score >= 80) fitBand = 'Strong Fit';
      else if (score >= 65) fitBand = 'Good Fit';
      else if (score >= 50) fitBand = 'Moderate Fit';

      const keyMissing = alignment.missingSkills
        .filter((m) => m.category === 'required')
        .slice(0, 3)
        .map((m) => m.displayName);

      let growthPotential = 'High Demand';
      if (['ai_engineer', 'ml_engineer'].includes(roleKey)) growthPotential = 'Exponential (+38% YoY)';
      else if (['cloud_engineer', 'cybersecurity_analyst'].includes(roleKey)) growthPotential = 'Very High (+28% YoY)';
      else if (['software_engineer', 'fullstack_developer', 'backend_engineer'].includes(roleKey)) growthPotential = 'High Core Demand (+22% YoY)';

      const reasoning = alignment.matchedSkills.length > 0
        ? `Direct skill alignment with ${alignment.matchedSkills.slice(0, 3).map((s) => s.displayName).join(', ')}.`
        : `Potential transition path requiring mastery of core requirements (${keyMissing.join(', ')}).`;

      return {
        roleId: alignment.targetRole.id,
        roleName: alignment.targetRole.roleName,
        category: alignment.targetRole.category,
        matchScore: score,
        fitBand,
        matchedSkillsCount: alignment.matchedSkills.length,
        missingSkillsCount: alignment.missingSkills.length,
        keyMissingSkills: keyMissing,
        description: alignment.targetRole.description,
        growthPotential,
        recommendationReasoning: reasoning,
      };
    });

    // Sort by match score descending
    evaluatedList.sort((a, b) => b.matchScore - a.matchScore);

    const topRole = evaluatedList[0]?.roleName || 'Software Engineer';

    return {
      generatedAt: new Date().toISOString(),
      topCareerPath: topRole,
      totalRolesEvaluated: evaluatedList.length,
      recommendedCareers: evaluatedList,
      summary: `Evaluated ${evaluatedList.length} career paths against candidate profile. Highest alignment achieved with ${topRole} (${evaluatedList[0]?.matchScore || 0}% match).`,
    };
  }

  /**
   * Resolves target role string to a RoleDefinition from the knowledge base.
   */
  private resolveRole(roleInput: string): RoleDefinition {
    if (!roleInput) return ROLE_KNOWLEDGE_BASE['fullstack_developer'];

    const normalized = roleInput.toLowerCase().trim().replace(/[^a-z0-9]/g, '_');

    if (ROLE_KNOWLEDGE_BASE[normalized]) {
      return ROLE_KNOWLEDGE_BASE[normalized];
    }

    // Fuzzy matching against role names
    for (const [key, role] of Object.entries(ROLE_KNOWLEDGE_BASE)) {
      if (
        role.roleName.toLowerCase().includes(roleInput.toLowerCase()) ||
        roleInput.toLowerCase().includes(key.replace('_', ' '))
      ) {
        return role;
      }
    }

    // Default fallback
    return ROLE_KNOWLEDGE_BASE['fullstack_developer'];
  }
}

export const roleAlignmentEngine = new RoleAlignmentEngine();
