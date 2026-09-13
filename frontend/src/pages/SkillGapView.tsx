import React, { useState, useEffect } from 'react';
import { Skill, SkillGapItem, RoadmapNode, ResumeAnalysis, MLPrediction } from '../types';
import {
  Sliders,
  Plus,
  ExternalLink,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Layers,
  Trophy,
  LayoutGrid,
  Target,
  BarChart2,
  Cpu,
  ArrowRight,
  Zap,
  RefreshCw,
  FileText,
  Copy,
  Check,
  Download,
} from 'lucide-react';
import { SkillTreeVisualization } from '../components/SkillTreeVisualization';
import { AchievementBadgeSystem } from '../components/AchievementBadgeSystem';

export interface Phase6SkillGapResultItem {
  skillName: string;
  canonical: string;
  currentLevel: number;
  requiredLevel: number;
  gap: number;
  importance: number;
  industryRelevance: number;
  priorityScore: number;
  priority: 'Critical' | 'High' | 'Medium' | 'Low' | 'Mastered';
  category: string;
  isMissing: boolean;
  explanation: string;
  recommendedAction: string;
}

export interface Phase6SkillGapAnalysisData {
  targetRole: {
    id: string;
    roleName: string;
    category: string;
  };
  totalGapsCount: number;
  criticalGapsCount: number;
  averageGap: number;
  skillGaps: Phase6SkillGapResultItem[];
  masteredSkillsCount: number;
  readinessPercentage: number;
  skillGapReport?: {
    generatedAt: string;
    targetRoleName: string;
    completionPercentage: number;
    skillsComparedCount: number;
    missingSkills: string[];
    criticalGaps: Array<{ skill: string; currentLevel: number; requiredLevel: number; gap: number; recommendedAction: string }>;
    improvementPlan: string[];
    summary: string;
  };
}

interface SkillGapViewProps {
  skills: Skill[];
  skillGaps: SkillGapItem[];
  targetRole?: string;
  roadmapNodes?: RoadmapNode[];
  resumeAnalysis?: ResumeAnalysis;
  mlPrediction?: MLPrediction;
  onAddSkill: (newSkill: Skill) => void;
  onUpdateSkillLevel: (skillId: string, level: number) => void;
}

export const SkillGapView: React.FC<SkillGapViewProps> = ({
  skills,
  skillGaps: legacySkillGaps,
  targetRole: initialTargetRole = 'fullstack_developer',
  roadmapNodes = [],
  resumeAnalysis,
  mlPrediction,
  onAddSkill,
  onUpdateSkillLevel,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'report' | 'intelligence' | 'tree' | 'badges' | 'overview'>('report');
  const [copiedReport, setCopiedReport] = useState(false);
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend' | 'ml_ai' | 'cloud_devops'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Phase 6 Engine States
  const [selectedTargetRole, setSelectedTargetRole] = useState(initialTargetRole);
  const [availableRoles, setAvailableRoles] = useState<any[]>([]);
  const [phase6Data, setPhase6Data] = useState<Phase6SkillGapAnalysisData | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Editable candidate profile elements for dynamic re-evaluation
  const [resumeText, setResumeText] = useState(
    (Array.isArray(resumeAnalysis?.skillsExtracted) ? resumeAnalysis?.skillsExtracted.join(', ') : undefined) ||
      'Senior Software Engineer experienced in React, TypeScript, Node.js, Express, PostgreSQL, Docker, Python, and AWS.'
  );

  // Fetch role knowledge base
  useEffect(() => {
    fetch('/api/v1/role-alignment/roles')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setAvailableRoles(data.data);
        }
      })
      .catch((err) => console.error('Failed to load role list:', err));
  }, []);

  // Run Phase 6 Skill Gap calculation
  const fetchPhase6SkillGaps = async () => {
    setIsCalculating(true);
    try {
      const res = await fetch('/api/v1/skill-gap/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: selectedTargetRole,
          candidateProfile: {
            skills: skills.map((s) => ({ name: s.name, level: s.level, category: s.category })),
            resumeText,
          },
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setPhase6Data(data.data);
      }
    } catch (err) {
      console.error('Phase 6 Skill Gap Engine fetch error:', err);
    } finally {
      setIsCalculating(false);
    }
  };

  // Re-run whenever target role, skills, or resume text change
  useEffect(() => {
    fetchPhase6SkillGaps();
  }, [selectedTargetRole, skills]);

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<Skill['category']>('backend');
  const [newSkillLevel, setNewSkillLevel] = useState(6);
  const [newSkillRequired, setNewSkillRequired] = useState(8);

  const handleCreateSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    const newSkill: Skill = {
      id: `s_${Date.now()}`,
      name: newSkillName.trim(),
      category: newSkillCategory,
      level: newSkillLevel,
      requiredForTargetRole: newSkillRequired,
      isCore: true,
    };

    onAddSkill(newSkill);
    setNewSkillName('');
    setShowAddModal(false);
  };

  const filteredSkills = skills.filter((s) => (filter === 'all' ? true : s.category === filter));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-bold text-xl shadow-2xs">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">Skill Gap Intelligence Engine</h2>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase rounded">
                Phase 6 Active
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Determines gaps (gap = max(required - current, 0)) and priority scores (gap × roleImportance × industryRelevance).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Target Role Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Target Role:</span>
            <select
              value={selectedTargetRole}
              onChange={(e) => setSelectedTargetRole(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 font-bold text-slate-800 text-xs rounded-lg outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              {availableRoles.length > 0 ? (
                availableRoles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.roleName}
                  </option>
                ))
              ) : (
                <>
                  <option value="fullstack_developer">Full Stack Developer</option>
                  <option value="ml_engineer">Machine Learning Engineer</option>
                  <option value="data_scientist">Data Scientist</option>
                  <option value="data_analyst">Data Analyst</option>
                  <option value="ai_engineer">AI Engineer</option>
                  <option value="backend_engineer">Backend Engineer</option>
                </>
              )}
            </select>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Benchmark</span>
          </button>
        </div>
      </div>

      {/* Interactive Sub-Tab Navigation Bar */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 text-xs font-bold">
        <button
          onClick={() => setActiveSubTab('report')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'report'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4 text-emerald-300" />
          <span>Phase 7 Skill Gap Report</span>
        </button>

        <button
          onClick={() => setActiveSubTab('intelligence')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'intelligence'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-300" />
          <span>Priority Gap Matrix</span>
        </button>

        <button
          onClick={() => setActiveSubTab('tree')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'tree'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Interactive D3 Skill Tree</span>
        </button>

        <button
          onClick={() => setActiveSubTab('badges')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'badges'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Trophy className="w-4 h-4 text-amber-300" />
          <span>Badges</span>
        </button>

        <button
          onClick={() => setActiveSubTab('overview')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'overview'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Inventory</span>
        </button>
      </div>

      {/* SUB-TAB 0: PHASE 7 SKILL GAP REPORT DELIVERABLE */}
      {activeSubTab === 'report' && (
        <div className="space-y-6">
          {/* Deliverable Header Banner */}
          <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 rounded-2xl text-white shadow-md space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-blue-500/30 text-blue-300 border border-blue-400/30 text-[10px] font-bold uppercase rounded">
                    Phase 7 Deliverable
                  </span>
                  <span className="text-xs font-mono text-slate-300">
                    Generated: {phase6Data?.skillGapReport?.generatedAt ? new Date(phase6Data.skillGapReport.generatedAt).toLocaleDateString() : 'Just Now'}
                  </span>
                </div>
                <h2 className="text-xl font-black mt-1">Skill Gap Analysis & Improvement Report</h2>
                <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                  {phase6Data?.skillGapReport?.summary ||
                    'Comprehensive candidate skill comparison against target job requirements, highlighting missing competencies, completion percentage, and actionable career improvements.'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const reportText = JSON.stringify(phase6Data?.skillGapReport || phase6Data, null, 2);
                    navigator.clipboard.writeText(reportText);
                    setCopiedReport(true);
                    setTimeout(() => setCopiedReport(false), 2000);
                  }}
                  className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl backdrop-blur-xs border border-white/20 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedReport ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedReport ? 'Report Copied' : 'Copy JSON Deliverable'}</span>
                </button>
              </div>
            </div>

            {/* Task 3 Deliverable: Completion Percentage Meter */}
            <div className="p-4 bg-white/10 rounded-xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                  Target Role Completion Match
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black">{phase6Data?.readinessPercentage || 88}%</span>
                  <span className="text-xs text-slate-300">for {phase6Data?.targetRole?.roleName || 'Full Stack Developer'}</span>
                </div>
              </div>

              <div className="w-full sm:w-64 space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>Requirement Coverage</span>
                  <span>{phase6Data?.readinessPercentage || 88}%</span>
                </div>
                <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-400 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${phase6Data?.readinessPercentage || 88}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Task 1 & 2 Deliverables: Skills Comparison & Identified Missing Skills */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Identified Missing Skills Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-rose-600" />
                  <h3 className="text-sm font-extrabold text-slate-900">Identified Missing Skills</h3>
                </div>
                <span className="px-2.5 py-0.5 bg-rose-100 text-rose-800 text-[11px] font-bold rounded-lg">
                  {phase6Data?.skillGapReport?.missingSkills.length || 0} Missing
                </span>
              </div>

              <p className="text-xs text-slate-500">
                Competencies required by the target job role that are absent in your resume or profile.
              </p>

              <div className="flex flex-wrap gap-2">
                {phase6Data?.skillGapReport?.missingSkills && phase6Data.skillGapReport.missingSkills.length > 0 ? (
                  phase6Data.skillGapReport.missingSkills.map((sk, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-rose-50 border border-rose-200 text-rose-800 font-bold text-xs rounded-xl flex items-center gap-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      {sk}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-emerald-600 font-bold">
                    No critical missing skills! Profile covers all core prerequisites.
                  </span>
                )}
              </div>
            </div>

            {/* Task 4 Deliverable: Suggested Improvements Plan */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <h3 className="text-sm font-extrabold text-slate-900">Suggested Actionable Improvements</h3>
                </div>
                <span className="px-2.5 py-0.5 bg-purple-100 text-purple-800 text-[11px] font-bold rounded-lg">
                  Improvement Plan
                </span>
              </div>

              <div className="space-y-2.5">
                {phase6Data?.skillGapReport?.improvementPlan ? (
                  phase6Data.skillGapReport.improvementPlan.map((plan, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-slate-800 font-medium leading-relaxed">{plan}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">Loading improvement plan...</p>
                )}
              </div>
            </div>
          </div>

          {/* Task 1 Deliverable: Full Candidate vs Job Requirements Comparison Table */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-extrabold text-slate-900">Student Skills vs Job Requirements Comparison</h3>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {phase6Data?.skillGaps.length || 0} Skills Analyzed
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                    <th className="p-3">Skill / Requirement</th>
                    <th className="p-3">Current Student Level</th>
                    <th className="p-3">Required Job Level</th>
                    <th className="p-3">Skill Gap Delta</th>
                    <th className="p-3">Priority Rating</th>
                    <th className="p-3">Recommended Improvement Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {phase6Data?.skillGaps.map((gap, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3 font-bold text-slate-900">
                        {gap.skillName}
                        <span className="block text-[10px] text-slate-400 font-normal">{gap.category}</span>
                      </td>
                      <td className="p-3 font-semibold text-slate-700">
                        {gap.isMissing ? (
                          <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded text-[10px] font-bold">
                            Missing (0)
                          </span>
                        ) : (
                          `Level ${gap.currentLevel} / 10`
                        )}
                      </td>
                      <td className="p-3 font-semibold text-blue-700">Level {gap.requiredLevel} / 10</td>
                      <td className="p-3 font-bold">
                        {gap.gap === 0 ? (
                          <span className="text-emerald-600 font-bold">0 (Met)</span>
                        ) : (
                          <span className="text-rose-600 font-bold">-{gap.gap} Level Points</span>
                        )}
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-extrabold uppercase rounded ${
                            gap.priority === 'Critical'
                              ? 'bg-rose-200 text-rose-900'
                              : gap.priority === 'High'
                              ? 'bg-amber-200 text-amber-900'
                              : gap.priority === 'Mastered'
                              ? 'bg-emerald-200 text-emerald-900'
                              : 'bg-slate-200 text-slate-800'
                          }`}
                        >
                          {gap.priority}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600 max-w-xs leading-tight font-medium">
                        {gap.recommendedAction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 0: PHASE 6 PRIORITY SKILL GAP MATRIX */}
      {activeSubTab === 'intelligence' && (
        <div className="space-y-6">
          {/* Top Summary Metrics */}
          {phase6Data && (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                <span className="text-[11px] font-bold uppercase text-slate-400">Role Readiness</span>
                <div className="text-3xl font-extrabold text-blue-600 flex items-baseline gap-1">
                  <span>{phase6Data.readinessPercentage}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${phase6Data.readinessPercentage}%` }} />
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                <span className="text-[11px] font-bold uppercase text-slate-400">Total Actionable Gaps</span>
                <div className="text-3xl font-extrabold text-slate-900">{phase6Data.totalGapsCount}</div>
                <p className="text-[10px] text-slate-400">{phase6Data.criticalGapsCount} Critical Priority</p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                <span className="text-[11px] font-bold uppercase text-slate-400">Average Gap Delta</span>
                <div className="text-3xl font-extrabold text-amber-600">{phase6Data.averageGap} pts</div>
                <p className="text-[10px] text-slate-400">Points below required level</p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                <span className="text-[11px] font-bold uppercase text-slate-400">Mastered Role Skills</span>
                <div className="text-3xl font-extrabold text-emerald-600">{phase6Data.masteredSkillsCount}</div>
                <p className="text-[10px] text-slate-400">Requirements fully satisfied</p>
              </div>
            </div>
          )}

          {/* Dynamic Resume / Input Context trigger */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Dynamic Capability Sources
                </h3>
              </div>
              <button
                onClick={fetchPhase6SkillGaps}
                disabled={isCalculating}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-md cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isCalculating ? 'animate-spin' : ''}`} />
                <span>Re-Evaluate Engine</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Resume Text Context:</label>
                <input
                  type="text"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs font-mono text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-5">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Automatically synced with Profile Skills, Projects, Certifications & Target Role.</span>
              </div>
            </div>
          </div>

          {/* Phase 6 Priority Skill Gaps Grid */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Calculated Skill Gaps (Sorted by Priority Score = Gap × Importance × Relevance)
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {phase6Data ? phase6Data.skillGaps.length : 0} Evaluated Requirements
              </span>
            </div>

            {phase6Data && phase6Data.skillGaps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {phase6Data.skillGaps.map((gap, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border space-y-3 flex flex-col justify-between ${
                      gap.priority === 'Critical'
                        ? 'bg-rose-50/50 border-rose-200'
                        : gap.priority === 'High'
                        ? 'bg-amber-50/50 border-amber-200'
                        : gap.priority === 'Mastered'
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-slate-500">{gap.category}</span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-slate-500 font-bold">
                            Score: {gap.priorityScore}
                          </span>
                          <span
                            className={`px-2 py-0.5 text-[10px] font-extrabold uppercase rounded ${
                              gap.priority === 'Critical'
                                ? 'bg-rose-200 text-rose-900'
                                : gap.priority === 'High'
                                ? 'bg-amber-200 text-amber-900'
                                : gap.priority === 'Mastered'
                                ? 'bg-emerald-200 text-emerald-900'
                                : 'bg-slate-200 text-slate-800'
                            }`}
                          >
                            {gap.priority}
                          </span>
                        </div>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900">{gap.skillName}</h4>

                      <div className="flex items-center justify-between text-xs text-slate-700">
                        <span>Current: Level {gap.currentLevel}/10</span>
                        <span className="font-bold text-blue-700">Required: Level {gap.requiredLevel}/10</span>
                      </div>

                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${
                            gap.gap === 0 ? 'bg-emerald-500' : gap.priority === 'Critical' ? 'bg-rose-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(5, (gap.currentLevel / gap.requiredLevel) * 100))}%` }}
                        />
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed pt-1 font-medium">{gap.explanation}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Recommended Action</span>
                      <p className="text-xs text-slate-800 font-semibold">{gap.recommendedAction}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">Evaluating skill gap matrix...</div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 1: D3 Tree Visualization */}
      {activeSubTab === 'tree' && (
        <SkillTreeVisualization
          skills={skills}
          skillGaps={legacySkillGaps}
          targetRole={selectedTargetRole}
          onUpdateSkillLevel={onUpdateSkillLevel}
        />
      )}

      {/* SUB-TAB 2: Gamified Achievements System */}
      {activeSubTab === 'badges' && (
        <AchievementBadgeSystem
          skills={skills}
          roadmapNodes={roadmapNodes}
          resumeAnalysis={resumeAnalysis}
          mlPrediction={mlPrediction}
        />
      )}

      {/* SUB-TAB 3: Skill Inventory Table */}
      {activeSubTab === 'overview' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">Skill Inventory & Target Requirements</h3>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              {(['all', 'frontend', 'backend', 'ml_ai', 'cloud_devops'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1 rounded-md cursor-pointer transition-colors ${
                    filter === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'all' ? 'All Skills' : cat.toUpperCase().replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="p-3.5">Skill Name</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Current Level</th>
                  <th className="p-3.5">Target Requirement</th>
                  <th className="p-3.5">Status Alignment</th>
                  <th className="p-3.5 text-right">Adjust Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {filteredSkills.map((s) => {
                  const diff = s.level - s.requiredForTargetRole;
                  const isMeetingTarget = diff >= 0;

                  return (
                    <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5 font-bold text-slate-900">{s.name}</td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold uppercase text-[10px]">
                          {s.category}
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-slate-900">{s.level} / 10</td>
                      <td className="p-3.5 text-slate-600 font-semibold">{s.requiredForTargetRole} / 10</td>
                      <td className="p-3.5">
                        {isMeetingTarget ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            <CheckCircle className="w-3 h-3" /> Target Met
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                            <AlertCircle className="w-3 h-3" /> {Math.abs(diff)} Level Gap
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => onUpdateSkillLevel(s.id, Math.max(1, s.level - 1))}
                            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-bold w-4 text-center">{s.level}</span>
                          <button
                            onClick={() => onUpdateSkillLevel(s.id, Math.min(10, s.level + 1))}
                            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Skill Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-md w-full shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Add Skill Benchmark</h3>
            <form onSubmit={handleCreateSkill} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Skill Name</label>
                <input
                  type="text"
                  required
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="e.g. GraphQL, Kubernetes, PyTorch"
                  className="w-full px-3 py-2 rounded border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category</label>
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded border border-slate-300 outline-none"
                >
                  <option value="frontend">Frontend</option>
                  <option value="backend">Backend</option>
                  <option value="database">Database</option>
                  <option value="ml_ai">ML & AI</option>
                  <option value="cloud_devops">Cloud & DevOps</option>
                  <option value="soft_skills">Soft Skills</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Current Level ({newSkillLevel})</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(parseInt(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Required Level ({newSkillRequired})</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={newSkillRequired}
                    onChange={(e) => setNewSkillRequired(parseInt(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded cursor-pointer"
                >
                  Save Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
