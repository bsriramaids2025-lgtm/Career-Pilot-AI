import React, { useState, useEffect } from 'react';
import {
  Target,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileText,
  BarChart2,
  TrendingUp,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export interface RoleAlignmentData {
  targetRole: {
    id: string;
    roleName: string;
    category: string;
    description: string;
  };
  resumeSimilarity: number;
  roleAlignmentScore: number;
  matchedSkills: Array<{
    canonical: string;
    displayName: string;
    category: 'required' | 'preferred';
    weight: number;
    recommendedLevel: number;
    matchedAlias?: string;
  }>;
  missingSkills: Array<{
    canonical: string;
    displayName: string;
    category: 'required' | 'preferred';
    weight: number;
    recommendedLevel: number;
    isCritical: boolean;
  }>;
  scoreBreakdown: {
    requiredSkillMatchPct: number;
    preferredSkillMatchPct: number;
    tfidfSimilarityPct: number;
    calculationFormula: string;
  };
  recommendations: string[];
}

export interface CareerRecommendationData {
  generatedAt: string;
  topCareerPath: string;
  totalRolesEvaluated: number;
  recommendedCareers: Array<{
    roleId: string;
    roleName: string;
    category: string;
    matchScore: number;
    fitBand: 'Strong Fit' | 'Good Fit' | 'Moderate Fit' | 'Emerging Opportunity';
    matchedSkillsCount: number;
    missingSkillsCount: number;
    keyMissingSkills: string[];
    description: string;
    growthPotential: string;
    recommendationReasoning: string;
  }>;
  summary: string;
}

interface RoleAlignmentViewProps {
  initialResumeText?: string;
}

export const RoleAlignmentView: React.FC<RoleAlignmentViewProps> = ({
  initialResumeText,
}) => {
  const [activeTab, setActiveTab] = useState<'recommendations' | 'single_alignment'>('recommendations');
  const [selectedRole, setSelectedRole] = useState('fullstack_developer');
  const [resumeText, setResumeText] = useState(
    initialResumeText ||
      `Alex Johnson
Software Engineer
Skills: JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, Docker, Python, Git
Experience:
Senior Software Engineer - WebTech Solutions (2022 - Present)
- Engineered high-throughput REST API microservices with Node.js and TypeScript handling 50,000+ daily active users.
- Designed responsive single-page web applications with React and Tailwind CSS.
Projects:
CareerPilot AI Platform
- Built career intelligence operating system using TypeScript, Express, and PostgreSQL.`
  );

  const [availableRoles, setAvailableRoles] = useState<any[]>([]);
  const [alignmentData, setAlignmentData] = useState<RoleAlignmentData | null>(null);
  const [careerRecommendations, setCareerRecommendations] = useState<CareerRecommendationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedDeliverable, setCopiedDeliverable] = useState(false);

  // Fetch Career Recommendations
  const fetchCareerRecommendations = async (text: string) => {
    try {
      const res = await fetch('/api/v1/career/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText: text }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setCareerRecommendations(data.data);
      }
    } catch (err) {
      console.error('Failed to load career recommendations:', err);
    }
  };

  useEffect(() => {
    fetchCareerRecommendations(resumeText);
  }, []);

  // Fetch available roles from backend knowledge base
  useEffect(() => {
    fetch('/api/v1/role-alignment/roles')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setAvailableRoles(data.data);
        }
      })
      .catch((err) => console.error('Failed to load role knowledge base:', err));
  }, []);

  // Run Role Alignment analysis
  const runAlignmentAnalysis = async (roleKey: string, text: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/v1/role-alignment/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: roleKey,
          resumeText: text,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setAlignmentData(data.data);
      }
    } catch (err) {
      console.error('Role alignment analysis error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    runAlignmentAnalysis(selectedRole, resumeText);
  }, [selectedRole]);

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newRole = e.target.value;
    setSelectedRole(newRole);
  };

  const handleManualAnalyze = () => {
    runAlignmentAnalysis(selectedRole, resumeText);
    fetchCareerRecommendations(resumeText);
  };

  return (
    <div className="space-y-6">
      {/* Tab Selector Bar */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 text-xs font-bold shadow-2xs">
        <button
          onClick={() => setActiveTab('recommendations')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'recommendations'
              ? 'bg-purple-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Phase 8 Career Recommendation Engine</span>
        </button>

        <button
          onClick={() => setActiveTab('single_alignment')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'single_alignment'
              ? 'bg-purple-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>Single Target Role Deep-Dive</span>
        </button>
      </div>

      {/* SUB-TAB 1: PHASE 8 CAREER RECOMMENDATION ENGINE */}
      {activeTab === 'recommendations' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="p-6 bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-900 rounded-2xl text-white shadow-md space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-purple-500/30 text-purple-300 border border-purple-400/30 text-[10px] font-bold uppercase rounded">
                    Phase 8 Deliverable
                  </span>
                  <span className="text-xs font-mono text-slate-300">
                    Evaluated: {careerRecommendations?.totalRolesEvaluated || 0} Industry Roles
                  </span>
                </div>
                <h2 className="text-xl font-black mt-1">AI Career Recommendation Engine</h2>
                <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                  {careerRecommendations?.summary ||
                    'Recommends optimal tech career paths based on skill matrix alignment, TF-IDF resume similarity, and domain market demand.'}
                </p>
              </div>

              <button
                onClick={() => {
                  const deliverable = JSON.stringify(careerRecommendations, null, 2);
                  navigator.clipboard.writeText(deliverable);
                  setCopiedDeliverable(true);
                  setTimeout(() => setCopiedDeliverable(false), 2000);
                }}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/20 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{copiedDeliverable ? '✓ Deliverable Copied' : 'Copy Recommendations JSON'}</span>
              </button>
            </div>

            {/* Recommended Role Focus Cards */}
            <div className="p-4 bg-white/10 rounded-xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-200">
                  Top Recommended Career Match
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-amber-300">
                    {careerRecommendations?.topCareerPath || 'Software Engineer'}
                  </span>
                  <span className="text-xs text-slate-300">
                    ({careerRecommendations?.recommendedCareers?.[0]?.matchScore || 0}% Skill Alignment)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="px-3 py-1 bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 font-bold rounded-lg">
                  {careerRecommendations?.recommendedCareers?.[0]?.fitBand || 'Strong Fit'}
                </span>
                <span className="px-3 py-1 bg-blue-500/30 text-blue-300 border border-blue-400/30 font-bold rounded-lg">
                  {careerRecommendations?.recommendedCareers?.[0]?.growthPotential || 'High Demand'}
                </span>
              </div>
            </div>
          </div>

          {/* Recommended Roles Grid (Software Engineer, Data Scientist, AI Engineer, Web Developer, Cybersecurity Analyst, Cloud Engineer, etc.) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerRecommendations?.recommendedCareers?.map((rec, idx) => (
              <div
                key={rec.roleId}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        #{idx + 1} • {rec.category}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900">{rec.roleName}</h3>
                    </div>

                    <span
                      className={`px-2.5 py-1 text-[11px] font-black rounded-xl ${
                        rec.fitBand === 'Strong Fit'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : rec.fitBand === 'Good Fit'
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : rec.fitBand === 'Moderate Fit'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-slate-100 text-slate-800 border border-slate-200'
                      }`}
                    >
                      {rec.matchScore}% Match
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{rec.description}</p>

                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2 text-xs">
                    <div className="flex justify-between items-center text-[11px] font-bold text-slate-700">
                      <span>Market Demand:</span>
                      <span className="text-purple-700 font-extrabold">{rec.growthPotential}</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase text-slate-400">Match Rationale:</span>
                      <p className="text-slate-700 text-[11px] font-medium leading-snug">
                        {rec.recommendationReasoning}
                      </p>
                    </div>
                  </div>

                  {/* Key Missing Skills */}
                  {rec.keyMissingSkills && rec.keyMissingSkills.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Key Gaps to Close:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {rec.keyMissingSkills.map((sk, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 bg-rose-50 text-rose-800 border border-rose-200 text-[10px] font-bold rounded"
                          >
                            + {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    setSelectedRole(rec.roleId);
                    setActiveTab('single_alignment');
                  }}
                  className="w-full py-2 bg-slate-900 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                >
                  <span>Explore Deep Alignment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SINGLE ROLE ALIGNMENT ANALYSIS */}
      {activeTab === 'single_alignment' && (
        <>
          {/* Header Banner */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center font-bold text-xl shadow-2xs">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">Resume-to-Target-Role Intelligence</h2>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-purple-100 text-purple-800 rounded uppercase">
                Phase 5 Active
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              TF-IDF Vectorization, Cosine Text Similarity, and Role-Skill Requirement Matching against industry standards.
            </p>
          </div>
        </div>

        {/* Role Selector Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select Target Role:</span>
          <select
            value={selectedRole}
            onChange={handleRoleChange}
            className="px-3 py-2 bg-slate-50 border border-slate-300 font-bold text-slate-800 text-xs rounded-lg outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
          >
            {availableRoles.length > 0 ? (
              availableRoles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.roleName} ({r.category})
                </option>
              ))
            ) : (
              <>
                <option value="ml_engineer">Machine Learning Engineer</option>
                <option value="data_scientist">Data Scientist</option>
                <option value="data_analyst">Data Analyst</option>
                <option value="ai_engineer">AI Engineer</option>
                <option value="backend_engineer">Backend Engineer</option>
                <option value="fullstack_developer">Full Stack Developer</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Source Resume Text & Trigger Button */}
        <div className="lg:col-span-1 space-y-4 bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-600" />
              <span>Input Resume Context</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">{resumeText.length} chars</span>
          </div>

          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            rows={11}
            className="w-full p-3 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 text-slate-800 resize-none leading-relaxed"
            placeholder="Paste raw resume text here to evaluate role fit..."
          />

          <button
            onClick={handleManualAnalyze}
            disabled={isLoading}
            className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white text-xs font-bold rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Vectorizing TF-IDF Terms...' : 'Re-Evaluate Role Alignment'}</span>
          </button>
        </div>

        {/* Right Column: Intelligence Results & Metrics */}
        <div className="lg:col-span-2 space-y-6">
          {alignmentData ? (
            <>
              {/* Score Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Role Alignment Overall Score */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Overall Alignment Score
                    </span>
                    <Zap className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-3xl font-extrabold text-slate-900 flex items-baseline gap-1">
                    <span>{alignmentData.roleAlignmentScore}</span>
                    <span className="text-sm font-normal text-slate-400">/ 100</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 mt-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        alignmentData.roleAlignmentScore >= 80
                          ? 'bg-emerald-500'
                          : alignmentData.roleAlignmentScore >= 60
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${alignmentData.roleAlignmentScore}%` }}
                    />
                  </div>
                </div>

                {/* TF-IDF Cosine Similarity */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      TF-IDF Cosine Similarity
                    </span>
                    <Cpu className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="text-3xl font-extrabold text-purple-700">
                    {(alignmentData.resumeSimilarity * 100).toFixed(1)}%
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Vectorized similarity to {alignmentData.targetRole.roleName} terms
                  </p>
                </div>

                {/* Skill Match Breakdown */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Required Skills Match
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-3xl font-extrabold text-emerald-600">
                    {alignmentData.scoreBreakdown.requiredSkillMatchPct}%
                  </div>
                  <p className="text-[10px] text-slate-400">
                    {alignmentData.matchedSkills.length} Matched / {alignmentData.missingSkills.length} Missing
                  </p>
                </div>
              </div>

              {/* Matched & Missing Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Matched Skills */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Matched Stack Items ({alignmentData.matchedSkills.length})</span>
                  </h4>

                  {alignmentData.matchedSkills.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {alignmentData.matchedSkills.map((s, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-lg flex items-center gap-1.5"
                        >
                          <span>{s.displayName}</span>
                          <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1 rounded">
                            {s.category}
                          </span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">No matching skills detected for this role.</p>
                  )}
                </div>

                {/* Missing Skills */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>Missing Requirements ({alignmentData.missingSkills.length})</span>
                  </h4>

                  {alignmentData.missingSkills.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {alignmentData.missingSkills.map((s, idx) => (
                        <span
                          key={idx}
                          className={`px-2.5 py-1 text-xs font-bold rounded-lg border flex items-center gap-1.5 ${
                            s.isCritical
                              ? 'bg-rose-50 text-rose-900 border-rose-300 ring-1 ring-rose-200'
                              : 'bg-amber-50 text-amber-900 border-amber-200'
                          }`}
                        >
                          <span>{s.displayName}</span>
                          <span
                            className={`text-[9px] uppercase px-1 rounded font-extrabold ${
                              s.isCritical ? 'bg-rose-200 text-rose-900' : 'bg-amber-200 text-amber-900'
                            }`}
                          >
                            {s.isCritical ? 'Critical' : 'Preferred'}
                          </span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-emerald-600 font-bold">🎉 All mandatory skills satisfied!</p>
                  )}
                </div>
              </div>

              {/* Formula & Actionable Recommendations */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span>Transparent Formula & Actionable Insights</span>
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {alignmentData.scoreBreakdown.calculationFormula}
                  </span>
                </div>

                <div className="space-y-2">
                  {alignmentData.recommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 flex items-start gap-2.5"
                    >
                      <ArrowRight className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 bg-white rounded-xl border border-slate-200 shadow-2xs text-center space-y-3">
              <Sparkles className="w-8 h-8 text-purple-600 animate-spin mx-auto" />
              <p className="text-xs font-bold text-slate-600">Calculating TF-IDF vector alignment...</p>
            </div>
          )}
        </div>
      </div>
        </>
      )}
    </div>
  );
};
