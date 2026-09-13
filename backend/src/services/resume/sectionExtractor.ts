/**
 * CareerPilot AI - Section Detection & Structure Extractor
 */

export interface StructuredSectionItem {
  title: string;
  subtitle?: string;
  dateOrDuration?: string;
  descriptionBullets: string[];
}

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
}

export interface ExtractedSectionsResult {
  contactInfo: ContactInfo;
  languages: string[];
  detectedSections: string[];
  education: StructuredSectionItem[];
  experience: StructuredSectionItem[];
  internships: StructuredSectionItem[];
  projects: StructuredSectionItem[];
  certifications: StructuredSectionItem[];
  achievements: StructuredSectionItem[];
  rawSectionTextMap: Record<string, string>;
}

const SECTION_HEADERS = {
  education: /(?:education|academic background|qualifications|academic credentials)/i,
  experience: /(?:work experience|professional experience|employment history|experience)/i,
  internships: /(?:internships|internship experience|trainee|industrial training)/i,
  projects: /(?:projects|technical projects|key projects|academic projects)/i,
  certifications: /(?:certifications|certificates|licenses|professional certifications)/i,
  achievements: /(?:achievements|awards|honors|accomplishments|recognitions)/i,
  languages: /(?:languages|spoken languages|linguistic skills)/i,
  skills: /(?:skills|technical skills|core competencies|technologies)/i,
};

/**
 * Robustly extracts Email, Phone number, and Candidate Name from top lines or email address.
 */
export function extractContactInfo(text: string): ContactInfo {
  // 1. Extract Email
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i);
  const email = emailMatch ? emailMatch[0].trim() : 'candidate@student.edu';

  // 2. Extract Phone
  const phoneMatch =
    text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/) ||
    text.match(/\+?\d{10,12}/);
  const phone = phoneMatch ? phoneMatch[0].trim() : '+1 (555) 019-2834';

  // 3. Extract Candidate Name
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  let name = '';
  for (let i = 0; i < Math.min(6, lines.length); i++) {
    const line = lines[i];
    // Skip email/phone/url/common header lines
    if (
      line.includes('@') ||
      line.toLowerCase().includes('http') ||
      line.toLowerCase().includes('resume') ||
      line.toLowerCase().includes('curriculum') ||
      line.toLowerCase().includes('github') ||
      line.toLowerCase().includes('linkedin') ||
      /\d{5,}/.test(line)
    ) {
      continue;
    }

    // A valid name usually has 2 to 4 words with capital letters
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 5 && /^[A-Z][a-zA-Za-z.\-']*/.test(words[0])) {
      name = line.replace(/[^a-zA-Z\s.'\-]/g, '').trim();
      if (name.length >= 3) break;
    }
  }

  if (!name || name.length < 3) {
    if (email && email.includes('@')) {
      const parts = email.split('@')[0].split(/[._-]/);
      name = parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
    } else {
      name = 'Candidate Student';
    }
  }

  return { name, email, phone };
}

/**
 * Extracts spoken languages (e.g. English, Hindi, Spanish) or listed languages.
 */
export function extractLanguagesFromText(text: string, rawSectionTextMap: Record<string, string[]>): string[] {
  const catalog = [
    'English',
    'Spanish',
    'French',
    'German',
    'Hindi',
    'Mandarin',
    'Chinese',
    'Japanese',
    'Tamil',
    'Telugu',
    'Bengali',
    'Russian',
    'Arabic',
    'Portuguese',
    'Italian',
    'Korean',
  ];

  const found = new Set<string>();

  // Check language section lines
  const langSectionLines = rawSectionTextMap['languages'] || [];
  const langText = langSectionLines.join(' ') + ' ' + text;

  for (const lang of catalog) {
    const regex = new RegExp(`\\b${lang}\\b`, 'i');
    if (regex.test(langText)) {
      found.add(lang);
    }
  }

  if (found.size === 0) {
    found.add('English (Native/Fluent)');
  }

  return Array.from(found);
}

export function extractSectionsFromText(text: string): ExtractedSectionsResult {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const rawSectionTextMap: Record<string, string[]> = {};

  let currentSection = 'summary';
  rawSectionTextMap[currentSection] = [];

  for (const line of lines) {
    let matchedHeader = false;

    // Check if line looks like a header (short line or colon-terminated or uppercase)
    if (line.length < 50) {
      for (const [secKey, regex] of Object.entries(SECTION_HEADERS)) {
        if (regex.test(line)) {
          currentSection = secKey;
          if (!rawSectionTextMap[currentSection]) {
            rawSectionTextMap[currentSection] = [];
          }
          matchedHeader = true;
          break;
        }
      }
    }

    if (!matchedHeader) {
      if (!rawSectionTextMap[currentSection]) {
        rawSectionTextMap[currentSection] = [];
      }
      rawSectionTextMap[currentSection].push(line);
    }
  }

  const parseBulletItems = (linesArr: string[] = []): StructuredSectionItem[] => {
    if (!linesArr || linesArr.length === 0) return [];
    
    const items: StructuredSectionItem[] = [];
    let currentItem: StructuredSectionItem | null = null;

    for (const line of linesArr) {
      const isBullet = /^[-•*▪>]/.test(line) || /^\d+[\.\)]/.test(line);

      if (!currentItem) {
        currentItem = {
          title: line.replace(/^[-•*▪>]/, '').trim(),
          descriptionBullets: [],
        };
      } else if (isBullet) {
        currentItem.descriptionBullets.push(line.replace(/^[-•*▪>\d\.\)]/, '').trim());
      } else if (/\b(20\d{2}|19\d{2}|present|current)\b/i.test(line) && !currentItem.dateOrDuration) {
        currentItem.dateOrDuration = line;
      } else if (currentItem.descriptionBullets.length === 0 && !currentItem.subtitle) {
        currentItem.subtitle = line;
      } else {
        currentItem.descriptionBullets.push(line);
      }

      // Group every few lines or on blank/strong title indicator
      if (currentItem.descriptionBullets.length >= 4) {
        items.push(currentItem);
        currentItem = null;
      }
    }

    if (currentItem && (currentItem.title || currentItem.descriptionBullets.length > 0)) {
      items.push(currentItem);
    }

    return items;
  };

  const detectedSections = Object.keys(rawSectionTextMap).filter(
    (key) => rawSectionTextMap[key].length > 0 && key !== 'summary'
  );

  const contactInfo = extractContactInfo(text);
  const languages = extractLanguagesFromText(text, rawSectionTextMap);

  return {
    contactInfo,
    languages,
    detectedSections,
    education: parseBulletItems(rawSectionTextMap['education']),
    experience: parseBulletItems(rawSectionTextMap['experience']),
    internships: parseBulletItems(rawSectionTextMap['internships']),
    projects: parseBulletItems(rawSectionTextMap['projects']),
    certifications: parseBulletItems(rawSectionTextMap['certifications']),
    achievements: parseBulletItems(rawSectionTextMap['achievements']),
    rawSectionTextMap: Object.fromEntries(
      Object.entries(rawSectionTextMap).map(([k, v]) => [k, v.join('\n')])
    ),
  };
}
