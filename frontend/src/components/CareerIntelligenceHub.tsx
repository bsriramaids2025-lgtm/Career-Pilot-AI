import React, { useState, useMemo } from 'react';
import { UserProfile, Skill, SkillGapItem, CompanyMatch, RoadmapNode } from '../types';
import { companyResumeModels } from '../data/companyResumeModels';
import { studentDatasets } from '../data/initialData';
import {
  transformToSolarSystemModel,
  CareerSolarSystemModel,
} from '../data/solarSystemAdapter';
import {
  Sparkles,
  Globe,
  Compass,
  Activity,
  Flame,
  ShieldAlert,
  ListChecks,
  Building2,
  BarChart3,
  Check,
  Award,
  ArrowRight,
  TrendingUp,
  Target,
  BookOpen,
} from 'lucide-react';

interface CareerIntelligenceHubProps {
  user: UserProfile;
  skills: Skill[];
  skillGaps: SkillGapItem[];
  companies: CompanyMatch[];
  placementProbability: number;
  roadmap?: RoadmapNode[];
  onToggleRoadmapStatus?: (nodeId: string) => void;
  onSelectNode?: (nodeData: any) => void;
}

export const CareerIntelligenceHub: React.FC<CareerIntelligenceHubProps> = ({
  user: initialUser,
  skills: propSkills,
  skillGaps: propSkillGaps,
  companies: propCompanies,
  placementProbability: initialProbability,
  roadmap: propRoadmap = [],
  onToggleRoadmapStatus,
}) => {
  // Mode selection: 'intelligence_map' vs 'company_showcase'
  const [activeCoreMode, setActiveCoreMode] = useState<'intelligence_map' | 'company_showcase'>('intelligence_map');

  // Active Student Member Selection from Dataset
  const [selectedStudentId, setSelectedStudentId] = useState<string>('std_alex');
  const activeStudentDataset = useMemo(() => {
    return studentDatasets.find((s) => s.id === selectedStudentId) || studentDatasets[0];
  }, [selectedStudentId]);

  const currentStudent = activeStudentDataset.profile;

  // Local Roadmap state
  const localRoadmap = useMemo(() => {
    return propRoadmap && propRoadmap.length > 0 ? propRoadmap : ((activeStudentDataset as any).roadmap || []);
  }, [propRoadmap, activeStudentDataset]);

  // Transform raw Career Intelligence Data -> Orbital Model
  const solarData: CareerSolarSystemModel = useMemo(() => {
    return transformToSolarSystemModel(
      currentStudent,
      propSkills,
      propSkillGaps,
      propCompanies,
      localRoadmap,
      initialProbability || 72.4
    );
  }, [currentStudent, propSkills, propSkillGaps, propCompanies, localRoadmap, initialProbability]);

  // Selected Object for Inspector HUD
  const [selectedNode, setSelectedNode] = useState<{
    type: 'core' | 'skill' | 'gap' | 'role' | 'checkpoint';
    title: string;
    category?: string;
    level?: number;
    score?: number;
    details: string;
    badge?: string;
    badgeColor?: string;
    raw?: any;
  }>({
    type: 'core',
    title: 'Career Readiness Core',
    score: Math.round(solarData.sun.readinessScore),
    details: `Calculated readiness score ${Math.round(solarData.sun.readinessScore)}/100 for ${currentStudent.fullName}. Base placement probability: ${solarData.sun.details.baseProbability}%. Completed roadmap milestones: ${solarData.sun.details.completedMilestones}/${solarData.sun.details.totalMilestones}.`,
    badge: solarData.sun.label,
    badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  });

  // Filter skills by category
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredPlanets = useMemo(() => {
    if (activeCategory === 'all') return solarData.skillsPlanets;
    return solarData.skillsPlanets.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()));
  }, [solarData.skillsPlanets, activeCategory]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-xl border border-indigo-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Career Intelligence Engine v2.4
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Interactive Career Intelligence Hub
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Real-time multi-dimensional assessment of technical skills, role alignment metrics, ML placement probability, and actionable learning milestones.
            </p>
          </div>

          {/* Mode Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveCoreMode('intelligence_map')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeCoreMode === 'intelligence_map'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Globe className="w-4 h-4" />
              Skills Galaxy Map
            </button>
            <button
              onClick={() => setActiveCoreMode('company_showcase')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeCoreMode === 'company_showcase'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-4 h-4" />
              Employer Match Models
            </button>
          </div>
        </div>

        {/* Candidate Preset Selector */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-medium">Sample Profiles:</span>
            <div className="flex flex-wrap gap-2">
              {studentDatasets.map((std) => (
                <button
                  key={std.id}
                  onClick={() => setSelectedStudentId(std.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    selectedStudentId === std.id
                      ? 'bg-indigo-500 text-white font-semibold shadow-md'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {std.profile.fullName} ({std.profile.targetRole.replace('_', ' ')})
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              <span>CGPA: <strong>{currentStudent.cgpa}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Readiness: <strong>{Math.round(solarData.sun.readinessScore)}%</strong></span>
            </div>
          </div>
        </div>
      </div>

      {activeCoreMode === 'intelligence_map' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Interactive 2D Skill Galaxy Map */}
          <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl flex flex-col justify-between min-h-[520px] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#312e81_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

            {/* Top Toolbar & Filter Pills */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-indigo-400" />
                <h2 className="text-base font-semibold text-white">Interactive Skill Orbit Map</h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['all', 'languages', 'frameworks', 'database', 'cloud', 'ml_ai'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium capitalize transition-all ${
                      activeCategory === cat
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Orbital Map Graphic Canvas (2D SVG Orbital Representation) */}
            <div className="relative z-10 py-8 my-auto flex flex-col items-center justify-center">
              <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">
                {/* Concentric Orbit Circles */}
                <div className="absolute inset-4 rounded-full border border-indigo-500/20 border-dashed animate-spin-slow pointer-events-none" />
                <div className="absolute inset-16 rounded-full border border-indigo-500/30 pointer-events-none" />
                <div className="absolute inset-28 rounded-full border border-indigo-500/40 pointer-events-none" />

                {/* Central Career Core Node */}
                <button
                  onClick={() =>
                    setSelectedNode({
                      type: 'core',
                      title: 'Career Readiness Core',
                      score: Math.round(solarData.sun.readinessScore),
                      details: `Calculated readiness score ${Math.round(solarData.sun.readinessScore)}/100 for ${currentStudent.fullName}. Base probability: ${solarData.sun.details.baseProbability}%.`,
                      badge: solarData.sun.label,
                      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
                    })
                  }
                  className="relative z-20 w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-600 via-indigo-500 to-indigo-400 text-white p-3 shadow-2xl shadow-indigo-500/50 flex flex-col items-center justify-center text-center transition-transform hover:scale-105 border-2 border-indigo-300/40"
                >
                  <Flame className="w-6 h-6 text-amber-300 mb-0.5 animate-pulse" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-100">Core</span>
                  <span className="text-xl font-extrabold">{Math.round(solarData.sun.readinessScore)}%</span>
                </button>

                {/* Orbiting Skill Planet Nodes */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {filteredPlanets.map((planet, idx) => {
                    const total = filteredPlanets.length;
                    const angle = (idx / total) * 2 * Math.PI - Math.PI / 2;
                    const radiusPercent = 38; // Radius from center %
                    const x = 50 + radiusPercent * Math.cos(angle);
                    const y = 50 + radiusPercent * Math.sin(angle);
                    const isMet = planet.level >= planet.requiredLevel;

                    return (
                      <button
                        key={planet.id}
                        onClick={() =>
                          setSelectedNode({
                            type: 'skill',
                            title: planet.name,
                            category: planet.category,
                            level: planet.level,
                            details: `Proficiency level ${planet.level}/10. Required level for target role: ${planet.requiredLevel}/10.`,
                            badge: isMet ? 'Requirement Met' : 'Gap Exists',
                            badgeColor: isMet
                              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                              : 'bg-amber-500/20 text-amber-400 border-amber-500/30',
                            raw: planet,
                          })
                        }
                        style={{ top: `${y}%`, left: `${x}%` }}
                        className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center transition-transform hover:scale-110 z-30"
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-lg border transition-colors ${
                            isMet
                              ? 'bg-emerald-600 text-white border-emerald-400 shadow-emerald-600/30'
                              : 'bg-amber-600 text-white border-amber-400 shadow-amber-600/30'
                          }`}
                        >
                          {planet.level}
                        </div>
                        <span className="mt-1 px-2 py-0.5 rounded bg-slate-900/90 border border-slate-700 text-[11px] font-medium text-slate-200 whitespace-nowrap shadow">
                          {planet.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Legend */}
            <div className="relative z-10 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                  <span>Requirement Met</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                  <span>Skill Gap Exists</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                  <span>Critical Gap</span>
                </div>
              </div>
              <span className="text-slate-500">Click any node to inspect metrics</span>
            </div>
          </div>

          {/* Right Inspector & Breakdown Panel */}
          <div className="space-y-6">
            {/* Inspector Card */}
            <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-semibold text-sm">Node Inspector HUD</h3>
                </div>
                {selectedNode.badge && (
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${selectedNode.badgeColor}`}>
                    {selectedNode.badge}
                  </span>
                )}
              </div>

              <div>
                <h4 className="text-xl font-bold text-white">{selectedNode.title}</h4>
                {selectedNode.category && (
                  <p className="text-xs text-indigo-400 uppercase tracking-wider font-semibold mt-0.5">
                    Category: {selectedNode.category}
                  </p>
                )}
              </div>

              <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/60 space-y-2">
                <p className="text-xs text-slate-300 leading-relaxed">{selectedNode.details}</p>

                {selectedNode.level !== undefined && (
                  <div className="pt-2 border-t border-slate-700/60 space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Proficiency Level:</span>
                      <span className="font-semibold text-white">{selectedNode.level} / 10</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${(selectedNode.level / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2">
                <h5 className="text-xs font-semibold text-slate-300">Actionable AI Insights</h5>
                <ul className="text-xs text-slate-400 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Focus learning on high-priority missing technical stack items.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Build 1 full-stack hands-on project to demonstrate competence.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Critical Gaps Overview Card */}
            <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                  <h3 className="font-semibold text-sm">Critical Skill Gaps ({solarData.asteroidBelt.length})</h3>
                </div>
              </div>

              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {solarData.asteroidBelt.length === 0 ? (
                  <p className="text-xs text-emerald-400">No critical skill gaps identified!</p>
                ) : (
                  solarData.asteroidBelt.map((gap) => (
                    <div
                      key={gap.id}
                      onClick={() =>
                        setSelectedNode({
                          type: 'gap',
                          title: gap.skillName,
                          details: `Gap priority: ${gap.priority}. Gap score penalty: -${gap.gapScore} points.`,
                          badge: `${gap.priority.toUpperCase()} PRIORITY`,
                          badgeColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
                          raw: gap,
                        })
                      }
                      className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-indigo-500 cursor-pointer transition-all flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white">{gap.skillName}</div>
                        <div className="text-[11px] text-slate-400">Category: {gap.category}</div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        -{gap.gapScore} pts
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Company Match Models Mode */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyResumeModels.map((company) => {
            const minAts = company.minAtsTarget || 85;
            return (
              <div
                key={company.id}
                className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl space-y-4 hover:border-indigo-500/60 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-white">{company.companyName}</h3>
                    <p className="text-xs text-indigo-400">{company.targetRoleName}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {company.tier}
                  </span>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Min ATS Target Score:</span>
                    <span className="font-bold text-emerald-400">{minAts}/100</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full"
                      style={{ width: `${minAts}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider block">
                    Core Keywords Required:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {company.requiredKeywords.slice(0, 5).map((kw) => (
                      <span key={kw} className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-[11px] text-slate-300">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Compensation: <strong>{company.avgPackage}</strong></span>
                  <button className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
                    Formula <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Roadmap Progression Bar */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <ListChecks className="w-5 h-5 text-indigo-400" />
            <h3 className="font-semibold text-sm">Personalized Learning Milestones (Phase 1 - 4)</h3>
          </div>
          <span className="text-xs text-slate-400">
            Completed: {localRoadmap.filter((r) => r.status === 'completed').length} / {localRoadmap.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {localRoadmap.map((node, index) => {
            const isDone = node.status === 'completed';
            const isInProgress = node.status === 'in_progress';

            return (
              <div
                key={node.id}
                onClick={() => onToggleRoadmapStatus && onToggleRoadmapStatus(node.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                  isDone
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100'
                    : isInProgress
                    ? 'bg-indigo-950/30 border-indigo-500/40 text-indigo-100'
                    : 'bg-slate-800/50 border-slate-700/60 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Phase {index + 1}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      isDone
                        ? 'bg-emerald-500 text-white'
                        : isInProgress
                        ? 'bg-indigo-500 text-white'
                        : 'bg-slate-700 text-slate-400'
                    }`}
                  >
                    {isDone ? '✓' : index + 1}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white line-clamp-1">{node.title}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2">{node.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ThreeCore = CareerIntelligenceHub;
