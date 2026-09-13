/**
 * CareerPilot AI - Authentication Controller (Phase 12)
 * 
 * Handles user registration, login, token refresh, and profile fetching.
 */

import { Request, Response } from 'express';
import { authService } from '../services/authService';
import { userRepository } from '../repositories/UserRepository';

export class AuthController {
  public async register(req: Request, res: Response) {
    try {
      const { email, password, fullName, university, degree, graduationYear, skills, careerInterests } = req.body;

      if (!email || !password || !fullName) {
        return res.status(400).json({
          success: false,
          error: 'Email, password (min 8 chars), and full name are required.',
        });
      }

      if (password.length < 8) {
        return res.status(400).json({
          success: false,
          error: 'Password must be at least 8 characters long.',
        });
      }

      const result = await authService.registerUser(email, password, fullName, {
        university,
        degree,
        graduationYear,
        skills,
        careerInterests,
      });

      return res.status(201).json({
        success: true,
        data: result,
      });
    } catch (err: any) {
      return res.status(400).json({
        success: false,
        error: err.message || 'Failed to register user.',
      });
    }
  }

  public async googleAuth(req: Request, res: Response) {
    try {
      const { email, fullName, avatar, googleId } = req.body;

      if (!email) {
        return res.status(400).json({
          success: false,
          error: 'Google email is required for authentication.',
        });
      }

      const result = await authService.googleLoginUser(
        email, 
        fullName || email.split('@')[0], 
        avatar, 
        googleId
      );

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (err: any) {
      return res.status(400).json({
        success: false,
        error: err.message || 'Google authentication failed.',
      });
    }
  }

  public async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          error: 'Email and password are required.',
        });
      }

      const result = await authService.loginUser(email, password);

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (err: any) {
      return res.status(401).json({
        success: false,
        error: err.message || 'Invalid email or password.',
      });
    }
  }

  public async refresh(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(400).json({
          success: false,
          error: 'Refresh token is required.',
        });
      }

      const tokens = await authService.refreshAccessToken(refreshToken);

      return res.status(200).json({
        success: true,
        data: tokens,
      });
    } catch (err: any) {
      return res.status(401).json({
        success: false,
        error: err.message || 'Invalid refresh token.',
      });
    }
  }

  public async getMe(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'Unauthorized.',
        });
      }

      const userProfile = userRepository.getUser();

      return res.status(200).json({
        success: true,
        data: {
          id: req.user.id,
          email: req.user.email,
          role: req.user.role,
          profile: userProfile,
        },
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve user profile.',
      });
    }
  }

  public async resetPassword(req: Request, res: Response) {
    try {
      const { email, newPassword } = req.body;

      if (!email || !newPassword) {
        return res.status(400).json({
          success: false,
          error: 'Email and new password are required.',
        });
      }

      if (newPassword.length < 8) {
        return res.status(400).json({
          success: false,
          error: 'New password must be at least 8 characters long.',
        });
      }

      const result = await authService.resetPassword(email, newPassword);

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (err: any) {
      return res.status(400).json({
        success: false,
        error: err.message || 'Failed to reset password.',
      });
    }
  }
}

export const authController = new AuthController();
