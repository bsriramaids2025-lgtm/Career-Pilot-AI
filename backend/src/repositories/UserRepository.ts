/**
 * CareerPilot AI - User Repository (Phase 11)
 * 
 * Manages queries and updates for users and profiles tables.
 */

import { dbEngine } from '../database/dbEngine';

export interface UserProfileDTO {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  avatar: string;
  degree: string;
  major: string;
  graduationYear: number;
  cgpa: number;
  university: string;
  targetRole: string;
  targetCompanyTypes: string[];
  expectedSalary: string;
  bio: string;
  githubUrl: string;
  linkedinUrl: string;
}

export class UserRepository {
  public getUser(): UserProfileDTO {
    const store = dbEngine.getStore();
    const u = store.users[0] || { id: 'usr_101', email: 'alex.johnson@university.edu' };
    const p = store.profiles[0] || {
      id: 'prof_101',
      userId: u.id,
      fullName: 'Alex Johnson',
      degree: 'Bachelor of Technology',
      major: 'Computer Science & AI',
      graduationYear: 2026,
      cgpa: 8.85,
      university: 'Institute of Technology & Science',
      targetRoleId: 'fullstack_developer',
      targetCompanyTypes: ['Tier 1 Tech', 'AI Unicorns'],
      expectedSalary: '$120,000 - $150,000',
      bio: 'Passionate student specializing in distributed cloud backend systems, React, Python, and Machine Learning models.',
      githubUrl: 'https://github.com/alexjohnson',
      linkedinUrl: 'https://linkedin.com/in/alexjohnson',
    };

    return {
      id: p.id,
      userId: u.id,
      fullName: p.fullName,
      email: u.email,
      avatar: p.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      degree: p.degree,
      major: p.major,
      graduationYear: p.graduationYear,
      cgpa: p.cgpa,
      university: p.university,
      targetRole: p.targetRoleId || 'fullstack_developer',
      targetCompanyTypes: p.targetCompanyTypes || ['Tier 1 Tech'],
      expectedSalary: p.expectedSalary || '$120,000',
      bio: p.bio || '',
      githubUrl: p.githubUrl || '',
      linkedinUrl: p.linkedinUrl || '',
    };
  }

  public updateUser(updates: Partial<UserProfileDTO>): UserProfileDTO {
    const store = dbEngine.getStore();
    const current = this.getUser();
    const updated = { ...current, ...updates };

    if (store.users[0]) {
      if (updates.email) store.users[0].email = updates.email;
      store.users[0].updatedAt = new Date().toISOString();
    }

    if (store.profiles[0]) {
      if (updates.fullName !== undefined) store.profiles[0].fullName = updates.fullName;
      if (updates.degree !== undefined) store.profiles[0].degree = updates.degree;
      if (updates.major !== undefined) store.profiles[0].major = updates.major;
      if (updates.graduationYear !== undefined) store.profiles[0].graduationYear = updates.graduationYear;
      if (updates.cgpa !== undefined) store.profiles[0].cgpa = updates.cgpa;
      if (updates.university !== undefined) store.profiles[0].university = updates.university;
      if (updates.targetRole !== undefined) store.profiles[0].targetRoleId = updates.targetRole;
      if (updates.targetCompanyTypes !== undefined) store.profiles[0].targetCompanyTypes = updates.targetCompanyTypes;
      if (updates.expectedSalary !== undefined) store.profiles[0].expectedSalary = updates.expectedSalary;
      if (updates.bio !== undefined) store.profiles[0].bio = updates.bio;
      if (updates.githubUrl !== undefined) store.profiles[0].githubUrl = updates.githubUrl;
      if (updates.linkedinUrl !== undefined) store.profiles[0].linkedinUrl = updates.linkedinUrl;
      store.profiles[0].updatedAt = new Date().toISOString();
    }

    dbEngine.saveStore();
    return updated;
  }
}

export const userRepository = new UserRepository();
