import { UserProfile, Skill, SkillGapItem, CompanyMatch, RoadmapNode } from '../types';

export interface SunModel {
  title: string;
  readinessScore: number;
  maxScore: number;
  label: string;
  colorHex: number;
  glowHex: number;
  flareIntensity: number;
  details: {
    baseProbability: number;
    completedMilestones: number;
    totalMilestones: number;
    resolvedGapsCount: number;
    totalGapsCount: number;
  };
}

export interface SkillPlanetModel {
  id: string;
  name: string;
  category: string;
  level: number;
  requiredLevel: number;
  isCore: boolean;
  size: number;
  brightness: number;
  colorHex: number;
  orbitRadius: number;
  orbitSpeed: number;
  initialAngle: number;
  hasRings: boolean;
  ringColorHex?: number;
}

export interface SkillGapAsteroidModel {
  id: string;
  skillName: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  gapScore: number;
  isResolved: boolean;
  size: number;
  orbitSpeed: number;
  orbitRadius: number;
  angle: number;
  colorHex: number;
}

export interface TargetRolePlanetModel {
  id: string;
  roleName: string;
  isPrimary: boolean;
  companyName?: string;
  matchScore: number;
  colorHex: number;
  orbitRadius: number;
  orbitSpeed: number;
  initialAngle: number;
  hasOrbitBeacon: boolean;
}

export interface RoadmapCheckpointModel {
  id: string;
  title: string;
  phaseTitle: string;
  status: 'completed' | 'in_progress' | 'upcoming';
  skillsAcquired: string[];
  orbitRadius: number;
  angle: number;
  colorHex: number;
}

export interface CareerSolarSystemModel {
  sun: SunModel;
  skillsPlanets: SkillPlanetModel[];
  asteroidBelt: SkillGapAsteroidModel[];
  targetRolePlanets: TargetRolePlanetModel[];
  roadmapCheckpoints: RoadmapCheckpointModel[];
}

const CATEGORY_COLORS: Record<string, { main: number; ring?: number }> = {
  ml_ai: { main: 0xa855f7, ring: 0xd8b4fe }, // Purple / Violet
  cloud_devops: { main: 0x38bdf8, ring: 0xbae6fd }, // Cyan / Sky Blue
  backend: { main: 0x3b82f6, ring: 0x93c5fd }, // Royal Blue
  frontend: { main: 0x10b981, ring: 0x6ee7b7 }, // Emerald Green
  database: { main: 0xf59e0b, ring: 0xfde68a }, // Amber / Gold
  soft_skills: { main: 0xec4899, ring: 0xfbcfe8 }, // Pink / Rose
};

const CATEGORY_ORBITS: Record<string, number> = {
  ml_ai: 8.5,
  backend: 11.5,
  cloud_devops: 14.5,
  frontend: 17.5,
  database: 19.5,
  soft_skills: 21.0,
};

export function transformToSolarSystemModel(
  user: UserProfile,
  skills: Skill[],
  skillGaps: SkillGapItem[],
  companies: CompanyMatch[],
  roadmapNodes: RoadmapNode[] = [],
  baseReadiness: number = 72.4
): CareerSolarSystemModel {
  // 1. Calculate dynamic readiness score based on completed milestones & resolved gaps
  const totalMilestones = roadmapNodes.length || 6;
  const completedMilestones = roadmapNodes.filter((r) => r.status === 'completed').length;
  const inProgressMilestones = roadmapNodes.filter((r) => r.status === 'in_progress').length;

  const resolvedGapsCount = skillGaps.filter((g) => g.gapScore <= 0).length;
  const totalGapsCount = skillGaps.length || 5;

  // Bonus points for milestone progress
  const milestoneBonus = (completedMilestones * 4.2) + (inProgressMilestones * 1.5);
  const gapBonus = resolvedGapsCount * 2.5;

  let computedReadiness = Math.round((baseReadiness + milestoneBonus + gapBonus) * 10) / 10;
  computedReadiness = Math.min(99.4, Math.max(45.0, computedReadiness));

  // Readiness band label & color
  let readinessLabel = 'Moderate Readiness';
  let sunColorHex = 0xf59e0b; // Amber
  let sunGlowHex = 0xfcb316;

  if (computedReadiness >= 88.0) {
    readinessLabel = 'Production Ready / Elite';
    sunColorHex = 0x10b981; // Emerald
    sunGlowHex = 0x34d399;
  } else if (computedReadiness >= 75.0) {
    readinessLabel = 'High Market Alignment';
    sunColorHex = 0x38bdf8; // Bright Cyan
    sunGlowHex = 0x60a5fa;
  } else if (computedReadiness < 60.0) {
    readinessLabel = 'Foundational / Gap Heavy';
    sunColorHex = 0xef4444; // Red/Rose
    sunGlowHex = 0xf87171;
  }

  const sun: SunModel = {
    title: 'Career Readiness Index',
    readinessScore: computedReadiness,
    maxScore: 100,
    label: readinessLabel,
    colorHex: sunColorHex,
    glowHex: sunGlowHex,
    flareIntensity: 1.0 + (computedReadiness / 100) * 0.8,
    details: {
      baseProbability: baseReadiness,
      completedMilestones,
      totalMilestones,
      resolvedGapsCount,
      totalGapsCount,
    },
  };

  // 2. Inner Planets: Skills
  const defaultSkills: Skill[] = skills.length > 0 ? skills : [
    { id: 's1', name: 'Python', category: 'ml_ai', level: 9, requiredForTargetRole: 9, isCore: true },
    { id: 's2', name: 'Machine Learning', category: 'ml_ai', level: 8, requiredForTargetRole: 9, isCore: true },
    { id: 's3', name: 'React 19', category: 'frontend', level: 8, requiredForTargetRole: 7, isCore: true },
    { id: 's4', name: 'Node.js & Express', category: 'backend', level: 8, requiredForTargetRole: 8, isCore: true },
    { id: 's5', name: 'SQL & PostgreSQL', category: 'database', level: 7, requiredForTargetRole: 8, isCore: false },
    { id: 's6', name: 'Docker & Kubernetes', category: 'cloud_devops', level: 6, requiredForTargetRole: 8, isCore: false },
    { id: 's7', name: 'System Design', category: 'soft_skills', level: 7, requiredForTargetRole: 9, isCore: true },
  ];

  const skillsPlanets: SkillPlanetModel[] = defaultSkills.map((sk, idx) => {
    const categoryConfig = CATEGORY_COLORS[sk.category] || { main: 0x38bdf8, ring: 0x93c5fd };
    const baseOrbitRadius = CATEGORY_ORBITS[sk.category] || (9 + idx * 2.2);

    // Size proportional to required level / importance
    const importance = sk.requiredForTargetRole || 8;
    const planetSize = 0.5 + (importance / 10) * 0.9;

    // Brightness proportional to proficiency level (1-10)
    const brightness = Math.min(1.0, Math.max(0.3, sk.level / 10));

    // Motion speed inversely related to orbit distance, tweaked by level activity
    const orbitSpeed = (0.015 - (baseOrbitRadius * 0.0004)) * (0.8 + (sk.level / 10) * 0.5);

    const initialAngle = (idx / defaultSkills.length) * Math.PI * 2;

    return {
      id: sk.id || `sk_${idx}`,
      name: sk.name,
      category: sk.category,
      level: sk.level,
      requiredLevel: sk.requiredForTargetRole,
      isCore: sk.isCore,
      size: planetSize,
      brightness,
      colorHex: categoryConfig.main,
      orbitRadius: baseOrbitRadius + (idx % 2 === 0 ? 0.8 : -0.8),
      orbitSpeed,
      initialAngle,
      hasRings: sk.isCore || sk.level >= 8,
      ringColorHex: categoryConfig.ring,
    };
  });

  // 3. Asteroid Belt: Skill Gaps
  const asteroidOrbitRadius = 24.5; // Belt placed between Inner Skill Planets & Outer Target Roles
  const activeGaps = skillGaps.length > 0 ? skillGaps : [
    { skillName: 'Kubernetes Orchestration', category: 'cloud_devops', currentLevel: 4, requiredLevel: 8, gapScore: 65, priority: 'high' as const, recommendedAction: 'Deploy multi-pod Helm chart on GKE', learningResources: [] },
    { skillName: 'System Architecture & Caching', category: 'backend', currentLevel: 5, requiredLevel: 8, gapScore: 50, priority: 'high' as const, recommendedAction: 'Practice Redis cluster caching strategies', learningResources: [] },
    { skillName: 'Transformer LLM Fine-Tuning', category: 'ml_ai', currentLevel: 5, requiredLevel: 9, gapScore: 70, priority: 'medium' as const, recommendedAction: 'Fine-tune Llama 3 via LoRA PyTorch', learningResources: [] },
    { skillName: 'GraphQL & Micro-Frontends', category: 'frontend', currentLevel: 6, requiredLevel: 8, gapScore: 35, priority: 'low' as const, recommendedAction: 'Build Relay Apollo client schema', learningResources: [] },
  ];

  const asteroidBelt: SkillGapAsteroidModel[] = [];
  const totalAsteroidClusters = Math.max(12, activeGaps.length * 4);

  activeGaps.forEach((gap, gapIdx) => {
    const isHighPriority = gap.priority === 'high';
    const isMedium = gap.priority === 'medium';
    
    // Higher priority = larger size; More urgent = faster orbital speed
    const baseSize = isHighPriority ? 0.45 : isMedium ? 0.32 : 0.22;
    const speedMultiplier = isHighPriority ? 1.8 : isMedium ? 1.3 : 0.9;

    // Create 3-4 asteroid rocks per gap in the belt cluster
    for (let i = 0; i < 3; i++) {
      const angleOffset = ((gapIdx * 3 + i) / totalAsteroidClusters) * Math.PI * 2;
      const radiusVariation = (Math.random() - 0.5) * 3.5;

      asteroidBelt.push({
        id: `ast_${gapIdx}_${i}`,
        skillName: gap.skillName,
        category: gap.category,
        priority: gap.priority,
        gapScore: gap.gapScore,
        isResolved: gap.gapScore <= 0,
        size: baseSize * (0.8 + Math.random() * 0.4),
        orbitSpeed: 0.008 * speedMultiplier,
        orbitRadius: asteroidOrbitRadius + radiusVariation,
        angle: angleOffset,
        colorHex: isHighPriority ? 0xef4444 : isMedium ? 0xf59e0b : 0x94a3b8,
      });
    }
  });

  // 4. Outer Planets: Target Roles
  const targetRolesList = [
    { name: user.targetRole || 'Software Development Engineer', isPrimary: true },
    { name: 'Machine Learning Engineer', isPrimary: false },
    { name: 'Full Stack Systems Architect', isPrimary: false },
    { name: 'Cloud Infrastructure Engineer', isPrimary: false },
    { name: 'Data Scientist & Analytics Lead', isPrimary: false },
  ];

  const targetRolePlanets: TargetRolePlanetModel[] = targetRolesList.map((tr, idx) => {
    const matchObj = companies.find((c) => c.roleName.toLowerCase().includes(tr.name.toLowerCase()));
    const matchScore = matchObj ? matchObj.overallMatchScore : (85 + (4 - idx) * 3);
    const orbitRadius = 32.0 + idx * 4.5;
    const initialAngle = (idx / targetRolesList.length) * Math.PI * 2 + 0.8;

    return {
      id: `role_${idx}`,
      roleName: tr.name,
      isPrimary: tr.isPrimary,
      companyName: matchObj ? matchObj.companyName : undefined,
      matchScore,
      colorHex: tr.isPrimary ? 0x38bdf8 : 0x818cf8,
      orbitRadius,
      orbitSpeed: 0.003 - idx * 0.0004,
      initialAngle,
      hasOrbitBeacon: tr.isPrimary,
    };
  });

  // 5. Roadmap Orbit Checkpoints
  const defaultRoadmap: RoadmapNode[] = roadmapNodes.length > 0 ? roadmapNodes : [
    { id: 'rn_1', phase: 1, phaseTitle: 'Phase 1: Foundational Core', title: 'Data Structures & Algorithms Mastery', description: '', estimatedHours: 40, skillsAcquired: ['Python', 'SQL'], status: 'completed', resourcesCount: 3 },
    { id: 'rn_2', phase: 2, phaseTitle: 'Phase 2: Microservices & APIs', title: 'Node.js & System Design Architecture', description: '', estimatedHours: 35, skillsAcquired: ['Node.js', 'System Design'], status: 'completed', resourcesCount: 4 },
    { id: 'rn_3', phase: 3, phaseTitle: 'Phase 3: Cloud & Containerization', title: 'Docker, Kubernetes & Helm Pipelines', description: '', estimatedHours: 30, skillsAcquired: ['Docker', 'Kubernetes'], status: 'in_progress', resourcesCount: 5 },
    { id: 'rn_4', phase: 4, phaseTitle: 'Phase 4: Frontier AI & LLMs', title: 'PyTorch Model Fine-Tuning & Vector DBs', description: '', estimatedHours: 45, skillsAcquired: ['Machine Learning', 'Python'], status: 'upcoming', resourcesCount: 2 },
  ];

  const roadmapCheckpoints: RoadmapCheckpointModel[] = defaultRoadmap.map((rm, idx) => {
    const angle = (idx / defaultRoadmap.length) * Math.PI * 2 + 0.3;
    let colorHex = 0x64748b; // Slate upcoming
    if (rm.status === 'completed') {
      colorHex = 0x10b981; // Emerald
    } else if (rm.status === 'in_progress') {
      colorHex = 0x38bdf8; // Sky blue
    }

    return {
      id: rm.id,
      title: rm.title,
      phaseTitle: rm.phaseTitle,
      status: rm.status,
      skillsAcquired: rm.skillsAcquired,
      orbitRadius: 28.5, // Checkpoint Ring orbit
      angle,
      colorHex,
    };
  });

  return {
    sun,
    skillsPlanets,
    asteroidBelt,
    targetRolePlanets,
    roadmapCheckpoints,
  };
}
