import { Router } from 'express';
import multer from 'multer';
import {
  getHealth,
  predictPlacement,
  explainMLPredictionController,
  analyzeIntelligencePipeline,
  getProfile,
  updateProfile,
  getSkills,
  updateSkillLevel,
  getProjects,
  createProject,
  chatMentor,
  analyzeResume,
  generateInterview,
  getAuditLogs,
  getRoleKnowledgeBase,
  analyzeRoleAlignmentController,
  recommendCareersController,
  analyzeSkillGapController,
  generateRoadmapController,
  toggleRoadmapItemController,
  calculateReadinessIndexController,
  matchCompaniesController,
  getLearningResourcesController,
  getInterviewPrepCatalogController,
  evaluateInterviewAnswerController,
  getStudentDashboardSummaryController,
  getAdminOverviewController,
  addOrUpdateCompanyController,
  updateStudentStatusController,
  syncDatasetController,
  generateReportController,
  getAnalyticsInsightsController,
  getSecurityAuditStatusController,
} from '../controllers/apiController';
import {
  globalRateLimiter,
  aiRateLimiter,
  optionalAuth,
  sanitizeInputs,
  promptInjectionGuard,
  validateFileUpload,
} from '../middleware/security';
import { cacheControlMiddleware } from '../middleware/performanceAndValidation';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

const router = Router();

// Apply global rate limiting, input sanitization, and auth context to all API v1 routes
router.use(globalRateLimiter);
router.use(sanitizeInputs);
router.use(optionalAuth);

// System
router.get('/health', getHealth);
router.get('/audit-logs', getAuditLogs);

// ML Placement & TreeSHAP / Explainable ML / Master Pipeline
router.post('/predictions/predict', aiRateLimiter, predictPlacement);
router.post('/predictions/explain', aiRateLimiter, explainMLPredictionController);
router.post('/intelligence/analyze', aiRateLimiter, promptInjectionGuard, analyzeIntelligencePipeline);

// Profile
router.get('/profile', getProfile);
router.put('/profile', updateProfile);

// Skills
router.get('/skills', getSkills);
router.put('/skills/:id', updateSkillLevel);

// Projects
router.get('/projects', getProjects);
router.post('/projects', createProject);

// AI Intelligence
router.post('/mentor/chat', aiRateLimiter, promptInjectionGuard, chatMentor);
router.post('/resume/analyze', aiRateLimiter, upload.single('file'), validateFileUpload, promptInjectionGuard, analyzeResume);
router.post('/resume/upload', aiRateLimiter, upload.single('file'), validateFileUpload, promptInjectionGuard, analyzeResume);
router.post('/interview/generate', aiRateLimiter, promptInjectionGuard, generateInterview);

// Role Intelligence & Target Role Alignment
router.get('/role-alignment/roles', getRoleKnowledgeBase);
router.post('/role-alignment/analyze', analyzeRoleAlignmentController);
router.get('/career/recommendations', recommendCareersController);
router.post('/career/recommendations', recommendCareersController);

// Skill Gap Intelligence
router.post('/skill-gap/analyze', analyzeSkillGapController);

// Personalized Career Roadmap
router.post('/roadmap/generate', aiRateLimiter, generateRoadmapController);
router.post('/roadmap/toggle-item', toggleRoadmapItemController);

// Career Readiness Index
router.post('/readiness/index', calculateReadinessIndexController);

// Company Matching & Eligibility (Phase 10)
router.post('/company-match/recommendations', matchCompaniesController);
router.get('/company-match/recommendations', matchCompaniesController);

// Learning Resources Library (Phase 13)
router.get('/learning-resources', getLearningResourcesController);
router.post('/learning-resources/recommendations', getLearningResourcesController);

// Interview Preparation Module (Phase 14)
router.get('/interview/catalog', getInterviewPrepCatalogController);
router.post('/interview/evaluate', aiRateLimiter, promptInjectionGuard, evaluateInterviewAnswerController);

// Student Dashboard (Phase 15)
router.get('/dashboard/summary', getStudentDashboardSummaryController);

// Admin Dashboard (Phase 16)
router.get('/admin/overview', getAdminOverviewController);
router.post('/admin/company', addOrUpdateCompanyController);
router.post('/admin/student/status', updateStudentStatusController);
router.post('/admin/dataset/sync', syncDatasetController);
router.post('/admin/report', generateReportController);

// Analytics & Insights (Phase 17)
router.get('/analytics/insights', cacheControlMiddleware(300), getAnalyticsInsightsController);

// Performance & Security Checks (Phase 18)
router.get('/security/audit-status', cacheControlMiddleware(60), getSecurityAuditStatusController);

export default router;

