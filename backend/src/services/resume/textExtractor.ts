/**
 * CareerPilot AI - Multi-Format Resume Text Extractor
 */

import * as pdfParseModule from 'pdf-parse';
import mammoth from 'mammoth';

const pdfParse = (pdfParseModule as any).default || pdfParseModule;

export async function extractTextFromBuffer(
  fileBuffer: Buffer,
  fileType: 'pdf' | 'docx' | 'txt'
): Promise<string> {
  if (!fileBuffer || fileBuffer.length === 0) {
    throw new Error('Cannot extract text from empty file buffer');
  }

  if (fileType === 'pdf') {
    try {
      const data = await pdfParse(fileBuffer);
      return data.text || '';
    } catch (err: any) {
      throw new Error(`Failed to extract text from PDF document: ${err.message || err}`);
    }
  }

  if (fileType === 'docx') {
    try {
      const result = await mammoth.extractRawText({ buffer: fileBuffer });
      return result.value || '';
    } catch (err: any) {
      throw new Error(`Failed to extract text from DOCX document: ${err.message || err}`);
    }
  }

  if (fileType === 'txt') {
    return fileBuffer.toString('utf-8');
  }

  throw new Error(`Unsupported file type '${fileType}' for text extraction`);
}
