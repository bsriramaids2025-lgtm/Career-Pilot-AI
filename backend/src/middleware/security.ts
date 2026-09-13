/**
 * CareerPilot AI - Security Middleware Suite (Phase 12)
 * 
 * Implements authentication, authorization, rate limiting, CORS, Helmet headers,
 * XSS input sanitization, prompt injection defenses, file upload security,
 * path traversal protection, and safe error handling.
 */

import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import xss from 'xss';
import path from 'path';
import { SECURITY_CONFIG } from '../config/security';
import { authService, UserJwtPayload } from '../services/authService';

// Extend Express Request interface to include authenticated user
declare global {
  namespace Express {
    interface Request {
      user?: UserJwtPayload;
    }
  }
}

/**
 * 1. CORS Middleware
 */
export const corsMiddleware = cors({
  origin: (origin, callback) => {
    // Allow requests with no origin or matched origins or wildcard
    if (!origin || SECURITY_CONFIG.cors.allowedOrigins.includes('*') || SECURITY_CONFIG.cors.allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, false);
    }
  },
  methods: SECURITY_CONFIG.cors.methods,
  allowedHeaders: SECURITY_CONFIG.cors.allowedHeaders,
  credentials: SECURITY_CONFIG.cors.credentials,
});

/**
 * 2. Helmet Security Headers Middleware
 */
export const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https:"],
      frameAncestors: ["'self'", "https://aistudio.google.com", "https://*.google.com", "https://*.run.app", "*"],
    },
  },
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: false,
  crossOriginOpenerPolicy: false,
  frameguard: false,
});

/**
 * 3. Rate Limiters
 */
export const globalRateLimiter = rateLimit({
  windowMs: SECURITY_CONFIG.rateLimit.globalWindowMs,
  max: SECURITY_CONFIG.rateLimit.globalMaxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many requests from this IP. Please try again after 15 minutes.',
  },
});

export const authRateLimiter = rateLimit({
  windowMs: SECURITY_CONFIG.rateLimit.globalWindowMs,
  max: SECURITY_CONFIG.rateLimit.authMaxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many authentication attempts. Please try again after 15 minutes.',
  },
});

export const aiRateLimiter = rateLimit({
  windowMs: SECURITY_CONFIG.rateLimit.globalWindowMs,
  max: SECURITY_CONFIG.rateLimit.aiMaxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'AI rate limit exceeded. Please wait a few minutes before submitting more inference requests.',
  },
});

/**
 * 4. Authentication Middleware
 */
export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Authentication token required. Format: Bearer <token>',
    });
  }

  const token = authHeader.split(' ')[1];
  const user = authService.verifyAccessToken(token);

  if (!user) {
    return res.status(401).json({
      success: false,
      error: 'Invalid, expired, or tampered access token.',
    });
  }

  req.user = user;
  next();
};

/**
 * Optional Authentication Middleware (Attaches user if valid, defaults fallback if absent)
 */
export const optionalAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    const user = authService.verifyAccessToken(token);
    if (user) {
      req.user = user;
      return next();
    }
  }

  // Fallback default user for non-authenticated background calls
  req.user = {
    id: 'usr_101',
    email: 'alex.johnson@university.edu',
    role: 'student',
    fullName: 'Alex Johnson',
  };
  next();
};

/**
 * 5. Role Authorization Middleware
 */
export const requireRole = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized.' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, error: 'Forbidden: Insufficient privileges.' });
    }
    next();
  };
};

/**
 * 6. XSS Input Sanitization Middleware
 */
export const sanitizeInputs = (req: Request, res: Response, next: NextFunction) => {
  const sanitizeObject = (obj: any): any => {
    if (typeof obj === 'string') {
      return xss(obj);
    }
    if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    }
    if (obj !== null && typeof obj === 'object') {
      const sanitized: Record<string, any> = {};
      for (const [key, value] of Object.entries(obj)) {
        sanitized[key] = sanitizeObject(value);
      }
      return sanitized;
    }
    return obj;
  };

  if (req.body) req.body = sanitizeObject(req.body);
  if (req.query) req.query = sanitizeObject(req.query);
  if (req.params) req.params = sanitizeObject(req.params);

  next();
};

/**
 * 7. Prompt Injection Guard Middleware
 */
export const promptInjectionGuard = (req: Request, res: Response, next: NextFunction) => {
  const checkTextForInjection = (text: string): boolean => {
    if (typeof text !== 'string') return false;
    return SECURITY_CONFIG.promptGuard.forbiddenPatterns.some((pattern) => pattern.test(text));
  };

  const inspectPayload = (data: any): boolean => {
    if (typeof data === 'string') {
      return checkTextForInjection(data);
    }
    if (Array.isArray(data)) {
      return data.some(inspectPayload);
    }
    if (data !== null && typeof data === 'object') {
      return Object.values(data).some(inspectPayload);
    }
    return false;
  };

  if (inspectPayload(req.body) || inspectPayload(req.query)) {
    return res.status(400).json({
      success: false,
      error: 'Security Warning: Input contains prohibited prompt injection patterns or system instruction overrides.',
    });
  }

  next();
};

/**
 * 8. File Upload Validator Middleware
 */
export const validateFileUpload = (req: Request, res: Response, next: NextFunction) => {
  if (!req.file) {
    return next();
  }

  const file = req.file;

  // 1. File size check
  if (file.size > SECURITY_CONFIG.fileUpload.maxSizeBytes) {
    return res.status(400).json({
      success: false,
      error: `File size exceeds maximum allowed limit of ${SECURITY_CONFIG.fileUpload.maxSizeBytes / (1024 * 1024)}MB.`,
    });
  }

  // 2. MIME type check
  if (!SECURITY_CONFIG.fileUpload.allowedMimeTypes.includes(file.mimetype)) {
    return res.status(400).json({
      success: false,
      error: `Invalid file type '${file.mimetype}'. Only PDF, TXT, and DOCX files are allowed.`,
    });
  }

  // 3. Extension check & path traversal prevention
  const ext = path.extname(file.originalname).toLowerCase();
  if (!SECURITY_CONFIG.fileUpload.allowedExtensions.includes(ext)) {
    return res.status(400).json({
      success: false,
      error: `Invalid file extension '${ext}'. Allowed extensions: ${SECURITY_CONFIG.fileUpload.allowedExtensions.join(', ')}`,
    });
  }

  // 4. Check for forbidden executable extensions or path traversal characters
  const safeFilename = path.basename(file.originalname).replace(/[^a-zA-Z0-9_.-]/g, '_');
  file.originalname = safeFilename;

  next();
};

/**
 * 9. Path Traversal Guard
 */
export const sanitizePath = (filePath: string): string => {
  if (!filePath) return '';
  const sanitized = path.basename(filePath).replace(/(\.\.[\/\\])+/g, '');
  return sanitized;
};

/**
 * 10. Safe Error Handler Middleware
 */
export const safeErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  // Log full error internally on backend for developer debugging
  console.error(`[SECURITY ERROR LOG] ${new Date().toISOString()} - ${req.method} ${req.url}:`, err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.status || err.statusCode || 500;
  
  // Return safe response to client without leaking internal stack traces or paths
  const safeMessage = process.env.NODE_ENV === 'production' && statusCode === 500
    ? 'An internal server error occurred. Please try again later.'
    : err.message || 'An unexpected error occurred.';

  res.status(statusCode).json({
    success: false,
    error: safeMessage,
  });
};
