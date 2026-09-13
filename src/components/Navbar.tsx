import React, { useState, useMemo, useRef, useEffect } from 'react';
import { PageType, ResumeData, UserProfile, ThemeMode, SkillItem, CareerPrediction, RoadmapStage, ProjectRecommendation } from '../types';
import { 
  Compass, 
  Bot, 
  UploadCloud, 
  CheckCircle2, 
  Sliders, 
  User, 
  Menu, 
  X, 
  FileSearch, 
  LayoutDashboard, 
  Search, 
  Bell, 
  Sparkles, 
  TrendingUp, 
  Award,
  Sun,
  Moon,
  FolderGit2,
  ArrowRight,
  HelpCircle,
  LogOut
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  resumeData: ResumeData | null;
  userProfile?: UserProfile;
  onOpenUpload: () => void;
  openAssistantPanel: () => void;
  mobileMenuOpen?: boolean;
  setMobileMenuOpen?: (open: boolean) => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  themeMode?: ThemeMode;
  onToggleTheme?: () => void;
  skills?: SkillItem[];
  predictions?: CareerPrediction[];
  roadmapStages?: RoadmapStage[];
  recommendedProjects?: ProjectRecommendation[];
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  resumeData,
  userProfile,
  onOpenUpload,
  openAssistantPanel,
  mobileMenuOpen = false,
  setMobileMenuOpen,
  searchQuery = '',
  setSearchQuery,
  themeMode = 'bright',
  onToggleTheme,
  skills = [],
  predictions = [],
  roadmapStages = [],
  recommendedProjects = [],
  onLogout,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close search popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Standard fallback roles catalog for comprehensive search
  const allRoles = useMemo(() => {
    const baseRoles = [
      { id: 'ds', title: 'Data Scientist', desc: 'Predictive modeling, machine learning, Python, and statistical inference.', match: 87 },
      { id: 'fs', title: 'Full Stack Developer', desc: 'Modern TypeScript, React frontends, scalable Node.js microservices.', match: 74 },
      { id: 'de', title: 'Data Engineer', desc: 'Distributed pipelines, BigQuery, Spark, streaming ETL, and DBT models.', match: 81 },
      { id: 'mle', title: 'Machine Learning Engineer', desc: 'PyTorch models, ML lifecycle, Dockerized model serving, MLOps.', match: 84 },
      { id: 'csa', title: 'Cloud Solutions Architect', desc: 'Enterprise GCP/AWS infrastructure, Kubernetes orchestration, high availability.', match: 69 },
      { id: 'devops', title: 'DevOps / MLOps Engineer', desc: 'CI/CD automation, Terraform, Kubernetes, infrastructure monitoring.', match: 72 },
    ];
    if (predictions.length > 0) {
      return predictions.map(p => ({
        id: p.id,
        title: p.title,
        desc: p.description,
        match: p.matchPercentage,
      }));
    }
    return baseRoles;
  }, [predictions]);

  // Global search multi-category filtered results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { careers: [], skills: [], projects: [], roadmap: [], totalCount: 0 };

    // 1. Careers
    const matchedCareers = allRoles.filter(
      r => r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q)
    ).slice(0, 3);

    // 2. Skills
    const matchedSkills = skills.filter(
      s => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    ).slice(0, 4);

    // 3. Projects
    const candidateProjects = [
      ...recommendedProjects.map(p => ({
        id: p.id,
        title: p.title,
        desc: p.description,
        tech: p.keySkillsLearned.slice(0, 3).join(', '),
      })),
      ...(resumeData?.projects || []).map((p, idx) => ({
        id: `res-proj-${idx}`,
        title: p.title,
        desc: p.description,
        tech: p.techStack.slice(0, 3).join(', '),
      })),
    ];
    const matchedProjects = candidateProjects.filter(
      p => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.tech.toLowerCase().includes(q)
    ).slice(0, 3);

    // 4. Roadmap Stages
    const matchedRoadmap = roadmapStages.filter(
      s => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.skillsToMaster.some(sk => sk.toLowerCase().includes(q))
    ).slice(0, 3);

    const totalCount = matchedCareers.length + matchedSkills.length + matchedProjects.length + matchedRoadmap.length;

    return {
      careers: matchedCareers,
      skills: matchedSkills,
      projects: matchedProjects,
      roadmap: matchedRoadmap,
      totalCount,
    };
  }, [searchQuery, allRoles, skills, recommendedProjects, resumeData, roadmapStages]);

  const handleSelectResult = (targetPage: PageType) => {
    setCurrentPage(targetPage);
    if (setSearchQuery) setSearchQuery('');
    setIsSearchOpen(false);
  };

  const notifications = [
    {
      id: 1,
      title: 'ML Career Analysis Ready',
      desc: 'Top prediction match updated to 87% for Data Scientist.',
      time: '10m ago',
      icon: TrendingUp,
      color: 'text-indigo-600 bg-indigo-50',
    },
    {
      id: 2,
      title: 'Resume ATS Scorecard',
      desc: 'ATS score evaluated at 82/100 across 4 key vectors.',
      time: '1h ago',
      icon: Award,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      id: 3,
      title: 'Roadmap Milestone Milestone',
      desc: 'Step 2: Core Data Skills marked in progress.',
      time: '1d ago',
      icon: CheckCircle2,
      color: 'text-blue-600 bg-blue-50',
    },
  ];

  const handleOpenNotifications = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications) {
      setUnreadCount(0);
    }
  };

  const getInitials = (name?: string) => {
    if (!name) return 'AC';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <header className="sticky top-0 z-40 glass-navbar shadow-2xs transition-colors duration-300">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">

        {/* Brand & Logo */}
        <div
          onClick={() => setCurrentPage('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer select-none shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
            <Compass className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-sm text-slate-900 dark:text-white tracking-tight">CareerPilot</span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-700/60">
              AI
            </span>
          </div>
        </div>

        {/* Center Search Bar */}
        <div ref={searchContainerRef} className="flex-1 max-w-md hidden md:block relative">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery && setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setIsSearchOpen(false);
              }}
              placeholder="Search skills, career paths, projects, roadmap..."
              className="w-full pl-9 pr-8 py-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-white/60 dark:bg-slate-800/60 hover:bg-white/80 dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-indigo-500 text-xs font-medium text-slate-800 dark:text-white placeholder:text-slate-400 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery && setSearchQuery('');
                  setIsSearchOpen(false);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Instant Search Results Popover */}
          {isSearchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/80 dark:border-slate-700/80 py-2.5 z-50 animate-in fade-in zoom-in-95 duration-150 max-h-96 overflow-y-auto custom-scrollbar">
              {searchResults.totalCount > 0 ? (
                <div className="space-y-3">
                  {/* Careers Section */}
                  {searchResults.careers.length > 0 && (
                    <div className="px-2">
                      <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3 text-indigo-500" />
                        <span>Career Paths ({searchResults.careers.length})</span>
                      </div>
                      <div className="space-y-0.5 mt-1">
                        {searchResults.careers.map((career) => (
                          <div
                            key={career.id}
                            onClick={() => handleSelectResult('career-prediction')}
                            className="px-2.5 py-2 rounded-xl hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 transition-colors flex items-center justify-between cursor-pointer group"
                          >
                            <div className="min-w-0 flex-1 pr-2">
                              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {career.title}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {career.desc}
                              </div>
                            </div>
                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60 shrink-0">
                              {career.match}% match
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills Section */}
                  {searchResults.skills.length > 0 && (
                    <div className="px-2">
                      <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Award className="w-3 h-3 text-emerald-500" />
                        <span>Verified Skills ({searchResults.skills.length})</span>
                      </div>
                      <div className="space-y-0.5 mt-1">
                        {searchResults.skills.map((skill) => (
                          <div
                            key={skill.id}
                            onClick={() => handleSelectResult('skill-intelligence')}
                            className="px-2.5 py-2 rounded-xl hover:bg-emerald-50/70 dark:hover:bg-emerald-950/40 transition-colors flex items-center justify-between cursor-pointer group"
                          >
                            <div className="min-w-0 flex-1 pr-2">
                              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                {skill.name}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                {skill.category} · {skill.level}
                              </div>
                            </div>
                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60 shrink-0">
                              {skill.proficiency}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Projects Section */}
                  {searchResults.projects.length > 0 && (
                    <div className="px-2">
                      <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <FolderGit2 className="w-3 h-3 text-blue-500" />
                        <span>Projects &amp; Capstones ({searchResults.projects.length})</span>
                      </div>
                      <div className="space-y-0.5 mt-1">
                        {searchResults.projects.map((proj) => (
                          <div
                            key={proj.id}
                            onClick={() => handleSelectResult('projects')}
                            className="px-2.5 py-2 rounded-xl hover:bg-blue-50/70 dark:hover:bg-blue-950/40 transition-colors flex items-center justify-between cursor-pointer group"
                          >
                            <div className="min-w-0 flex-1 pr-2">
                              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {proj.title}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {proj.tech}
                              </div>
                            </div>
                            <ArrowRight className="w-3 h-3 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Roadmap Section */}
                  {searchResults.roadmap.length > 0 && (
                    <div className="px-2">
                      <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Compass className="w-3 h-3 text-purple-500" />
                        <span>Roadmap Milestones ({searchResults.roadmap.length})</span>
                      </div>
                      <div className="space-y-0.5 mt-1">
                        {searchResults.roadmap.map((stage) => (
                          <div
                            key={stage.id}
                            onClick={() => handleSelectResult('projects')}
                            className="px-2.5 py-2 rounded-xl hover:bg-purple-50/70 dark:hover:bg-purple-950/40 transition-colors flex items-center justify-between cursor-pointer group"
                          >
                            <div className="min-w-0 flex-1 pr-2">
                              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                Step {stage.stepNumber}: {stage.title}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {stage.skillsToMaster.slice(0, 3).join(', ')}
                              </div>
                            </div>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded capitalize shrink-0 ${
                              stage.status === 'completed'
                                ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border border-emerald-200 dark:border-emerald-800'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}>
                              {stage.status.replace('_', ' ')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Empty state when no matches found */
                <div className="p-4 text-center space-y-2">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 dark:text-white">
                      No matching career, skill, or project found
                    </h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      No direct matches for &quot;{searchQuery}&quot;. Try searching for skills like &quot;Python&quot;, roles like &quot;Data Scientist&quot;, or capstones like &quot;MLOps&quot;.
                    </p>
                  </div>
                  <div className="pt-2 flex items-center justify-center gap-2">
                    <button
                      onClick={() => {
                        setIsSearchOpen(false);
                        openAssistantPanel();
                      }}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60 text-[10px] font-bold hover:bg-indigo-100 transition-colors cursor-pointer"
                    >
                      Ask AI Voice Mentor
                    </button>
                    <button
                      onClick={() => handleSelectResult('skill-intelligence')}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      View All Skills
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions, Notifications & Avatar */}
        <div className="flex items-center gap-2 sm:gap-2.5">

          {/* ATS Status Pill */}
          {resumeData ? (
            <button
              onClick={() => setCurrentPage('resume-analyzer')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200/80 dark:border-emerald-700/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-colors cursor-pointer"
              title="ATS Score breakdown"
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>ATS {resumeData.resumeScore}/100</span>
            </button>
          ) : (
            <button
              onClick={onOpenUpload}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 border border-indigo-200/80 dark:border-indigo-700/60 text-xs font-bold transition-colors cursor-pointer"
            >
              <UploadCloud className="w-3.5 h-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <span>Upload Resume</span>
            </button>
          )}

          {/* AI Career Assistant Pill */}
          <button
            onClick={openAssistantPanel}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-xs font-bold hover:opacity-95 active:scale-95 transition-all cursor-pointer shadow-xs"
            title="Open Multilingual AI Assistant (English / தமிழ் / हिन्दी)"
          >
            <Bot className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">AI Voice Mentor</span>
            <span className="text-[10px] font-mono bg-white/20 px-1 rounded hidden md:inline">EN • தமிழ் • HI</span>
          </button>

          {/* Dark / Bright Mode Toggle */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/70 dark:bg-slate-800/80 text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-all cursor-pointer shadow-2xs group"
              title={themeMode === 'dark' ? 'Switch to Bright Aurora Mode' : 'Switch to Dark Galaxy Mode'}
              aria-label="Toggle Theme Mode"
            >
              {themeMode === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600 group-hover:-rotate-12 transition-transform duration-300" />
              )}
            </button>
          )}

          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={handleOpenNotifications}
              className={`p-2 rounded-xl border transition-all cursor-pointer relative shadow-2xs hover:scale-105 active:scale-95 ${
                showNotifications
                  ? 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                  : 'bg-white/80 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
              title="Notifications"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-indigo-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
              )}
            </button>

            {/* Notifications Popover */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/80 dark:border-slate-800 py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">Notifications</span>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">3 New</span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto custom-scrollbar">
                  {notifications.map((n) => {
                    const Icon = n.icon;
                    return (
                      <div key={n.id} className="p-3 hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-colors flex items-start gap-3 cursor-pointer">
                        <div className={`p-2 rounded-lg ${n.color} shrink-0`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="space-y-0.5 min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{n.title}</h4>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500">{n.time}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">{n.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="px-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Student Profile Avatar */}
          <button
            onClick={() => setCurrentPage('profile')}
            className="flex items-center gap-2 p-1 pl-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Candidate Profile"
            aria-label="Profile"
          >
            <div className="w-6 h-6 rounded-md bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center">
              {getInitials(userProfile?.name)}
            </div>
            <span className="hidden md:inline text-xs font-bold text-slate-700 max-w-[90px] truncate">
              {userProfile?.name?.split(' ')[0] || 'Alex'}
            </span>
          </button>

          {/* Sign Out Button */}
          {onLogout && (
            <button
              onClick={onLogout}
              className="hidden sm:flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-semibold transition-all cursor-pointer"
              title="Sign Out of Student Account"
              aria-label="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="text-[11px]">Sign Out</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          {setMobileMenuOpen && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          )}

        </div>
      </div>
    </header>
  );
};
