import React, { useState, useEffect } from 'react';
import {
  UserProfile,
  Skill,
  SkillGapItem,
  MLPrediction,
  RoadmapNode,
  ResumeAnalysis,
} from '../types';
import {
  BrainCircuit,
  FileText,
  TrendingUp,
  Sliders,
  MapPin,
  Target,
  CheckCircle2,
  Circle,
  Plus,
  ArrowRight,
  Sparkles,
  Award,
  Zap,
  BookOpen,
  Mic,
  BotMessageSquare,
  Building2,
  Calendar,
  CheckSquare,
  Clock,
  RefreshCw,
  Edit3,
} from 'lucide-react';
import { apiService } from '../services/apiService';

interface StudentDashboardViewProps {
  user: UserProfile;
  skills: Skill[];
  skillGaps: SkillGapItem[];
  prediction: MLPrediction;
  roadmap: RoadmapNode[];
  resumeAnalysis: ResumeAnalysis;
  onNavigate: (tabId: string) => void;
  onUpdateUser?: (updated: UserProfile) => void;
}

interface TaskItem {
  id: string;
  title: string;
  category: string;
  estimatedMinutes: number;
  completed: boolean;
  priority: 'High' | 'Medium' | 'Low';
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  user,
  skills,
  skillGaps,
  prediction,
  roadmap,
  resumeAnalysis,
  onNavigate,
  onUpdateUser,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [editingGoal, setEditingGoal] = useState<boolean>(false);
  const [targetRoleInput, setTargetRoleInput] = useState<string>(user.targetRole || 'Full Stack Engineer');
  const [targetCompanyInput, setTargetCompanyInput] = useState<string>(user.targetCompany || 'Tier-1 Tech Companies');

  // Today's Tasks local state
  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: 'task_1',
      title: 'Review System Design URL Shortener Architecture',
      category: 'Interview Prep',
      estimatedMinutes: 20,
      completed: false,
      priority: 'High',
    },
    {
      id: 'task_2',
      title: 'Practice Redis Caching & Pub/Sub in Node.js',
      category: 'Skill Gap',
      estimatedMinutes: 35,
      completed: false,
      priority: 'High',
    },
    {
      id: 'task_3',
      title: 'Optimize Resume ATS Keywords for Microservices',
      category: 'Resume',
      estimatedMinutes: 15,
      completed: true,
      priority: 'Medium',
    },
    {
      id: 'task_4',
      title: 'Solve 1 LeetCode Two Sum Array Problem',
      category: 'Coding',
      estimatedMinutes: 25,
      completed: false,
      priority: 'Medium',
    },
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [newTaskCategory, setNewTaskCategory] = useState<string>('General');
  const [newTaskPriority, setNewTaskPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [isAddingTask, setIsAddingTask] = useState<boolean>(false);

  useEffect(() => {
    // Fetch unified dashboard summary from backend if available
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const res = await apiService.getDashboardSummary();
        if (res && res.todaysTasks) {
          setTasks(res.todaysTasks);
        }
      } catch (err) {
        console.warn('Fallback to props for Student Dashboard summary');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask: TaskItem = {
      id: `task_${Date.now()}`,
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      estimatedMinutes: 20,
      completed: false,
      priority: newTaskPriority,
    };
    setTasks((prev) => [newTask, ...prev]);
    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  const handleSaveGoal = () => {
    if (onUpdateUser) {
      onUpdateUser({
        ...user,
        targetRole: targetRoleInput,
        targetCompany: targetCompanyInput,
      });
    }
    setEditingGoal(false);
  };

  const handleGenerateAiTasks = () => {
    // Dynamically generate daily tasks tailored to user's missing skills
    const topMissing = skillGaps.slice(0, 2).map((g) => g.skillName);
    const generated: TaskItem[] = [
      {
        id: `ai_task_${Date.now()}_1`,
        title: `Practice ${topMissing[0] || 'System Design'} Core Concepts & 15-min Hands-on Lab`,
        category: 'Skill Gap',
        estimatedMinutes: 30,
        completed: false,
        priority: 'High',
      },
      {
        id: `ai_task_${Date.now()}_2`,
        title: `Mock Interview: STAR Behavioral Scenario for ${user.targetRole || 'Engineering'}`,
        category: 'Interview Prep',
        estimatedMinutes: 20,
        completed: false,
        priority: 'High',
      },
      {
        id: `ai_task_${Date.now()}_3`,
        title: `Verify 2 Projects on GitHub Portfolio for ${user.targetRole}`,
        category: 'Portfolio',
        estimatedMinutes: 25,
        completed: false,
        priority: 'Medium',
      },
    ];
    setTasks((prev) => [...generated, ...prev]);
  };

  // Calculations
  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const taskProgressPercent = tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0;

  const completedRoadmapNodes = roadmap.filter((r) => r.status === 'completed').length;
  const totalRoadmapNodes = roadmap.length;
  const roadmapPercent = totalRoadmapNodes > 0 ? Math.round((completedRoadmapNodes / totalRoadmapNodes) * 100) : 65;
  const currentRoadmapNode = roadmap.find((r) => r.status === 'in_progress') || roadmap[1] || roadmap[0];

  const placementProbability = prediction.placementProbability || 87.4;
  const atsScore = resumeAnalysis.overallScore || 88;

  return (
    <div className="space-y-8 pb-12">
      {/* Banner / Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-xl">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold tracking-wide text-blue-100">
              <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
              Phase 15 Unified Student Dashboard
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Welcome Back, {user.fullName || 'Alex'}!
            </h1>
            <p className="text-blue-100 max-w-2xl text-sm sm:text-base">
              Here is your centralized real-time career progress cockpit. Track ATS resume compliance, ML placement probability, verified skills, roadmap milestones, and daily tasks.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-center">
              <span className="text-xs text-blue-100 font-medium block">Career Readiness Index</span>
              <span className="text-2xl font-bold text-white">84 <span className="text-xs text-blue-200">/ 100</span></span>
            </div>
            <button
              onClick={() => onNavigate('career_readiness')}
              className="px-4 py-3 rounded-xl bg-white text-indigo-700 font-semibold text-sm hover:bg-blue-50 transition shadow-md flex items-center justify-center gap-2"
            >
              <Award className="h-4 w-4" />
              Detailed Readiness
            </button>
          </div>
        </div>
      </div>

      {/* Top Metric Cards (Resume Score, Placement Chance, Skills, Missing Skills) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* 1. Resume Score */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Resume ATS Score
              </span>
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                <FileText className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {atsScore}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">/ 100 ATS</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300">
                ATS Optimized
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">High Parser Rate</span>
            </div>
          </div>
          <button
            onClick={() => onNavigate('resume_ats')}
            className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 w-full flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700"
          >
            <span>Optimize Resume</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 2. Placement Chance */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Placement Chance
              </span>
              <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {placementProbability}%
              </span>
              <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">High Chance</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-300">
                TreeSHAP Grounded
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">CGPA + Skills</span>
            </div>
          </div>
          <button
            onClick={() => onNavigate('placement_ml')}
            className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 w-full flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
          >
            <span>Run ML Predictor</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 3. Verified Skills */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Verified Skills
              </span>
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
                <Target className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {skills.filter((s) => s.verified).length}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">of {skills.length} Total</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300">
                Top: {skills[0]?.skillName || 'React'}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{skills[0]?.level || '90%'} Proficient</span>
            </div>
          </div>
          <button
            onClick={() => onNavigate('role_alignment')}
            className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 w-full flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700"
          >
            <span>Skill Matrix</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 4. Missing Skills */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Missing Skill Gaps
              </span>
              <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
                <Sliders className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {skillGaps.length}
              </span>
              <span className="text-xs font-medium text-amber-600 dark:text-amber-400">Action Required</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300">
                Urgent: {skillGaps[0]?.skillName || 'Docker'}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Phase 3 Gap</span>
            </div>
          </div>
          <button
            onClick={() => onNavigate('skill_gap')}
            className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 w-full flex items-center justify-between text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-700"
          >
            <span>Bridge Skill Gaps</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Grid: Left Column (Current Goal, Roadmap, Skills Breakdown), Right Column (Today's Tasks, Quick Jumps) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2 cols wide) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Current Goal Widget */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">Current Target Goal</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Target role and placement roadmap direction</p>
                </div>
              </div>
              <button
                onClick={() => setEditingGoal(!editingGoal)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 bg-slate-100 dark:bg-slate-700/60 px-3 py-1.5 rounded-lg transition"
              >
                <Edit3 className="h-3.5 w-3.5" />
                {editingGoal ? 'Cancel' : 'Edit Goal'}
              </button>
            </div>

            {editingGoal ? (
              <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Target Role</label>
                    <input
                      type="text"
                      value={targetRoleInput}
                      onChange={(e) => setTargetRoleInput(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Target Companies</label>
                    <input
                      type="text"
                      value={targetCompanyInput}
                      onChange={(e) => setTargetCompanyInput(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={handleSaveGoal}
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition"
                  >
                    Save Target Goal
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl p-4 border border-slate-100 dark:border-slate-700/60">
                <div className="space-y-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Target Role</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white block">
                    {user.targetRole || 'Full Stack Engineer'}
                  </span>
                  <span className="text-xs text-purple-600 dark:text-purple-400 font-medium inline-block">High Demand</span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Target Companies</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white block">
                    {user.targetCompany || 'Tier-1 Tech Companies'}
                  </span>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium inline-block">87% Match</span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Target Placement Window</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white block">
                    Dec 2026 (Campus Drives)
                  </span>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium inline-block">On Track</span>
                </div>
              </div>
            )}
          </div>

          {/* Roadmap Progress Widget */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">Learning Roadmap Progress</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {completedRoadmapNodes} of {totalRoadmapNodes} Milestones Completed ({roadmapPercent}%)
                  </p>
                </div>
              </div>

              <button
                onClick={() => onNavigate('roadmap')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span>Full Roadmap</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-600 dark:text-slate-300">Milestone Progress</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">{roadmapPercent}% Completed</span>
              </div>
              <div className="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                  style={{ width: `${roadmapPercent}%` }}
                />
              </div>
            </div>

            {/* Active Milestone Card */}
            {currentRoadmapNode && (
              <div className="bg-blue-50/60 dark:bg-blue-950/30 rounded-xl p-4 border border-blue-200 dark:border-blue-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white">
                      Current Focus
                    </span>
                    <span className="text-xs font-semibold text-blue-900 dark:text-blue-200">
                      {currentRoadmapNode.phase}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {currentRoadmapNode.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {currentRoadmapNode.description}
                  </p>
                </div>

                <button
                  onClick={() => onNavigate('roadmap')}
                  className="shrink-0 px-3.5 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition"
                >
                  Continue Learning
                </button>
              </div>
            )}

            {/* Milestone Timeline Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {roadmap.slice(0, 3).map((node, idx) => {
                const isDone = node.status === 'completed';
                const isInProg = node.status === 'in_progress';

                return (
                  <div
                    key={node.id || `node_${idx}`}
                    className={`p-3 rounded-lg border text-xs space-y-1.5 transition ${
                      isDone
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                        : isInProg
                        ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-500 dark:text-slate-400">{node.phase}</span>
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      ) : isInProg ? (
                        <Zap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      ) : (
                        <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                      )}
                    </div>
                    <p className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{node.title}</p>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block capitalize">
                      Status: {node.status.replace('_', ' ')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Verified Skills & Skill Gaps Overview Dual-Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Verified Skills */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Verified Skills
                </h3>
                <button
                  onClick={() => onNavigate('role_alignment')}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View All ({skills.length})
                </button>
              </div>

              <div className="space-y-3">
                {skills.slice(0, 4).map((skill, idx) => (
                  <div key={skill.id || (skill as any).skillName || skill.name || `skill_${idx}`} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {(skill as any).skillName || skill.name}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 font-medium">
                        {skill.level}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{
                          width: `${
                            skill.level === 10 || (skill.level as any) === 'Expert'
                              ? 95
                              : skill.level >= 7 || (skill.level as any) === 'Advanced'
                              ? 80
                              : skill.level >= 5 || (skill.level as any) === 'Intermediate'
                              ? 65
                              : 40
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Identified Missing Skills */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-amber-500" />
                  Missing Skills (Skill Gaps)
                </h3>
                <button
                  onClick={() => onNavigate('skill_gap')}
                  className="text-xs text-amber-600 dark:text-amber-400 hover:underline"
                >
                  Analyze ({skillGaps.length})
                </button>
              </div>

              <div className="space-y-2.5">
                {skillGaps.slice(0, 4).map((gap, idx) => (
                  <div
                    key={(gap as any).id || gap.skillName || `gap_${idx}`}
                    className="p-2.5 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/60 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{gap.skillName}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        Current: <span className="font-medium text-slate-700 dark:text-slate-300">{gap.currentLevel}</span> → Required: <span className="font-medium text-amber-700 dark:text-amber-300">{gap.requiredLevel}</span>
                      </p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      gap.urgency === 'High'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                    }`}>
                      {gap.urgency} Urgency
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Today's Tasks & Quick Jumps) */}
        <div className="space-y-8">
          {/* Today's Task Checklist */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                  <CheckSquare className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">Today's Tasks</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {completedTasksCount} of {tasks.length} Completed ({taskProgressPercent}%)
                  </p>
                </div>
              </div>

              <button
                onClick={handleGenerateAiTasks}
                title="Generate AI Daily Tasks"
                className="p-1.5 rounded-lg text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/40 transition flex items-center gap-1 text-xs font-semibold"
              >
                <Sparkles className="h-4 w-4 text-yellow-500" />
                <span className="hidden sm:inline">AI Tasks</span>
              </button>
            </div>

            {/* Task Progress Bar */}
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${taskProgressPercent}%` }}
              />
            </div>

            {/* Task Checklist Items */}
            <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
              {tasks.map((task, idx) => (
                <div
                  key={task.id || `task_${idx}`}
                  onClick={() => toggleTask(task.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                    task.completed
                      ? 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700/60 opacity-70'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600'
                  }`}
                >
                  <button
                    type="button"
                    className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400 focus:outline-none"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-400 hover:text-indigo-500" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-xs font-semibold leading-snug text-slate-800 dark:text-slate-200 ${
                        task.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''
                      }`}
                    >
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                        {task.category}
                      </span>
                      <span className="flex items-center gap-0.5 text-slate-400">
                        <Clock className="h-3 w-3" />
                        {task.estimatedMinutes}m
                      </span>
                      <span
                        className={`font-semibold ${
                          task.priority === 'High'
                            ? 'text-red-500'
                            : task.priority === 'Medium'
                            ? 'text-amber-500'
                            : 'text-slate-400'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Custom Task Form / Trigger */}
            {isAddingTask ? (
              <form onSubmit={handleAddTask} className="pt-2 border-t border-slate-100 dark:border-slate-700 space-y-2">
                <input
                  type="text"
                  placeholder="Enter task title..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
                  autoFocus
                />
                <div className="flex items-center justify-between">
                  <select
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value)}
                    className="px-2 py-1 text-xs rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    <option value="General">General</option>
                    <option value="Interview Prep">Interview Prep</option>
                    <option value="Skill Gap">Skill Gap</option>
                    <option value="Coding">Coding</option>
                    <option value="Resume">Resume</option>
                  </select>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingTask(false)}
                      className="px-2 py-1 text-xs text-slate-500 hover:text-slate-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1 text-xs font-semibold rounded bg-indigo-600 text-white hover:bg-indigo-700 transition"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <button
                onClick={() => setIsAddingTask(true)}
                className="w-full py-2 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/40 transition flex items-center justify-center gap-1.5"
              >
                <Plus className="h-4 w-4" />
                Add Daily Task
              </button>
            )}
          </div>

          {/* Quick Career Acceleration Jumps */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs text-slate-500">
              Quick Career Actions
            </h2>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                onClick={() => onNavigate('interview_prep')}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-900/30 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300">
                    <Mic className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                      Mock Interview Prep
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">STAR, technical & coding AI mock</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition" />
              </button>

              <button
                onClick={() => onNavigate('learning_resources')}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-900/30 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                      Learning Resources
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Curated courses, docs & skill labs</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition" />
              </button>

              <button
                onClick={() => onNavigate('ai_mentor')}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-900/30 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                    <BotMessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                      AI Career Mentor
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Ask career questions to Gemini</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition" />
              </button>

              <button
                onClick={() => onNavigate('company_match')}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-900/30 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                      Company Eligibility
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Target company match & criteria</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
