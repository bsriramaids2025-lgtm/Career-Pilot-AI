export interface UserProfileEntity {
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
  expectedSalary: string;
  bio: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface SkillEntity {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'ml_ai' | 'cloud_devops' | 'soft_skills';
  level: number;
  requiredForTargetRole: number;
  isCore: boolean;
}

export interface ProjectEntity {
  id: string;
  name: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  progress: number;
  teamMembers: { name: string; role: string; avatar: string }[];
  budget: string;
  timelineDeadline: string;
  createdAt: string;
}

export interface ResumeAnalysisEntity {
  id: string;
  timestamp: string;
  atsScore: number;
  overallQuality: string;
  wordCount: number;
  impactVerbCount: number;
  quantifiedAchievementsScore: number;
  strengths: string[];
  improvements: string[];
  missingKeywords: string[];
  suggestedBulletPoints: string[];
}

export interface AuditLogEntity {
  id: string;
  action: string;
  category: string;
  actor: string;
  timestamp: string;
  details: string;
}

export interface DatabaseSchema {
  users: UserProfileEntity[];
  skills: SkillEntity[];
  projects: ProjectEntity[];
  resumeAnalyses: ResumeAnalysisEntity[];
  auditLogs: AuditLogEntity[];
}
