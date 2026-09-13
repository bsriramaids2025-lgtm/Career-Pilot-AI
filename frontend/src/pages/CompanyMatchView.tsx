import React, { useState, useEffect } from 'react';
import { CompanyMatch, CompanyMatchReport, UserProfile, Skill } from '../types';
import { apiService } from '../services/apiService';
import {
  Building2,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ArrowRight,
  Search,
  Filter,
  Briefcase,
  Sparkles,
  X,
  Calendar,
  Layers,
  Award,
  BookOpen,
  Code2,
  GraduationCap,
  AlertTriangle,
  Copy,
  Check,
  RefreshCw,
  TrendingUp,
  Sliders,
  DollarSign,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface CompanyMatchViewProps {
  companies?: CompanyMatch[];
  userProfile?: UserProfile;
  skills?: Skill[];
}

export const CompanyMatchView: React.FC<CompanyMatchViewProps> = ({
  companies: initialCompaniesProp = [],
  userProfile,
  skills: initialSkillsProp = [],
}) => {
  // Candidate Simulation State
  const [cgpa, setCgpa] = useState<number>(userProfile?.cgpa || 8.85);
  const [activeBacklogs, setActiveBacklogs] = useState<number>(0);
  const [graduationYear, setGraduationYear] = useState<number>(userProfile?.graduationYear || 2026);
  const [targetRole, setTargetRole] = useState<string>(userProfile?.targetRole || 'Full Stack Developer');

  // Matching Engine Results State
  const [loading, setLoading] = useState<boolean>(false);
  const [report, setReport] = useState<CompanyMatchReport | null>(null);
  const [companies, setCompanies] = useState<CompanyMatch[]>(initialCompaniesProp);

  // Filter & Search State
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [eligibleOnly, setEligibleOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'match' | 'salary' | 'skills' | 'culture'>('match');

  // Modal State
  const [selectedCompanyModal, setSelectedCompanyModal] = useState<CompanyMatch | null>(null);
  const [referralDraft, setReferralDraft] = useState<string | null>(null);
  const [copiedReferral, setCopiedReferral] = useState<boolean>(false);
  const [applyNotification, setApplyNotification] = useState<string | null>(null);

  // Fetch or recompute matching when parameters change
  const fetchMatchingData = async () => {
    setLoading(true);
    try {
      const skillsPayload = (initialSkillsProp.length > 0
        ? initialSkillsProp
        : [
            { name: 'JavaScript & TypeScript', level: 9 },
            { name: 'React.js', level: 9 },
            { name: 'Node.js & Express', level: 8 },
            { name: 'Python', level: 8 },
            { name: 'PostgreSQL & Drizzle ORM', level: 7 },
            { name: 'Data Structures & Algorithms', level: 8 },
            { name: 'System Design', level: 7 },
          ]
      ).map((s) => ({ name: s.name, level: s.level || 7 }));

      const responseData = await apiService.matchCompanies({
        cgpa,
        activeBacklogs,
        graduationYear,
        targetRole,
        skills: skillsPayload,
        internshipMonths: 3,
        projectsCount: 3,
      });

      if (responseData && responseData.recommendations) {
        setReport(responseData);
        setCompanies(responseData.recommendations);
      }
    } catch (err) {
      console.warn('Backend company matching API fallback to client local engine:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatchingData();
  }, []);

  const handleApplyClick = (companyName: string, roleName: string) => {
    setApplyNotification(`Application portal & automated referral draft generated for ${roleName} at ${companyName}!`);
    setTimeout(() => setApplyNotification(null), 4000);
  };

  // Generate AI Referral Email Draft
  const generateReferralDraft = (company: CompanyMatch) => {
    const candidateName = userProfile?.fullName || 'Alex Johnson';
    const candidateCgpa = cgpa.toFixed(2);
    const topSkills = company.matchedSkills.slice(0, 4).map((s) => s.split('(')[0].trim()).join(', ');

    const text = `Subject: Referral Request / Inquiry for ${company.roleName} - ${candidateName}

Hi [Engineering Manager / Referral Contact],

I hope this email finds you well!

I am writing to express my enthusiastic interest in the ${company.roleName} opening at ${company.companyName}. As a final-year Computer Science student graduating in ${graduationYear} with an academic CGPA of ${candidateCgpa}/10.0 and zero active backlogs, I have built production full-stack systems and specialized in ${topSkills}.

Given ${company.companyName}'s engineering culture and high technical bar, I believe my hands-on background in developing scalable web applications and algorithmic problem solving aligns strongly with your team's mission.

I would deeply appreciate it if you could take a brief look at my resume or refer me for this role. I have attached my resume and project portfolio link for your convenience.

Thank you so much for your time and consideration!

Best regards,
${candidateName}
Email: ${userProfile?.email || 'alex.johnson@university.edu'}
GitHub: ${userProfile?.githubUrl || 'https://github.com/alexjohnson'}
LinkedIn: ${userProfile?.linkedinUrl || 'https://linkedin.com/in/alexjohnson'}`;

    setReferralDraft(text);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedReferral(true);
    setTimeout(() => setCopiedReferral(false), 2500);
  };

  // Filtering Logic
  const filteredCompanies = companies.filter((comp) => {
    // Search
    const matchesSearch =
      comp.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comp.roleName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (comp.tier && comp.tier.toLowerCase().includes(searchTerm.toLowerCase())) ||
      comp.matchedSkills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
      comp.missingSkills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;

    // Category Filter
    if (selectedCategory === 'tier1' && !comp.tier?.toLowerCase().includes('tier 1') && !comp.companyName.includes('Google')) {
      return false;
    }
    if (selectedCategory === 'ai_unicorn' && !comp.tier?.toLowerCase().includes('ai') && !comp.companyName.includes('OpenAI')) {
      return false;
    }
    if (selectedCategory === 'fintech' && !comp.tier?.toLowerCase().includes('fintech') && !['Stripe', 'Razorpay', 'CRED', 'PhonePe'].some((n) => comp.companyName.includes(n))) {
      return false;
    }
    if (selectedCategory === 'global' && !comp.tier?.toLowerCase().includes('global') && !['Google India', 'Microsoft', 'Amazon', 'Zoho'].some((n) => comp.companyName.includes(n))) {
      return false;
    }

    // Eligibility Filter
    if (eligibleOnly && comp.eligibility && !comp.eligibility.isEligible) {
      return false;
    }

    return true;
  });

  // Sorting Logic
  const sortedCompanies = [...filteredCompanies].sort((a, b) => {
    if (sortBy === 'match') {
      return b.overallMatchScore - a.overallMatchScore;
    }
    if (sortBy === 'salary') {
      const getSal = (str: string) => {
        const match = str.match(/(\d+)/);
        return match ? parseInt(match[0], 10) : 0;
      };
      return getSal(b.avgSalary) - getSal(a.avgSalary);
    }
    if (sortBy === 'skills') {
      return (b.skillMatchScore || b.technicalMatchScore) - (a.skillMatchScore || a.technicalMatchScore);
    }
    if (sortBy === 'culture') {
      return b.cultureFitScore - a.cultureFitScore;
    }
    return 0;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xl shadow-2xs">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Company Compatibility & Matching Matrix</h2>
                <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 rounded-full uppercase">
                  Phase 10 Intelligence
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Automated student-to-company matching based on CGPA cutoffs, active backlog criteria, graduation batch, skill stack alignment, and role requirements.
              </p>
            </div>
          </div>

          <button
            onClick={fetchMatchingData}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs flex items-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Re-Evaluate Compatibility</span>
          </button>
        </div>

        {/* Live Simulation Parameters Bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-blue-600" />
              Live Candidate Profile Parameters
            </span>
            <span className="text-[11px] text-slate-400">Adjust sliders to simulate eligibility cutoff changes</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            {/* CGPA Selector */}
            <div className="space-y-1 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-blue-600" /> CGPA:
                </span>
                <span className="font-bold text-blue-600 text-sm">{cgpa.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="5.0"
                max="10.0"
                step="0.05"
                value={cgpa}
                onChange={(e) => setCgpa(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            {/* Backlogs Selector */}
            <div className="space-y-1 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Active Backlogs:
                </span>
                <span className={`font-bold text-sm ${activeBacklogs === 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {activeBacklogs}
                </span>
              </div>
              <select
                value={activeBacklogs}
                onChange={(e) => setActiveBacklogs(parseInt(e.target.value, 10))}
                className="w-full text-xs p-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded outline-none"
              >
                <option value={0}>0 Backlogs (Cleared)</option>
                <option value={1}>1 Active Backlog</option>
                <option value={2}>2+ Active Backlogs</option>
              </select>
            </div>

            {/* Graduation Year */}
            <div className="space-y-1 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600" /> Batch Year:
                </span>
                <span className="font-bold text-indigo-600 text-sm">{graduationYear}</span>
              </div>
              <select
                value={graduationYear}
                onChange={(e) => setGraduationYear(parseInt(e.target.value, 10))}
                className="w-full text-xs p-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded outline-none"
              >
                <option value={2026}>Class of 2026</option>
                <option value={2027}>Class of 2027</option>
                <option value={2025}>Class of 2025</option>
              </select>
            </div>

            {/* Target Role */}
            <div className="space-y-1 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-purple-600" /> Target Role:
                </span>
              </div>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full text-xs p-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded outline-none font-medium text-slate-800 dark:text-slate-200"
              >
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Backend Engineer">Backend Engineer</option>
                <option value="Frontend Engineer">Frontend Engineer</option>
                <option value="Machine Learning Engineer">ML & AI Engineer</option>
                <option value="Cloud Engineer">Cloud & DevOps Engineer</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Toast */}
      {applyNotification && (
        <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center justify-between gap-2 animate-fade-in shadow-2xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <span>{applyNotification}</span>
          </div>
          <button onClick={() => setApplyNotification(null)} className="text-emerald-600 hover:text-emerald-900">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Overview Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Evaluated</span>
            <Building2 className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">
            {report?.totalCompaniesEvaluated || companies.length}
          </div>
          <p className="text-[10px] text-slate-400">Tech Employers & Scaleups</p>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Eligible Options</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {report?.eligibleCount ?? companies.filter((c) => c.eligibility?.isEligible !== false).length}
          </div>
          <p className="text-[10px] text-emerald-600 font-semibold">Passes Cutoffs & Criteria</p>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Top Dream Matches</span>
            <Sparkles className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-purple-600 dark:text-purple-400">
            {report?.topDreamMatchesCount ?? companies.filter((c) => c.overallMatchScore >= 80).length}
          </div>
          <p className="text-[10px] text-purple-600 font-semibold">Match Score &gt;= 80%</p>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Role Alignment</span>
            <TrendingUp className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
            {targetRole.split(' ')[0]}
          </div>
          <p className="text-[10px] text-slate-400 truncate">{targetRole}</p>
        </div>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            All Employers ({companies.length})
          </button>
          <button
            onClick={() => setSelectedCategory('tier1')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              selectedCategory === 'tier1'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            Tier 1 Big Tech
          </button>
          <button
            onClick={() => setSelectedCategory('ai_unicorn')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              selectedCategory === 'ai_unicorn'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            AI Unicorns
          </button>
          <button
            onClick={() => setSelectedCategory('fintech')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              selectedCategory === 'fintech'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            Fintech & Payments
          </button>
          <button
            onClick={() => setSelectedCategory('global')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              selectedCategory === 'global'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            Global Product Leaders
          </button>
        </div>

        {/* Right Search, Toggle & Sort */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Eligible Only Toggle */}
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={eligibleOnly}
              onChange={(e) => setEligibleOnly(e.target.checked)}
              className="accent-emerald-600 rounded"
            />
            <span>Eligible Only</span>
          </label>

          {/* Sort By */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <option value="match">Match Score (High to Low)</option>
              <option value="salary">Salary / Package (LPA)</option>
              <option value="skills">Technical Skill Alignment</option>
              <option value="culture">Culture Fit Score</option>
            </select>
          </div>

          {/* Search Box */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search company, role, stack..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Grid of Company Recommendation Cards */}
      {sortedCompanies.length === 0 ? (
        <div className="p-12 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
          No company openings found matching your active filters. Try toggling "Eligible Only" or clearing the search query.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sortedCompanies.map((comp) => {
            const eligibility = comp.eligibility;
            const isEligible = eligibility ? eligibility.isEligible : true;
            const eligibilityStatus = eligibility ? eligibility.status : 'ELIGIBLE';

            return (
              <div
                key={comp.id}
                className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border transition-all shadow-2xs flex flex-col justify-between space-y-4 hover:border-blue-400 dark:hover:border-blue-600 ${
                  isEligible
                    ? 'border-slate-200 dark:border-slate-800'
                    : 'border-rose-200 dark:border-rose-950 bg-rose-50/20 dark:bg-rose-950/10'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Top Row: Logo, Name, Role, Recommendation Badge & Score */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {comp.logoUrl ? (
                        <img
                          src={comp.logoUrl}
                          alt={comp.companyName}
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                          className="w-11 h-11 rounded-xl object-contain bg-slate-50 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 shadow-2xs"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-blue-600 text-white font-black text-xl flex items-center justify-center shadow-md">
                          {comp.companyName.charAt(0)}
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{comp.companyName}</h3>
                          {comp.tier && (
                            <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                              {comp.tier}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold">{comp.roleName}</p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
                        {comp.overallMatchScore}%
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Match Score</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {comp.description}
                  </p>

                  {/* Badges Row: Recommendation Tier & Eligibility Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-800 text-xs">
                    {/* Recommendation Tier */}
                    <span
                      className={`px-2.5 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1 ${
                        comp.recommendationTier === 'Dream Match' || comp.overallMatchScore >= 80
                          ? 'bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300'
                          : comp.recommendationTier === 'Target Fit' || comp.overallMatchScore >= 65
                          ? 'bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300'
                          : comp.recommendationTier === 'Safety Choice'
                          ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                          : 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      {comp.recommendationTier || (comp.overallMatchScore >= 80 ? 'Dream Match' : 'Target Fit')}
                    </span>

                    {/* Eligibility Status */}
                    <div className="flex items-center gap-1.5">
                      {isEligible ? (
                        <span className="px-2.5 py-1 rounded-lg font-bold text-[11px] bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Eligible
                        </span>
                      ) : eligibilityStatus === 'CONDITIONAL' ? (
                        <span className="px-2.5 py-1 rounded-lg font-bold text-[11px] bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                          Conditional
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-lg font-bold text-[11px] bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5 text-rose-600" />
                          Ineligible
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Compensation & Hiring Status */}
                  <div className="flex items-center justify-between text-xs px-1">
                    <div>
                      <span className="text-slate-400 font-semibold block text-[10px] uppercase">Compensation CTC</span>
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-xs">{comp.avgSalary}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 font-semibold block text-[10px] uppercase">Hiring Status</span>
                      <span className="font-bold text-blue-600 dark:text-blue-400 text-xs">{comp.hiringStatus}</span>
                    </div>
                  </div>

                  {/* Granular Eligibility Check Indicators */}
                  {eligibility && (
                    <div className="p-3 bg-slate-50/80 dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 text-[11px]">
                      <div className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[10px]">
                        Eligibility Cutoff Audit
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-1.5">
                          {eligibility.cgpaCheck ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                          )}
                          <span className={eligibility.cgpaCheck ? 'text-slate-700 dark:text-slate-300' : 'text-rose-600 dark:text-rose-400 font-bold'}>
                            CGPA &gt;= {eligibility.minCgpaRequired}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {eligibility.backlogCheck ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                          )}
                          <span className={eligibility.backlogCheck ? 'text-slate-700 dark:text-slate-300' : 'text-rose-600 dark:text-rose-400 font-bold'}>
                            Backlogs &lt;= {eligibility.maxBacklogsAllowed}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {eligibility.gradYearCheck ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                          )}
                          <span className={eligibility.gradYearCheck ? 'text-slate-700 dark:text-slate-300' : 'text-rose-600 dark:text-rose-400 font-bold'}>
                            Batch [{eligibility.allowedGradYears.join(', ')}]
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {eligibility.criticalSkillCheck ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                          )}
                          <span className={eligibility.criticalSkillCheck ? 'text-slate-700 dark:text-slate-300' : 'text-rose-600 dark:text-rose-400 font-bold'}>
                            Core Skill Bar
                          </span>
                        </div>
                      </div>

                      {eligibility.failureReasons.length > 0 && (
                        <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 text-rose-600 dark:text-rose-400 text-[10px] space-y-0.5 font-medium">
                          {eligibility.failureReasons.map((reason, idx) => (
                            <p key={idx} className="flex items-center gap-1">
                              <span>•</span> <span>{reason}</span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Matched Stack Alignment */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Matched Stack Alignment
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {comp.matchedSkills.map((sk, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded text-[11px] font-semibold"
                        >
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Missing Skills */}
                  {comp.missingSkills.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Gap Requirements
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {comp.missingSkills.map((sk, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 rounded text-[11px] font-semibold"
                          >
                            <XCircle className="w-3 h-3 text-amber-600" />
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs mt-2">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    Culture Fit: <strong className="text-slate-800 dark:text-slate-200">{comp.cultureFitScore}%</strong>
                  </span>
                  <button
                    onClick={() => {
                      setSelectedCompanyModal(comp);
                      generateReferralDraft(comp);
                    }}
                    className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer"
                  >
                    <span>View Role Specs & Apply</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive Role Specifications & AI Referral Modal */}
      {selectedCompanyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 relative animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                {selectedCompanyModal.logoUrl ? (
                  <img
                    src={selectedCompanyModal.logoUrl}
                    alt={selectedCompanyModal.companyName}
                    className="w-12 h-12 rounded-xl object-contain bg-slate-50 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 shadow-2xs"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center shadow-md">
                    {selectedCompanyModal.companyName.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{selectedCompanyModal.companyName}</h2>
                    <span className="px-2.5 py-0.5 bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 text-xs font-bold rounded-full">
                      {selectedCompanyModal.overallMatchScore}% Compatibility
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mt-0.5">{selectedCompanyModal.roleName}</p>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedCompanyModal(null);
                  setReferralDraft(null);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Compensation</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{selectedCompanyModal.avgSalary}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Hiring Status</span>
                <span className="font-bold text-blue-700 dark:text-blue-400">{selectedCompanyModal.hiringStatus}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Technical Bar</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400">{selectedCompanyModal.technicalMatchScore}/100</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Culture Score</span>
                <span className="font-bold text-purple-700 dark:text-purple-400">{selectedCompanyModal.cultureFitScore}%</span>
              </div>
            </div>

            {/* Role Spec Sections */}
            {selectedCompanyModal.roleSpec ? (
              <div className="space-y-5 text-xs text-slate-700 dark:text-slate-300">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                    Role Overview & Engineering Context
                  </h4>
                  <p className="bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 leading-relaxed">
                    {selectedCompanyModal.roleSpec.overview}
                  </p>
                </div>

                {/* Key Responsibilities */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Key Day-to-Day Responsibilities
                  </h4>
                  <ul className="space-y-1.5 list-disc list-inside bg-slate-50/60 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                    {selectedCompanyModal.roleSpec.keyResponsibilities.map((resp, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-indigo-600" />
                    Primary Engineering Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCompanyModal.roleSpec.techStack.map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-300 font-bold rounded-lg">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interview Evaluation Rounds */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-blue-600" />
                    Interview Evaluation Rounds & Bar
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedCompanyModal.roleSpec.interviewRounds.map((rnd) => (
                      <div key={rnd.roundNumber} className="p-3 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span className="text-blue-700 dark:text-blue-400">Round {rnd.roundNumber}: {rnd.title}</span>
                          <span className="text-slate-400 font-normal">{rnd.duration}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">{rnd.focus}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Generated AI Referral Email Draft Section */}
            {referralDraft && (
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    Tailored AI Referral / Cold Outreach Email
                  </span>
                  <button
                    onClick={() => copyToClipboard(referralDraft)}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg shadow-2xs flex items-center gap-1 cursor-pointer"
                  >
                    {copiedReferral ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedReferral ? 'Copied!' : 'Copy Email Draft'}</span>
                  </button>
                </div>
                <textarea
                  value={referralDraft}
                  onChange={(e) => setReferralDraft(e.target.value)}
                  rows={8}
                  className="w-full text-xs font-mono p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              {selectedCompanyModal.roleSpec?.engineeringBlogUrl && (
                <a
                  href={selectedCompanyModal.roleSpec.engineeringBlogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-bold text-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                  <span>Read Engineering Blog</span>
                </a>
              )}

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setSelectedCompanyModal(null);
                    setReferralDraft(null);
                  }}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-lg cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleApplyClick(selectedCompanyModal.companyName, selectedCompanyModal.roleName);
                    setSelectedCompanyModal(null);
                  }}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg shadow-2xs cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Apply / Practice Role</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
