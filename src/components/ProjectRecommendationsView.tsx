import React, { useState } from 'react';
import { ProjectRecommendation } from '../types';
import { motion } from 'motion/react';
import { 
  FolderGit2, 
  Sparkles, 
  Clock, 
  Code2, 
  ChevronRight, 
  ExternalLink, 
  CheckCircle2, 
  Zap, 
  Layers,
  Terminal,
  Cpu
} from 'lucide-react';

interface ProjectRecommendationsViewProps {
  projects: ProjectRecommendation[];
  targetCareer: string;
}

export const ProjectRecommendationsView: React.FC<ProjectRecommendationsViewProps> = ({
  projects,
  targetCareer,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  const filteredProjects = projects.filter((p) => {
    if (difficultyFilter === 'All') return true;
    return p.difficulty === difficultyFilter;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Recommended Portfolio Projects</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Curated hands-on projects designed to close skill gaps and prove production capability for <strong className="text-slate-800 dark:text-white font-bold">{targetCareer}</strong>.
          </p>
        </div>

        {/* Difficulty Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl p-1.5 rounded-2xl border border-slate-200/80 dark:border-indigo-500/20 shadow-2xs self-start">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficultyFilter(diff)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                difficultyFilter === diff
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {filteredProjects.map((proj, idx) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-4"
          >
            {/* Top Row: Title, Tag, Difficulty */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-2xs shrink-0">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{proj.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                      <span>{proj.duration}</span>
                    </span>
                    <span>•</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{proj.targetRole}</span>
                  </div>
                </div>
              </div>

              <span className={`px-3 py-1 rounded-full text-xs font-bold border self-start sm:self-auto ${
                proj.difficulty === 'Advanced' ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800' :
                proj.difficulty === 'Intermediate' ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800' :
                'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
              }`}>
                {proj.difficulty} Level
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {proj.description}
            </p>

            {/* Recruiter Rationale Callout Box */}
            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800/60 text-xs text-indigo-950 dark:text-indigo-200 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">Portfolio Value:</strong> {proj.rationale}
              </div>
            </div>

            {/* Skills Learned & Execution Steps */}
            <div className="grid md:grid-cols-12 gap-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs">
              
              <div className="md:col-span-5 space-y-2.5">
                <span className="font-bold text-slate-700 dark:text-slate-300">Key Skills Mastered:</span>
                <div className="flex flex-wrap gap-1.5">
                  {proj.keySkillsLearned.map((skill, sIdx) => (
                    <span key={sIdx} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[11px] font-bold hover:scale-105 transition-all">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-7 space-y-2">
                <span className="font-bold text-slate-700 dark:text-slate-300">Architecture &amp; Implementation Milestones:</span>
                <ol className="list-decimal list-inside text-slate-600 dark:text-slate-300 space-y-1.5 text-[11px]">
                  {proj.steps.map((step, stepIdx) => (
                    <li key={stepIdx} className="leading-relaxed">{step}</li>
                  ))}
                </ol>
              </div>

            </div>

          </motion.div>
        ))}
      </div>

    </div>
  );
};
