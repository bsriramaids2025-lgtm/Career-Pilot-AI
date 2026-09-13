/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  PageType, 
  ResumeData, 
  SkillItem, 
  UserProfile, 
  AppSettings, 
  RoadmapStage,
  AppAction,
  ThemeMode
} from './types';
import { 
  SAMPLE_RESUME, 
  SAMPLE_RESUME_FULLSTACK,
  SAMPLE_RESUME_DATA_ENGINEER,
  DEMO_PROFILES,
  calculateCareerPredictions, 
  generateDefaultRoadmap, 
  generateProjectRecommendations 
} from './ml/engine';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';

import { LandingPage } from './components/LandingPage';
import { DashboardView } from './components/DashboardView';
import { ResumeAnalyzerView } from './components/ResumeAnalyzerView';
import { SkillIntelligenceView } from './components/SkillIntelligenceView';
import { CareerPredictionView } from './components/CareerPredictionView';
import { WhatIfSimulatorView } from './components/WhatIfSimulatorView';
import { CompanyMatchView } from './components/CompanyMatchView';
import { InterviewPrepView } from './components/InterviewPrepView';
import { SkillGapAnalysisView } from './components/SkillGapAnalysisView';
import { ProjectRecommendationsView } from './components/ProjectRecommendationsView';
import { AICareerAssistantView } from './components/AICareerAssistantView';
import { IdeaPerspectiveStudioView } from './components/IdeaPerspectiveStudioView';
import { GalaxyBackground } from './components/GalaxyBackground';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';

import { Bot, X } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './components/LoginPage';

function AppContent() {
  const { user: authUser, isAuthenticated, logout } = useAuth();

  // Navigation & Page State
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedInterviewRole, setSelectedInterviewRole] = useState<string>('Data Scientist');

  // Resume Data & Extracted Skills with localStorage persistence
  const [resumeData, setResumeData] = useState<ResumeData | null>(() => {
    try {
      const saved = localStorage.getItem('careerpilot_resume');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return SAMPLE_RESUME;
  });

  const [skills, setSkills] = useState<SkillItem[]>(() => {
    try {
      const saved = localStorage.getItem('careerpilot_skills');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return SAMPLE_RESUME.skills;
  });

  // User Profile with localStorage persistence
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('careerpilot_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      name: 'Alex Chen',
      email: 'alex.chen@university.edu',
      targetRole: 'Data Scientist',
      university: 'University of Technology',
      degree: 'B.S. in Computer Science & Data Science',
      graduationYear: '2026',
      experienceLevel: 'Entry-Level / Student',
      githubUrl: 'github.com/alexchen-ml',
      linkedinUrl: 'linkedin.com/in/alexchen-ml',
    };
  });

  // Persist updates to localStorage
  useEffect(() => {
    if (resumeData) localStorage.setItem('careerpilot_resume', JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
    if (skills) localStorage.setItem('careerpilot_skills', JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    if (userProfile) localStorage.setItem('careerpilot_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Synchronize authenticated student user data with profile
  useEffect(() => {
    if (authUser) {
      setUserProfile((prev) => ({
        ...prev,
        name: authUser.fullName || prev.name,
        email: authUser.email || prev.email,
        university: authUser.university || prev.university,
        degree: authUser.degree || prev.degree,
        graduationYear: authUser.graduationYear || prev.graduationYear,
      }));
    }
  }, [authUser]);

  const handleLogout = () => {
    logout();
    setCurrentPage('login');
  };

  // Theme Mode State (Dark Galaxy / Bright Aurora) with persistence
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('careerpilot_theme');
      if (saved === 'dark' || saved === 'bright') return saved;
    } catch (e) {}
    return 'dark'; // Default to deep cosmic galaxy mode
  });

  useEffect(() => {
    try {
      localStorage.setItem('careerpilot_theme', themeMode);
    } catch (e) {}
    if (themeMode === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('bright');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('bright');
    }
  }, [themeMode]);

  const handleToggleTheme = () => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'bright' : 'dark';
      setSettings((s) => ({ ...s, themeMode: next }));
      return next;
    });
  };

  // Settings
  const [settings, setSettings] = useState<AppSettings>({
    minConfidenceThreshold: 50,
    aiModel: 'gemini-3.7-flash',
    enable3dAnimation: false,
    autoExtractSkills: true,
    notifications: true,
    themeMode: 'dark',
  });

  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    if (newSettings.themeMode && newSettings.themeMode !== themeMode) {
      setThemeMode(newSettings.themeMode);
    }
  };

  // Roadmap Stages
  const [roadmapStages, setRoadmapStages] = useState<RoadmapStage[]>(() => {
    try {
      const saved = localStorage.getItem('careerpilot_roadmap');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return generateDefaultRoadmap('Data Scientist');
  });

  useEffect(() => {
    if (roadmapStages) localStorage.setItem('careerpilot_roadmap', JSON.stringify(roadmapStages));
  }, [roadmapStages]);

  // Handler for applying simulated skills from What-If Simulator
  const handleApplySimulatedSkills = (newSkillNames: string[]) => {
    setSkills((prev) => {
      const existing = new Set(prev.map(s => s.name.toLowerCase()));
      const toAdd: SkillItem[] = newSkillNames
        .filter(n => !existing.has(n.toLowerCase()))
        .map(name => ({
          id: `sim-${Date.now()}-${name.toLowerCase()}`,
          name,
          category: 'Tools',
          proficiency: 75,
          level: 'Intermediate',
          source: 'Self-Reported',
        }));
      return [...prev, ...toAdd];
    });

    // Also append to roadmap
    setRoadmapStages(prev => [
      ...prev,
      {
        id: `stage-sim-${Date.now()}`,
        stepNumber: prev.length + 1,
        title: `What-If Goal: Master ${newSkillNames.slice(0, 3).join(', ')}`,
        description: `Implement production capstones demonstrating mastery in simulated target skills to reach Tier-1 readiness.`,
        skillsToMaster: newSkillNames,
        status: 'in_progress',
        estimatedTime: '3-4 weeks',
        resourcesCount: 5,
      }
    ]);
  };

  // Re-calculate ML Career Predictions whenever skills change
  const { predictions, overallMatch, skillGaps } = useMemo(() => {
    return calculateCareerPredictions(skills);
  }, [skills]);

  // Project Recommendations
  const recommendedProjects = useMemo(() => {
    const targetRole = overallMatch?.title || 'Data Scientist';
    const missing = overallMatch?.missingSkills || ['PyTorch', 'Docker'];
    return generateProjectRecommendations(targetRole, missing);
  }, [overallMatch]);

  // Toggle stage completion status
  const handleToggleStageStatus = (stageId: string) => {
    setRoadmapStages((prev) =>
      prev.map((s) => {
        if (s.id === stageId) {
          const nextStatus = s.status === 'completed' ? 'in_progress' : 'completed';
          return { ...s, status: nextStatus };
        }
        return s;
      })
    );
  };

  // Handler for Agentic Chatbot actions (Live App Mutations)
  const handleApplyChatAction = (action: AppAction): any => {
    let undoData: any = null;

    switch (action.type) {
      case 'ADD_SKILL':
      case 'UPDATE_SKILL': {
        const { name, proficiency = 80, category = 'Programming', level } = action.payload;
        if (!name) break;
        undoData = { skills: [...skills] };
        setSkills((prev) => {
          const existingIdx = prev.findIndex((s) => s.name.toLowerCase() === name.toLowerCase());
          if (existingIdx >= 0) {
            const updated = [...prev];
            const effProf = proficiency || updated[existingIdx].proficiency;
            updated[existingIdx] = {
              ...updated[existingIdx],
              proficiency: effProf,
              category: category || updated[existingIdx].category,
              level: level || (effProf >= 85 ? 'Advanced' : effProf >= 65 ? 'Intermediate' : 'Beginner'),
            };
            return updated;
          } else {
            const effProf = proficiency || 80;
            const newSkill: SkillItem = {
              id: `skill-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              name,
              category: category || 'Programming',
              proficiency: effProf,
              level: level || (effProf >= 85 ? 'Advanced' : effProf >= 65 ? 'Intermediate' : 'Beginner'),
              source: 'Inferred',
            };
            return [...prev, newSkill];
          }
        });
        break;
      }
      case 'REMOVE_SKILL': {
        const { name } = action.payload;
        if (!name) break;
        undoData = { skills: [...skills] };
        setSkills((prev) => prev.filter((s) => s.name.toLowerCase() !== name.toLowerCase()));
        break;
      }
      case 'SET_TARGET_ROLE': {
        const { role } = action.payload;
        if (!role) break;
        undoData = { targetRole: userProfile.targetRole };
        setUserProfile((prev) => ({ ...prev, targetRole: role }));
        setRoadmapStages(generateDefaultRoadmap(role));
        break;
      }
      case 'UPDATE_PROFILE': {
        undoData = { userProfile: { ...userProfile } };
        setUserProfile((prev) => ({
          ...prev,
          ...action.payload,
        }));
        break;
      }
      case 'UPDATE_ATS_SCORE': {
        if (!resumeData) break;
        undoData = { resumeData: { ...resumeData } };
        const { resumeScore, scoreBreakdown } = action.payload;
        setResumeData((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            resumeScore: resumeScore !== undefined ? resumeScore : prev.resumeScore,
            scoreBreakdown: scoreBreakdown ? { ...prev.scoreBreakdown, ...scoreBreakdown } : prev.scoreBreakdown,
          };
        });
        break;
      }
      case 'UPDATE_ROADMAP_STAGE': {
        undoData = { roadmapStages: [...roadmapStages] };
        const { stepNumber, status, title } = action.payload;
        setRoadmapStages((prev) =>
          prev.map((s) => {
            if ((stepNumber && s.stepNumber === stepNumber) || (title && s.title.toLowerCase().includes(title.toLowerCase()))) {
              return { ...s, status: status || 'completed' };
            }
            return s;
          })
        );
        break;
      }
      case 'ADD_PROJECT': {
        if (!resumeData) break;
        undoData = { projects: [...resumeData.projects] };
        const { title, techStack, description } = action.payload;
        const newProj = {
          title: title || 'New Capstone Project',
          techStack: techStack || ['React', 'Node.js'],
          description: description || 'Comprehensive production project built to strengthen target role competencies.',
        };
        setResumeData((prev) => (prev ? { ...prev, projects: [newProj, ...prev.projects] } : prev));
        break;
      }
      case 'NAVIGATE': {
        const { page } = action.payload;
        if (page) {
          undoData = { currentPage };
          setCurrentPage(page);
          setIsAssistantOpen(false);
        }
        break;
      }
    }

    return undoData;
  };

  const handleUndoChatAction = (action: AppAction, undoData: any) => {
    if (!undoData) return;
    if (undoData.skills) setSkills(undoData.skills);
    if (undoData.targetRole) setUserProfile((prev) => ({ ...prev, targetRole: undoData.targetRole }));
    if (undoData.userProfile) setUserProfile(undoData.userProfile);
    if (undoData.resumeData) setResumeData(undoData.resumeData);
    if (undoData.projects && resumeData) setResumeData((prev) => (prev ? { ...prev, projects: undoData.projects } : prev));
    if (undoData.roadmapStages) setRoadmapStages(undoData.roadmapStages);
    if (undoData.currentPage) setCurrentPage(undoData.currentPage);
  };

  // Helper when user updates resume
  const handleUpdateResumeData = (newData: ResumeData) => {
    setResumeData(newData);
    setSkills(newData.skills);
  };

  // Helper to load sample resume
  const handleLoadSampleResume = () => {
    setResumeData(SAMPLE_RESUME);
    setSkills(SAMPLE_RESUME.skills);
    setUserProfile({
      name: 'Alex Chen',
      email: 'alex.chen@university.edu',
      targetRole: 'Data Scientist',
      university: 'University of Technology',
      degree: 'B.S. in Computer Science & Data Science',
      graduationYear: '2026',
      experienceLevel: 'Entry-Level / Student',
      githubUrl: 'github.com/alexchen-ml',
      linkedinUrl: 'linkedin.com/in/alexchen-ml',
    });
  };

  // Helper when user selects demo showcase profile
  const handleSelectDemoProfile = (demoId: string) => {
    const found = DEMO_PROFILES.find((p) => p.id === demoId) || DEMO_PROFILES[0];
    setResumeData(found.resume);
    setSkills(found.resume.skills);
    setUserProfile({
      name: found.studentName,
      email: `${found.studentName.toLowerCase().replace(/\s+/g, '.')}@${
        found.university.toLowerCase().includes('polytechnic')
          ? 'polytechnic.edu'
          : found.university.toLowerCase().includes('technology')
          ? 'tech.edu'
          : 'university.edu'
      }`,
      targetRole: found.targetRole,
      university: found.university,
      degree: found.resume.education[0]?.degree || `${found.field} Major`,
      graduationYear: '2026',
      experienceLevel: 'Entry-Level / Student',
      githubUrl: `github.com/${found.studentName.toLowerCase().replace(/\s+/g, '')}-dev`,
      linkedinUrl: `linkedin.com/in/${found.studentName.toLowerCase().replace(/\s+/g, '')}`,
    });
    setRoadmapStages(generateDefaultRoadmap(found.targetRole));
  };

  // Reset local session
  const handleResetSession = () => {
    setResumeData(null);
    setSkills([]);
    setCurrentPage('dashboard');
  };

  // If unauthenticated or user explicitly navigated to login page
  if (!isAuthenticated || currentPage === 'login') {
    return (
      <div className={`min-h-screen relative font-sans flex flex-col selection:bg-indigo-500 selection:text-white transition-colors duration-500 ${
        themeMode === 'dark' ? 'text-slate-100' : 'text-slate-800'
      }`}>
        <GalaxyBackground themeMode={themeMode} variant="login" />
        <LoginPage
          themeMode={themeMode}
          onToggleTheme={handleToggleTheme}
          onSuccessRedirect={() => setCurrentPage('dashboard')}
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen relative font-sans flex flex-col selection:bg-indigo-500 selection:text-white transition-colors duration-500 ${
      themeMode === 'dark' ? 'text-slate-100' : 'text-slate-800'
    }`}>
      {/* Dynamic Animated Galaxy & Starfield Background */}
      <GalaxyBackground themeMode={themeMode} variant="dashboard" />
      
      {/* Top Fixed Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        resumeData={resumeData}
        userProfile={userProfile}
        onOpenUpload={() => setCurrentPage('resume-analyzer')}
        openAssistantPanel={() => setIsAssistantOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        skills={skills}
        predictions={predictions}
        roadmapStages={roadmapStages}
        recommendedProjects={recommendedProjects}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex pt-0">
        
        {/* Left Fixed Collapsible Sidebar */}
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onLogout={handleLogout}
        />

        {/* Main View Area */}
        <main 
          className={`flex-1 relative z-10 transition-all duration-300 px-4 sm:px-6 lg:px-8 py-6 ${
            sidebarCollapsed ? 'lg:ml-14' : 'lg:ml-60'
          }`}
        >
          {currentPage === 'landing' && (
            <LandingPage
              setCurrentPage={setCurrentPage}
              onOpenUpload={() => setCurrentPage('resume-analyzer')}
              onLoadSampleResume={handleLoadSampleResume}
              resumeData={resumeData}
            />
          )}

          {currentPage === 'dashboard' && (
            <DashboardView
              setCurrentPage={setCurrentPage}
              resumeData={resumeData}
              userProfile={userProfile}
              topCareer={overallMatch}
              careerPredictions={predictions}
              skillGaps={skillGaps}
              roadmapStages={roadmapStages}
              recommendedProjects={recommendedProjects}
              onOpenUpload={() => setCurrentPage('resume-analyzer')}
              onLoadSampleResume={handleLoadSampleResume}
              onSelectDemoProfile={handleSelectDemoProfile}
              searchQuery={searchQuery}
            />
          )}

          {currentPage === 'resume-analyzer' && (
            <ResumeAnalyzerView
              resumeData={resumeData}
              setResumeData={handleUpdateResumeData}
              onLoadSampleResume={handleLoadSampleResume}
            />
          )}

          {currentPage === 'skill-intelligence' && (
            <SkillIntelligenceView
              skills={skills}
              onUpdateSkills={setSkills}
            />
          )}

          {currentPage === 'career-prediction' && (
            <CareerPredictionView
              predictions={predictions}
            />
          )}

          {currentPage === 'what-if-sim' && (
            <WhatIfSimulatorView
              userProfile={userProfile}
              skills={skills}
              onApplyChangesToRoadmap={handleApplySimulatedSkills}
            />
          )}

          {currentPage === 'company-match' && (
            <CompanyMatchView
              skills={skills}
              userProfile={userProfile}
              onNavigateToInterviewPrep={(role) => {
                setSelectedInterviewRole(role);
                setCurrentPage('interview-prep');
              }}
            />
          )}

          {currentPage === 'interview-prep' && (
            <InterviewPrepView
              userProfile={userProfile}
              skills={skills}
              preselectedRole={selectedInterviewRole}
            />
          )}

          {currentPage === 'skill-gap' && (
            <SkillGapAnalysisView
              skillGaps={skillGaps}
              targetCareer={overallMatch?.title || 'Data Scientist'}
              skills={skills}
              predictions={predictions}
              onNavigateToRoadmap={() => setCurrentPage('projects')}
            />
          )}

          {currentPage === 'projects' && (
            <ProjectRecommendationsView
              projects={recommendedProjects}
              targetCareer={overallMatch?.title || 'Data Scientist'}
            />
          )}

          {currentPage === 'assistant' && (
            <AICareerAssistantView
              topCareer={overallMatch}
              skillGaps={skillGaps}
              userSkills={skills.map((s) => s.name)}
              resumeScore={resumeData?.resumeScore || 78}
              skills={skills}
              userProfile={userProfile}
              resumeData={resumeData}
              roadmapStages={roadmapStages}
              onApplyChatAction={handleApplyChatAction}
              onUndoChatAction={handleUndoChatAction}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === 'idea-lab' && (
            <IdeaPerspectiveStudioView
              userProfile={userProfile}
              setUserProfile={setUserProfile}
              skills={skills}
              careerPredictions={predictions}
              onNavigateToView={setCurrentPage}
            />
          )}

          {currentPage === 'profile' && (
            <ProfileView
              userProfile={userProfile}
              setUserProfile={setUserProfile}
              resumeData={resumeData}
            />
          )}

          {currentPage === 'settings' && (
            <SettingsView
              settings={settings}
              setSettings={handleUpdateSettings}
              resumeData={resumeData}
              onResetSession={handleResetSession}
              themeMode={themeMode}
              onToggleTheme={handleToggleTheme}
            />
          )}
        </main>

      </div>

      {/* Slide-over AI Assistant Side Drawer */}
      {isAssistantOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-in slide-in-from-right duration-200">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-sm text-slate-900">AI Assistant Copilot</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Live Sync
                </span>
              </div>
              <button
                onClick={() => setIsAssistantOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              <AICareerAssistantView
                topCareer={overallMatch}
                skillGaps={skillGaps}
                userSkills={skills.map((s) => s.name)}
                resumeScore={resumeData?.resumeScore || 78}
                skills={skills}
                userProfile={userProfile}
                resumeData={resumeData}
                roadmapStages={roadmapStages}
                onApplyChatAction={handleApplyChatAction}
                onUndoChatAction={handleUndoChatAction}
                onNavigate={setCurrentPage}
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
