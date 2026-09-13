import React, { useState } from 'react';
import { CareerPrediction } from '../types';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  Flame, 
  Check, 
  X, 
  ChevronRight, 
  Info, 
  BarChart2,
  Cpu,
  Target,
  Briefcase,
  ShieldCheck
} from 'lucide-react';

interface CareerPredictionViewProps {
  predictions: CareerPrediction[];
}

export const CareerPredictionView: React.FC<CareerPredictionViewProps> = ({
  predictions,
}) => {
  const [selectedCareerId, setSelectedCareerId] = useState<string>(
    predictions[0]?.id || 'data-scientist'
  );

  const selectedCareer = predictions.find((p) => p.id === selectedCareerId) || predictions[0];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Machine Learning Career Predictions</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Supervised multi-class ranking evaluates technical vectors against industry role benchmarks with SHAP feature attribution.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column (5 cols): Ranked Career List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-slate-400 dark:text-slate-300 uppercase tracking-wider">
              Ranked Career Matches ({predictions.length})
            </h2>
            <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 px-2 py-0.5 rounded-md">
              TF-IDF + Cosine
            </span>
          </div>

          <div className="space-y-3">
            {predictions.map((pred, idx) => {
              const isSelected = pred.id === selectedCareerId;
              return (
                <motion.div
                  key={pred.id}
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCareerId(pred.id)}
                  className={`p-5 rounded-3xl border transition-all cursor-pointer space-y-3 ${
                    isSelected
                      ? 'bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border-indigo-500/60 shadow-lg shadow-indigo-950/30'
                      : 'bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border-slate-200/80 dark:border-indigo-500/20 hover:border-indigo-300 dark:hover:border-indigo-400/50 text-slate-900 dark:text-white shadow-2xs hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black ${
                        isSelected ? 'bg-indigo-500 text-white' : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/60'
                      }`}>
                        #{idx + 1}
                      </span>
                      <h3 className="font-extrabold text-sm">{pred.title}</h3>
                    </div>

                    <span className={`text-base font-black ${
                      isSelected ? 'text-indigo-300' : 'text-indigo-700 dark:text-indigo-400'
                    }`}>
                      {pred.matchPercentage}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-slate-200/40 dark:bg-slate-800/80 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isSelected ? 'bg-gradient-to-r from-indigo-400 to-blue-400' : 'bg-indigo-600 dark:bg-indigo-500'
                      }`}
                      style={{ width: `${pred.matchPercentage}%` }}
                    />
                  </div>

                  <div className={`flex items-center justify-between text-[11px] font-medium ${
                    isSelected ? 'text-indigo-200' : 'text-slate-500 dark:text-slate-400'
                  }`}>
                    <span>{pred.matchingSkills.length} Matching Skills</span>
                    <span>Growth: {pred.demandGrowth}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column (7 cols): Deep Feature Importance & "Why this career?" */}
        {selectedCareer && (
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Overview Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-5">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Selected Trajectory</span>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">{selectedCareer.title}</h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-center">
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Match Confidence</div>
                    <div className="text-xl font-black">{selectedCareer.matchPercentage}%</div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedCareer.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-3.5 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 hover:-translate-y-0.5 transition-all">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Estimated Salary Range:</span>
                  <div className="font-extrabold text-slate-900 dark:text-white mt-0.5">{selectedCareer.avgSalary}</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 hover:-translate-y-0.5 transition-all">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Market Demand Growth:</span>
                  <div className="font-extrabold text-slate-900 dark:text-white mt-0.5">{selectedCareer.demandGrowth}</div>
                </div>
              </div>

            </div>

            {/* "Why this career?" Feature Importance Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-5">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Explainable AI (SHAP Feature Attribution)</h3>
                </div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400">XAI Grounding</span>
              </div>

              {/* Narrative reasoning */}
              <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800/60 text-xs text-indigo-950 dark:text-indigo-200 leading-relaxed">
                <strong>Model Rationale:</strong> {selectedCareer.whyThisCareer}
              </div>

              {/* Feature weights breakdown */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Top Feature Contributions:</span>
                {selectedCareer.featureImportance.map((feat, fIdx) => (
                  <div 
                    key={fIdx}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 hover:-translate-y-0.5 transition-all text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2 h-2 rounded-full ${
                        feat.type === 'positive' ? 'bg-emerald-500' :
                        feat.type === 'gap' ? 'bg-rose-500' : 'bg-slate-400'
                      }`} />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{feat.feature}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{feat.description}</div>
                      </div>
                    </div>

                    <span className={`font-mono font-bold text-xs ${
                      feat.type === 'positive' ? 'text-emerald-700 dark:text-emerald-400' :
                      feat.type === 'gap' ? 'text-rose-700 dark:text-rose-400' : 'text-slate-600 dark:text-slate-400'
                    }`}>
                      {feat.weight > 0 ? `+${feat.weight}%` : `${feat.weight}%`}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            {/* Side-by-Side: Matching vs Missing Skills */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Skill Alignment Comparison</h3>
              
              <div className="grid sm:grid-cols-2 gap-4">
                
                {/* Matching Skills */}
                <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-800/50 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Matching Profile Skills</span>
                    </span>
                    <span>({selectedCareer.matchingSkills.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.matchingSkills.map((s, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-300 text-[11px] font-bold shadow-2xs hover:scale-105 transition-all">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing Skills */}
                <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-800/50 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-800 dark:text-amber-300">
                    <span className="flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <span>Missing Skill Gaps</span>
                    </span>
                    <span>({selectedCareer.missingSkills.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.missingSkills.map((s, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-300 text-[11px] font-bold shadow-2xs hover:scale-105 transition-all">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Suitable Job Titles */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Aligned Industry Roles:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCareer.suitableRoles.map((role, rIdx) => (
                    <span key={rIdx} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:scale-105 transition-all">
                      {role}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
};
