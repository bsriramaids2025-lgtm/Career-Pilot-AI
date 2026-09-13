/**
 * CareerPilot AI - Resume Intelligence Engine (Phase 4 Master Service)
 */

import { validateResumeFile, FileValidationResult } from './fileValidator';
import { extractTextFromBuffer } from './textExtractor';
import { extractSkillsFromText, ExtractedSkillsMap } from './wordBoundaryExtractor';
import { extractSectionsFromText, ExtractedSectionsResult } from './sectionExtractor';
import { evaluateResumeQuality, ResumeQualityMetrics } from './qualityEvaluator';

export interface ResumeEngineAnalysisResult {
  contactInfo: {
    name: string;
    email: string;
    phone: string;
  };
  languages: string[];
  extractedSkills: {
    languages: string[];
    frameworks: string[];
    libraries: string[];
    databases: string[];
    cloud: string[];
    ml_ai: string[];
    softSkills: string[];
    allSkills: string[];
  };
  projects: any[];
  internships: any[];
  certifications: any[];
  education: any[];
  experience: any[];
  sections: string[];
  parsedResumeJSON: {
    name: string;
    email: string;
    phone: string;
    skills: string[];
    education: any[];
    experience: any[];
    projects: any[];
    certifications: any[];
    languages: string[];
  };
  resumeQuality: ResumeQualityMetrics;
  rawTextPreview?: string;
  filename?: string;
}

export class ResumeEngine {
  /**
   * Processes a resume file buffer or plain text string and returns structured intelligence.
   */
  public async processResume(
    fileBuffer: Buffer | null | undefined,
    originalFilename: string | undefined,
    mimeType: string | undefined,
    rawTextInput?: string
  ): Promise<ResumeEngineAnalysisResult> {
    let text = rawTextInput || '';
    let safeFilename = originalFilename || 'resume.pdf';

    // 1. If buffer provided, validate file and extract text
    if (fileBuffer && fileBuffer.length > 0) {
      const validation: FileValidationResult = validateResumeFile(fileBuffer, originalFilename, mimeType);
      if (!validation.isValid) {
        throw new Error(validation.errorMessage || 'Invalid file format or size limit exceeded.');
      }
      safeFilename = validation.safeFilename!;
      text = await extractTextFromBuffer(fileBuffer, validation.fileType!);
    }

    const trimmedText = (text || '').trim();
    if (!trimmedText) {
      throw new Error('Resume content is empty. Could not extract readable text from the document.');
    }

    // 2. Extract Skills with strict Word Boundary & Alias Matching
    const skillResult: ExtractedSkillsMap = extractSkillsFromText(trimmedText);

    // 3. Extract Structured Sections, Contact Info, and Languages
    const sectionResult: ExtractedSectionsResult = extractSectionsFromText(trimmedText);

    // 4. Flatten extracted skills
    const allSkillDisplayNames = skillResult.allExtracted.map((s) => s.displayName);

    // 5. Evaluate Quality & ATS Metrics
    const qualityMetrics: ResumeQualityMetrics = evaluateResumeQuality(
      trimmedText,
      skillResult.allExtracted.length,
      allSkillDisplayNames,
      {
        educationCount: sectionResult.education?.length || 0,
        experienceCount: (sectionResult.experience?.length || 0) + (sectionResult.internships?.length || 0),
        projectsCount: sectionResult.projects?.length || 0,
        certificationsCount: sectionResult.certifications?.length || 0,
        hasContactInfo: Boolean(sectionResult.contactInfo?.email && sectionResult.contactInfo?.phone),
      }
    );

    // 6. Build Parsed Resume JSON Deliverable (Phase 5)
    const parsedResumeJSON = {
      name: sectionResult.contactInfo.name,
      email: sectionResult.contactInfo.email,
      phone: sectionResult.contactInfo.phone,
      skills: allSkillDisplayNames,
      education: sectionResult.education,
      experience: [...sectionResult.experience, ...sectionResult.internships],
      projects: sectionResult.projects,
      certifications: sectionResult.certifications,
      languages: sectionResult.languages,
    };

    // 7. Return Structured Schema conforming to Phase 4 & Phase 5 Specifications
    return {
      contactInfo: sectionResult.contactInfo,
      languages: sectionResult.languages,
      extractedSkills: {
        languages: skillResult.languages,
        frameworks: skillResult.frameworks,
        libraries: skillResult.libraries,
        databases: skillResult.databases,
        cloud: skillResult.cloud,
        ml_ai: skillResult.ml_ai,
        softSkills: skillResult.softSkills,
        allSkills: allSkillDisplayNames,
      },
      projects: sectionResult.projects,
      internships: sectionResult.internships,
      certifications: sectionResult.certifications,
      education: sectionResult.education,
      experience: sectionResult.experience,
      sections: sectionResult.detectedSections,
      parsedResumeJSON,
      resumeQuality: qualityMetrics,
      rawTextPreview: trimmedText.substring(0, 300) + (trimmedText.length > 300 ? '...' : ''),
      filename: safeFilename,
    };
  }
}

export const resumeEngine = new ResumeEngine();
