import React, { useState } from 'react';
import { PageType } from '../types';
import {
  LayoutDashboard,
  FileSearch,
  Brain,
  TrendingUp,
  Target,
  MapPin,
  FolderGit2,
  Bot,
  User,
  Settings,
  HelpCircle,
  MessageSquarePlus,
  ChevronLeft,
  ChevronRight,
  Compass,
  CheckCircle2,
  X,
  Sliders,
  Building2,
  MessageSquare,
  Lightbulb,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  onLogout?: () => void;
}

interface NavItem {
  id: PageType;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  setCurrentPage,
  collapsed,
  setCollapsed,
  mobileOpen = false,
  onCloseMobile,
  onLogout,
}) => {
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

  const primaryNav: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'resume-analyzer', label: 'Resume Analyzer', icon: FileSearch },
    { id: 'skill-intelligence', label: 'My Skills', icon: Brain },
    { id: 'career-prediction', label: 'Career Paths', icon: TrendingUp },
    { id: 'what-if-sim', label: 'What-If Simulator', icon: Sliders, badge: 'SHAP' },
    { id: 'company-match', label: 'Company Matches', icon: Building2, badge: 'Tier 1' },
    { id: 'interview-prep', label: 'Mock Interview', icon: MessageSquare, badge: 'AI Voice' },
    { id: 'skill-gap', label: 'Skill Gap', icon: Target },
    { id: 'projects', label: 'Projects & Capstones', icon: FolderGit2, badge: 'Portfolio' },
    { id: 'idea-lab', label: 'Idea Lab & Perspective', icon: Lightbulb, badge: 'Studio' },
    { id: 'assistant', label: 'AI Career Assistant', icon: Bot, badge: 'AI' },
  ];

  const secondaryNav: NavItem[] = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (pageId: PageType) => {
    setCurrentPage(pageId);
    if (onCloseMobile) onCloseMobile();
  };

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setFeedbackSent(true);
    setTimeout(() => {
      setFeedbackSent(false);
      setShowFeedbackModal(false);
      setFeedbackText('');
    }, 2000);
  };

  const NavButton = ({ item }: { item: NavItem; key?: React.Key }) => {
    const Icon = item.icon;
    const isActive = currentPage === item.id;
    return (
      <button
        key={item.id}
        onClick={() => handleNavClick(item.id)}
        className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer group transition-all duration-200 ease-out transform active:scale-95 hover:translate-x-1 ${
          isActive
            ? 'bg-gradient-to-r from-indigo-600 via-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-500/25 ring-1 ring-white/20'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-800/70 hover:shadow-xs'
        }`}
        title={collapsed ? item.label : undefined}
      >
        {/* Animated Active Indicator Pill on Left */}
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-white shadow-xs animate-pulse" />
        )}

        <div className={`p-1 rounded-lg transition-transform duration-200 group-hover:scale-110 ${
          isActive ? 'bg-white/20' : 'group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/50'
        }`}>
          <Icon className={`w-4 h-4 shrink-0 transition-colors ${
            isActive ? 'text-white' : 'text-slate-400 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
          }`} />
        </div>

        {!collapsed && (
          <>
            <span className="truncate text-left flex-1 font-medium">{item.label}</span>
            {item.badge && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                isActive 
                  ? 'bg-white/25 text-white backdrop-blur-xs' 
                  : 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-800/60'
              }`}>
                {item.badge}
              </span>
            )}
          </>
        )}
      </button>
    );
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="lg:hidden fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-200"
        />
      )}

      <aside
        className={`fixed top-14 left-0 bottom-0 z-30 glass-sidebar transition-all duration-300 flex flex-col justify-between ${
          mobileOpen ? 'translate-x-0 w-60' : '-translate-x-full lg:translate-x-0'
        } ${collapsed ? 'lg:w-14' : 'lg:w-60'}`}
      >
        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto py-3 px-2 space-y-4 custom-scrollbar">

          {/* Group 1: Core Navigation */}
          <div className="space-y-0.5">
            {!collapsed && (
              <div className="px-3 pt-1 pb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Core Modules
              </div>
            )}
            {primaryNav.map((item) => (
              <NavButton key={item.id} item={item} />
            ))}
          </div>

          {/* Group 2: Account & Settings */}
          <div className="border-t border-slate-100 space-y-0.5 pt-3">
            {!collapsed && (
              <div className="px-3 pt-1 pb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Preferences
              </div>
            )}
            {secondaryNav.map((item) => (
              <NavButton key={item.id} item={item} />
            ))}
          </div>

        </div>

        {/* Bottom Section: Help / Feedback & Collapse Toggle */}
        <div className="p-2 border-t border-slate-100 space-y-1.5">
          
          {/* Help & Feedback CTA */}
          <button
            onClick={() => setShowFeedbackModal(true)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer ${
              collapsed ? 'justify-center' : ''
            }`}
            title="Help / Feedback"
          >
            <HelpCircle className="w-4 h-4 text-slate-400 shrink-0" />
            {!collapsed && <span>Help &amp; Feedback</span>}
          </button>

          {/* Sign Out CTA */}
          {onLogout && (
            <button
              onClick={onLogout}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer ${
                collapsed ? 'justify-center' : ''
              }`}
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4 text-rose-400 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </button>
          )}

          {/* Collapse Sidebar Button (Desktop only) */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex w-full items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* Help & Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <MessageSquarePlus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Send Feedback or Get Help</h3>
                  <p className="text-[11px] text-slate-500">We appreciate your suggestions for CareerPilot AI</p>
                </div>
              </div>
              <button
                onClick={() => setShowFeedbackModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {feedbackSent ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Thank you! Your feedback has been received.</span>
              </div>
            ) : (
              <form onSubmit={handleSendFeedback} className="space-y-3 text-xs">
                <textarea
                  required
                  rows={4}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Tell us what you like or what could be improved with your career intelligence experience..."
                  className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 bg-slate-50 text-slate-800 text-xs resize-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowFeedbackModal(false)}
                    className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors"
                  >
                    Submit Feedback
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
