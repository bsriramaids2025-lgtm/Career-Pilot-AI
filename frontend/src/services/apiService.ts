/**
 * CareerPilot AI - Centralized API Service (Phase 10)
 * 
 * Provides unified, type-safe API helper methods for all frontend components,
 * eliminating manual, inconsistent fetch calls across the application.
 */

import {
  IntelligencePipelineRequest,
  IntelligencePipelineResponse,
  UserProfile,
  Skill,
  ProjectItem,
  AuditLog,
  MLPrediction,
  ExplainableMLData,
} from '../types';

class ApiService {
  private baseUrl = '/api/v1';

  public getToken(): string | null {
    return localStorage.getItem('cp_access_token');
  }

  public setToken(accessToken: string, refreshToken?: string): void {
    localStorage.setItem('cp_access_token', accessToken);
    if (refreshToken) {
      localStorage.setItem('cp_refresh_token', refreshToken);
    }
  }

  public clearSession(): void {
    localStorage.removeItem('cp_access_token');
    localStorage.removeItem('cp_refresh_token');
    localStorage.removeItem('cp_user');
  }

  /**
   * Helper method for performing JSON fetch with timeout and standard error handling.
   */
  private async request<T>(endpoint: string, options: RequestInit = {}, timeoutMs = 15000): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const token = this.getToken();
    const authHeader: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...authHeader,
          ...(options.headers || {}),
        },
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.error || errorBody.error?.message || `HTTP ${response.status} error requesting ${endpoint}`);
      }

      const result = await response.json();
      if (result.success === false) {
        throw new Error(result.error?.message || result.error || 'API returned failure status');
      }

      return (result.data !== undefined ? result.data : result) as T;
    } catch (err: any) {
      clearTimeout(timer);
      if (err.name === 'AbortError') {
        throw new Error(`Request to ${endpoint} timed out after ${timeoutMs}ms`);
      }
      throw err;
    }
  }

  /**
   * Phase 3 Authentication Methods
   */
  public async login(email: string, password: string): Promise<{ user: any; accessToken: string; refreshToken: string }> {
    const res = await this.request<{ user: any; accessToken: string; refreshToken: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (res.accessToken) {
      this.setToken(res.accessToken, res.refreshToken);
      localStorage.setItem('cp_user', JSON.stringify(res.user));
    }
    return res;
  }

  public async register(email: string, password: string, fullName: string): Promise<{ user: any; accessToken: string; refreshToken: string }> {
    const res = await this.request<{ user: any; accessToken: string; refreshToken: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, fullName }),
    });
    if (res.accessToken) {
      this.setToken(res.accessToken, res.refreshToken);
      localStorage.setItem('cp_user', JSON.stringify(res.user));
    }
    return res;
  }

  public async resetPassword(email: string, newPassword: string): Promise<{ message: string }> {
    return this.request<{ message: string }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email, newPassword }),
    });
  }

  public async getMe(): Promise<{ id: string; email: string; role: string; profile: UserProfile }> {
    return this.request<{ id: string; email: string; role: string; profile: UserProfile }>('/auth/me');
  }

  /**
   * Phase 4 Resume Upload Method (PDF, DOCX, TXT)
   */
  public async uploadResumeFile(file: File): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);

    const token = this.getToken();
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch('/api/v1/resume/upload', {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const errJson = await response.json().catch(() => ({}));
      throw new Error(errJson.error || errJson.message || `Upload failed with HTTP ${response.status}`);
    }

    const res = await response.json();
    return res.data || res;
  }

  /**
   * Executed the unified Phase 10 Intelligence Pipeline.
   * Resume -> Skills -> Role Match -> ML -> Readiness -> Skill Gaps -> Roadmap
   */
  public async analyzePipeline(
    payload: IntelligencePipelineRequest
  ): Promise<IntelligencePipelineResponse> {
    return this.request<IntelligencePipelineResponse>('/intelligence/analyze', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  /**
   * Fetches user profile.
   */
  public async getProfile(): Promise<UserProfile> {
    return this.request<UserProfile>('/profile');
  }

  /**
   * Updates user profile.
   */
  public async updateProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    return this.request<UserProfile>('/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    });
  }

  /**
   * Fetches skills catalog and user skills.
   */
  public async getSkills(): Promise<Skill[]> {
    return this.request<Skill[]>('/skills');
  }

  /**
   * Updates skill level.
   */
  public async updateSkillLevel(skillId: string, level: number): Promise<Skill> {
    return this.request<Skill>(`/skills/${skillId}`, {
      method: 'PUT',
      body: JSON.stringify({ level }),
    });
  }

  /**
   * Fetches user projects.
   */
  public async getProjects(): Promise<ProjectItem[]> {
    return this.request<ProjectItem[]>('/projects');
  }

  /**
   * Creates a new project.
   */
  public async createProject(project: Partial<ProjectItem>): Promise<ProjectItem> {
    return this.request<ProjectItem>('/projects', {
      method: 'POST',
      body: JSON.stringify(project),
    });
  }

  /**
   * Runs ML placement prediction.
   */
  public async predictPlacement(payload: Record<string, any>): Promise<any> {
    return this.request<any>('/predictions/predict', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  /**
   * Explains ML prediction with model-grounded feature attributions.
   */
  public async explainPrediction(payload: Record<string, any>): Promise<ExplainableMLData> {
    return this.request<ExplainableMLData>('/predictions/explain', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  /**
   * Fetches company matching and eligibility recommendations (Phase 10).
   */
  public async matchCompanies(payload: Record<string, any>): Promise<any> {
    return this.request<any>('/company-match/recommendations', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  /**
   * Fetches learning resources library (Phase 13).
   */
  public async getLearningResources(payload?: Record<string, any>): Promise<{ resources: any[]; recommendedForGaps: any[] }> {
    return this.request<{ resources: any[]; recommendedForGaps: any[] }>('/learning-resources/recommendations', {
      method: 'POST',
      body: JSON.stringify(payload || {}),
    });
  }

  /**
   * Fetches Phase 14 Interview Preparation Catalog (HR, Technical, Coding problems).
   */
  public async getInterviewCatalog(): Promise<{ hrQuestions: any[]; technicalQuestions: any[]; codingProblems: any[] }> {
    return this.request<{ hrQuestions: any[]; technicalQuestions: any[]; codingProblems: any[] }>('/interview/catalog');
  }

  /**
   * Evaluates user answer or mock response with rubric scoring & STAR alignment.
   */
  public async evaluateInterviewAnswer(payload: {
    questionText: string;
    questionCategory: string;
    userAnswer: string;
    targetRole?: string;
  }): Promise<any> {
    return this.request<any>('/interview/evaluate', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  /**
   * Fetches Phase 15 Student Dashboard Summary.
   */
  public async getDashboardSummary(): Promise<any> {
    return this.request<any>('/dashboard/summary');
  }

  /**
   * Phase 16 Admin Dashboard APIs
   */
  public async getAdminOverview(): Promise<any> {
    return this.request<any>('/admin/overview');
  }

  public async saveAdminCompany(payload: any): Promise<any> {
    return this.request<any>('/admin/company', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async updateStudentStatus(payload: any): Promise<any> {
    return this.request<any>('/admin/student/status', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async syncDataset(payload: any): Promise<any> {
    return this.request<any>('/admin/dataset/sync', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async generateAdminReport(payload: any): Promise<any> {
    return this.request<any>('/admin/report', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  /**
   * Phase 17 Analytics Insights API
   */
  public async getAnalyticsInsights(): Promise<any> {
    return this.request<any>('/analytics/insights');
  }

  /**
   * Phase 18 Security & Performance Audit API
   */
  public async getSecurityAuditStatus(): Promise<any> {
    return this.request<any>('/security/audit-status');
  }

  /**
   * Fetches audit logs.
   */
  public async getAuditLogs(): Promise<AuditLog[]> {
    return this.request<AuditLog[]>('/audit-logs');
  }
}

export const apiService = new ApiService();
