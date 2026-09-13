import React, { useState } from 'react';
import {
  LayoutDashboard,
  UserCheck,
  FileText,
  Target,
  BrainCircuit,
  Award,
  Sliders,
  MapPin,
  BarChart3,
  TrendingUp,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Mic,
  ShieldCheck,
} from 'lucide-react';

interface UserJourneyBarProps {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
}

export interface JourneyStep {
  stepNumber: number;
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    stepNumber: 1,
    id: 'student_dashboard',
    title: 'Student Dashboard',
    description: 'Centralized career cockpit & overall progress',
    icon: LayoutDashboard,
  },
  {
    stepNumber: 2,
    id: 'settings',
    title: 'Create Profile',
    description: 'Configure academic benchmarks & target details',
    icon: UserCheck,
  },
  {
    stepNumber: 2,
    id: 'resume_ats',
    title: 'Upload Resume',
    description: 'Parse ATS compliance & extract verified skills',
    icon: FileText,
  },
  {
    stepNumber: 3,
    id: 'role_alignment',
    title: 'Select Target Role',
    description: 'Align TF-IDF similarity with target engineering role',
    icon: Target,
  },
  {
    stepNumber: 4,
    id: '3d_core',
    title: 'Analyze Career Intelligence',
    description: 'Explore skill galaxy map & career intelligence core',
    icon: BrainCircuit,
  },
  {
    stepNumber: 5,
    id: 'career_readiness',
    title: 'View Readiness',
    description: 'Inspect overall Readiness Index score & sub-scores',
    icon: Award,
  },
  {
    stepNumber: 6,
    id: 'skill_gap',
    title: 'View Skill Gaps',
    description: 'Evaluate critical gaps & D3 skill tree nodes',
    icon: Sliders,
  },
  {
    stepNumber: 7,
    id: 'roadmap',
    title: 'Follow Roadmap',
    description: 'Execute phase milestones & export PDF/CSV',
    icon: MapPin,
  },
  {
    stepNumber: 8,
    id: 'learning_resources',
    title: 'Study Resources',
    description: 'Explore YouTube, docs, courses, practice & books',
    icon: BookOpen,
  },
  {
    stepNumber: 9,
    id: 'interview_prep',
    title: 'Mock Interview Prep',
    description: 'Practice HR STAR, technical questions, coding & AI mock',
    icon: Mic,
  },
  {
    stepNumber: 10,
    id: 'analytics',
    title: 'Track Progress',
    description: 'Monitor execution logs & historical growth',
    icon: BarChart3,
  },
  {
    stepNumber: 11,
    id: 'placement_ml',
    title: 'Recalculate Intelligence',
    description: 'Run ML placement probability & feature tuner',
    icon: TrendingUp,
  },
  {
    stepNumber: 12,
    id: 'admin_dashboard',
    title: 'Admin Operations',
    description: 'Manage student cohorts, partners, dataset & reports',
    icon: ShieldCheck,
  },
];

export const UserJourneyBar: React.FC<UserJourneyBarProps> = ({ activeTab, setActiveTab }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Find active step index
  const activeStep = JOURNEY_STEPS.find((s) => s.id === activeTab);
  const activeStepNum = activeStep ? activeStep.stepNumber : 1;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden transition-all">
      {/* Header Bar */}
      <div className="p-3.5 px-5 bg-slate-900 dark:bg-slate-950 text-white flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-100">
                Career Intelligence 9-Step User Journey
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded font-mono">
                Step {activeStepNum} of 9
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          aria-label={isCollapsed ? 'Expand 9-Step User Journey' : 'Collapse 9-Step User Journey'}
        >
          <span>{isCollapsed ? 'Show Journey Steps' : 'Minimize'}</span>
          {isCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Stepper Grid Bar */}
      {!isCollapsed && (
        <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-[900px]">
            {JOURNEY_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeTab === step.id;
              const isPast = step.stepNumber < activeStepNum;

              return (
                <React.Fragment key={step.id}>
                  <button
                    onClick={() => setActiveTab(step.id)}
                    className={`flex-1 p-3 rounded-xl border text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'bg-blue-600 text-white border-blue-700 shadow-md ring-2 ring-blue-100 dark:ring-blue-900/50'
                        : isPast
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100/80'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded font-mono ${
                          isActive
                            ? 'bg-blue-800 text-white'
                            : isPast
                            ? 'bg-emerald-200 dark:bg-emerald-800 text-emerald-900 dark:text-emerald-100'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        Step {step.stepNumber}
                      </span>

                      {isPast ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                      )}
                    </div>

                    <h3 className="text-xs font-bold truncate">{step.title}</h3>
                    <p
                      className={`text-[10px] truncate mt-0.5 ${
                        isActive ? 'text-blue-100' : isPast ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-400 dark:text-slate-400'
                      }`}
                    >
                      {step.description}
                    </p>
                  </button>

                  {idx < JOURNEY_STEPS.length - 1 && (
                    <ChevronRight
                      className={`w-3.5 h-3.5 flex-shrink-0 ${
                        step.stepNumber < activeStepNum ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
