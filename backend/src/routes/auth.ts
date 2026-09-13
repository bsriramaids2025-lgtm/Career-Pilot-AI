/**
 * CareerPilot AI - Auth Routes (Phase 12)
 * 
 * Authentication endpoints protected with strict rate limiting and sanitization.
 */

import { Router } from 'express';
import { authController } from '../controllers/authController';
import { authRateLimiter, requireAuth, sanitizeInputs } from '../middleware/security';

const router = Router();

router.use(sanitizeInputs);

router.post('/register', authRateLimiter, (req, res) => authController.register(req, res));
router.post('/login', authRateLimiter, (req, res) => authController.login(req, res));
router.post('/google', authRateLimiter, (req, res) => authController.googleAuth(req, res));
router.post('/reset-password', authRateLimiter, (req, res) => authController.resetPassword(req, res));
router.post('/refresh', authRateLimiter, (req, res) => authController.refresh(req, res));
router.get('/me', requireAuth, (req, res) => authController.getMe(req, res));

export default router;
