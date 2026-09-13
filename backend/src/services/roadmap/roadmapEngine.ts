/**
 * CareerPilot AI - Personalized Career Roadmap Engine (Phase 7)
 */

import { SkillGapAnalysisItem, SkillGapAnalysisResult, skillGapEngine, CandidateProfileInput } from '../skillGap/skillGapEngine';
import { ROLE_KNOWLEDGE_BASE, RoleDefinition } from '../roleIntelligence/roleKnowledgeBase';

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  skill: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  estimatedHours: number;
  prerequisites: string[];
  learningObjective: string;
  projectTask: string;
  completionCriteria: string;
  status: 'pending' | 'in_progress' | 'completed';
  phaseNumber: number;
  phaseTitle: string;
}

export interface RoadmapPhase {
  phaseNumber: number;
  phaseTitle: string;
  description: string;
  items: RoadmapItem[];
}

export interface RoadmapSequenceStep {
  stepNumber: number;
  title: string;
  category: 'Foundation' | 'Database' | 'Core CS' | 'Domain Specialization' | 'Real Projects' | 'Industry Internship' | 'Placement Ready';
  description: string;
  iconName: string;
  estimatedWeeks: number;
  status: 'completed' | 'in_progress' | 'pending';
  curatedResources: { title: string; url: string; type: 'Course' | 'Documentation' | 'Practice' | 'Project' }[];
  keyMilestones: string[];
}

export interface PersonalizedRoadmapResult {
  targetRole: {
    id: string;
    roleName: string;
    category: string;
  };
  candidateReadiness: number;
  totalEstimatedHours: number;
  completedItemsCount: number;
  totalItemsCount: number;
  sequenceFlow: RoadmapSequenceStep[];
  phases: RoadmapPhase[];
  interviewPrepModule: {
    title: string;
    keyFocusAreas: string[];
    sampleQuestions: string[];
  };
}

// Prerequisite Knowledge Mapping (Skill -> Skill Prerequisites)
const SKILL_PREREQUISITES: Record<string, string[]> = {
  scikit_learn: ['python'],
  pytorch: ['python', 'scikit_learn'],
  tensorflow: ['python'],
  xgboost: ['python', 'scikit_learn'],
  rag: ['python', 'llm'],
  transformers: ['python', 'pytorch'],
  fastapi: ['python'],
  pandas: ['python'],
  numpy: ['python'],
  react: ['javascript'],
  nextjs: ['javascript', 'react', 'typescript'],
  express: ['nodejs', 'javascript'],
  tailwindcss: ['css'],
  kubernetes: ['docker'],
};

export class RoadmapEngine {
  /**
   * Helper alias method accepting raw input objects or candidate profile
   */
  public generateRoadmap(input: any): PersonalizedRoadmapResult {
    let candidateProfile: CandidateProfileInput = { skills: [] };
    let targetRole = 'fullstack_developer';

    if (input) {
      if (input.targetRole) targetRole = input.targetRole;
      if (Array.isArray(input.skills)) {
        candidateProfile.skills = input.skills.map((s: any) => typeof s === 'string' ? { name: s, level: 5 } : s);
      } else if (Array.isArray(input.gaps)) {
        candidateProfile.skills = input.gaps.map((g: any) => ({ name: typeof g === 'string' ? g : g.name || g.skillName, level: 2 }));
      }
    }

    return this.generatePersonalizedRoadmap(candidateProfile, targetRole);
  }

  /**
   * Generates a personalized career roadmap derived strictly from candidate skill gaps & target role.
   */
  public generatePersonalizedRoadmap(
    candidateProfile: CandidateProfileInput,
    targetRoleIdInput: string,
    completedItemIds: string[] = []
  ): PersonalizedRoadmapResult {
    // 1. Analyze actual skill gaps using Phase 6 Skill Gap Engine
    const gapAnalysis: SkillGapAnalysisResult = skillGapEngine.analyzeSkillGaps(
      candidateProfile,
      targetRoleIdInput
    );

    const completedSet = new Set(completedItemIds);
    const activeGaps = gapAnalysis.skillGaps.filter((g) => g.gap > 0);

    // 2. Resolve Prerequisites & Build Ordered Execution Queue
    const orderedGaps = this.sortGapsByPrerequisitesAndPriority(activeGaps);

    // 3. Group Gaps into Structured Personalized Phases
    const phasesMap: Record<number, { title: string; desc: string; items: RoadmapItem[] }> = {
      1: {
        title: 'Phase 1: Foundational Prerequisites & Critical Essentials',
        desc: 'Bridge core missing language and framework dependencies first before advancing.',
        items: [],
      },
      2: {
        title: 'Phase 2: Core Domain Architecture & Technical Depth',
        desc: 'Master key architectural requirements and essential role methodologies.',
        items: [],
      },
      3: {
        title: 'Phase 3: Advanced Specialization & Framework Mastery',
        desc: 'Elevate capability with high-level optimization, deep frameworks, and specialized tooling.',
        items: [],
      },
      4: {
        title: 'Phase 4: Production Infrastructure & Industry Deployment',
        desc: 'Implement containerization, CI/CD, databases, and production microservice patterns.',
        items: [],
      },
      5: {
        title: 'Phase 5: Capstone Real-World Portfolio Project',
        desc: 'Construct a production-ready end-to-end milestone demonstrating full role mastery.',
        items: [],
      },
      6: {
        title: 'Phase 6: Targeted Technical & Architectural Interview Prep',
        desc: 'Practice role-specific system design, live coding problems, and behavioral mock scenarios.',
        items: [],
      },
    };

    let itemCounter = 1;

    for (const gap of orderedGaps) {
      const itemId = `rm_task_${gap.canonical}`;
      const isCompleted = completedSet.has(itemId);

      // Determine appropriate Phase Number
      let phaseNum = 2; // Default core
      const prereqs = SKILL_PREREQUISITES[gap.canonical] || [];
      const isFoundationLanguage = ['python', 'javascript', 'sql', 'html'].includes(gap.canonical);
      const isDevOpsOrCloud = ['docker', 'kubernetes', 'aws'].includes(gap.canonical);

      const hasMissingPrereqs = prereqs.some((p) => activeGaps.some((g) => g.canonical === p));

      if (isFoundationLanguage || (gap.priority === 'Critical' && !hasMissingPrereqs)) {
        phaseNum = 1;
      } else if (hasMissingPrereqs || prereqs.length > 0) {
        phaseNum = 3;
      } else if (isDevOpsOrCloud) {
        phaseNum = 4;
      } else {
        phaseNum = 2;
      }

      // Calculate realistic estimated learning hours based on gap delta
      const estimatedHours = Math.max(6, Math.round(gap.gap * 3.5 * gap.importance));

      const roadmapItem: RoadmapItem = {
        id: itemId,
        title: `Master ${gap.skillName} Proficiency (Level ${gap.currentLevel} → ${gap.requiredLevel})`,
        description: gap.explanation,
        skill: gap.skillName,
        priority: gap.priority === 'Mastered' ? 'Low' : gap.priority,
        estimatedHours,
        prerequisites: prereqs,
        learningObjective: `Achieve Level ${gap.requiredLevel}/10 mastery in ${gap.skillName} aligned with ${gap.category} requirements.`,
        projectTask: `Build practical module incorporating ${gap.skillName}: ${gap.recommendedAction}`,
        completionCriteria: `Demonstrate clean production code implementation utilizing ${gap.skillName} in a verified GitHub project repository.`,
        status: isCompleted ? 'completed' : itemCounter === 1 ? 'in_progress' : 'pending',
        phaseNumber: phaseNum,
        phaseTitle: phasesMap[phaseNum].title,
      };

      phasesMap[phaseNum].items.push(roadmapItem);
      itemCounter++;
    }

    // Phase 5: Capstone Portfolio Project Item
    const roleDef = ROLE_KNOWLEDGE_BASE[gapAnalysis.targetRole.id] || ROLE_KNOWLEDGE_BASE['fullstack_developer'];
    const capstoneItemId = `rm_task_capstone_${roleDef.id}`;
    const isCapstoneCompleted = completedSet.has(capstoneItemId);

    phasesMap[5].items.push({
      id: capstoneItemId,
      title: `${roleDef.roleName} Capstone Industry Application`,
      description: `Synthesize ${roleDef.requiredSkills.map((s) => s.displayName).join(', ')} into a complete, deployed showcase.`,
      skill: 'Full System Architecture',
      priority: 'High',
      estimatedHours: 24,
      prerequisites: roleDef.requiredSkills.map((s) => s.canonical),
      learningObjective: `Architect, build, test, and deploy a full-scale ${roleDef.roleName} system.`,
      projectTask: `Execute end-to-end capstone project: ${roleDef.keyResponsibilities[0]}.`,
      completionCriteria: `Deployed live application URL with full GitHub documentation and automated testing suite.`,
      status: isCapstoneCompleted ? 'completed' : 'pending',
      phaseNumber: 5,
      phaseTitle: phasesMap[5].title,
    });

    // Phase 6: Interview Prep Item
    const interviewItemId = `rm_task_interview_${roleDef.id}`;
    const isInterviewCompleted = completedSet.has(interviewItemId);

    phasesMap[6].items.push({
      id: interviewItemId,
      title: `${roleDef.roleName} Technical Interview & System Design Prep`,
      description: `Complete mock technical coding assessments and system architecture drills for ${roleDef.roleName}.`,
      skill: 'Technical Communication & System Design',
      priority: 'High',
      estimatedHours: 12,
      prerequisites: [],
      learningObjective: `Master live coding, algorithm optimization, and architectural tradeoff defense.`,
      projectTask: `Pass 3 AI-simulated mock technical interviews with score >= 85/100.`,
      completionCriteria: `Verified completion of mock interview session with feedback review.`,
      status: isInterviewCompleted ? 'completed' : 'pending',
      phaseNumber: 6,
      phaseTitle: phasesMap[6].title,
    });

    // Assemble final output phases array (filtering out empty phases)
    const phases: RoadmapPhase[] = [];
    let totalEstimatedHours = 0;
    let totalItemsCount = 0;
    let completedItemsCount = 0;

    for (const [pNumStr, pData] of Object.entries(phasesMap)) {
      const pNum = Number(pNumStr);
      if (pData.items.length > 0) {
        phases.push({
          phaseNumber: pNum,
          phaseTitle: pData.title,
          description: pData.desc,
          items: pData.items,
        });

        for (const item of pData.items) {
          totalEstimatedHours += item.estimatedHours;
          totalItemsCount++;
          if (item.status === 'completed') {
            completedItemsCount++;
          }
        }
      }
    }

    // Interview Prep Specific Module details
    const interviewPrepModule = {
      title: `${roleDef.roleName} Interview Focus Areas`,
      keyFocusAreas: roleDef.keyResponsibilities,
      sampleQuestions: [
        `Explain how you would architect a scalable service using ${roleDef.requiredSkills[0]?.displayName || 'core stack'}.`,
        `How do you measure and optimize model/API performance in production?`,
        `Walk through a complex technical tradeoff you made in your recent projects.`,
      ],
    };

    // Construct Phase 11 Standard Visual Sequence Flow
    const sequenceFlow = this.generateSequenceFlow(roleDef.id, gapAnalysis.readinessPercentage, completedItemsCount);

    return {
      targetRole: {
        id: roleDef.id,
        roleName: roleDef.roleName,
        category: roleDef.category,
      },
      candidateReadiness: gapAnalysis.readinessPercentage,
      totalEstimatedHours,
      completedItemsCount,
      totalItemsCount,
      sequenceFlow,
      phases,
      interviewPrepModule,
    };
  }

  /**
   * Generates the Phase 11 visual sequential pipeline:
   * Language → SQL → Data Structures → Domain Specialization → Projects → Internship → Placement Ready
   */
  private generateSequenceFlow(roleId: string, readiness: number, completedCount: number): RoadmapSequenceStep[] {
    const isMLorDS = ['ml_engineer', 'data_scientist', 'ai_engineer', 'data_analyst'].includes(roleId);
    const langName = isMLorDS ? 'Python' : 'JavaScript & TypeScript';
    const domainName = isMLorDS
      ? 'Machine Learning & AI Models'
      : roleId === 'backend_engineer'
      ? 'Backend Architecture & APIs'
      : 'Full Stack React & Node.js';

    // Derive statuses based on readiness tier
    const step1Status: 'completed' | 'in_progress' | 'pending' = readiness >= 30 ? 'completed' : 'in_progress';
    const step2Status: 'completed' | 'in_progress' | 'pending' = readiness >= 45 ? 'completed' : readiness >= 25 ? 'in_progress' : 'pending';
    const step3Status: 'completed' | 'in_progress' | 'pending' = readiness >= 60 ? 'completed' : readiness >= 40 ? 'in_progress' : 'pending';
    const step4Status: 'completed' | 'in_progress' | 'pending' = readiness >= 75 ? 'completed' : readiness >= 55 ? 'in_progress' : 'pending';
    const step5Status: 'completed' | 'in_progress' | 'pending' = readiness >= 85 ? 'completed' : readiness >= 70 ? 'in_progress' : 'pending';
    const step6Status: 'completed' | 'in_progress' | 'pending' = readiness >= 92 ? 'completed' : readiness >= 80 ? 'in_progress' : 'pending';
    const step7Status: 'completed' | 'in_progress' | 'pending' = readiness >= 95 ? 'completed' : 'pending';

    return [
      {
        stepNumber: 1,
        title: langName,
        category: 'Foundation',
        description: `Master core ${langName} syntax, object-oriented programming, data structures, and standard libraries.`,
        iconName: 'Code',
        estimatedWeeks: 2,
        status: step1Status,
        curatedResources: [
          { title: `${langName} Official Documentation & Guides`, url: 'https://docs.python.org/3/', type: 'Documentation' },
          { title: 'Interactive Syntax & Problem Sets', url: 'https://leetcode.com', type: 'Practice' },
        ],
        keyMilestones: [`Write modular clean ${langName} scripts`, 'Master OOP, exceptions, and file/API operations'],
      },
      {
        stepNumber: 2,
        title: 'SQL & Database Design',
        category: 'Database',
        description: 'Design relational schemas, write complex JOIN queries, index tables, and manage ACID transactions.',
        iconName: 'Database',
        estimatedWeeks: 2,
        status: step2Status,
        curatedResources: [
          { title: 'SQL Zoo & Interactive Exercises', url: 'https://sqlzoo.net', type: 'Practice' },
          { title: 'PostgreSQL Deep Dive & Indexing', url: 'https://www.postgresql.org/docs/', type: 'Documentation' },
        ],
        keyMilestones: ['Construct 3-tier database schema with constraints', 'Optimize slow queries using EXPLAIN ANALYZE'],
      },
      {
        stepNumber: 3,
        title: 'Data Structures & Algorithms',
        category: 'Core CS',
        description: 'Master arrays, trees, graphs, dynamic programming, sorting algorithms, and space-time complexity analysis.',
        iconName: 'Network',
        estimatedWeeks: 3,
        status: step3Status,
        curatedResources: [
          { title: 'NeetCode 150 Core DSA Roadmap', url: 'https://neetcode.io', type: 'Practice' },
          { title: 'Algorithms Specialization (Coursera)', url: 'https://www.coursera.org', type: 'Course' },
        ],
        keyMilestones: ['Solve 75+ curated DSA problems across patterns', 'Master graph traversal (BFS/DFS) and Dynamic Programming'],
      },
      {
        stepNumber: 4,
        title: domainName,
        category: 'Domain Specialization',
        description: isMLorDS
          ? 'Scikit-Learn, PyTorch model training, feature engineering, evaluation metrics, and RAG architectures.'
          : 'RESTful API design, state management, ORMs, authentication, and microservice middleware.',
        iconName: 'Cpu',
        estimatedWeeks: 4,
        status: step4Status,
        curatedResources: [
          { title: `${domainName} Production Guide`, url: 'https://fast.ai', type: 'Course' },
          { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'Documentation' },
        ],
        keyMilestones: ['Build end-to-end domain pipeline', 'Benchmark performance and error handling'],
      },
      {
        stepNumber: 5,
        title: 'Industry Capstone Projects',
        category: 'Real Projects',
        description: 'Architect, build, and deploy full-stack or ML production applications with CI/CD, testing, and live URLs.',
        iconName: 'FolderGit2',
        estimatedWeeks: 3,
        status: step5Status,
        curatedResources: [
          { title: 'GitHub Open Source Portfolio Builder', url: 'https://github.com', type: 'Project' },
          { title: 'Vercel / Cloud Run Deployment Guide', url: 'https://cloud.google.com/run', type: 'Documentation' },
        ],
        keyMilestones: ['Deploy 2 showcase projects to production', 'Write comprehensive README with architectural diagrams'],
      },
      {
        stepNumber: 6,
        title: 'Industry Internship Experience',
        category: 'Industry Internship',
        description: 'Gain real-world experience through internships, open-source contributions, or client project delivery.',
        iconName: 'Briefcase',
        estimatedWeeks: 4,
        status: step6Status,
        curatedResources: [
          { title: 'Google Summer of Code & Open Source', url: 'https://summerofcode.withgoogle.com', type: 'Project' },
          { title: 'Tech Interview & System Design Drills', url: 'https://interviewing.io', type: 'Practice' },
        ],
        keyMilestones: ['Ship feature code in team environment', 'Conduct code reviews and sprint retrospectives'],
      },
      {
        stepNumber: 7,
        title: 'Placement Ready Certification',
        category: 'Placement Ready',
        description: 'Verify 85%+ readiness score, polish ATS resume, complete 3 mock interviews, and apply for target tier jobs.',
        iconName: 'CheckCircle2',
        estimatedWeeks: 1,
        status: step7Status,
        curatedResources: [
          { title: 'Mock Interview Simulator & Rating', url: 'https://leetcode.com/interview/', type: 'Practice' },
          { title: 'Target Employer Application Tracker', url: 'https://careerpilot.ai', type: 'Course' },
        ],
        keyMilestones: ['Pass mock technical round with >=85% score', 'Receive Placement Ready Verified Badge'],
      },
    ];
  }

  /**
   * Topological sorting of gaps ensuring prerequisites appear before dependent advanced topics.
   */
  private sortGapsByPrerequisitesAndPriority(gaps: SkillGapAnalysisItem[]): SkillGapAnalysisItem[] {
    const gapMap = new Map<string, SkillGapAnalysisItem>();
    for (const g of gaps) {
      gapMap.set(g.canonical, g);
    }

    const visited = new Set<string>();
    const ordered: SkillGapAnalysisItem[] = [];

    const visit = (canonical: string) => {
      if (visited.has(canonical)) return;
      visited.add(canonical);

      const prereqs = SKILL_PREREQUISITES[canonical] || [];
      for (const pre of prereqs) {
        if (gapMap.has(pre) && !visited.has(pre)) {
          visit(pre);
        }
      }

      const currentGap = gapMap.get(canonical);
      if (currentGap) {
        ordered.push(currentGap);
      }
    };

    // Sort initial gaps by priority score descending
    const sortedInitial = [...gaps].sort((a, b) => b.priorityScore - a.priorityScore);

    for (const gap of sortedInitial) {
      visit(gap.canonical);
    }

    return ordered;
  }
}

export const roadmapEngine = new RoadmapEngine();
