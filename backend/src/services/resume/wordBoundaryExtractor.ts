/**
 * CareerPilot AI - Word Boundary & Alias Matching Skill Extractor Engine
 */

import { SKILL_CATALOG } from './skillCatalog';

export interface ExtractedSkillItem {
  canonical: string;
  displayName: string;
  matchedAlias: string;
  category: string;
}

export interface ExtractedSkillsMap {
  languages: string[];
  frameworks: string[];
  libraries: string[];
  databases: string[];
  cloud: string[];
  ml_ai: string[];
  softSkills: string[];
  allExtracted: ExtractedSkillItem[];
}

/**
 * Escapes regex special characters in alias strings (e.g. C++, C#, CI/CD, React.js)
 */
function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Creates strict boundary-aware Regex for an alias.
 * Ensures 'Java' does not match 'JavaScript', 'C' does not match 'CSS', 'JS' does not match 'JSON'.
 */
function createAliasRegex(alias: string): RegExp {
  const escaped = escapeRegExp(alias);
  
  // Special cases with trailing ++ or # like C++, C#
  if (alias.toLowerCase() === 'c++' || alias.toLowerCase() === 'cpp') {
    return new RegExp('(?:^|\\s|\\b|[,;:/])(c\\+\\+|cpp)(?=$|\\s|\\b|[,;:/])', 'i');
  }
  if (alias.toLowerCase() === 'c#') {
    return new RegExp('(?:^|\\s|\\b|[,;:/])(c#|csharp)(?=$|\\s|\\b|[,;:/])', 'i');
  }
  if (alias.toLowerCase() === 'c') {
    // Strict standalone C language match
    return new RegExp('(?:^|\\s|[,;:/])c(?=$|\\s|[,;:/]|\\b)', 'i');
  }
  if (alias.toLowerCase() === 'r') {
    // Strict standalone R language match
    return new RegExp('(?:^|\\s|[,;:/])r(?=$|\\s|[,;:/]|\\b)', 'i');
  }
  if (alias.toLowerCase() === 'js') {
    return new RegExp('\\bjs\\b', 'i');
  }
  if (alias.toLowerCase() === 'java') {
    // Ensure Java is NOT followed immediately by script
    return new RegExp('\\bjava\\b(?!script)', 'i');
  }

  // Standard boundary check
  return new RegExp(`\\b${escaped}\\b`, 'i');
}

export function extractSkillsFromText(text: string): ExtractedSkillsMap {
  const normalizedText = text || '';
  
  const extractedMap: ExtractedSkillsMap = {
    languages: [],
    frameworks: [],
    libraries: [],
    databases: [],
    cloud: [],
    ml_ai: [],
    softSkills: [],
    allExtracted: [],
  };

  const seenCanonicals = new Set<string>();

  for (const catDef of SKILL_CATALOG) {
    const categoryKey = catDef.category as keyof Omit<ExtractedSkillsMap, 'allExtracted'>;

    for (const item of catDef.items) {
      if (seenCanonicals.has(item.canonical)) continue;

      let matched = false;
      let matchedAlias = '';

      for (const alias of item.aliases) {
        const regex = createAliasRegex(alias);
        if (regex.test(normalizedText)) {
          matched = true;
          matchedAlias = alias;
          break;
        }
      }

      if (matched) {
        seenCanonicals.add(item.canonical);
        const extractedItem: ExtractedSkillItem = {
          canonical: item.canonical,
          displayName: item.displayName,
          matchedAlias,
          category: catDef.category,
        };

        extractedMap.allExtracted.push(extractedItem);

        if (Array.isArray(extractedMap[categoryKey])) {
          (extractedMap[categoryKey] as string[]).push(item.displayName);
        }
      }
    }
  }

  return extractedMap;
}
