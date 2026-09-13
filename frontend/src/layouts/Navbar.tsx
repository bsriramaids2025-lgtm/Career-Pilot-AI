import React, { useState, useRef, useEffect } from 'react';
import { UserProfile } from '../types';
import {
  Sparkles,
  Bell,
  Plus,
  BrainCircuit,
  Search,
  X,
  TrendingUp,
  Sliders,
  FileText,
  Building2,
  MapPin,
  BotMessageSquare,
  Mic,
  FolderPlus,
  BarChart3,
  Settings,
  ArrowRight,
  Sun,
  Moon,
  Menu,
} from 'lucide-react';

interface NavbarProps {
  user: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCreateProject: () => void;
  systemStatus: 'online' | 'analyzing' | 'offline';
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  onToggleMobileSidebar?: () => void;
  onOpenAuthModal?: () => void;
}

interface SearchSection {
  id: string;
  label: string;
  category: string;
  description: string;
  keywords: string[];
  icon: React.ElementType;
}

const SEARCHABLE_SECTIONS: SearchSection[] = [
  {
    id: '3d_core',
    label: 'Career Intelligence Hub',
    category: 'Core Intelligence',
    description: 'Interactive skill network and role orbits',
    keywords: ['2d', '3d', 'skills', 'orbit', 'nodes', 'core', 'interactive', 'graph'],
    icon: BrainCircuit,
  },
  {
    id: 'placement_ml',
    label: 'Placement Readiness Predictor',
    category: 'Core Intelligence',
    description: 'ML placement probability, SHAP explainability & feature tuner',
    keywords: ['ml', 'prediction', 'probability', 'readiness', 'lpa', 'salary', 'shap', 'xgboost', 'ctc'],
    icon: TrendingUp,
  },
  {
    id: 'skill_gap',
    label: 'Skill Gap Analysis',
    category: 'Core Intelligence',
    description: 'Benchmark target roles vs current skills & priority actions',
    keywords: ['skill', 'gap', 'analysis', 'benchmark', 'priority', 'learning', 'target'],
    icon: Sliders,
  },
  {
    id: 'resume_ats',
    label: 'Resume ATS Optimizer',
    category: 'Career Acceleration',
    description: 'ATS score analyzer, keyword gap scanner & bullet improver',
    keywords: ['resume', 'ats', 'optimizer', 'score', 'analyzer', 'keywords', 'bullet', 'formatting'],
    icon: FileText,
  },
  {
    id: 'company_match',
    label: 'Company Compatibility Matrix',
    category: 'Career Acceleration',
    description: 'Target company cultural, technical bar & salary matching',
    keywords: ['company', 'match', 'compatibility', 'stripe', 'google', 'openai', 'microsoft', 'lpa', 'compensation'],
    icon: Building2,
  },
  {
    id: 'roadmap',
    label: 'Learning Roadmap',
    category: 'Career Acceleration',
    description: 'Structured phase milestones, hours, skills & export PDF/CSV',
    keywords: ['roadmap', 'learning', 'milestones', 'export', 'pdf', 'csv', 'download', 'phases'],
    icon: MapPin,
  },
  {
    id: 'ai_mentor',
    label: 'AI Career Mentor',
    category: 'Career Acceleration',
    description: 'Gemini-powered AI tech career advisor & system design coach',
    keywords: ['ai', 'mentor', 'gemini', 'chat', 'career', 'coach', 'questions', 'system design'],
    icon: BotMessageSquare,
  },
  {
    id: 'interview_prep',
    label: 'Mock Technical Interview Prep',
    category: 'Career Acceleration',
    description: 'High-frequency technical & system design practice questions',
    keywords: ['mock', 'interview', 'prep', 'technical', 'practice', 'questions', 'system design'],
    icon: Mic,
  },
  {
    id: 'create_project',
    label: 'Create New Project',
    category: 'Portfolio & Management',
    description: 'Multi-step project creation wizard & tech stack builder',
    keywords: ['create', 'project', 'wizard', 'portfolio', 'new', 'tech stack', 'budget'],
    icon: FolderPlus,
  },
  {
    id: 'analytics',
    label: 'Progress & Audit Logs',
    category: 'Portfolio & Management',
    description: 'System audit logs, execution metrics & history tracking',
    keywords: ['progress', 'analytics', 'audit', 'logs', 'system', 'history', 'metrics'],
    icon: BarChart3,
  },
  {
    id: 'settings',
    label: 'System Settings',
    category: 'Portfolio & Management',
    description: 'User profile, target roles, LPA expectations & configurations',
    keywords: ['settings', 'system', 'profile', 'user', 'lpa', 'expected salary', 'configuration'],
    icon: Settings,
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  user,
  setActiveTab,
  onOpenCreateProject,
  systemStatus,
  theme = 'light',
  onToggleTheme,
  onToggleMobileSidebar,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter sections based on query
  const filteredSections = SEARCHABLE_SECTIONS.filter((sec) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      sec.label.toLowerCase().includes(q) ||
      sec.category.toLowerCase().includes(q) ||
      sec.description.toLowerCase().includes(q) ||
      sec.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard navigation & shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcut Ctrl+K or Cmd+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
        return;
      }

      if (!isOpen) return;

      if (e.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredSections.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredSections.length) % Math.max(1, filteredSections.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredSections[selectedIndex]) {
          handleSelectTab(filteredSections[selectedIndex].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredSections, selectedIndex]);

  // Reset selectedIndex when filter changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    setSearchQuery('');
    inputRef.current?.blur();
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 flex-shrink-0 z-30 sticky top-0 shadow-xs gap-3">
      {/* Brand Logo & Mobile Toggle */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <button
          onClick={onToggleMobileSidebar}
          className="p-2 md:hidden rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          title="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          onClick={() => setActiveTab('3d_core')}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-colors">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                CareerPilot<span className="text-blue-600 dark:text-blue-400">.AI</span>
              </h1>
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded uppercase tracking-wider">
                OS v2.4
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Career Intelligence System</p>
          </div>
        </button>

        {/* AI System Status Indicator */}
        <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-800 ml-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${
                systemStatus === 'online'
                  ? 'bg-emerald-500 animate-pulse'
                  : systemStatus === 'analyzing'
                  ? 'bg-amber-500 animate-ping'
                  : 'bg-slate-400'
              }`}
            />
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {systemStatus === 'online'
                ? 'ML Inference Engine Active'
                : systemStatus === 'analyzing'
                ? 'Processing AI Pipeline...'
                : 'Offline'}
            </span>
          </div>
        </div>
      </div>

      {/* Global Search Bar */}
      <div ref={searchContainerRef} className="relative flex-1 max-w-md mx-2">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder="Search sections (e.g. AI Mentor, Skill Gap, Resume ATS)..."
            className="w-full pl-9 pr-16 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/50 transition-all shadow-2xs"
          />
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {searchQuery ? (
              <button
                onClick={() => {
                  setSearchQuery('');
                  inputRef.current?.focus();
                }}
                className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-2xs">
                ⌘K
              </kbd>
            )}
          </div>
        </div>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 overflow-hidden max-h-96 flex flex-col">
            <div className="p-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span>{searchQuery ? `Search results (${filteredSections.length})` : 'Jump to Section'}</span>
              <span className="text-slate-400 dark:text-slate-500 font-normal">Use ↑↓ and Enter to navigate</span>
            </div>

            <div className="overflow-y-auto p-1.5 space-y-1">
              {filteredSections.length > 0 ? (
                filteredSections.map((sec, idx) => {
                  const Icon = sec.icon;
                  const isSelected = idx === selectedIndex;

                  return (
                    <button
                      key={sec.id}
                      onClick={() => handleSelectTab(sec.id)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/90 dark:bg-blue-950/80 text-blue-900 dark:text-blue-100 border border-blue-200 dark:border-blue-800'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            isSelected ? 'bg-blue-600 text-white shadow-2xs' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{sec.label}</span>
                            <span className="px-1.5 py-0.2 text-[9px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-700">
                              {sec.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{sec.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-slate-400 pl-2">
                        {isSelected && <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="p-6 text-center text-slate-500 dark:text-slate-400 text-xs">
                  No matching application section found for "<strong className="text-slate-700 dark:text-slate-200">{searchQuery}</strong>".
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Theme Mode Toggle Button */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon className="w-4 h-4 text-slate-700" /> : <Sun className="w-4 h-4 text-amber-400" />}
        </button>

        {/* Create Project CTA Button */}
        <button
          onClick={onOpenCreateProject}
          className="flex items-center gap-2 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Project</span>
        </button>

        {/* Quick Mentor Trigger */}
        <button
          onClick={() => setActiveTab('ai_mentor')}
          className="hidden md:flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>AI Mentor</span>
        </button>

        {/* Notifications */}
        <button
          onClick={() => setActiveTab('analytics')}
          className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 relative transition-colors cursor-pointer"
          title="Notifications & System Logs"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white dark:ring-slate-900" />
        </button>

        {/* User Profile Pill */}
        <button
          onClick={() => setActiveTab('profile')}
          className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800 hover:opacity-80 transition-opacity cursor-pointer text-left"
          title="Open Profile & JWT Security"
        >
          <img
            src={user.avatar}
            alt={user.fullName}
            className="w-8 h-8 rounded-full object-cover border border-slate-300 dark:border-slate-700 ring-2 ring-slate-100 dark:ring-slate-800"
          />
          <div className="hidden xl:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{user.fullName}</span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight">CGPA {user.cgpa} • {user.targetRole}</span>
          </div>
        </button>
      </div>
    </header>
  );
};

