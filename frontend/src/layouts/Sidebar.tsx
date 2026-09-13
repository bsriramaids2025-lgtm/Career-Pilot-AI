import React from 'react';
import {
  LayoutDashboard,
  BrainCircuit,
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
  Sparkles,
  Target,
  Award,
  X,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  skillGapsCount: number;
  projectsCount: number;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  skillGapsCount,
  projectsCount,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const menuItems = [
    {
      group: 'Core Intelligence',
      items: [
        { id: 'student_dashboard', label: 'Student Dashboard', icon: LayoutDashboard, badge: 'Phase 15' },
        { id: '3d_core', label: 'Career Intelligence Hub', icon: BrainCircuit, badge: 'Interactive' },
        { id: 'career_readiness', label: 'Career Readiness Index', icon: Award, badge: 'Phase 8' },
        { id: 'placement_ml', label: 'Placement ML & SHAP', icon: TrendingUp, badge: '87.4%' },
        { id: 'role_alignment', label: 'Role Alignment Matrix', icon: Target, badge: 'Phase 5' },
        { id: 'skill_gap', label: 'Skill Gap Analysis', icon: Sliders, count: skillGapsCount },
      ],
    },
    {
      group: 'Career Acceleration',
      items: [
        { id: 'resume_ats', label: 'Resume ATS Optimizer', icon: FileText, badge: '88 ATS' },
        { id: 'company_match', label: 'Company Compatibility', icon: Building2 },
        { id: 'roadmap', label: 'Learning Roadmap', icon: MapPin },
        { id: 'learning_resources', label: 'Learning Resources', icon: BookOpen, badge: 'Phase 13' },
        { id: 'ai_mentor', label: 'AI Career Mentor', icon: BotMessageSquare, badge: 'Gemini' },
        { id: 'interview_prep', label: 'Mock Interview Prep', icon: Mic, badge: 'Phase 14' },
      ],
    },
    {
      group: 'Portfolio & Management',
      items: [
        { id: 'admin_dashboard', label: 'Admin Dashboard', icon: ShieldCheck, badge: 'Phase 16' },
        { id: 'create_project', label: 'Create New Project', icon: FolderPlus, highlight: true },
        { id: 'profile', label: 'Profile & JWT Security', icon: ShieldCheck, badge: 'Phase 3' },
        { id: 'analytics', label: 'Progress & Audit Logs', icon: BarChart3 },
        { id: 'settings', label: 'System Settings', icon: Settings },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4 overflow-y-auto select-none">
      <div className="space-y-6">
        {/* Mobile Header Close Button */}
        <div className="flex items-center justify-between md:hidden pb-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Navigation Menu</span>
          <button
            onClick={onCloseMobile}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {menuItems.map((section, idx) => (
          <div key={idx} className="space-y-1.5">
            <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {section.group}
            </h3>

            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-bold border border-blue-200/80 dark:border-blue-800/80 shadow-2xs'
                        : item.highlight
                        ? 'bg-slate-50 dark:bg-slate-800/60 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50/50 border border-blue-100 dark:border-blue-900/40'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 flex-shrink-0 ${
                          isActive
                            ? 'text-blue-600 dark:text-blue-400'
                            : item.highlight
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`px-1.5 py-0.5 text-[10px] font-bold rounded ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}

                    {item.count !== undefined && item.count > 0 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Pro Tip Box matching Professional Polish design specs */}
      <div className="mt-8 p-3.5 bg-blue-50/80 dark:bg-blue-950/40 rounded-xl border border-blue-100 dark:border-blue-900/50 space-y-1">
        <div className="flex items-center gap-1.5 text-blue-800 dark:text-blue-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>Pro Tip</span>
        </div>
        <p className="text-[11px] text-blue-700/90 dark:text-blue-300/80 leading-relaxed font-normal">
          Explore the <strong>Career Intelligence Hub</strong> to visually orbit your skills, company compatibility, and placement readiness in real-time.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-col flex-shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[80vw] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-10 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

