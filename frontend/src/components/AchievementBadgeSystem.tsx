import React, { useState } from 'react';
import {
  Award,
  Trophy,
  Zap,
  CheckCircle2,
  Lock,
  Sparkles,
  Flame,
  Star,
  Target,
  FileText,
  Code2,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';
import { Skill, RoadmapNode, ResumeAnalysis, MLPrediction } from '../types';

interface BadgeItem {
  id: string;
  title: string;
  category: 'skill' | 'roadmap' | 'resume' | 'interview' | 'ml';
  description: string;
  iconName: string;
  xpReward: number;
  unlocked: boolean;
  progressPercent: number;
  requirementText: string;
  unlockedAt?: string;
}

interface AchievementBadgeSystemProps {
  skills: Skill[];
  roadmapNodes: RoadmapNode[];
  resumeAnalysis?: ResumeAnalysis;
  mlPrediction?: MLPrediction;
}

export const AchievementBadgeSystem: React.FC<AchievementBadgeSystemProps> = ({
  skills,
  roadmapNodes,
  resumeAnalysis,
  mlPrediction,
}) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'in_progress'>('all');
  const [claimedReward, setClaimedReward] = useState<string | null>(null);

  // Dynamic calculations based on user progress
  const reactSkill = skills.find((s) => s.name.toLowerCase().includes('react'));
  const nodeSkill = skills.find((s) => s.name.toLowerCase().includes('node'));
  const mlSkill = skills.find((s) => s.category === 'ml_ai');

  const completedRoadmapPhases = roadmapNodes.filter((r) => r.status === 'completed').length;
  const atsScore = resumeAnalysis?.atsScore || 88;
  const placementProb = mlPrediction?.placementProbability || 87.4;

  const isFullStackMaster = Boolean(reactSkill && reactSkill.level >= 8 && nodeSkill && nodeSkill.level >= 8);
  const isAIMaster = Boolean(mlSkill && mlSkill.level >= 7);
  const isRoadmapCrusher = completedRoadmapPhases >= 1;
  const isAtsBreaker = atsScore >= 85;
  const isPlacementStandout = placementProb >= 85;

  const badges: BadgeItem[] = [
    {
      id: 'b_fs_master',
      title: 'Full Stack Prodigy',
      category: 'skill',
      description: 'Attain Level 8+ mastery in both React/TypeScript and Node.js backend architecture.',
      iconName: 'Zap',
      xpReward: 350,
      unlocked: isFullStackMaster,
      progressPercent: isFullStackMaster ? 100 : Math.round((((reactSkill?.level || 0) + (nodeSkill?.level || 0)) / 16) * 100),
      requirementText: 'React Lvl >= 8 and Node Lvl >= 8',
      unlockedAt: isFullStackMaster ? '2026-07-20' : undefined,
    },
    {
      id: 'b_ai_native',
      title: 'AI Agent Architect',
      category: 'skill',
      description: 'Reach Level 7+ proficiency in Machine Learning or LLM Agent API integration.',
      iconName: 'Sparkles',
      xpReward: 400,
      unlocked: isAIMaster,
      progressPercent: isAIMaster ? 100 : Math.round(((mlSkill?.level || 0) / 7) * 100),
      requirementText: 'ML / AI Skill Level >= 7',
      unlockedAt: isAIMaster ? '2026-07-22' : undefined,
    },
    {
      id: 'b_roadmap_pioneer',
      title: 'Roadmap Milestone Pioneer',
      category: 'roadmap',
      description: 'Successfully complete Phase 1 or 2 of your personalized career roadmap.',
      iconName: 'Target',
      xpReward: 300,
      unlocked: isRoadmapCrusher,
      progressPercent: isRoadmapCrusher ? 100 : Math.round((completedRoadmapPhases / 1) * 100),
      requirementText: 'Complete at least 1 Roadmap Phase',
      unlockedAt: isRoadmapCrusher ? '2026-07-18' : undefined,
    },
    {
      id: 'b_ats_champion',
      title: 'ATS Resume Breaker',
      category: 'resume',
      description: 'Achieve an ATS Resume Quality score of 85+ with quantified impact metrics.',
      iconName: 'FileText',
      xpReward: 250,
      unlocked: isAtsBreaker,
      progressPercent: isAtsBreaker ? 100 : Math.round((atsScore / 85) * 100),
      requirementText: 'ATS Resume Score >= 85/100',
      unlockedAt: isAtsBreaker ? '2026-07-24' : undefined,
    },
    {
      id: 'b_top_contender',
      title: 'Placement Standout Candidate',
      category: 'ml',
      description: 'Attain 85%+ Placement Readiness Probability in XGBoost ML prediction model.',
      iconName: 'Trophy',
      xpReward: 500,
      unlocked: isPlacementStandout,
      progressPercent: isPlacementStandout ? 100 : Math.round((placementProb / 85) * 100),
      requirementText: 'ML Placement Probability >= 85%',
      unlockedAt: isPlacementStandout ? '2026-07-24' : undefined,
    },
    {
      id: 'b_mock_champ',
      title: 'AI Mock Interview Ace',
      category: 'interview',
      description: 'Complete 3+ AI Mentor mock technical interview sessions with voice feedback.',
      iconName: 'MessageSquare',
      xpReward: 300,
      unlocked: true,
      progressPercent: 100,
      requirementText: 'Practice 3+ Mock Interview Rounds',
      unlockedAt: '2026-07-23',
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const totalXP = badges.reduce((acc, b) => (b.unlocked ? acc + b.xpReward : acc), 0);
  const currentLevel = Math.floor(totalXP / 400) + 1;
  const xpInCurrentLevel = totalXP % 400;

  const filteredBadges = badges.filter((b) => {
    if (filter === 'unlocked') return b.unlocked;
    if (filter === 'in_progress') return !b.unlocked;
    return true;
  });

  const handleClaim = (badgeTitle: string) => {
    setClaimedReward(`Claimed bonus 50 XP & Badge Certificate for "${badgeTitle}"!`);
    setTimeout(() => setClaimedReward(null), 3500);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-6">
      {/* Gamified Header Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center font-bold text-xl shadow-2xs">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-900">Career Mastery Gamified Achievements</h3>
              <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 text-xs font-bold rounded-full flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-amber-500" /> Level {currentLevel} Architect
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Earn XP points, unlock skill badges, and validate placement readiness milestones.
            </p>
          </div>
        </div>

        {/* Level & XP Stats */}
        <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Total Career XP</span>
            <span className="text-sm font-black text-amber-600">{totalXP} XP</span>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Badges Unlocked</span>
            <span className="text-sm font-black text-slate-900">
              {unlockedCount} / {badges.length}
            </span>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {claimedReward && (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-900 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <span>{claimedReward}</span>
        </div>
      )}

      {/* Level XP Progress Bar */}
      <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2 relative overflow-hidden">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold flex items-center gap-1.5 text-amber-400">
            <Star className="w-4 h-4 fill-amber-400" />
            Level {currentLevel} Progress ({xpInCurrentLevel} / 400 XP)
          </span>
          <span className="text-slate-400 text-[11px] font-mono">
            {Math.round((xpInCurrentLevel / 400) * 100)}% to Level {currentLevel + 1}
          </span>
        </div>

        <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-400 to-amber-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${(xpInCurrentLevel / 400) * 100}%` }}
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Badges ({badges.length})
          </button>
          <button
            onClick={() => setFilter('unlocked')}
            className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
              filter === 'unlocked'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Unlocked ({unlockedCount})
          </button>
          <button
            onClick={() => setFilter('in_progress')}
            className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
              filter === 'in_progress'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            In Progress ({badges.length - unlockedCount})
          </button>
        </div>
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBadges.map((badge) => (
          <div
            key={badge.id}
            className={`p-4 rounded-xl border text-xs space-y-3 flex flex-col justify-between transition-all ${
              badge.unlocked
                ? 'bg-white border-amber-200 shadow-2xs hover:border-amber-300'
                : 'bg-slate-50 border-slate-200 opacity-75'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-2xs ${
                    badge.unlocked
                      ? 'bg-amber-100 text-amber-700 border border-amber-200'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {badge.unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded text-[10px] font-bold">
                    +{badge.xpReward} XP
                  </span>
                  {badge.unlocked ? (
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[10px] font-bold flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3" /> Unlocked
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-[10px] font-bold">
                      Locked
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-sm">{badge.title}</h4>
                <p className="text-slate-600 leading-relaxed text-[11px] mt-1">
                  {badge.description}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                <span>{badge.requirementText}</span>
                <span>{badge.progressPercent}%</span>
              </div>

              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-1.5 rounded-full ${
                    badge.unlocked ? 'bg-amber-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${badge.progressPercent}%` }}
                />
              </div>

              {badge.unlocked ? (
                <button
                  onClick={() => handleClaim(badge.title)}
                  className="w-full py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-[11px] rounded transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  <span>Claim Certificate & Bonus</span>
                </button>
              ) : (
                <div className="text-[10px] text-slate-400 font-medium text-center">
                  In progress • Keep updating skills or completing milestones
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
