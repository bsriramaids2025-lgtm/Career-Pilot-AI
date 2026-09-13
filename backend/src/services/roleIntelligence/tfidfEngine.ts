/**
 * CareerPilot AI - TF-IDF Vectorization & Cosine Similarity Engine
 */

const ENGLISH_STOPWORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can', 'can\'t', 'cannot',
  'could', 'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t', 'down', 'during', 'each',
  'few', 'for', 'from', 'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have', 'haven\'t', 'having', 'he', 'he\'d',
  'he\'ll', 'he\'s', 'her', 'here', 'here\'s', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s', 'i',
  'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself', 'let\'s',
  'me', 'more', 'most', 'mustn\'t', 'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or',
  'other', 'ought', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'shan\'t', 'she', 'she\'d', 'she\'ll',
  'she\'s', 'should', 'shouldn\'t', 'so', 'some', 'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs',
  'them', 'themselves', 'then', 'there', 'there\'s', 'these', 'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve',
  'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll',
  'we\'re', 'we\'ve', 'were', 'weren\'t', 'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which', 'while',
  'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'won\'t', 'would', 'wouldn\'t', 'you', 'you\'d', 'you\'ll',
  'you\'re', 'you\'ve', 'your', 'yours', 'yourself', 'yourselves', 'with', 'within', 'experience', 'worked', 'working',
]);

export function tokenizeAndClean(text: string): string[] {
  if (!text) return [];
  // Clean special characters except alphanumerics
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !ENGLISH_STOPWORDS.has(token));

  return tokens;
}

export interface TfIdfResult {
  tokensA: string[];
  tokensB: string[];
  vocabulary: string[];
  vectorA: number[];
  vectorB: number[];
  cosineSimilarity: number;
}

export class TfIdfEngine {
  /**
   * Computes TF-IDF vector representations for document A (e.g., Resume) and document B (e.g., Role Description)
   * and calculates their exact Cosine Similarity [0.0 to 1.0].
   */
  public static calculateSimilarity(docA: string, docB: string): TfIdfResult {
    const tokensA = tokenizeAndClean(docA);
    const tokensB = tokenizeAndClean(docB);

    // Build unified vocabulary
    const vocabSet = new Set<string>([...tokensA, ...tokensB]);
    const vocabulary = Array.from(vocabSet).sort();

    if (vocabulary.length === 0) {
      return {
        tokensA,
        tokensB,
        vocabulary: [],
        vectorA: [],
        vectorB: [],
        cosineSimilarity: 0.0,
      };
    }

    const N = 2; // Two documents corpus

    // Compute Document Frequency (DF) for each term
    const dfMap: Record<string, number> = {};
    for (const term of vocabulary) {
      let df = 0;
      if (tokensA.includes(term)) df++;
      if (tokensB.includes(term)) df++;
      dfMap[term] = df;
    }

    // Term Frequency (TF) calculation
    const tfA: Record<string, number> = {};
    const tfB: Record<string, number> = {};

    for (const term of tokensA) tfA[term] = (tfA[term] || 0) + 1;
    for (const term of tokensB) tfB[term] = (tfB[term] || 0) + 1;

    // Build TF-IDF Vectors
    const vectorA: number[] = [];
    const vectorB: number[] = [];

    for (const term of vocabulary) {
      const idf = Math.log((N + 1) / (dfMap[term] + 1)) + 1.0;
      
      const tfValA = (tfA[term] || 0) / Math.max(1, tokensA.length);
      const tfValB = (tfB[term] || 0) / Math.max(1, tokensB.length);

      vectorA.push(tfValA * idf);
      vectorB.push(tfValB * idf);
    }

    // Cosine Similarity = dot(A, B) / (||A|| * ||B||)
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vocabulary.length; i++) {
      dotProduct += vectorA[i] * vectorB[i];
      normA += vectorA[i] * vectorA[i];
      normB += vectorB[i] * vectorB[i];
    }

    const magnitudeA = Math.sqrt(normA);
    const magnitudeB = Math.sqrt(normB);

    const cosineSimilarity = magnitudeA > 0 && magnitudeB > 0
      ? Math.min(1.0, Math.max(0.0, dotProduct / (magnitudeA * magnitudeB)))
      : 0.0;

    return {
      tokensA,
      tokensB,
      vocabulary,
      vectorA,
      vectorB,
      cosineSimilarity: Number(cosineSimilarity.toFixed(4)),
    };
  }
}
