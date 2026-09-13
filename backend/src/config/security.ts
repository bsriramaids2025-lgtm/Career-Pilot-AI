/**
 * CareerPilot AI - Security Foundations Configuration (Phase 12)
 * 
 * Centralized security configurations for JWT tokens, password hashing,
 * CORS, rate limiting, file upload limits, and sanitization.
 */

import dotenv from 'dotenv';
dotenv.config();

export const SECURITY_CONFIG = {
  jwt: {
    secret: process.env.JWT_SECRET || 'careerpilot_ai_secure_jwt_secret_phase12_2026_default_key',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'careerpilot_ai_secure_jwt_refresh_secret_phase12_2026_default_key',
    expiresIn: '15m',
    refreshExpiresIn: '7d',
    issuer: 'CareerPilot-AI-Auth-Service',
  },
  bcrypt: {
    saltRounds: 10,
  },
  cors: {
    allowedOrigins: process.env.CORS_ALLOWED_ORIGINS ? process.env.CORS_ALLOWED_ORIGINS.split(',') : ['*'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
    credentials: true,
  },
  rateLimit: {
    globalWindowMs: 15 * 60 * 1000, // 15 minutes
    globalMaxRequests: 100, // Max 100 requests per 15 mins per IP
    authMaxRequests: 10, // Max 10 auth requests per 15 mins per IP
    aiMaxRequests: 20, // Max 20 AI/ML inference requests per 15 mins per IP
  },
  fileUpload: {
    maxSizeBytes: 5 * 1024 * 1024, // 5MB limit
    allowedMimeTypes: [
      'application/pdf',
      'text/plain',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
    allowedExtensions: ['.pdf', '.txt', '.doc', '.docx'],
  },
  promptGuard: {
    forbiddenPatterns: [
      /ignore\s+all\s+previous\s+instructions/i,
      /ignore\s+above\s+instructions/i,
      /system\s+prompt\s+override/i,
      /you\s+are\s+now\s+DAN/i,
      /reveal\s+secret\s+keys/i,
      /dump\s+database/i,
      /drop\s+table/i,
    ],
  },
};
