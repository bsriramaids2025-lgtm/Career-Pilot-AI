/**
 * CareerPilot AI - Performance & Validation Middleware (Phase 18)
 * Handles request timing headers, cache controls, API validation, and performance optimization.
 */

import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

// 1. Performance Timing & Response Headers Middleware
export const performanceLogger = (req: Request, res: Response, next: NextFunction) => {
  const startTime = Date.now();
  const requestId = `req_${Math.random().toString(36).substring(2, 9)}`;

  res.setHeader('X-Request-ID', requestId);

  res.on('finish', () => {
    const duration = Date.now() - startTime;

    // Log requests that take > 200ms or error out
    if (duration > 200 || res.statusCode >= 400) {
      logger.info(`${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`, {
        requestId,
        ip: req.ip,
        userAgent: req.get('user-agent'),
      });
    }
  });

  next();
};

// 2. Cache Control Middleware for Static Data & Non-Sensitive Endpoints
export const cacheControlMiddleware = (maxAgeSeconds: number = 300) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', `public, max-age=${maxAgeSeconds}, stale-while-revalidate=60`);
    } else {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    }
    next();
  };
};

// 3. API Input Validation Helpers
export interface ValidationSchema {
  [key: string]: {
    type?: 'string' | 'number' | 'boolean' | 'array' | 'object';
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    pattern?: RegExp;
  };
}

export const validateBody = (schema: ValidationSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const errors: string[] = [];
    const body = req.body || {};

    for (const [field, rules] of Object.entries(schema)) {
      const val = body[field];

      if (rules.required && (val === undefined || val === null || val === '')) {
        errors.push(`Field '${field}' is required.`);
        continue;
      }

      if (val !== undefined && val !== null) {
        if (rules.type && typeof val !== rules.type) {
          errors.push(`Field '${field}' must be of type ${rules.type}.`);
        }
        if (typeof val === 'string') {
          if (rules.minLength && val.length < rules.minLength) {
            errors.push(`Field '${field}' must be at least ${rules.minLength} characters.`);
          }
          if (rules.maxLength && val.length > rules.maxLength) {
            errors.push(`Field '${field}' cannot exceed ${rules.maxLength} characters.`);
          }
          if (rules.pattern && !rules.pattern.test(val)) {
            errors.push(`Field '${field}' format is invalid.`);
          }
        }
        if (typeof val === 'number') {
          if (rules.min !== undefined && val < rules.min) {
            errors.push(`Field '${field}' must be at least ${rules.min}.`);
          }
          if (rules.max !== undefined && val > rules.max) {
            errors.push(`Field '${field}' cannot exceed ${rules.max}.`);
          }
        }
      }
    }

    if (errors.length > 0) {
      logger.warn(`Validation failed for ${req.method} ${req.originalUrl}`, { errors });
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Input validation failed.',
          details: errors,
        },
      });
    }

    next();
  };
};

// Simple In-Memory Optimization Cache for heavy analytical computations
class ApiMemoryCache {
  private cache: Map<string, { data: any; expiry: number }> = new Map();

  public get(key: string): any | null {
    const item = this.cache.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    return item.data;
  }

  public set(key: string, data: any, ttlSeconds: number = 60) {
    this.cache.set(key, {
      data,
      expiry: Date.now() + ttlSeconds * 1000,
    });
  }

  public clear() {
    this.cache.clear();
  }
}

export const apiMemoryCache = new ApiMemoryCache();
