import React, { useState, Suspense, lazy } from 'react';
import {
  initialUserProfile,
  initialSkills,
  initialSkillGaps,
  initialPrediction,
  initialCompanies,
  initialRoadmap,
  initialResumeAnalysis,
  initialInterviewQuestions,
  initialProjects,
  initialAuditLogs,
} from './data/initialData';
import {
  UserProfile,
  Skill,
  SkillGapItem,
  MLPrediction,
  CompanyMatch,
  RoadmapNode,
  ResumeAnalysis,
  InterviewQuestion,
  ProjectItem,
  AuditLog,
} from './types';

import { Navbar } from './layouts/Navbar';
import { Sidebar } from './layouts/Sidebar';
import { AuthModal } from './components/AuthModal';
import { UserJourneyBar } from './components/UserJourneyBar';
import { ErrorBoundary } from './components/ErrorBoundary';
import { apiService } from './services/apiService';
import { Loader2 } from 'lucide-react';

// Lazy loading views for code-splitting and optimized bundle performance
const StudentDashboardView = lazy(() => import('./pages/StudentDashboardView').then(m => ({ default: m.StudentDashboardView })));
const AdminDashboardView = lazy(() => import('./pages/AdminDashboardView').then(m => ({ default: m.AdminDashboardView })));
const CareerIntelligenceHub = lazy(() => import('./components/CareerIntelligenceHub').then(m => ({ default: m.CareerIntelligenceHub })));
const PlacementPredictor = lazy(() => import('./pages/PlacementPredictor').then(m => ({ default: m.PlacementPredictor })));
const SkillGapView = lazy(() => import('./pages/SkillGapView').then(m => ({ default: m.SkillGapView })));
const ResumeAnalyzer = lazy(() => import('./pages/ResumeAnalyzer').then(m => ({ default: m.ResumeAnalyzer })));
const RoleAlignmentView = lazy(() => import('./components/RoleAlignmentView').then(m => ({ default: m.RoleAlignmentView })));
const CareerReadinessView = lazy(() => import('./pages/CareerReadinessView').then(m => ({ default: m.CareerReadinessView })));
const CompanyMatchView = lazy(() => import('./pages/CompanyMatchView').then(m => ({ default: m.CompanyMatchView })));
const RoadmapView = lazy(() => import('./pages/RoadmapView').then(m => ({ default: m.RoadmapView })));
const LearningResourcesView = lazy(() => import('./pages/LearningResourcesView').then(m => ({ default: m.LearningResourcesView })));
const AiMentorView = lazy(() => import('./pages/AiMentorView').then(m => ({ default: m.AiMentorView })));
const InterviewPrepView = lazy(() => import('./pages/InterviewPrepView').then(m => ({ default: m.InterviewPrepView })));
const CreateProjectWizard = lazy(() => import('./components/CreateProjectWizard').then(m => ({ default: m.CreateProjectWizard })));
const AnalyticsView = lazy(() => import('./pages/AnalyticsView').then(m => ({ default: m.AnalyticsView })));
const SettingsView = lazy(() => import('./pages/SettingsView').then(m => ({ default: m.SettingsView })));
const ProfileView = lazy(() => import('./pages/ProfileView').then(m => ({ default: m.ProfileView })));

const ViewLoadingFallback = () => (
  <div className="min-h-[400px] flex flex-col items-center justify-center p-8 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl border border-slate-200/60 dark:border-slate-800 space-y-4 animate-pulse">
    <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
      <Loader2 className="h-8 w-8 animate-spin" />
    </div>
    <div className="text-center space-y-1">
      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Loading module asset...</p>
      <p className="text-xs text-slate-500">Optimizing bundle chunk resolution</p>
    </div>
  </div>
);

export default function App() {
  const [user, setUser] = useState<UserProfile>(initialUserProfile);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [skillGaps, setSkillGaps] = useState<SkillGapItem[]>(initialSkillGaps);
  const [prediction, setPrediction] = useState<MLPrediction>(initialPrediction);
  const [companies] = useState<CompanyMatch[]>(initialCompanies);
  const [roadmap, setRoadmap] = useState<RoadmapNode[]>(initialRoadmap);
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysis>(initialResumeAnalysis);
  const [interviewQuestions] = useState<InterviewQuestion[]>(initialInterviewQuestions);
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);

  const [activeTab, setActiveTab] = useState<string>('student_dashboard');
  const [systemStatus] = useState<'online' | 'analyzing' | 'offline'>('online');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('cp_theme') as 'light' | 'dark') || 'light';
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Restore active user session if token exists
  React.useEffect(() => {
    const token = apiService.getToken();
    if (token) {
      apiService
        .getMe()
        .then((res) => {
          if (res.profile) {
            setUser((prev) => ({
              ...prev,
              email: res.email,
              fullName: res.profile.fullName || prev.fullName,
              major: res.profile.major || prev.major,
              cgpa: res.profile.cgpa || prev.cgpa,
              targetRole: res.profile.targetRole || (res.profile as any).targetRoleId || prev.targetRole,
            }));
          }
        })
        .catch(() => {
          // Stale token, clear
          apiService.clearSession();
        });
    }
  }, []);

  // Sync theme with HTML root tag
  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('cp_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Handlers
  const handleAddSkill = (newSkill: Skill) => {
    setSkills((prev) => [...prev, newSkill]);
  };

  const handleUpdateSkillLevel = (skillId: string, level: number) => {
    setSkills((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, level } : s))
    );
  };

  const handleToggleRoadmapStatus = (nodeId: string) => {
    setRoadmap((prev) =>
      prev.map((r) =>
        r.id === nodeId
          ? {
              ...r,
              status:
                r.status === 'completed'
                  ? 'in_progress'
                  : r.status === 'in_progress'
                  ? 'completed'
                  : 'in_progress',
            }
          : r
      )
    );
  };

  const handleAddProject = (newProj: ProjectItem) => {
    setProjects((prev) => [newProj, ...prev]);
    const log: AuditLog = {
      id: `al_${Date.now()}`,
      action: `Created Project: "${newProj.name}"`,
      category: 'PROJECT_CREATE',
      actor: user.fullName,
      timestamp: new Date().toLocaleString(),
      details: `Priority: ${newProj.priority.toUpperCase()}, Budget: ${newProj.budget}`,
    };
    setAuditLogs((prev) => [log, ...prev]);
    setActiveTab('analytics');
  };

  return (
    <div className="min-h-screen h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans text-slate-900 dark:text-slate-100 overflow-hidden antialiased">
      {/* Top Bar */}
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCreateProject={() => setActiveTab('create_project')}
        systemStatus={systemStatus}
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleMobileSidebar={() => setMobileSidebarOpen((prev) => !prev)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Body with Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          skillGapsCount={skillGaps.length}
          projectsCount={projects.length}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto bg-slate-50 dark:bg-slate-950 transition-colors">
          <div className="max-w-7xl mx-auto space-y-6">
            <UserJourneyBar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div key={activeTab}>
              <ErrorBoundary>
                <Suspense fallback={<ViewLoadingFallback />}>
                {activeTab === 'student_dashboard' && (
                  <StudentDashboardView
                    user={user}
                    skills={skills}
                    skillGaps={skillGaps}
                    prediction={prediction}
                    roadmap={roadmap}
                    resumeAnalysis={resumeAnalysis}
                    onNavigate={setActiveTab}
                    onUpdateUser={setUser}
                  />
                )}

                {activeTab === '3d_core' && (
                  <CareerIntelligenceHub
                    user={user}
                    skills={skills}
                    skillGaps={skillGaps}
                    companies={companies}
                    placementProbability={prediction.placementProbability}
                    roadmap={roadmap}
                    onToggleRoadmapStatus={handleToggleRoadmapStatus}
                  />
                )}

                {activeTab === 'career_readiness' && (
                  <CareerReadinessView
                    targetRole={user.targetRole}
                    onNavigateTo3DCore={() => setActiveTab('3d_core')}
                  />
                )}

                {activeTab === 'placement_ml' && (
                  <PlacementPredictor
                    prediction={prediction}
                    user={user}
                    onUpdatePrediction={setPrediction}
                  />
                )}

                {activeTab === 'role_alignment' && (
                  <RoleAlignmentView />
                )}

                {activeTab === 'skill_gap' && (
                  <SkillGapView
                    skills={skills}
                    skillGaps={skillGaps}
                    targetRole={user.targetRole}
                    roadmapNodes={roadmap}
                    resumeAnalysis={resumeAnalysis}
                    mlPrediction={prediction}
                    onAddSkill={handleAddSkill}
                    onUpdateSkillLevel={handleUpdateSkillLevel}
                  />
                )}

                {activeTab === 'resume_ats' && (
                  <ResumeAnalyzer
                    resumeAnalysis={resumeAnalysis}
                    onUpdateAnalysis={setResumeAnalysis}
                  />
                )}

                {activeTab === 'company_match' && (
                  <CompanyMatchView companies={companies} userProfile={user} skills={skills} />
                )}

                {activeTab === 'roadmap' && (
                  <RoadmapView
                    skills={skills}
                    targetRole={user.targetRole}
                    resumeAnalysis={resumeAnalysis}
                    roadmapNodes={roadmap}
                    onToggleStatus={handleToggleRoadmapStatus}
                    onUpdateSkillLevel={handleUpdateSkillLevel}
                  />
                )}

                {activeTab === 'learning_resources' && (
                  <LearningResourcesView
                    user={user}
                    skills={skills}
                    skillGaps={skillGaps}
                  />
                )}

                {activeTab === 'ai_mentor' && (
                  <AiMentorView
                    user={user}
                    skills={skills}
                    skillGaps={skillGaps}
                    roadmap={roadmap}
                    resumeAnalysis={resumeAnalysis}
                    projects={projects}
                    prediction={prediction}
                  />
                )}

                {activeTab === 'interview_prep' && (
                  <InterviewPrepView user={user} questions={interviewQuestions} />
                )}

                {activeTab === 'create_project' && (
                  <CreateProjectWizard
                    onAddProject={handleAddProject}
                    onCancel={() => setActiveTab('3d_core')}
                  />
                )}

                {activeTab === 'analytics' && (
                  <AnalyticsView auditLogs={auditLogs} projects={projects} />
                )}

                {activeTab === 'profile' && (
                  <ProfileView
                    user={user}
                    onUpdateUser={setUser}
                    onOpenAuthModal={() => setIsAuthModalOpen(true)}
                    onLogout={() => {
                      setUser(initialUserProfile);
                    }}
                  />
                )}

                {activeTab === 'admin_dashboard' && (
                  <AdminDashboardView />
                )}

                {activeTab === 'settings' && (
                  <SettingsView user={user} onUpdateUser={setUser} />
                )}
              </Suspense>
            </ErrorBoundary>
          </div>
          </div>
        </main>
      </div>

      {/* Global Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        user={user}
        onAuthSuccess={(updatedProfile) => {
          setUser(updatedProfile);
        }}
        onLogout={() => {
          setUser(initialUserProfile);
        }}
      />
    </div>
  );
}
