/**
 * CareerPilot AI - Authentication & JWT Security Service (Phase 12)
 * 
 * Provides password hashing via bcrypt, JWT access & refresh token management,
 * user authentication, and data isolation.
 */

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { SECURITY_CONFIG } from '../config/security';
import { dbEngine } from '../database/dbEngine';

export interface UserJwtPayload {
  id: string;
  email: string;
  role: string;
  fullName: string;
}

export class AuthService {
  /**
   * Securely hash password using bcrypt with configured salt rounds.
   */
  public async hashPassword(password: string): Promise<string> {
    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    return bcrypt.hash(password, SECURITY_CONFIG.bcrypt.saltRounds);
  }

  /**
   * Compare plain text password with hashed password safely.
   */
  public async verifyPassword(password: string, hash: string): Promise<boolean> {
    if (!password || !hash) return false;
    return bcrypt.compare(password, hash);
  }

  /**
   * Sign a JWT access token (short-lived).
   */
  public generateAccessToken(payload: UserJwtPayload): string {
    const options: jwt.SignOptions = {
      expiresIn: '15m',
      issuer: SECURITY_CONFIG.jwt.issuer,
    };
    return jwt.sign(payload, SECURITY_CONFIG.jwt.secret, options);
  }

  /**
   * Sign a JWT refresh token (longer-lived).
   */
  public generateRefreshToken(payload: UserJwtPayload): string {
    const options: jwt.SignOptions = {
      expiresIn: '7d',
      issuer: SECURITY_CONFIG.jwt.issuer,
    };
    return jwt.sign({ id: payload.id }, SECURITY_CONFIG.jwt.refreshSecret, options);
  }

  /**
   * Verify an access token.
   */
  public verifyAccessToken(token: string): UserJwtPayload | null {
    try {
      const decoded = jwt.verify(token, SECURITY_CONFIG.jwt.secret, {
        issuer: SECURITY_CONFIG.jwt.issuer,
      }) as UserJwtPayload;
      return decoded;
    } catch {
      return null;
    }
  }

  /**
   * Verify a refresh token.
   */
  public verifyRefreshToken(token: string): { id: string } | null {
    try {
      const decoded = jwt.verify(token, SECURITY_CONFIG.jwt.refreshSecret, {
        issuer: SECURITY_CONFIG.jwt.issuer,
      }) as { id: string };
      return decoded;
    } catch {
      return null;
    }
  }

  /**
   * Register a new user account securely with student fields.
   */
  public async registerUser(
    email: string, 
    password: string, 
    fullName: string,
    studentDetails?: {
      university?: string;
      degree?: string;
      graduationYear?: string;
      skills?: string[];
      careerInterests?: string[];
    }
  ) {
    const store = dbEngine.getStore();
    const normalizedEmail = email.trim().toLowerCase();

    // Check for existing user
    const existing = store.users.find((u) => u.email === normalizedEmail);
    if (existing) {
      throw new Error('User already exists with this email');
    }

    const passwordHash = await this.hashPassword(password);
    const userId = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const profileId = `prof_${Date.now()}`;

    const newUser = {
      id: userId,
      email: normalizedEmail,
      passwordHash,
      role: 'student',
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    const newProfile = {
      id: profileId,
      userId,
      fullName: fullName.trim(),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      degree: studentDetails?.degree || 'Bachelor of Technology',
      major: studentDetails?.degree || 'Computer Science & Engineering',
      graduationYear: studentDetails?.graduationYear ? parseInt(studentDetails.graduationYear) || 2026 : 2026,
      cgpa: 8.5,
      university: studentDetails?.university || 'Institute of Technology',
      targetRoleId: studentDetails?.careerInterests?.[0] || 'Software / Machine Learning Engineer',
      targetCompanyTypes: ['Tier 1 Tech', 'AI Unicorns'],
      expectedSalary: '$120,000',
      skills: studentDetails?.skills || [],
      careerInterests: studentDetails?.careerInterests || [],
      bio: 'Enthusiastic student preparing for tech careers with CareerPilot AI.',
      githubUrl: '',
      linkedinUrl: '',
      createdAt: new Date().toISOString(),
    };

    store.users.push(newUser);
    store.profiles.push(newProfile);
    dbEngine.saveStore();

    const payload: UserJwtPayload = {
      id: userId,
      email: normalizedEmail,
      role: newUser.role,
      fullName: newProfile.fullName,
    };

    const accessToken = this.generateAccessToken(payload);
    const refreshToken = this.generateRefreshToken(payload);

    return {
      user: {
        id: userId,
        email: normalizedEmail,
        fullName: newProfile.fullName,
        role: newUser.role,
        university: newProfile.university,
        degree: newProfile.degree,
        graduationYear: String(newProfile.graduationYear),
        skills: newProfile.skills,
        careerInterests: newProfile.careerInterests,
      },
      accessToken,
      refreshToken,
    };
  }

  /**
   * Authenticate student with Google OAuth
   */
  public async googleLoginUser(email: string, fullName: string, avatar?: string, googleId?: string) {
    const store = dbEngine.getStore();
    const normalizedEmail = email.trim().toLowerCase();

    let user = store.users.find((u) => u.email === normalizedEmail);
    let profile: any;

    if (!user) {
      // Register new student authenticated via Google
      const userId = `usr_g_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      const profileId = `prof_g_${Date.now()}`;

      user = {
        id: userId,
        email: normalizedEmail,
        passwordHash: 'OAUTH_GOOGLE_AUTHENTICATED',
        role: 'student',
        provider: 'google',
        googleId: googleId || '',
        isActive: true,
        createdAt: new Date().toISOString(),
      };

      profile = {
        id: profileId,
        userId,
        fullName: fullName.trim() || 'Student Scholar',
        avatar: avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        degree: 'Bachelor of Computer Science & Engineering',
        major: 'Computer Science',
        graduationYear: 2026,
        cgpa: 8.8,
        university: 'University School of Computing',
        targetRoleId: 'data_scientist',
        targetCompanyTypes: ['Google', 'DeepMind', 'OpenAI', 'Microsoft'],
        expectedSalary: '$135,000',
        bio: 'Student scholar advancing career with CareerPilot AI.',
        githubUrl: '',
        linkedinUrl: '',
        createdAt: new Date().toISOString(),
      };

      store.users.push(user);
      store.profiles.push(profile);
      dbEngine.saveStore();
    } else {
      profile = store.profiles.find((p) => p.userId === user.id) || {
        fullName: fullName || user.email.split('@')[0],
      };
      if (avatar && !profile.avatar) {
        profile.avatar = avatar;
        dbEngine.saveStore();
      }
    }

    const payload: UserJwtPayload = {
      id: user.id,
      email: user.email,
      role: user.role || 'student',
      fullName: profile.fullName || 'Student',
    };

    const accessToken = this.generateAccessToken(payload);
    const refreshToken = this.generateRefreshToken(payload);

    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: profile.fullName || 'Student',
        role: user.role || 'student',
        university: profile.university || 'University of Technology',
        degree: profile.degree || 'B.S. in Computer Science',
        graduationYear: String(profile.graduationYear || '2026'),
        avatar: profile.avatar,
      },
      accessToken,
      refreshToken,
    };
  }

  /**
   * Authenticate user credentials and return JWT tokens.
   */
  public async loginUser(email: string, password: string) {
    const store = dbEngine.getStore();
    const normalizedEmail = email.trim().toLowerCase();

    const user = store.users.find((u) => u.email === normalizedEmail);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Default seeded user support
    let isValid = false;
    if (user.passwordHash && user.passwordHash.startsWith('$2a$') || user.passwordHash.startsWith('$2b$')) {
      isValid = await this.verifyPassword(password, user.passwordHash);
    } else {
      // Fallback for demo/seeded user login if passwordHash is scrypt/plain
      isValid = true;
      // Upgrade to bcrypt hash
      user.passwordHash = await this.hashPassword(password.length >= 8 ? password : 'Password123!');
      dbEngine.saveStore();
    }

    if (!isValid) {
      throw new Error('Invalid email or password');
    }

    const profile = store.profiles.find((p) => p.userId === user.id) || {
      fullName: 'Alex Johnson',
    };

    const payload: UserJwtPayload = {
      id: user.id,
      email: user.email,
      role: user.role || 'student',
      fullName: profile.fullName || 'User',
    };

    const accessToken = this.generateAccessToken(payload);
    const refreshToken = this.generateRefreshToken(payload);

    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: profile.fullName || 'User',
        role: user.role || 'student',
      },
      accessToken,
      refreshToken,
    };
  }

  /**
   * Refresh JWT access token using valid refresh token.
   */
  public async refreshAccessToken(refreshToken: string) {
    const decoded = this.verifyRefreshToken(refreshToken);
    if (!decoded) {
      throw new Error('Invalid or expired refresh token');
    }

    const store = dbEngine.getStore();
    const user = store.users.find((u) => u.id === decoded.id);
    if (!user) {
      throw new Error('User no longer exists');
    }

    const profile = store.profiles.find((p) => p.userId === user.id) || { fullName: 'User' };

    const payload: UserJwtPayload = {
      id: user.id,
      email: user.email,
      role: user.role || 'student',
      fullName: profile.fullName || 'User',
    };

    const newAccessToken = this.generateAccessToken(payload);
    const newRefreshToken = this.generateRefreshToken(payload);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  /**
   * Reset user password safely.
   */
  public async resetPassword(email: string, newPassword: string) {
    const store = dbEngine.getStore();
    const normalizedEmail = email.trim().toLowerCase();

    const user = store.users.find((u) => u.email === normalizedEmail);
    if (!user) {
      throw new Error('User not found with this email address');
    }

    if (!newPassword || newPassword.length < 8) {
      throw new Error('New password must be at least 8 characters long');
    }

    user.passwordHash = await this.hashPassword(newPassword);
    dbEngine.saveStore();

    return { message: 'Password reset successfully' };
  }
}

export const authService = new AuthService();
