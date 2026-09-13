export type Priority = 'low' | 'medium' | 'high';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatar: string;
  degree: string;
  major: string;
  graduationYear: number;
  cgpa: number;
  university: string;
  targetRole: string;
  targetCompanyTypes: string[];
  targetCompany?: string;
  expectedSalary: string;
  bio: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface Skill {
  id: string;
  name: string;
  skillName?: string;
  category: 'frontend' | 'backend' | 'ml_ai' | 'cloud_devops' | 'database' | 'soft_skills';
  level: number; // 1 to 10
  requiredForTargetRole: number; // 1 to 10
  isCore: boolean;
  verified?: boolean;
}

export interface SkillGapItem {
  skillName: string;
  category: string;
  currentLevel: number;
  requiredLevel: number;
  gapScore: number; // 0 to 100
  priority: Priority;
  urgency?: string;
  recommendedAction: string;
  learningResources: { title: string; url: string; type: 'course' | 'doc' | 'video' }[];
}

export interface ShapFeature {
  featureName: string;
  value: string | number;
  impactScore: number; // e.g. +14.2% or -5.1%
  description: string;
  isPositive: boolean;
}

export interface FeatureExplanation {
  feature: string;
  value: number;
  contribution: string;
  contributionValue?: number;
  direction: 'Positive' | 'Negative' | 'Neutral';
  explanation: string;
}

export interface FeatureImportanceItem {
  feature: string;
  importanceScore: number;
  description: string;
}

export interface ExplainableMLData {
  explanationMethod: string;
  modelName: string;
  modelVersion: string;
  overallScore: number;
  readinessBand: string;
  features: FeatureExplanation[];
  topPositiveContributors: FeatureExplanation[];
  topImprovementAreas: FeatureExplanation[];
  featureImportanceVisualization: FeatureImportanceItem[];
  disclaimer?: string;
}

export interface MLPrediction {
  placementProbability: number; // 0 to 100%
  confidenceScore: number; // 0 to 100%
  predictedSalaryRange: { min: number; max: number; median: number };
  readinessBand: 'Low' | 'Moderate' | 'High' | 'Production Ready' | string;
  topStrengths: string[];
  keyRiskFactors: string[];
  shapFeatures: ShapFeature[];
  explanation?: ExplainableMLData;
  modelVersion: string;
  lastCalculated: string;
}

export interface RoleSpecification {
  overview: string;
  keyResponsibilities: string[];
  techStack: string[];
  interviewRounds: { roundNumber: number; title: string; focus: string; duration: string }[];
  workCultureHighlights: string[];
  engineeringBlogUrl?: string;
  applyUrl?: string;
  benefits: string[];
}

export interface EligibilityCheckResult {
  isEligible: boolean;
  status: 'ELIGIBLE' | 'CONDITIONAL' | 'INELIGIBLE';
  cgpaCheck: boolean;
  minCgpaRequired: number;
  candidateCgpa: number;
  backlogCheck: boolean;
  maxBacklogsAllowed: number;
  candidateBacklogs: number;
  gradYearCheck: boolean;
  allowedGradYears: number[];
  candidateGradYear: number;
  criticalSkillCheck: boolean;
  failureReasons: string[];
}

export interface CompanyMatch {
  id: string;
  companyName: string;
  tier?: string;
  logoUrl?: string;
  overallMatchScore: number; // 0-100%
  roleName: string;
  avgSalary: string;
  cultureFitScore: number;
  technicalMatchScore: number;
  roleMatchScore?: number;
  skillMatchScore?: number;
  matchedSkills: string[];
  missingSkills: string[];
  hiringStatus: 'Active Hiring' | 'Selective' | 'High Demand' | 'Exclusive Hiring' | 'Mass Hiring Drive' | string;
  description: string;
  recommendationTier?: 'Dream Match' | 'Target Fit' | 'Safety Choice' | 'Aspirational / Upskill Required';
  eligibility?: EligibilityCheckResult;
  roleSpec?: RoleSpecification;
}

export interface CompanyMatchReport {
  timestamp: string;
  totalCompaniesEvaluated: number;
  eligibleCount: number;
  topDreamMatchesCount: number;
  targetRole: string;
  candidateProfileSummary: {
    cgpa: number;
    backlogs: number;
    gradYear: number;
    skillsCount: number;
  };
  recommendations: CompanyMatch[];
}

export interface RoadmapTask {
  id: string;
  text: string;
  done: boolean;
}

export interface RoadmapNode {
  id: string;
  phase: number;
  phaseTitle: string;
  title: string;
  description: string;
  estimatedHours: number;
  skillsAcquired: string[];
  status: 'completed' | 'in_progress' | 'upcoming';
  resourcesCount: number;
  tasks?: RoadmapTask[];
  targetedRoles?: string[];
  weeklyPlan?: string;
  resourceLinks?: { title: string; url: string; type: 'doc' | 'video' | 'course' }[];
}

export interface ResumeAnalysis {
  atsScore: number; // 0-100
  overallScore?: number; // 0-100
  skillsScore?: number; // 0-100
  educationScore?: number; // 0-100
  experienceScore?: number; // 0-100
  projectsScore?: number; // 0-100
  completenessScore?: number; // 0-100
  overallQuality?: string; // 'Needs Work', 'Good', 'Excellent'
  wordCount?: number;
  impactVerbCount?: number;
  quantifiedAchievementsScore?: number;
  skillsExtracted?: string[];
  strengths: string[];
  improvements: string[];
  missingKeywords: string[];
  suggestedBulletPoints: string[];
}

export interface MentorMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  role: string;
  category: 'technical' | 'behavioral' | 'system_design';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  sampleAnswerHint: string;
  userAnswer?: string;
  feedback?: {
    score: number; // 0-100
    technicalAccuracy: number;
    communication: number;
    strengths: string[];
    improvements: string[];
  };
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  priority: Priority;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  progress: number; // 0 - 100%
  teamMembers: { name: string; role: string; avatar: string }[];
  budget: string;
  timelineDeadline: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  category: 'ML_INFERENCE' | 'RESUME_PARSE' | 'SKILL_UPDATE' | 'PROJECT_CREATE' | 'AUTH' | string;
  actor: string;
  timestamp: string;
  details: string;
}

export interface IntelligencePipelineRequest {
  resumeText?: string;
  targetRole?: string;
  cgpa?: number;
  projectsCount?: number;
  internshipsDone?: number;
  codingScore?: number;
  skills?: Array<{ name: string; level?: number; category?: string }>;
  certifications?: Array<{ name: string; issuer?: string }>;
}

export interface LearningResourceItem {
  id: string;
  title: string;
  category: 'YouTube' | 'Documentation' | 'Courses' | 'Practice' | 'Books';
  provider: string;
  author?: string;
  description: string;
  url: string;
  skills: string[];
  targetRoles: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
  isFree: boolean;
}

export interface IntelligencePipelineResponse {
  extractedSkills: {
    languages: string[];
    frameworks: string[];
    libraries: string[];
    databases: string[];
    cloud: string[];
    ml_ai: string[];
    softSkills: string[];
    allSkillsList: Array<{ name: string; level: number; category: string }>;
  };
  roleMatch: {
    targetRole: { id: string; roleName: string; category: string; description: string };
    resumeSimilarity: number;
    roleAlignmentScore: number;
    matchedSkills: Array<{ canonical: string; displayName: string; category: string; weight: number }>;
    missingSkills: Array<{ canonical: string; displayName: string; category: string; isCritical: boolean }>;
    scoreBreakdown: { requiredSkillMatchPct: number; preferredSkillMatchPct: number; tfidfSimilarityPct: number; calculationFormula: string };
    recommendations: string[];
  };
  placementReadiness: {
    prediction: number;
    probability: number;
    placementProbabilityPct: number;
    readiness_band: string;
    model_name: string;
    model_version: string;
  };
  careerReadinessIndex: {
    overallScore: number;
    label: string;
    componentScores: Record<string, any>;
    positiveContributors: string[];
    improvementAreas: string[];
    scoreHistory: Array<{ date: string; score: number; label: string }>;
    disclaimer: string;
  };
  skillGaps: Array<{
    skillName: string;
    canonical: string;
    currentLevel: number;
    requiredLevel: number;
    gap: number;
    priorityScore: number;
    priority: string;
    category: string;
    isMissing: boolean;
    explanation: string;
    recommendedAction: string;
  }>;
  roadmap: {
    targetRole: { id: string; roleName: string; category: string };
    candidateReadiness: number;
    totalEstimatedHours: number;
    completedItemsCount: number;
    totalItemsCount: number;
    phases: Array<{
      phaseNumber: number;
      phaseTitle: string;
      description: string;
      items: Array<{
        id: string;
        title: string;
        description: string;
        skill: string;
        priority: string;
        estimatedHours: number;
        learningObjective: string;
        projectTask: string;
        status: string;
      }>;
    }>;
    interviewPrepModule: { title: string; keyFocusAreas: string[]; sampleQuestions: string[] };
  };
  explanations: ExplainableMLData;
  modelMetadata: {
    modelVersion: string;
    pipelineLatencyMs: number;
    explanationMethod: string;
    timestamp: string;
    executionStatus: 'SUCCESS' | 'PARTIAL_FALLBACK';
  };
}
