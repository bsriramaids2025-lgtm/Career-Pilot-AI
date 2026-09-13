/**
 * CareerPilot AI - Secure File Validation Engine
 */

import path from 'path';

export interface FileValidationResult {
  isValid: boolean;
  fileType?: 'pdf' | 'docx' | 'txt';
  safeFilename?: string;
  errorMessage?: string;
}

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB Limit

export const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.txt'];

export function validateResumeFile(
  fileBuffer: Buffer | null | undefined,
  originalFilename: string | undefined,
  mimeType: string | undefined
): FileValidationResult {
  // 1. Check if file buffer exists
  if (!fileBuffer || fileBuffer.length === 0) {
    return {
      isValid: false,
      errorMessage: 'No file provided or the file is completely empty.',
    };
  }

  // 2. Check file size limits
  if (fileBuffer.length > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (fileBuffer.length / (1024 * 1024)).toFixed(2);
    return {
      isValid: false,
      errorMessage: `File size exceeds maximum limit of 5.0 MB (Uploaded: ${sizeMb} MB).`,
    };
  }

  // 3. Safe Filename Sanitization
  const filename = originalFilename ? path.basename(originalFilename) : 'resume.pdf';
  const safeFilename = filename.replace(/[^a-zA-Z0-9_.-]/g, '_');
  const ext = path.extname(safeFilename).toLowerCase();

  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return {
      isValid: false,
      errorMessage: `Unsupported file format '${ext}'. Allowed formats are PDF (.pdf), Word (.docx), and Text (.txt).`,
    };
  }

  let fileType: 'pdf' | 'docx' | 'txt' = 'pdf';
  if (ext === '.pdf') fileType = 'pdf';
  else if (ext === '.docx') fileType = 'docx';
  else if (ext === '.txt') fileType = 'txt';

  return {
    isValid: true,
    fileType,
    safeFilename,
  };
}
