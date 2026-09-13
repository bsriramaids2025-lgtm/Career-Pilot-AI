// src/api/index.ts
// Centralized API client with typed request/response helpers
// Provides consistent loading/error handling for the frontend.

export type ApiResponse<T> = {
  loading: boolean;
  data?: T;
  error?: string;
};

/** Helper to perform fetch with JSON body and parse JSON response */
async function request<T>(
  endpoint: string,
  method: 'GET' | 'POST' = 'GET',
  body?: any,
  signal?: AbortSignal,
): Promise<ApiResponse<T>> {
  const opts: RequestInit = {
    method,
    headers: { 'Content-Type': 'application/json' },
    signal,
  };
  if (body) {
    opts.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(endpoint, opts);
    const contentType = res.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');
    const data = isJson ? await res.json() : null;
    if (!res.ok) {
      const msg = (data as any)?.error ?? res.statusText;
      return { loading: false, error: msg };
    }
    return { loading: false, data };
  } catch (e: any) {
    if (e.name === 'AbortError') {
      return { loading: false, error: 'Request aborted' };
    }
    return { loading: false, error: e.message || 'Unknown error' };
  }
}

export const api = {
  // Upload resume file (multipart/form-data)
  uploadResume: async (file: File): Promise<ApiResponse<any>> => {
    const form = new FormData();
    form.append('file', file);
    try {
      const res = await fetch('/api/upload-resume', { method: 'POST', body: form });
      const json = await res.json();
      if (!res.ok) {
        return { loading: false, error: json.error ?? res.statusText };
      }
      return { loading: false, data: json };
    } catch (e: any) {
      return { loading: false, error: e.message };
    }
  },
  parseResume: async (resumeText: string): Promise<ApiResponse<any>> =>
    request('/api/parse-resume', 'POST', { resumeText }),
  assistant: async (payload: { message: string; context?: any; language?: string }): Promise<ApiResponse<any>> =>
    request('/api/assistant', 'POST', payload),
  enhanceBullet: async (bullet: string, targetRole?: string): Promise<ApiResponse<any>> =>
    request('/api/enhance-bullet', 'POST', { bullet, targetRole }),
  interviewFeedback: async (question: string, answer: string, role?: string): Promise<ApiResponse<any>> =>
    request('/api/interview-feedback', 'POST', { question, answer, role }),
};
