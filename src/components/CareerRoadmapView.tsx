import React from 'react';
import { RoadmapStage } from '../types';
import { motion } from 'motion/react';
import { 
  MapPin, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  ArrowDown, 
  Sparkles, 
  ChevronRight, 
  Circle,
  PlayCircle,
  Award
} from 'lucide-react';

interface CareerRoadmapViewProps {
  stages: RoadmapStage[];
  onToggleStageStatus: (stageId: string) => void;
  targetCareer: string;
}

export const CareerRoadmapView: React.FC<CareerRoadmapViewProps> = ({
  stages,
  onToggleStageStatus,
  targetCareer,
}) => {
  const completedCount = stages.filter((s) => s.status === 'completed').length;
  const progressPct = Math.round((completedCount / (stages.length || 1)) * 100);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Header & Progress Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Personalized Career Execution Roadmap</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Step-by-step technical milestone timeline tailored for <strong className="text-slate-800 font-bold">{targetCareer}</strong>.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-xs flex items-center gap-5 self-start">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">Roadmap Progress</div>
            <div className="text-xl font-black text-indigo-700">{progressPct}% Complete</div>
          </div>
          <div className="w-28 h-2.5 bg-indigo-100/80 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full transition-all duration-500" 
              style={{ width: `${progressPct}%` }} 
            />
          </div>
        </div>
      </div>

      {/* Vertical Step Timeline */}
      <div className="space-y-6">
        {stages.map((stage, idx) => {
          const isCompleted = stage.status === 'completed';
          const isInProgress = stage.status === 'in_progress';

          return (
            <React.Fragment key={stage.id}>
              
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`p-6 sm:p-7 rounded-3xl border transition-all space-y-4 ${
                  isCompleted
                    ? 'bg-emerald-50/40 border-emerald-200/80 shadow-2xs'
                    : isInProgress
                    ? 'bg-white/95 border-indigo-300 shadow-md glow-indigo'
                    : 'bg-white/80 border-slate-200/80 opacity-80 shadow-2xs'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    {/* Step Number Circle */}
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 shadow-2xs ${
                      isCompleted ? 'bg-emerald-600 text-white' :
                      isInProgress ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {stage.stepNumber}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-extrabold text-slate-900">{stage.title}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isCompleted ? 'bg-emerald-100 text-emerald-800' :
                          isInProgress ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {stage.status.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-indigo-500" />
                          <span>{stage.estimatedTime}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                          <span>{stage.resourcesCount} Curated Modules</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Complete Toggle Button */}
                  <button
                    onClick={() => onToggleStageStatus(stage.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-2xs'
                        : isInProgress
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-500/25'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isCompleted ? 'Completed' : isInProgress ? 'In Progress (Mark Done)' : 'Mark Completed'}</span>
                  </button>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {stage.description}
                </p>

                {/* Key skills chips */}
                <div className="pt-3 border-t border-slate-200/60 flex items-center gap-2 flex-wrap text-xs">
                  <span className="font-bold text-slate-700 text-[11px]">Core Skills:</span>
                  {stage.skillsToMaster.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="px-3 py-1 rounded-lg bg-white border border-slate-200/90 text-slate-800 text-[11px] font-bold shadow-2xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </motion.div>

              {/* Connecting Down Arrow between stages */}
              {idx < stages.length - 1 && (
                <div className="flex justify-center my-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500 shadow-2xs">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </div>
              )}

            </React.Fragment>
          );
        })}
      </div>

    </div>
  );
};
