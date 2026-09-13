import React, { useState, useEffect } from 'react';
import {
  Award,
  BarChart2,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Sparkles,
  Layers,
  ArrowUpRight,
  ShieldAlert,
  Zap,
  RotateCcw,
} from 'lucide-react';

interface ComponentBreakdown {
  name: string;
  score: number;
  weight: number;
  weightedScore: number;
  description: string;
  keyFactors: string[];
}

interface CareerReadinessData {
  overallScore: number;
  label: string;
  componentScores: {
    technicalSkills: ComponentBreakdown;
    projects: ComponentBreakdown;
    academicProfile: ComponentBreakdown;
    experience: ComponentBreakdown;
    resumeQuality: ComponentBreakdown;
    interviewReadiness: ComponentBreakdown;
    roleAlignment: ComponentBreakdown;
  };
  positiveContributors: string[];
  improvementAreas: string[];
  scoreHistory: Array<{ date: string; score: number; label: string }>;
  disclaimer: string;
}

interface CareerReadinessViewProps {
  targetRole?: string;
  onNavigateTo3DCore?: () => void;
}

export const CareerReadinessView: React.FC<CareerReadinessViewProps> = ({
  targetRole = 'Full Stack Developer',
  onNavigateTo3DCore,
}) => {
  const [data, setData] = useState<CareerReadinessData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'breakdown' | 'actions' | 'history'>('breakdown');

  const fetchReadinessIndex = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/v1/readiness/index', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetRole }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (err) {
      console.error('Failed to fetch career readiness index:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReadinessIndex();
  }, [targetRole]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-xs">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent mb-4"></div>
        <p className="text-sm font-medium text-slate-600">Calculating Career Readiness Index...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
        <h3 className="text-base font-semibold text-slate-800">Unable to load Readiness Index</h3>
        <button
          onClick={fetchReadinessIndex}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
        >
          Retry Calculation
        </button>
      </div>
    );
  }

  const componentsList: ComponentBreakdown[] = Object.values(data.componentScores);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Phase 8 • Career Readiness Index
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Model-Estimated Readiness
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Career Readiness Index</h1>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              A transparent, 7-dimension weighted evaluation model (0-100) assessing technical depth, portfolio work, resume ATS structure, and role alignment.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchReadinessIndex}
              className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all border border-white/15"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Recalculate
            </button>
            {onNavigateTo3DCore && (
              <button
                onClick={onNavigateTo3DCore}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5" />
                View in 3D Core
              </button>
            )}
          </div>
        </div>

        {/* Disclaimer Bar */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-slate-300">
          <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>{data.disclaimer}</span>
        </div>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Score Gauge Box */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Overall Index
              </span>
              <span className="text-xs font-medium text-slate-400">Prototype Estimate</span>
            </div>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-5xl font-extrabold text-slate-900 tracking-tight">
                {data.overallScore}
              </span>
              <span className="text-xl font-semibold text-slate-400">/ 100</span>
            </div>

            {/* Score Bar */}
            <div className="w-full bg-slate-100 rounded-full h-3 mb-4 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  data.overallScore >= 80
                    ? 'bg-emerald-500'
                    : data.overallScore >= 65
                    ? 'bg-blue-600'
                    : 'bg-amber-500'
                }`}
                style={{ width: `${data.overallScore}%` }}
              ></div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-4">
              <div className="text-[11px] text-slate-500 uppercase font-semibold">Evaluation Status</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{data.label}</div>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 space-y-1">
            <div className="flex justify-between">
              <span>Target Role:</span>
              <span className="font-semibold text-slate-700">{targetRole}</span>
            </div>
            <div className="flex justify-between">
              <span>Primary Engine:</span>
              <span className="font-semibold text-slate-700">7-Component Weighted Model</span>
            </div>
          </div>
        </div>

        {/* Positive Contributors */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 text-emerald-700 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Positive Contributors (Why Score Changed)</span>
            </div>

            <ul className="space-y-2.5">
              {data.positiveContributors.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Verified against target role specs</span>
            <span className="text-emerald-600 font-semibold">+ High Impact</span>
          </div>
        </div>

        {/* Actionable Improvement Areas */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 text-amber-700 font-bold text-sm">
              <Zap className="w-4 h-4 text-amber-600" />
              <span>Actions to Improve Readiness</span>
            </div>

            <ul className="space-y-2.5">
              {data.improvementAreas.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Recommended priority actions</span>
            <span className="text-amber-600 font-semibold">Upskill Next</span>
          </div>
        </div>
      </div>

      {/* Component Breakdown Table & Weights */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">7-Component Breakdown & Weightings</h2>
            <p className="text-xs text-slate-500">
              Each dimension score (0-100) is multiplied by its documented weight to calculate the overall Career Readiness Index.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('breakdown')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                activeTab === 'breakdown'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Component Breakdown
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                activeTab === 'history'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Score History
            </button>
          </div>
        </div>

        {activeTab === 'breakdown' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {componentsList.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{comp.name}</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-200 text-slate-700">
                      {(comp.weight * 100).toFixed(0)}% Weight
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-slate-900">{comp.score}</span>
                      <span className="text-xs text-slate-400">/100</span>
                    </div>
                    <div className="text-xs font-semibold text-blue-600">
                      +{comp.weightedScore.toFixed(1)} pts
                    </div>
                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full"
                      style={{ width: `${comp.score}%` }}
                    ></div>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-snug">{comp.description}</p>

                  <div className="pt-2 border-t border-slate-200/60 flex flex-wrap gap-1">
                    {comp.keyFactors.map((factor, fIdx) => (
                      <span
                        key={fIdx}
                        className="px-2 py-0.5 rounded text-[10px] bg-white border border-slate-200 text-slate-600 font-medium"
                      >
                        {factor}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800">Historical Evaluation Checkpoints</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.scoreHistory.map((pt, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="text-xs font-bold text-slate-500 uppercase">{pt.date}</div>
                  <div className="text-3xl font-extrabold text-slate-900 mt-1">{pt.score}</div>
                  <div className="text-xs text-blue-600 font-medium mt-1">{pt.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
