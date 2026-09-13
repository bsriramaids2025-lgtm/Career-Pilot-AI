import React, { useState, useMemo } from 'react';
import { SkillItem, UserProfile } from '../types';
import { calculateCareerPredictions, CAREER_PROFILES } from '../ml/engine';
import { 
  Sliders, 
  Sparkles, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Plus, 
  X,
  Target,
  Zap,
  Check,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WhatIfSimulatorViewProps {
  userProfile: UserProfile;
  skills: SkillItem[];
  onApplyChangesToRoadmap?: (selectedSkills: string[]) => void;
}

export const WhatIfSimulatorView: React.FC<WhatIfSimulatorViewProps> = ({
  userProfile,
  skills,
  onApplyChangesToRoadmap,
}) => {
  // Target Role being simulated
  const [targetRole, setTargetRole] = useState<string>(userProfile.targetRole || 'Data Scientist');
  
  // Extra skills added in simulation
  const [simulatedSkills, setSimulatedSkills] = useState<string[]>(['Docker', 'PyTorch']);
  const [customSkillInput, setCustomSkillInput] = useState<string>('');
  const [appliedSuccess, setAppliedSuccess] = useState<boolean>(false);

  // 1. BASELINE CALCULATION (Actual Profile)
  const baselineCalculation = useMemo(() => {
    const results = calculateCareerPredictions(skills);
    const target = results.predictions.find(p => p.title === targetRole) || results.overallMatch;
    return {
      score: target ? target.matchPercentage : 60,
      matchingSkills: target ? target.matchingSkills : [],
      missingSkills: target ? target.missingSkills : [],
      whyThisCareer: target ? target.whyThisCareer : '',
    };
  }, [skills, targetRole]);

  // 2. SIMULATED CALCULATION (Actual Profile + Added Skills with 80% proficiency)
  const simulatedCalculation = useMemo(() => {
    const existingSkillNames = new Set(skills.map(s => s.name.toLowerCase()));
    const newItems: SkillItem[] = simulatedSkills
      .filter(name => !existingSkillNames.has(name.toLowerCase()))
      .map(name => ({
        id: `sim-${name.toLowerCase()}`,
        name,
        category: 'Tools',
        proficiency: 80,
        level: 'Advanced',
        source: 'Self-Reported',
      }));

    const simulatedAllSkills = [...skills, ...newItems];
    const results = calculateCareerPredictions(simulatedAllSkills);
    const target = results.predictions.find(p => p.title === targetRole) || results.overallMatch;

    const newlyCovered = simulatedSkills.filter(s => 
      baselineCalculation.missingSkills.some(m => m.toLowerCase() === s.toLowerCase())
    );

    return {
      score: target ? target.matchPercentage : 60,
      matchingSkills: target ? target.matchingSkills : [],
      missingSkills: target ? target.missingSkills : [],
      newlyCovered,
    };
  }, [skills, simulatedSkills, targetRole, baselineCalculation]);

  const scoreDelta = simulatedCalculation.score - baselineCalculation.score;

  // Actions
  const handleAddSkill = (skillName: string) => {
    const clean = skillName.trim();
    if (!clean) return;
    if (simulatedSkills.some(s => s.toLowerCase() === clean.toLowerCase())) return;
    if (skills.some(s => s.name.toLowerCase() === clean.toLowerCase())) return;
    setSimulatedSkills(prev => [...prev, clean]);
    setCustomSkillInput('');
  };

  const handleRemoveSkill = (skillName: string) => {
    setSimulatedSkills(prev => prev.filter(s => s.toLowerCase() !== skillName.toLowerCase()));
  };

  const handleReset = () => {
    setSimulatedSkills([]);
    setCustomSkillInput('');
  };

  const handleApply = () => {
    if (onApplyChangesToRoadmap && simulatedSkills.length > 0) {
      onApplyChangesToRoadmap(simulatedSkills);
      setAppliedSuccess(true);
      setTimeout(() => setAppliedSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Interactive What-If Career Simulator
            </h1>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60">
              Deterministic ML Engine
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Simulate prospective skill additions and observe live mathematical recalculations of your career match probabilities.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer self-start"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Simulation</span>
        </button>
      </div>

      {/* Target Role Selector Tabs */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Select Simulated Target Role</span>
          </label>
          <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">6 Market Roles</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {CAREER_PROFILES.map((role) => {
            const isSelected = targetRole === role.title;
            return (
              <button
                key={role.id}
                onClick={() => setTargetRole(role.title)}
                className={`p-2.5 rounded-xl text-xs font-bold text-center transition cursor-pointer border ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                    : 'bg-slate-50 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="truncate">{role.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side Comparison: Before vs After */}
      <div className="grid sm:grid-cols-3 gap-4">
        
        {/* Card 1: Baseline (Before) */}
        <div className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-indigo-500/20 shadow-2xs space-y-2 hover:-translate-y-0.5 transition-all">
          <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Before (Actual Profile)</span>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{baselineCalculation.score}%</div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Based on your {skills.length} extracted profile skills against {targetRole}.
          </p>
        </div>

        {/* Card 2: Simulated (After) */}
        <div className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-indigo-300 dark:border-indigo-500/50 shadow-2xs space-y-2 relative overflow-hidden hover:-translate-y-0.5 transition-all">
          <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
            After (With Simulated Skills)
          </span>
          <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400">{simulatedCalculation.score}%</div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Recalculated with {simulatedSkills.length} additional competencies.
          </p>
        </div>

        {/* Card 3: Probability Improvement */}
        <div className={`p-5 rounded-2xl border shadow-2xs space-y-2 hover:-translate-y-0.5 transition-all ${
          scoreDelta > 0 
            ? 'bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/40 text-emerald-950 dark:text-emerald-100' 
            : 'bg-slate-50/80 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
        }`}>
          <span className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            Improvement Delta
          </span>
          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
            {scoreDelta > 0 ? `+${scoreDelta}%` : '0%'}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {scoreDelta > 0 
              ? `${simulatedCalculation.newlyCovered.length} critical role gap(s) closed.`
              : 'Add missing role requirements below to boost probability.'}
          </p>
        </div>

      </div>

      {/* Interactive Controls & Skill Addition Zone */}
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column (7 cols): Active Simulated Skills & Add Controls */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-indigo-500/20 shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h2 className="font-extrabold text-sm text-slate-900 dark:text-white">Simulate Skill Additions</h2>
              </div>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold font-mono">
                {simulatedSkills.length} Simulated
              </span>
            </div>

            {/* Simulated Skills Chips */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-2">
                Active Simulated Skills (Click to Remove)
              </label>
              
              {simulatedSkills.length === 0 ? (
                <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
                  No simulated skills currently added. Click suggested gaps below or type custom skills.
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {simulatedSkills.map((skill) => {
                    const isClosingGap = baselineCalculation.missingSkills.some(m => m.toLowerCase() === skill.toLowerCase());
                    return (
                      <span
                        key={skill}
                        onClick={() => handleRemoveSkill(skill)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition shadow-2xs hover:scale-105 ${
                          isClosingGap
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                            : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200'
                        }`}
                        title="Click to remove from simulation"
                      >
                        <span>{skill}</span>
                        {isClosingGap && <span className="text-[10px] opacity-80">(Gap Closer)</span>}
                        <X className="w-3.5 h-3.5" />
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick-Add Missing Role Gaps */}
            {baselineCalculation.missingSkills.length > 0 && (
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                  Recommended Missing Gaps for {targetRole} (1-Click Add):
                </label>
                <div className="flex flex-wrap gap-2">
                  {baselineCalculation.missingSkills.map((gap) => {
                    const isAlreadySimulated = simulatedSkills.some(s => s.toLowerCase() === gap.toLowerCase());
                    return (
                      <button
                        key={gap}
                        onClick={() => handleAddSkill(gap)}
                        disabled={isAlreadySimulated}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                          isAlreadySimulated
                            ? 'bg-slate-100 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-800 cursor-default'
                            : 'bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60 shadow-2xs hover:scale-105'
                        }`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{gap}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom Skill Input */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-2">
                Add Custom Technical Skill:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customSkillInput}
                  onChange={(e) => setCustomSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSkill(customSkillInput);
                    }
                  }}
                  placeholder="e.g. Kubernetes, FastAPI, Redis, Apache Spark..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 text-xs focus:outline-none focus:border-indigo-500 font-medium"
                />
                <button
                  onClick={() => handleAddSkill(customSkillInput)}
                  disabled={!customSkillInput.trim()}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs transition cursor-pointer shadow-xs"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Apply Action Button */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Ready to commit these simulated skills into your actual candidate roadmap?
              </p>
              
              <button
                onClick={handleApply}
                disabled={simulatedSkills.length === 0}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs shadow-sm transition flex items-center gap-2 cursor-pointer shrink-0 disabled:opacity-50 hover:scale-105"
              >
                <Zap className="w-4 h-4" />
                <span>Apply to Profile &amp; Roadmap</span>
              </button>
            </div>

            {appliedSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Simulated skills committed to profile and new learning milestone added!</span>
              </div>
            )}

          </div>

        </div>

        {/* Right Column (5 cols): Real-Time ML Explanation */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-indigo-500/20 shadow-2xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Mathematical Rationale
              </h3>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                In the CareerPilot supervised vector similarity model, target role <strong className="text-slate-900 dark:text-white">{targetRole}</strong> assigns weighted importance to core competencies.
              </p>
              
              <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 space-y-1 font-mono text-[11px]">
                <div className="text-slate-500 dark:text-slate-400">Current Base Score: {baselineCalculation.score}%</div>
                <div className="text-indigo-600 dark:text-indigo-400 font-bold">Simulated Score: {simulatedCalculation.score}%</div>
                <div className="text-emerald-600 dark:text-emerald-400 font-bold">Total Gain: +{scoreDelta}%</div>
              </div>

              {simulatedCalculation.newlyCovered.length > 0 ? (
                <div className="space-y-1.5 pt-1">
                  <span className="font-bold text-slate-800 dark:text-slate-200">Closed Competency Discrepancies:</span>
                  <ul className="space-y-1 pl-4 list-disc text-[11px] text-slate-600 dark:text-slate-300">
                    {simulatedCalculation.newlyCovered.map((sc) => (
                      <li key={sc}>
                        <strong className="text-slate-800 dark:text-slate-200">{sc}</strong>: directly covered essential benchmark requirement.
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-[11px] text-slate-400 dark:text-slate-500 italic">
                  Tip: Add recommended gaps from the left panel to close target role discrepancies and produce a positive delta.
                </p>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
