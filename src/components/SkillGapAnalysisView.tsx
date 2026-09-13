import React, { useState, useMemo } from 'react';
import { SkillGap, SkillItem, CareerPrediction } from '../types';
import { CAREER_PROFILES, calculateCareerPredictions } from '../ml/engine';
import { motion } from 'motion/react';
import { 
  Target, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  TrendingUp,
  Check,
  Zap,
  Briefcase
} from 'lucide-react';

interface SkillGapAnalysisViewProps {
  skillGaps: SkillGap[];
  targetCareer: string;
  skills?: SkillItem[];
  predictions?: CareerPrediction[];
  onSelectTargetCareer?: (career: string) => void;
  onNavigateToRoadmap?: () => void;
}

export const SkillGapAnalysisView: React.FC<SkillGapAnalysisViewProps> = ({
  skillGaps,
  targetCareer,
  skills = [],
  predictions = [],
  onSelectTargetCareer,
  onNavigateToRoadmap,
}) => {
  const [selectedRole, setSelectedRole] = useState<string>(targetCareer);
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');

  // Compute matched and missing skills dynamically for the selected role
  const roleAnalysis = useMemo(() => {
    const profile = CAREER_PROFILES.find(p => p.title.toLowerCase() === selectedRole.toLowerCase()) || CAREER_PROFILES[0];
    const userSkillMap = new Map<string, number>();
    skills.forEach(s => userSkillMap.set(s.name.toLowerCase(), s.proficiency));

    const matched: { name: string; proficiency: number; weight: number }[] = [];
    const missing: { name: string; weight: number; priority: 'High' | 'Medium' | 'Low'; reason: string }[] = [];

    Object.entries(profile.coreSkillWeights).forEach(([skillName, weight]) => {
      const userProf = userSkillMap.get(skillName.toLowerCase());
      if (userProf !== undefined && userProf > 10) {
        matched.push({ name: skillName, proficiency: userProf, weight });
      } else {
        const priority = weight >= 0.85 ? 'High' : weight >= 0.7 ? 'Medium' : 'Low';
        let reason = `Essential for ${profile.title} architecture and technical delivery.`;
        if (skillName === 'Cloud' || skillName === 'AWS' || skillName === 'Docker') {
          reason = 'Improves deployment, containerization, and production capability.';
        } else if (skillName === 'Deep Learning' || skillName === 'PyTorch' || skillName === 'TensorFlow') {
          reason = 'Enables neural network modeling and specialized ML architecture implementation.';
        } else if (skillName === 'MLOps') {
          reason = 'Required for model CI/CD, drift monitoring, and production lifecycle maintenance.';
        } else if (skillName === 'SQL' || skillName === 'Database') {
          reason = 'Core prerequisite for data extraction, querying, and schema operations.';
        }

        missing.push({
          name: skillName,
          weight,
          priority,
          reason,
        });
      }
    });

    matched.sort((a, b) => b.proficiency - a.proficiency);
    missing.sort((a, b) => b.weight - a.weight);

    const topRecommendedSkill = missing.find(m => m.priority === 'High') || missing[0] || null;

    return {
      profile,
      matched,
      missing,
      topRecommendedSkill,
    };
  }, [selectedRole, skills]);

  const filteredMissing = roleAnalysis.missing.filter((g) => {
    if (priorityFilter === 'All') return true;
    return g.priority === priorityFilter;
  });

  const highPriorityCount = roleAnalysis.missing.filter((g) => g.priority === 'High').length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Header & Role Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Skill Gap &amp; Discrepancy Matrix
            </h1>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              Role Benchmark Engine
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Compare verified competencies against benchmark role specifications to prioritize your next learning focus.
          </p>
        </div>

        {/* Target Role Dropdown */}
        <div className="flex items-center gap-2 self-start">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Target Role:</label>
          <select
            value={selectedRole}
            onChange={(e) => {
              setSelectedRole(e.target.value);
              if (onSelectTargetCareer) onSelectTargetCareer(e.target.value);
            }}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-indigo-500/30 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500 shadow-2xs cursor-pointer hover:border-indigo-400 transition-all"
          >
            {CAREER_PROFILES.map((p) => (
              <option key={p.id} value={p.title} className="dark:bg-slate-900 dark:text-white">
                {p.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid sm:grid-cols-3 gap-5">
        
        <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">Matched Competencies</div>
          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
            {roleAnalysis.matched.length} Skills
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Already verified in candidate profile</p>
        </div>

        <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">Missing Competencies</div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {roleAnalysis.missing.length} Gaps
          </div>
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold">{highPriorityCount} High Priority</p>
        </div>

        <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">Estimated Resolution Time</div>
          <div className="text-3xl font-black text-indigo-700 dark:text-indigo-400">3 – 5 Weeks</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Through targeted project implementation</p>
        </div>

      </div>

      {/* HIGHEST ROI NEXT SKILL RECOMMENDATION CARD */}
      {roleAnalysis.topRecommendedSkill && (
        <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-indigo-300 dark:border-indigo-500/40 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 shadow-2xs">
              <Zap className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-800">
                  Highest ROI Next Skill
                </span>
                <span className="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-md border border-rose-200 dark:border-rose-800">
                  Priority: {roleAnalysis.topRecommendedSkill.priority}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Recommended Next Step: Master <span className="text-indigo-600 dark:text-indigo-400">{roleAnalysis.topRecommendedSkill.name}</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                <strong>Reason:</strong> {roleAnalysis.topRecommendedSkill.reason} Closing this gap yields the highest boost in candidate match score for {selectedRole}.
              </p>
            </div>
          </div>

          {onNavigateToRoadmap && (
            <button
              onClick={onNavigateToRoadmap}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-xs transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5 cursor-pointer self-start md:self-center shrink-0"
            >
              <span>Explore Portfolio Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Two-Column Comparison: MATCHED SKILLS vs MISSING SKILLS */}
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column (5 cols): Verified Matched Skills */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Matched Competencies ({roleAnalysis.matched.length})
                </h3>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md">
                Verified
              </span>
            </div>

            {roleAnalysis.matched.length === 0 ? (
              <p className="text-xs text-slate-400 p-4 text-center">
                No overlapping competencies extracted yet.
              </p>
            ) : (
              <div className="space-y-2">
                {roleAnalysis.matched.map((item) => (
                  <div 
                    key={item.name}
                    className="p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 hover:-translate-y-0.5 transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center text-xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.name}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{item.proficiency}%</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-semibold">Proficient</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (7 cols): Missing Role Gaps with Priority Filtering */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-5">
            
            {/* Filter Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Missing Gaps for {selectedRole} ({roleAnalysis.missing.length})
                </h3>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-100/80 dark:bg-slate-950/80 border border-slate-200/40 dark:border-slate-800 p-1 rounded-xl">
                {(['All', 'High', 'Medium', 'Low'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setPriorityFilter(filter)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      priorityFilter === filter
                        ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Missing Gaps List */}
            {filteredMissing.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs font-medium">
                No skill gaps found for the selected priority filter.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredMissing.map((gap, idx) => (
                  <div
                    key={gap.name}
                    className="p-4 rounded-2xl border transition-all space-y-2 bg-slate-50/80 dark:bg-slate-950/60 border-slate-100 dark:border-slate-800/80 hover:-translate-y-0.5 hover:border-indigo-500/30"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs font-mono">
                          {idx + 1}
                        </span>
                        <h4 className="font-extrabold text-xs text-slate-900 dark:text-white">{gap.name}</h4>
                      </div>

                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        gap.priority === 'High'
                          ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                          : gap.priority === 'Medium'
                          ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                      }`}>
                        Priority: {gap.priority}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {gap.reason}
                    </p>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
