/**
 * CareerPilot AI - Resume Quality & Granular ATS Score System (Phase 6)
 */

export interface ResumeQualityMetrics {
  overallScore: number;
  skillsScore: number;
  educationScore: number;
  experienceScore: number;
  projectsScore: number;
  atsScore: number;
  completenessScore: number;
  wordCount: number;
  impactVerbCount: number;
  quantifiedAchievementsScore: number;
  strengths: string[];
  improvements: string[];
  missingKeywords: string[];
  suggestedBulletPoints?: string[];
}

const HIGH_IMPACT_VERBS = [
  'engineered', 'architected', 'developed', 'built', 'implemented', 'optimized',
  'scaled', 'deployed', 'automated', 'spearheaded', 'designed', 'orchestrated',
  'accelerated', 'reduced', 'increased', 'led', 'integrated', 'refactored'
];

const RECOMMENDED_KEYWORDS = [
  'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes',
  'REST API', 'CI/CD', 'System Design', 'Git', 'Agile', 'Unit Testing'
];

export function evaluateResumeQuality(
  text: string,
  extractedSkillsCount: number,
  extractedKeywords: string[],
  sectionCounts?: {
    educationCount?: number;
    experienceCount?: number;
    projectsCount?: number;
    certificationsCount?: number;
    hasContactInfo?: boolean;
  }
): ResumeQualityMetrics {
  const normalizedText = text || '';
  const words = normalizedText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const lowerText = normalizedText.toLowerCase();

  // 1. Impact Verb Count
  let impactVerbCount = 0;
  for (const verb of HIGH_IMPACT_VERBS) {
    const matches = lowerText.match(new RegExp(`\\b${verb}\\b`, 'g'));
    if (matches) {
      impactVerbCount += matches.length;
    }
  }

  // 2. Quantified Achievements
  const metricMatches = normalizedText.match(/\b\d+(?:\.\d+)?%|\$\d+(?:\.\d+)?[kM]?|\b\d+x\b|\b\d+\s*(?:users|ms|seconds|requests|clients|projects|million)\b/gi) || [];
  const metricCount = metricMatches.length;
  const quantifiedAchievementsScore = Math.min(100, Math.round(metricCount * 20 + (wordCount > 150 ? 25 : 10)));

  // 3. SKILLS SCORE (0 to 100)
  // Based on skill count, technical depth, and category coverage
  let skillsScore = Math.min(100, Math.round(extractedSkillsCount * 12 + 25));
  if (extractedSkillsCount >= 8) skillsScore = Math.min(100, skillsScore + 10);

  // 4. EDUCATION SCORE (0 to 100)
  const hasDegreeMention = /(?:b\.s|b\.tech|bachelor|m\.s|m\.tech|master|phd|associate|degree|diploma)/i.test(normalizedText);
  const hasUniversityMention = /(?:university|institute|college|school|academy)/i.test(normalizedText);
  const hasGpaMention = /(?:gpa|cgpa|\b\d\.\d{1,2}\s*\/\s*\d)/i.test(normalizedText);

  let educationScore = 40;
  if (hasDegreeMention) educationScore += 30;
  if (hasUniversityMention) educationScore += 20;
  if (hasGpaMention) educationScore += 10;
  if (sectionCounts?.educationCount && sectionCounts.educationCount > 0) educationScore = Math.max(educationScore, 85);
  educationScore = Math.min(100, educationScore);

  // 5. EXPERIENCE SCORE (0 to 100)
  const hasWorkKeywords = /(?:intern|engineer|developer|analyst|architect|consultant|lead|manager|assistant)/i.test(normalizedText);
  let experienceScore = 35;
  if (hasWorkKeywords) experienceScore += 25;
  experienceScore += Math.min(25, impactVerbCount * 4);
  experienceScore += Math.min(15, metricCount * 5);
  if (sectionCounts?.experienceCount && sectionCounts.experienceCount > 0) experienceScore = Math.max(experienceScore, 80);
  experienceScore = Math.min(100, experienceScore);

  // 6. PROJECTS SCORE (0 to 100)
  const hasProjectHeader = /(?:projects|technical projects|key projects)/i.test(normalizedText);
  const hasGithubOrLink = /(?:github\.com|git|demo|http|vercel|app)/i.test(normalizedText);
  let projectsScore = 30;
  if (hasProjectHeader) projectsScore += 35;
  if (hasGithubOrLink) projectsScore += 20;
  if (extractedSkillsCount >= 5) projectsScore += 15;
  if (sectionCounts?.projectsCount && sectionCounts.projectsCount > 0) projectsScore = Math.max(projectsScore, 85);
  projectsScore = Math.min(100, projectsScore);

  // 7. ATS COMPATIBILITY SCORE (0 to 100)
  let atsScore = 50;
  if (wordCount >= 200 && wordCount <= 800) atsScore += 20;
  else if (wordCount > 800) atsScore += 10;

  atsScore += Math.min(15, extractedSkillsCount * 2);
  atsScore += Math.min(15, impactVerbCount * 2);
  atsScore += Math.min(10, metricCount * 3);
  atsScore = Math.min(98, Math.max(35, atsScore));

  // 8. RESUME COMPLETENESS SCORE (0 to 100)
  let completenessScore = 0;
  const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(normalizedText);
  const hasPhone = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(normalizedText);

  if (hasEmail && hasPhone) completenessScore += 20;
  else if (hasEmail || hasPhone) completenessScore += 10;

  if (extractedSkillsCount > 0) completenessScore += 20;
  if (hasDegreeMention || hasUniversityMention) completenessScore += 20;
  if (hasWorkKeywords || (sectionCounts?.experienceCount && sectionCounts.experienceCount > 0)) completenessScore += 20;
  if (hasProjectHeader || (sectionCounts?.projectsCount && sectionCounts.projectsCount > 0)) completenessScore += 10;
  if (/(?:certifications|certificates|languages)/i.test(normalizedText)) completenessScore += 10;
  completenessScore = Math.min(100, completenessScore);

  // 9. OVERALL COMPREHENSIVE SCORE (0 to 100)
  const overallScore = Math.min(
    100,
    Math.max(
      35,
      Math.round(
        atsScore * 0.25 +
        skillsScore * 0.20 +
        experienceScore * 0.20 +
        projectsScore * 0.15 +
        educationScore * 0.10 +
        completenessScore * 0.10
      )
    )
  );

  // 10. Strengths & Improvements
  const strengths: string[] = [];
  const improvements: string[] = [];

  if (extractedSkillsCount >= 6) {
    strengths.push(`Rich technical skills footprint extracted (${extractedSkillsCount} verified tech items).`);
  } else {
    improvements.push(`Low technical skill density detected. Add an explicit 'Technical Skills' section.`);
  }

  if (impactVerbCount >= 5) {
    strengths.push(`Strong action-oriented language with ${impactVerbCount} high-impact technical verbs.`);
  } else {
    improvements.push(`Use strong action verbs (e.g., 'Engineered', 'Architected', 'Optimized') at bullet point starts.`);
  }

  if (metricCount >= 2) {
    strengths.push(`Good data quantification with ${metricCount} measurable metric outcomes (e.g. %, speedups, user counts).`);
  } else {
    improvements.push(`Include concrete metrics and quantified results (e.g., 'Reduced API latency by 42%').`);
  }

  if (completenessScore >= 85) {
    strengths.push(`High resume completeness across Contact, Skills, Education, Experience, and Projects sections.`);
  } else {
    improvements.push(`Complete all core sections including Contact Info, Education, Experience, and Projects.`);
  }

  // Missing Keywords
  const lowerExtracted = extractedKeywords.map((k) => k.toLowerCase());
  const missingKeywords = RECOMMENDED_KEYWORDS.filter(
    (kw) => !lowerExtracted.includes(kw.toLowerCase()) && !lowerText.includes(kw.toLowerCase())
  ).slice(0, 5);

  const suggestedBulletPoints = [
    'Architected high-throughput microservices using Express, Redis, and Docker, reducing API latency by 38%.',
    'Engineered React 19 single-page applications with strict TypeScript typing, ensuring 99.8% crash-free sessions.',
    'Optimized SQL database query pipelines with indexed joins and caching, improving query speed by 2.4x.',
  ];

  return {
    overallScore,
    skillsScore,
    educationScore,
    experienceScore,
    projectsScore,
    atsScore,
    completenessScore,
    wordCount,
    impactVerbCount,
    quantifiedAchievementsScore,
    strengths,
    improvements,
    missingKeywords,
    suggestedBulletPoints,
  };
}

