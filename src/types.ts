export type PageType =
  | 'login'
  | 'signup'
  | 'landing'
  | 'dashboard'
  | 'resume-analyzer'
  | 'skill-intelligence'
  | 'career-prediction'
  | 'what-if-sim'
  | 'company-match'
  | 'interview-prep'
  | 'idea-lab'
  | 'skill-gap'
  | 'projects'
  | 'assistant'
  | 'profile'
  | 'settings';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
  university?: string;
  degree?: string;
  graduationYear?: string;
  avatar?: string;
  token?: string;
  skills?: string[];
  careerInterests?: string[];
}

export type SkillCategory =
  | 'Programming'
  | 'Data Science'
  | 'Machine Learning'
  | 'Tools'
  | 'Cloud'
  | 'Soft Skills';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number; // 1-100
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  source?: 'Extracted' | 'Self-Reported' | 'Inferred';
}

export interface ScoreBreakdown {
  formatting: number; // 0-100
  keywords: number;
  impact: number;
  completeness: number;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  gpa?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  techStack: string[];
  description: string;
  link?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}

export interface ResumeData {
  fileName?: string;
  uploadedAt?: string;
  summary: string;
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  experience: ExperienceItem[];
  extractedKeywords: string[];
  resumeScore: number; // 0-100
  scoreBreakdown: ScoreBreakdown;
}

export interface FeatureImportance {
  feature: string;
  weight: number; // e.g. +28%
  description: string;
  type: 'positive' | 'gap' | 'neutral';
}

export interface CareerPrediction {
  id: string;
  title: string;
  matchPercentage: number; // 0-100
  description: string;
  avgSalary: string;
  demandGrowth: string;
  featureImportance: FeatureImportance[];
  matchingSkills: string[];
  missingSkills: string[];
  whyThisCareer: string;
  suitableRoles: string[];
}

export interface SkillGap {
  id: string;
  currentSkill?: string;
  requiredSkill: string;
  gapDescription: string;
  priority: 'High' | 'Medium' | 'Low';
  recommendedAction: string;
  targetCareer: string;
}

export interface RoadmapStage {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  skillsToMaster: string[];
  status: 'completed' | 'in_progress' | 'upcoming';
  estimatedTime: string;
  resourcesCount: number;
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  keySkillsLearned: string[];
  targetRole: string;
  rationale: string;
  steps: string[];
}

export type AppActionType =
  | 'ADD_SKILL'
  | 'UPDATE_SKILL'
  | 'REMOVE_SKILL'
  | 'SET_TARGET_ROLE'
  | 'UPDATE_ATS_SCORE'
  | 'UPDATE_PROFILE'
  | 'UPDATE_ROADMAP_STAGE'
  | 'ADD_PROJECT'
  | 'NAVIGATE';

export interface AppAction {
  type: AppActionType;
  payload: any;
  appliedLabel: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedPrompts?: string[];
  actions?: AppAction[];
  isApplied?: boolean;
  undoState?: any;
}

export interface UserProfile {
  name: string;
  email: string;
  targetRole: string;
  university: string;
  degree: string;
  graduationYear: string;
  experienceLevel: string;
  githubUrl: string;
  linkedinUrl: string;
}

export type ThemeMode = 'dark' | 'bright';

export interface PerspectiveIdea {
  id: string;
  title: string;
  perspectiveNote: string;
  category: 'Algorithm' | 'Role Model' | 'Evaluation Vector' | 'Feature Innovation';
  targetRole: string;
  customWeights?: {
    roleMatch: number;
    dsa: number;
    cgpa: number;
    projects: number;
    internships: number;
  };
  customSkills?: string[];
  createdAt: string;
  isDeployed?: boolean;
}

export interface AppSettings {
  minConfidenceThreshold: number; // 0-100
  aiModel: string;
  enable3dAnimation: boolean;
  autoExtractSkills: boolean;
  notifications: boolean;
  themeMode?: ThemeMode;
}

export interface WhatIfScenario {
  targetRole: string;
  simulatedCgpa: number;
  simulatedProjectsCount: number;
  simulatedDsaSolved: number;
  selectedCerts: string[];
  addedSkills: string[];
  baseProbability: number;
  simulatedProbability: number;
  delta: number;
  shapDeltas: {
    feature: string;
    deltaPercent: number;
    description: string;
  }[];
}

export interface CompanyMatchItem {
  id: string;
  name: string;
  tier: 'Tier-1 Big Tech' | 'High-Growth Unicorn' | 'Enterprise SaaS' | 'FinTech / High Frequency';
  logoUrl?: string;
  matchScore: number;
  hiringStatus: 'Aggressive' | 'Selective' | 'Hiring Freeze';
  minAtsScore: number;
  rolesAvailable: string[];
  matchingTech: string[];
  criticalGaps: string[];
  avgCompensation: string;
  interviewStages: string[];
}

export interface InterviewQuestionItem {
  id: string;
  role: string;
  category: 'Technical' | 'System Design' | 'Behavioral (STAR)' | 'Coding / Algorithm';
  difficulty: 'Junior' | 'Mid' | 'Senior';
  question: string;
  targetSkillGap?: string;
  keyConceptsExpected: string[];
  exemplaryAnswerSnippet: string;
}

export interface InterviewEvaluation {
  score: number; // 0-100
  technicalAccuracy: number; // 0-100
  starCompleteness: number; // 0-100
  clarityAndPace: number; // 0-100
  strengths: string[];
  improvementAreas: string[];
  recommendedFollowUp: string;
}

export interface ResumeBulletImprovement {
  originalBullet: string;
  improvedBullet: string;
  metricAdded: string;
  impactScoreBefore: number;
  impactScoreAfter: number;
  rationale: string;
}

