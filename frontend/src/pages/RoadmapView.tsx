import React, { useState, useEffect } from 'react';
import { Skill, ResumeAnalysis, RoadmapNode } from '../types';
import {
  MapPin,
  CheckCircle2,
  Clock,
  BookOpen,
  FileSpreadsheet,
  FileText,
  Zap,
  Sparkles,
  Layers,
  RefreshCw,
  Award,
  CheckCircle,
  Code2,
  HelpCircle,
  ArrowRight,
  ListOrdered,
  Database,
  Cpu,
  FolderGit2,
  Briefcase,
  Network,
  X,
  ExternalLink,
  Share2,
  Sliders,
  Target,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  ArrowDown,
  Play,
  Check,
} from 'lucide-react';

export interface RoadmapSequenceStep {
  stepNumber: number;
  title: string;
  category: 'Foundation' | 'Database' | 'Core CS' | 'Domain Specialization' | 'Real Projects' | 'Industry Internship' | 'Placement Ready';
  description: string;
  iconName: string;
  estimatedWeeks: number;
  status: 'completed' | 'in_progress' | 'pending';
  curatedResources: { title: string; url: string; type: 'Course' | 'Documentation' | 'Practice' | 'Project' }[];
  keyMilestones: string[];
}

export interface Phase7RoadmapItem {
  id: string;
  title: string;
  description: string;
  skill: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  estimatedHours: number;
  prerequisites: string[];
  learningObjective: string;
  projectTask: string;
  completionCriteria: string;
  status: 'pending' | 'in_progress' | 'completed';
  phaseNumber: number;
  phaseTitle: string;
}

export interface Phase7RoadmapPhase {
  phaseNumber: number;
  phaseTitle: string;
  description: string;
  items: Phase7RoadmapItem[];
}

export interface Phase7RoadmapData {
  targetRole: {
    id: string;
    roleName: string;
    category: string;
  };
  candidateReadiness: number;
  totalEstimatedHours: number;
  completedItemsCount: number;
  totalItemsCount: number;
  sequenceFlow?: RoadmapSequenceStep[];
  phases: Phase7RoadmapPhase[];
  interviewPrepModule: {
    title: string;
    keyFocusAreas: string[];
    sampleQuestions: string[];
  };
}

interface RoadmapViewProps {
  skills: Skill[];
  targetRole?: string;
  resumeAnalysis?: ResumeAnalysis;
  roadmapNodes?: RoadmapNode[];
  onToggleStatus?: (nodeId: string) => void;
  onUpdateSkillLevel?: (skillId: string, newLevel: number) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  skills,
  targetRole: initialTargetRole = 'ml_engineer',
  resumeAnalysis,
  onUpdateSkillLevel,
}) => {
  const [selectedRole, setSelectedRole] = useState<string>(initialTargetRole);
  const [availableRoles, setAvailableRoles] = useState<any[]>([]);
  const [roadmapData, setRoadmapData] = useState<Phase7RoadmapData | null>(null);
  const [completedItemIds, setCompletedItemIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  // Custom Plan Generator Controls State
  const [targetPaceWeeks, setTargetPaceWeeks] = useState<number>(12);
  const [weeklyHours, setWeeklyHours] = useState<number>(15);
  const [focusMode, setFocusMode] = useState<'balanced' | 'projects' | 'interview'>('balanced');

  // Selected Sequence Node Modal / Detail State
  const [selectedSequenceNode, setSelectedSequenceNode] = useState<RoadmapSequenceStep | null>(null);
  const [customSequenceSteps, setCustomSequenceSteps] = useState<RoadmapSequenceStep[]>([]);

  // Resume text context for dynamic evaluation
  const resumeText =
    (Array.isArray(resumeAnalysis?.skillsExtracted) ? resumeAnalysis?.skillsExtracted.join(', ') : undefined) ||
    'Senior Engineer skilled in Python, SQL, Data Structures, Machine Learning, React, and System Design.';

  // Fetch available roles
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

  // Fetch Personalized Roadmap Data
  const fetchRoadmap = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/v1/roadmap/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: selectedRole,
          candidateProfile: {
            skills: skills.map((s) => ({ name: s.name, level: s.level, category: s.category })),
            resumeText,
          },
          completedItemIds,
          paceWeeks: targetPaceWeeks,
          weeklyHours,
          focusMode,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setRoadmapData(data.data);
        if (data.data.sequenceFlow) {
          setCustomSequenceSteps(data.data.sequenceFlow);
        }
      }
    } catch (err) {
      console.error('Roadmap Engine fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, [selectedRole, skills]);

  // Handle step completion toggle on the visual sequence node
  const handleToggleSequenceStep = (stepNumber: number) => {
    setCustomSequenceSteps((prev) =>
      prev.map((step) => {
        if (step.stepNumber === stepNumber) {
          const nextStatus =
            step.status === 'completed'
              ? 'pending'
              : step.status === 'in_progress'
              ? 'completed'
              : 'in_progress';
          return { ...step, status: nextStatus };
        }
        return step;
      })
    );
  };

  // Handle roadmap item completion toggle from detailed phases
  const handleToggleItem = async (item: Phase7RoadmapItem) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/v1/roadmap/toggle-item', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId: item.id,
          targetRole: selectedRole,
          candidateProfile: {
            skills: skills.map((s) => ({ name: s.name, level: s.level, category: s.category })),
            resumeText,
          },
          completedItemIds,
          skillNameToBoost: item.skill,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setCompletedItemIds(data.data.completedItemIds);
        setRoadmapData(data.data.roadmap);

        // Boost skill in parent state if handler available
        const match = skills.find((s) => s.name.toLowerCase() === item.skill.toLowerCase());
        if (match && onUpdateSkillLevel) {
          onUpdateSkillLevel(match.id, Math.min(10, match.level + 2));
        }
      }
    } catch (err) {
      console.error('Failed to toggle roadmap item:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    if (!roadmapData) return;

    const headers = [
      'Phase Number',
      'Phase Title',
      'Task Title',
      'Skill',
      'Priority',
      'Estimated Hours',
      'Learning Objective',
      'Project Task',
      'Completion Criteria',
      'Status',
    ];

    const rows: string[][] = [];
    for (const phase of roadmapData.phases) {
      for (const item of phase.items) {
        rows.push([
          `Phase ${phase.phaseNumber}`,
          `"${phase.phaseTitle.replace(/"/g, '""')}"`,
          `"${item.title.replace(/"/g, '""')}"`,
          `"${item.skill.replace(/"/g, '""')}"`,
          item.priority,
          item.estimatedHours.toString(),
          `"${item.learningObjective.replace(/"/g, '""')}"`,
          `"${item.projectTask.replace(/"/g, '""')}"`,
          `"${item.completionCriteria.replace(/"/g, '""')}"`,
          item.status.toUpperCase(),
        ]);
      }
    }

    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `CareerPilot_Roadmap_${selectedRole}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportMessage('Roadmap CSV downloaded successfully!');
    setTimeout(() => setExportMessage(null), 3500);
  };

  // PDF / Print Export Handler
  const handleExportPDF = () => {
    if (!roadmapData) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to export the PDF roadmap document.');
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>CareerPilot AI - Personalized Career Roadmap</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; margin: 30px; line-height: 1.5; }
            .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #2563eb; padding-bottom: 15px; margin-bottom: 20px; }
            .title { font-size: 22px; font-weight: 800; margin: 0; }
            .subtitle { font-size: 13px; color: #64748b; margin-top: 4px; }
            .meta-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 18px; margin-bottom: 20px; display: flex; justify-content: space-between; font-size: 13px; }
            .phase-card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; margin-bottom: 16px; page-break-inside: avoid; }
            .phase-tag { font-size: 11px; font-weight: 700; color: #2563eb; text-transform: uppercase; }
            .item-title { font-size: 15px; font-weight: 700; margin: 4px 0; }
            .item-desc { font-size: 12px; color: #334155; margin-bottom: 8px; }
            .status-badge { float: right; font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 4px; text-transform: uppercase; }
            .status-completed { background: #dcfce7; color: #166534; }
            .status-in_progress { background: #dbeafe; color: #1e40af; }
            .status-pending { background: #f1f5f9; color: #475569; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <h1 class="title">CareerPilot AI — Personalized Career Roadmap</h1>
              <p class="subtitle">Target Role: ${roadmapData.targetRole.roleName} | Readiness: ${roadmapData.candidateReadiness}%</p>
            </div>
            <div style="text-align: right; font-size: 12px; color: #64748b;">
              Generated: ${new Date().toLocaleDateString()}<br/>
              Version: Phase 11 Career Roadmap Engine
            </div>
          </div>

          <div class="meta-box">
            <div><strong>Progress Milestones:</strong> ${roadmapData.completedItemsCount} / ${roadmapData.totalItemsCount} Completed</div>
            <div><strong>Total Estimated Hours:</strong> ${roadmapData.totalEstimatedHours} hrs</div>
          </div>

          ${roadmapData.phases
            .map(
              (p) => `
            <h3>${p.phaseTitle}</h3>
            ${p.items
              .map(
                (item) => `
              <div class="phase-card">
                <span class="status-badge status-${item.status}">${item.status.replace('_', ' ')}</span>
                <div class="phase-tag">Skill: ${item.skill} | Priority: ${item.priority} | ${item.estimatedHours} hrs</div>
                <h2 class="item-title">${item.title}</h2>
                <p class="item-desc">${item.description}</p>
                <div style="font-size: 11px; color: #475569;">
                  <strong>Project Task:</strong> ${item.projectTask}<br/>
                  <strong>Completion Criteria:</strong> ${item.completionCriteria}
                </div>
              </div>
            `
              )
              .join('')}
          `
            )
            .join('')}

          <script>
            window.onload = function() { window.print(); };
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();

    setExportMessage('Print preview window opened for PDF export.');
    setTimeout(() => setExportMessage(null), 3500);
  };

  const sequenceStepsToRender = customSequenceSteps.length > 0 ? customSequenceSteps : roadmapData?.sequenceFlow || [];

  const completedSequenceCount = sequenceStepsToRender.filter((s) => s.status === 'completed').length;
  const isPlacementReadyUnlocked = completedSequenceCount >= sequenceStepsToRender.length - 1 || (roadmapData && roadmapData.candidateReadiness >= 85);

  const getStepIcon = (category: string) => {
    switch (category) {
      case 'Foundation':
        return <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Core CS':
        return <Network className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      case 'Domain Specialization':
        return <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Real Projects':
        return <FolderGit2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'Industry Internship':
        return <Briefcase className="w-5 h-5 text-teal-600 dark:text-teal-400" />;
      case 'Placement Ready':
        return <Award className="w-5 h-5 text-rose-600 dark:text-rose-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xl shadow-2xs">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Phase 11 - Career Roadmap Generator</h2>
                <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 rounded-full uppercase">
                  Personalized Learning Engine
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Generates interactive sequential milestone pathways derived strictly from verified skill gaps, domain prerequisites, and industry hiring standards.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Target Role Selector */}
            <div className="flex items-center gap-2 pr-3 border-r border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 uppercase">Target Role:</span>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-slate-200 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {availableRoles.length > 0 ? (
                  availableRoles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.roleName}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="ml_engineer">Machine Learning Engineer</option>
                    <option value="fullstack_developer">Full Stack Developer</option>
                    <option value="data_scientist">Data Scientist</option>
                    <option value="backend_engineer">Backend Engineer</option>
                    <option value="ai_engineer">AI Systems Engineer</option>
                  </>
                )}
              </select>
            </div>

            {/* Export Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                title="Export roadmap as CSV spreadsheet"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>CSV</span>
              </button>

              <button
                onClick={handleExportPDF}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-2xs transition-colors cursor-pointer"
                title="Export roadmap as printable PDF document"
              >
                <FileText className="w-4 h-4" />
                <span>PDF Document</span>
              </button>
            </div>
          </div>
        </div>

        {/* Custom Learning Plan Simulator Bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-blue-600" />
              Personalized Plan Simulator & Pace Selector
            </span>
            <span className="text-[11px] text-slate-400">Custom weekly commitment recalculation</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {/* Pace Selector */}
            <div className="space-y-1 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-600" /> Roadmap Timeline:
                </span>
                <span className="font-bold text-blue-600">{targetPaceWeeks} Weeks</span>
              </div>
              <select
                value={targetPaceWeeks}
                onChange={(e) => setTargetPaceWeeks(parseInt(e.target.value, 10))}
                className="w-full text-xs p-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded outline-none font-medium"
              >
                <option value={4}>4 Weeks (Accelerated Sprint)</option>
                <option value={12}>12 Weeks (Standard Semester Path)</option>
                <option value={24}>24 Weeks (Deep-Dive Mastery)</option>
              </select>
            </div>

            {/* Weekly Hours Slider */}
            <div className="space-y-1 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-500" /> Commitment:
                </span>
                <span className="font-bold text-amber-600">{weeklyHours} hrs/week</span>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="5"
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Primary Focus Mode */}
            <div className="space-y-1 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1">
                  <Target className="w-3.5 h-3.5 text-purple-600" /> Focus Mode:
                </span>
              </div>
              <select
                value={focusMode}
                onChange={(e) => setFocusMode(e.target.value as any)}
                className="w-full text-xs p-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded outline-none font-medium"
              >
                <option value="balanced">Balanced (Theory + Hands-on)</option>
                <option value="projects">Portfolio & Capstone Focus</option>
                <option value="interview">DSA & Interview Prep Focus</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification Banner */}
      {exportMessage && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center gap-2 animate-fade-in shadow-2xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          <span>{exportMessage}</span>
        </div>
      )}

      {/* Readiness & Metrics Cards */}
      {roadmapData && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400">Target Role Readiness</span>
            <div className="text-3xl font-black text-blue-600 dark:text-blue-400 flex items-baseline gap-1">
              <span>{roadmapData.candidateReadiness}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${roadmapData.candidateReadiness}%` }}
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400">Sequence Progress</span>
            <div className="text-3xl font-black text-slate-900 dark:text-slate-100">
              {completedSequenceCount} / {sequenceStepsToRender.length} Steps
            </div>
            <p className="text-[10px] text-emerald-600 font-bold">
              {Math.round((completedSequenceCount / Math.max(1, sequenceStepsToRender.length)) * 100)}% Pathway Completed
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400">Estimated Effort</span>
            <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
              {roadmapData.totalEstimatedHours} hrs
            </div>
            <p className="text-[10px] text-slate-400">~{(roadmapData.totalEstimatedHours / Math.max(1, weeklyHours)).toFixed(1)} weeks at current pace</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400">Placement Status</span>
            <div className="flex items-center gap-2 mt-1">
              {isPlacementReadyUnlocked ? (
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-black text-sm rounded-lg flex items-center gap-1.5 border border-emerald-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Placement Ready Verified
                </span>
              ) : (
                <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold text-xs rounded-lg flex items-center gap-1.5 border border-amber-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  In Training Pathway
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-400">85%+ Score required for Verification</p>
          </div>
        </div>
      )}

      {/* PHASE 11 DELIVERABLE: INTERACTIVE SEQUENTIAL FLOWCHART */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              Interactive Sequential Learning Pipeline
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Click any node in the sequence below to inspect curated resources, key milestones, and completion criteria.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> Completed
            </span>
            <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
              <Play className="w-3.5 h-3.5 fill-blue-600" /> In Progress
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" /> Upcoming
            </span>
          </div>
        </div>

        {/* Visual Sequential Flowchart Container */}
        <div className="relative py-4 overflow-x-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3 min-w-max lg:min-w-0">
            {sequenceStepsToRender.map((step, idx) => {
              const isLast = idx === sequenceStepsToRender.length - 1;
              const isCompleted = step.status === 'completed';
              const isInProgress = step.status === 'in_progress';

              return (
                <React.Fragment key={step.stepNumber}>
                  {/* Step Card Node */}
                  <div
                    onClick={() => setSelectedSequenceNode(step)}
                    className={`relative p-4 rounded-xl border transition-all cursor-pointer shadow-2xs flex-1 min-w-[150px] max-w-[200px] text-center space-y-2 group hover:scale-[1.02] ${
                      isCompleted
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 hover:border-emerald-500'
                        : isInProgress
                        ? 'bg-blue-50/50 dark:bg-blue-950/40 border-blue-400 dark:border-blue-700 ring-2 ring-blue-500/20 hover:border-blue-600'
                        : 'bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 opacity-80 hover:opacity-100 hover:border-slate-400'
                    }`}
                  >
                    {/* Node Header & Icon Badge */}
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        Step {step.stepNumber}
                      </span>
                      <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
                        {getStepIcon(step.category)}
                      </div>
                    </div>

                    {/* Step Title & Category */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {step.title}
                      </h4>
                      <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{step.category}</p>
                    </div>

                    {/* Status Badge & Checkbox */}
                    <div className="pt-1 flex items-center justify-center gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleSequenceStep(step.stepNumber);
                        }}
                        className={`px-2 py-1 rounded text-[10px] font-extrabold flex items-center gap-1 transition-colors cursor-pointer ${
                          isCompleted
                            ? 'bg-emerald-600 text-white'
                            : isInProgress
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300'
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <Check className="w-3 h-3" /> Done
                          </>
                        ) : isInProgress ? (
                          <>
                            <Play className="w-2.5 h-2.5 fill-white" /> Active
                          </>
                        ) : (
                          'Start'
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Connecting Arrow */}
                  {!isLast && (
                    <div className="flex items-center justify-center text-slate-300 dark:text-slate-700 flex-shrink-0 my-1 lg:my-0">
                      <ArrowRight className="hidden lg:block w-5 h-5 text-blue-500/70" />
                      <ArrowDown className="block lg:hidden w-5 h-5 text-blue-500/70" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Sequence Step Modal / Drawer */}
      {selectedSequenceNode && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-xl w-full p-6 space-y-5 relative animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800">
                  {getStepIcon(selectedSequenceNode.category)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                      Step {selectedSequenceNode.stepNumber} of {sequenceStepsToRender.length}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded">
                      {selectedSequenceNode.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{selectedSequenceNode.title}</h3>
                </div>
              </div>

              <button
                onClick={() => setSelectedSequenceNode(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedSequenceNode.description}
            </p>

            {/* Key Milestones List */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Key Step Milestones
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                {selectedSequenceNode.keyMilestones.map((m, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Curated Resources */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                Curated Learning Resources
              </h4>
              <div className="space-y-2">
                {selectedSequenceNode.curatedResources.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 rounded-xl flex items-center justify-between text-xs font-medium text-slate-800 dark:text-slate-200 group transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px] rounded">
                        {res.type}
                      </span>
                      <span>{res.title}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
                  </a>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => {
                  handleToggleSequenceStep(selectedSequenceNode.stepNumber);
                  setSelectedSequenceNode(null);
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Toggle Step Completion Status</span>
              </button>

              <button
                onClick={() => setSelectedSequenceNode(null)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Detailed Roadmap Phases Container */}
      {roadmapData && roadmapData.phases.length > 0 ? (
        <div className="space-y-8">
          {roadmapData.phases.map((phase) => (
            <div key={phase.phaseNumber} className="space-y-4">
              <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 flex items-center justify-between shadow-2xs">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <ListOrdered className="w-4 h-4 text-blue-400" />
                    <span>{phase.phaseTitle}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{phase.description}</p>
                </div>
                <span className="px-2.5 py-1 bg-slate-800 text-slate-300 text-xs font-mono font-bold rounded-md">
                  {phase.items.length} Tasks
                </span>
              </div>

              <div className="space-y-4">
                {phase.items.map((item) => {
                  const isCompleted = item.status === 'completed';
                  const isInProgress = item.status === 'in_progress';

                  return (
                    <div
                      key={item.id}
                      className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border transition-all ${
                        isCompleted
                          ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/20 dark:bg-emerald-950/10'
                          : isInProgress
                          ? 'border-blue-300 dark:border-blue-700 ring-2 ring-blue-50 dark:ring-blue-950/40'
                          : 'border-slate-200 dark:border-slate-800 opacity-90'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                              Skill: {item.skill}
                            </span>
                            <span
                              className={`px-2 py-0.5 text-[10px] font-extrabold uppercase rounded ${
                                item.priority === 'Critical'
                                  ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                                  : item.priority === 'High'
                                  ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              Priority: {item.priority}
                            </span>
                            <span
                              className={`px-2 py-0.5 text-[10px] font-extrabold uppercase rounded ${
                                isCompleted
                                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                                  : isInProgress
                                  ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {item.status.replace('_', ' ')}
                            </span>
                          </div>

                          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">{item.title}</h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>

                          {/* Prerequisites List */}
                          {item.prerequisites && item.prerequisites.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              <span className="text-[10px] font-bold text-slate-400 uppercase">Prerequisites:</span>
                              {item.prerequisites.map((pre, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-[10px] font-mono border border-slate-200 dark:border-slate-700"
                                >
                                  {pre}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Learning Objective & Project Task */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                            <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase block flex items-center gap-1">
                                <BookOpen className="w-3 h-3" /> Learning Objective
                              </span>
                              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{item.learningObjective}</p>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase block flex items-center gap-1">
                                <Code2 className="w-3 h-3" /> Hands-On Project Task
                              </span>
                              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{item.projectTask}</p>
                            </div>
                          </div>

                          {/* Completion Criteria */}
                          <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-bold text-slate-700 dark:text-slate-300">Verification Criteria: </span>
                            <span>{item.completionCriteria}</span>
                          </div>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 flex-shrink-0">
                          <div className="flex items-center gap-1 text-xs text-slate-500 font-bold bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{item.estimatedHours} hrs</span>
                          </div>

                          <button
                            onClick={() => handleToggleItem(item)}
                            disabled={isLoading}
                            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-2xs flex items-center gap-1.5 ${
                              isCompleted
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                          >
                            {isCompleted ? (
                              <>
                                <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                <span>Completed ✓</span>
                              </>
                            ) : (
                              <>
                                <Zap className="w-4 h-4 text-amber-300" />
                                <span>Complete Task</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Interview Preparation Module Panel */}
          {roadmapData.interviewPrepModule && (
            <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-6 rounded-2xl border border-blue-800 shadow-md space-y-4">
              <div className="flex items-center gap-2 border-b border-blue-800/80 pb-3">
                <HelpCircle className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                  {roadmapData.interviewPrepModule.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase text-slate-400">Core Focus Areas</span>
                  <ul className="space-y-1 text-xs text-slate-200">
                    {roadmapData.interviewPrepModule.keyFocusAreas.map((area, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <ArrowRight className="w-3 h-3 text-blue-400 flex-shrink-0" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase text-slate-400">Targeted Mock Questions</span>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {roadmapData.interviewPrepModule.sampleQuestions.map((q, idx) => (
                      <li key={idx} className="bg-slate-800/80 p-2 rounded border border-slate-700/60">
                        "{q}"
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="p-12 text-center text-slate-500 text-xs">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          <span>Generating personalized roadmap from skill gap engine...</span>
        </div>
      )}
    </div>
  );
};
