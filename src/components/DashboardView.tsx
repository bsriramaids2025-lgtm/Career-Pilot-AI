import React, { useState } from 'react';
import { 
  PageType, 
  ResumeData, 
  CareerPrediction, 
  SkillGap, 
  RoadmapStage, 
  ProjectRecommendation,
  UserProfile,
  SkillItem
} from '../types';
import { DEMO_PROFILES } from '../ml/engine';
import { 
  TrendingUp, 
  Award, 
  Brain, 
  MapPin, 
  CheckCircle2, 
  ArrowUpRight, 
  Zap, 
  FolderGit2, 
  FileSearch,
  ChevronRight,
  Target,
  UploadCloud,
  User,
  ArrowRight,
  BarChart2,
  BookOpen,
  Calendar,
  Sparkles,
  Layers,
  Clock,
  Filter,
  Flame,
  CheckCircle,
  CircleDot,
  Cpu,
  Download,
  Share2,
  Sliders,
  Building2,
  Users,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { ModelExplainerModal } from './ModelExplainerModal';

interface DashboardViewProps {
  setCurrentPage: (page: PageType) => void;
  resumeData: ResumeData | null;
  userProfile?: UserProfile;
  topCareer: CareerPrediction | null;
  careerPredictions: CareerPrediction[];
  skillGaps: SkillGap[];
  roadmapStages: RoadmapStage[];
  recommendedProjects: ProjectRecommendation[];
  onOpenUpload: () => void;
  onLoadSampleResume: () => void;
  onSelectDemoProfile?: (demoId: string) => void;
  searchQuery?: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setCurrentPage,
  resumeData,
  userProfile = {
    name: 'Alex Chen',
    email: 'alex.chen@university.edu',
    targetRole: 'Data Scientist',
    university: 'University of Technology',
    degree: 'B.S. in Computer Science & Data Science',
    graduationYear: '2026',
    experienceLevel: 'Entry-Level / Student',
    githubUrl: 'github.com/alexchen-ml',
    linkedinUrl: 'linkedin.com/in/alexchen-ml',
  },
  topCareer,
  careerPredictions,
  skillGaps,
  roadmapStages,
  recommendedProjects,
  onOpenUpload,
  onLoadSampleResume,
  onSelectDemoProfile,
  searchQuery = '',
}) => {
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('All');
  const [showModelModal, setShowModelModal] = useState<boolean>(false);
  const [exportNotice, setExportNotice] = useState<boolean>(false);
  const [cohortFilter, setCohortFilter] = useState<string>('All');

  // Handle Export Presentation Brief
  const handleExportBrief = () => {
    const brief = {
      project: 'CareerPilot AI - Presentation Brief',
      candidate: userProfile.name,
      targetRole: topCareer?.title || 'Data Scientist',
      matchScore: `${topCareer?.matchPercentage || 87}%`,
      atsScore: `${resumeData?.resumeScore || 82}/100`,
      skillsAnalyzed: resumeData?.skills.length || 0,
      timestamp: new Date().toISOString(),
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(brief, null, 2));
    const a = document.createElement('a');
    a.setAttribute("href", dataStr);
    a.setAttribute("download", `CareerPilot_Presentation_${userProfile.name.replace(' ', '_')}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 3000);
  };

  // Empty state when no resume is loaded
  if (!resumeData) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mx-auto shadow-xs">
          <FileSearch className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">No Candidate Profile Loaded</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Upload your resume or pick from our pre-configured candidate profiles to explore the career intelligence pipeline.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={onLoadSampleResume}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>Load Data Science Profile (Alex Chen)</span>
          </button>
          <button
            onClick={onOpenUpload}
            className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-indigo-600" />
            <span>Upload Custom Resume</span>
          </button>
        </div>
      </div>
    );
  }

  // Calculate live metrics from actual application state
  const careerMatchTitle = topCareer ? topCareer.title : 'Data Scientist';
  const careerMatchPct = topCareer ? topCareer.matchPercentage : 87;
  const resumeScore = resumeData.resumeScore;
  const scoreBreakdown = resumeData.scoreBreakdown;
  const allSkills = resumeData.skills;
  const skillCount = allSkills.length;
  const targetSkillCount = 20;

  const completedStages = roadmapStages.filter((s) => s.status === 'completed').length;
  const totalStages = roadmapStages.length || 1;
  const roadmapProgressPct = Math.round((completedStages / totalStages) * 100);

  const topProject = recommendedProjects[0] || null;

  // Filter skills based on selected category & search query
  const filteredSkills = allSkills.filter((s) => {
    const matchesCategory = selectedSkillCategory === 'All' || s.category === selectedSkillCategory;
    const matchesSearch = searchQuery === '' || s.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const skillCategories = ['All', 'Programming', 'Machine Learning', 'Data Science', 'Tools', 'Cloud'];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="max-w-screen-2xl mx-auto space-y-6 pb-16">
      
      {/* ========================================================================= */}
      {/* 1. PRESENTATION & DEMO SHOWCASE BAR (16 Student Cohorts & Live ML Switching) */}
      {/* ========================================================================= */}
      <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                  Student Cohort Showcase ({DEMO_PROFILES.length} Profiles)
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300">
                  Live ML Predictions
                </span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Select any student to instantly recalibrate TF-IDF skill vectors, ATS score & role matches
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Dropdown for Jump Selection */}
            <select
              value={userProfile.name}
              onChange={(e) => {
                const target = DEMO_PROFILES.find((p) => p.studentName === e.target.value);
                if (target && onSelectDemoProfile) onSelectDemoProfile(target.id);
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {DEMO_PROFILES.map((p) => (
                <option key={p.id} value={p.studentName}>
                  {p.studentName} — {p.targetRole} ({p.cgpa.split(' ')[0]})
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowModelModal(true)}
              className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 hover:scale-105"
              title="Inspect Model Architecture & Math"
            >
              <Cpu className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span className="hidden sm:inline">ML Architecture</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
          {['All', 'AI & ML', 'Software', 'Cloud & Systems', 'Specialized'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCohortFilter(cat)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer shrink-0 ${
                cohortFilter === cat
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Scrollable Student Cards */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none pt-0.5">
          {DEMO_PROFILES.filter((dp) => {
            if (cohortFilter === 'All') return true;
            if (cohortFilter === 'AI & ML') return dp.targetRole.includes('Data') || dp.targetRole.includes('Machine Learning') || dp.targetRole.includes('AI') || dp.targetRole.includes('Bio');
            if (cohortFilter === 'Software') return dp.targetRole.includes('Full Stack') || dp.targetRole.includes('Mobile') || dp.targetRole.includes('Game') || dp.targetRole.includes('Backend') || dp.targetRole.includes('Design');
            if (cohortFilter === 'Cloud & Systems') return dp.targetRole.includes('Cloud') || dp.targetRole.includes('DevOps') || dp.targetRole.includes('Data Engineer') || dp.targetRole.includes('Embedded');
            if (cohortFilter === 'Specialized') return dp.targetRole.includes('Quant') || dp.targetRole.includes('Cybersecurity') || dp.targetRole.includes('Product');
            return true;
          }).map((dp) => {
            const isSelected = userProfile.name === dp.studentName;
            return (
              <button
                key={dp.id}
                onClick={() => onSelectDemoProfile && onSelectDemoProfile(dp.id)}
                className={`px-3 py-2 rounded-xl text-left transition-all cursor-pointer flex items-center gap-2.5 shrink-0 border hover:scale-105 ${
                  isSelected
                    ? 'bg-indigo-600 border-indigo-700 text-white shadow-md ring-2 ring-indigo-300/50'
                    : 'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300'
                }`}>
                  {getInitials(dp.studentName)}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{dp.studentName}</div>
                  <div className={`text-[10px] truncate ${isSelected ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                    {dp.targetRole}
                  </div>
                </div>
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}>
                  {dp.cgpa.split('/')[0].trim()}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. TOP GREETING & CONTEXT HEADER */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Good morning, {userProfile.name.split(' ')[0]} 👋
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              ML Supervised
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Your career intelligence overview. Target role:&nbsp;
            <strong className="text-slate-800 dark:text-slate-100 font-semibold">{userProfile.targetRole || careerMatchTitle}</strong>
            &nbsp;· {careerMatchPct}% similarity match
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={handleExportBrief}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer hover:scale-105"
            title="Export Presentation Summary"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exportNotice ? 'Exported!' : 'Export Summary'}</span>
          </button>
          <button
            onClick={() => setCurrentPage('career-prediction')}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs hover:scale-105"
          >
            <span>Explore Predictions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. CAREER PERFORMANCE CARDS (4 Compact Metric Cards) */}
      {/* ========================================================================= */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Career Performance
          </h2>
          <span className="text-[11px] text-slate-400 font-medium">Real-time ML Analysis</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Resume Score */}
          <div
            onClick={() => setCurrentPage('resume-analyzer')}
            className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 hover:border-indigo-400/50 dark:hover:border-indigo-500/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 cursor-pointer space-y-3 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Resume Score</span>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100/80 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {resumeScore} <span className="text-sm font-normal text-slate-400 dark:text-slate-500">/ 100</span>
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{scoreBreakdown.keywords >= 80 ? 'High Keyword Density' : 'Adequate ATS Rating'}</span>
              </div>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${resumeScore}%` }} />
            </div>
          </div>

          {/* Card 2: Skill Coverage */}
          <div
            onClick={() => setCurrentPage('skill-intelligence')}
            className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 hover:border-violet-400/50 dark:hover:border-violet-500/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-200 cursor-pointer space-y-3 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Skill Coverage</span>
              <div className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-950/60 border border-violet-100/80 dark:border-violet-800 flex items-center justify-center text-violet-600 dark:text-violet-400">
                <Brain className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {skillCount} <span className="text-sm font-normal text-slate-400 dark:text-slate-500">/ {targetSkillCount}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-violet-600 dark:text-violet-400">
                <Target className="w-3.5 h-3.5 shrink-0" />
                <span>Across 6 Technical Domains</span>
              </div>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-violet-600 rounded-full" 
                style={{ width: `${Math.min(100, Math.round((skillCount / targetSkillCount) * 100))}%` }} 
              />
            </div>
          </div>

          {/* Card 3: Career Match */}
          <div
            onClick={() => setCurrentPage('career-prediction')}
            className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 hover:border-emerald-400/50 dark:hover:border-emerald-500/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-200 cursor-pointer space-y-3 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Career Match</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100/80 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {careerMatchPct}%
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
                <span>Top: {careerMatchTitle}</span>
              </div>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${careerMatchPct}%` }} />
            </div>
          </div>

          {/* Card 4: Roadmap Progress */}
          <div
            onClick={() => setCurrentPage('roadmap')}
            className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 hover:border-blue-400/50 dark:hover:border-blue-500/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200 cursor-pointer space-y-3 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Roadmap Progress</span>
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100/80 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <MapPin className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {roadmapProgressPct}%
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{completedStages} of {totalStages} Milestones</span>
              </div>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: `${roadmapProgressPct}%` }} />
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. MAIN DASHBOARD CONTENT (Center 8 cols + Right Profile Panel 4 cols) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* ======================================================================= */}
        {/* CENTER COLUMN (8 cols): Analytics, Recommendations, Roadmap & Projects */}
        {/* ======================================================================= */}
        <div className="lg:col-span-8 space-y-6">

          {/* SECTION A: SKILL ANALYTICS (Line/Bar-style visualization with filtering) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">Skill Analytics</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Verified competency distribution extracted from your profile
                </p>
              </div>
              <button
                onClick={() => setCurrentPage('skill-intelligence')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 flex items-center gap-1 cursor-pointer self-start sm:self-auto hover:translate-x-0.5 transition-transform"
              >
                <span>Edit Skills</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
              {skillCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedSkillCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer hover:scale-105 ${
                    selectedSkillCategory === cat
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Visual Skill Bars */}
            <div className="space-y-3 pt-1">
              {filteredSkills.slice(0, 6).map((skill) => (
                <div key={skill.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100">
                      <span>{skill.name}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {skill.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{skill.level}</span>
                      <span className="font-bold text-indigo-700 dark:text-indigo-400">{skill.proficiency}%</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              ))}

              {filteredSkills.length === 0 && (
                <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500">
                  No skills match the selected filter.
                </div>
              )}
            </div>
          </div>

          {/* SECTION B: TWO-COLUMN SECTION: RECOMMENDED CAREER & CAREER DISTRIBUTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Recommended Career Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Recommended Career
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                    #1 Trajectory
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{careerMatchTitle}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 rounded-full"
                        style={{ width: `${careerMatchPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{careerMatchPct}% match</span>
                  </div>
                </div>

                {/* Matching Skills */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Matching Skills:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(topCareer?.matchingSkills || ['Python', 'Machine Learning', 'SQL', 'Statistics']).map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60 text-[11px] font-semibold"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skill Gaps */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Skill Gaps to Close:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(topCareer?.missingSkills || ['Deep Learning', 'Advanced SQL', 'MLOps']).map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200/60 dark:border-rose-800/60 text-[11px] font-semibold"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setCurrentPage('career-prediction')}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs hover:scale-105"
                >
                  <span>View Career Prediction</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Career Distribution Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Career Distribution
                  </span>
                  <button
                    onClick={() => setCurrentPage('career-prediction')}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 cursor-pointer"
                  >
                    View All
                  </button>
                </div>

                <div className="space-y-2.5 pt-1">
                  {careerPredictions.slice(0, 5).map((pred, idx) => (
                    <div
                      key={pred.id}
                      onClick={() => setCurrentPage('career-prediction')}
                      className="p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/40 border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-700/50 transition-colors cursor-pointer space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                          <span className="w-4 h-4 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-[10px]">
                            {idx + 1}
                          </span>
                          <span className="truncate max-w-[140px]">{pred.title}</span>
                        </div>
                        <span className="font-bold text-indigo-700 dark:text-indigo-400">{pred.matchPercentage}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-600 rounded-full"
                          style={{ width: `${pred.matchPercentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-[11px] text-slate-400 dark:text-slate-500 text-center border-t border-slate-100 dark:border-slate-800">
                Calculated via TF-IDF vector matching against 5,000+ role profiles.
              </div>
            </div>

          </div>

          {/* SECTION C: TWO-COLUMN SECTION: ROADMAP PREVIEW & RECOMMENDED PROJECT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Company Placement Readiness Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    Target Company Readiness
                  </h3>
                  <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-full border border-indigo-100 dark:border-indigo-800">
                    16+ Tier-1 Standards
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Benchmarked for <strong className="text-slate-800 dark:text-slate-100">{topCareer?.title || 'Data Scientist'}</strong> across verified technical cutoffs.
                </p>

                {/* Company Readiness Snippet List */}
                <div className="space-y-2 pt-1">
                  {[
                    { name: 'Google', role: 'SWE L3 / ML', match: 88, status: 'High Fit' },
                    { name: 'Stripe', role: 'Payments & Platform', match: 84, status: 'Competitive' },
                    { name: 'Microsoft', role: 'Azure AI Systems', match: 91, status: 'Top Match' },
                    { name: 'Databricks', role: 'ML Systems Engineer', match: 86, status: 'Strong Fit' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 text-xs hover:border-indigo-300 dark:hover:border-indigo-700/50 transition-colors"
                    >
                      <div>
                        <div className="font-bold text-slate-800 dark:text-slate-200">{item.name}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.role}</div>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{item.match}%</span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-medium">{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setCurrentPage('company-match')}
                  className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs hover:scale-105"
                >
                  <span>Explore Company Matches &amp; Roles</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Project Recommendation Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Recommended Project
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-100 dark:border-blue-800">
                    {topProject?.difficulty || 'Intermediate'}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {topProject?.title || 'Production ML Customer Intelligence Pipeline'}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {topProject?.description || 'Build and containerize an end-to-end classification pipeline for real-world candidate scoring.'}
                  </p>
                </div>

                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Skills Practiced:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(topProject?.keySkillsLearned || ['Python', 'Pandas', 'Machine Learning', 'Docker']).map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setCurrentPage('projects')}
                  className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs hover:scale-105"
                >
                  <span>View Project Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* ======================================================================= */}
        {/* RIGHT COLUMN (4 cols): Student Profile, Quick Actions, Learning Progress*/}
        {/* ======================================================================= */}
        <div className="lg:col-span-4 space-y-6">

          {/* 1. STUDENT PROFILE CARD */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white font-extrabold text-base flex items-center justify-center shadow-xs shrink-0">
                {getInitials(userProfile.name)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">{userProfile.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{userProfile.degree}</p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate">{userProfile.university}</p>
              </div>
            </div>

            {/* Profile Meta Stats */}
            <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-100 dark:border-slate-800 text-center">
              <div className="p-2 rounded-lg bg-slate-50/80 dark:bg-slate-950/60">
                <span className="text-[10px] text-slate-400 uppercase block font-bold">Resume</span>
                <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">Ready</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-50/80 dark:bg-slate-950/60">
                <span className="text-[10px] text-slate-400 uppercase block font-bold">Skills</span>
                <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-400">{skillCount}</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-50/80 dark:bg-slate-950/60">
                <span className="text-[10px] text-slate-400 uppercase block font-bold">Match</span>
                <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">{careerMatchPct}%</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => setCurrentPage('profile')}
                className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors cursor-pointer text-center hover:scale-105"
              >
                View Profile
              </button>
              <button
                onClick={() => setCurrentPage('profile')}
                className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors cursor-pointer text-center hover:scale-105"
              >
                Edit Profile
              </button>
            </div>
          </div>

          {/* 2. QUICK ACTIONS */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Quick Actions
            </h3>

            <div className="space-y-2">
              {[
                { label: 'Analyze Resume', desc: 'ATS keywords & formatting', icon: FileSearch, page: 'resume-analyzer' as PageType, color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60' },
                { label: 'Explore Careers', desc: 'SHAP & role predictions', icon: TrendingUp, page: 'career-prediction' as PageType, color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60' },
                { label: 'Continue Roadmap', desc: 'Stage milestone tracker', icon: MapPin, page: 'roadmap' as PageType, color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60' },
                { label: 'Find Projects', desc: 'Portfolio implementation', icon: FolderGit2, page: 'projects' as PageType, color: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60' },
              ].map((act) => {
                const Icon = act.icon;
                return (
                  <div
                    key={act.label}
                    onClick={() => setCurrentPage(act.page)}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 border border-slate-100 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700/50 transition-all duration-200 cursor-pointer group hover:scale-[1.02]"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${act.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {act.label}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{act.desc}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. LEARNING PROGRESS */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Learning Progress
              </h3>
              <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">Active Sprint</span>
            </div>

            <div className="space-y-4">
              
              {/* Weekly Goal */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">Weekly Skill Target</span>
                  <span className="font-bold text-indigo-700 dark:text-indigo-400">4 / 5 Skills</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: '80%' }} />
                </div>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">1 skill remaining to complete weekly milestone</p>
              </div>

              {/* Monthly Goal */}
              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">Monthly Task Target</span>
                  <span className="font-bold text-blue-700 dark:text-blue-400">12 / 15 Tasks</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '80%' }} />
                </div>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">80% on track for target role readiness</p>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Model Architecture Explainer Modal */}
      <ModelExplainerModal
        isOpen={showModelModal}
        onClose={() => setShowModelModal(false)}
      />

    </div>
  );
};
