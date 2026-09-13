import React, { useState } from 'react';
import { PageType, ResumeData } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  UploadCloud, 
  BrainCircuit, 
  TrendingUp, 
  Target, 
  CheckCircle2, 
  Zap, 
  ChevronRight, 
  ShieldCheck, 
  Compass, 
  Award,
  MapPin, 
  FolderGit2, 
  FileSearch, 
  Cpu,
  BarChart3,
  Layers,
  Code2
} from 'lucide-react';
import { ModelExplainerModal } from './ModelExplainerModal';

interface LandingPageProps {
  setCurrentPage: (page: PageType) => void;
  onOpenUpload: () => void;
  onLoadSampleResume: () => void;
  resumeData: ResumeData | null;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  setCurrentPage,
  onOpenUpload,
  onLoadSampleResume,
  resumeData,
}) => {
  const [showModelModal, setShowModelModal] = useState<boolean>(false);

  const workflowSteps = [
    { id: 'resume-analyzer', step: '01', title: 'Resume', icon: FileSearch, desc: 'ATS Score & NER Parsing' },
    { id: 'skill-intelligence', step: '02', title: 'Skills', icon: BrainCircuit, desc: '6-Domain Proficiency' },
    { id: 'career-prediction', step: '03', title: 'ML Analysis', icon: Cpu, desc: 'TF-IDF & Cosine Vectors' },
    { id: 'career-prediction', step: '04', title: 'Prediction', icon: TrendingUp, desc: 'Explainable SHAP Weights' },
    { id: 'skill-gap', step: '05', title: 'Skill Gap', icon: Target, desc: 'Target Role Discrepancies' },
    { id: 'roadmap', step: '06', title: 'Roadmap', icon: MapPin, desc: 'Milestone Timeline' },
    { id: 'projects', step: '07', title: 'Projects', icon: FolderGit2, desc: 'Portfolio Architecture' },
  ];

  return (
    <div className="space-y-16 max-w-7xl mx-auto pb-16">
      
      {/* Hero Section */}
      <section className="relative pt-4 sm:pt-8 pb-8">
        
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
              <span>Next-Gen Machine Learning Career Engine</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Understand Your Skills.{' '}
              <span className="text-indigo-600">
                Discover Your True Career.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
              CareerPilot AI combines natural language processing, vector similarity matching, and explainable ML models to analyze candidate readiness, identify high-priority skill gaps, and generate customized execution roadmaps.
            </p>

            {/* Main Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => {
                  if (!resumeData) {
                    onOpenUpload();
                  } else {
                    setCurrentPage('dashboard');
                  }
                }}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>{resumeData ? 'Launch Dashboard' : 'Analyze My Resume'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowModelModal(true)}
                className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 hover:border-indigo-300 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-indigo-600" />
                <span>Inspect ML Architecture</span>
              </button>
            </div>

            {/* Quick Demo Resume Option */}
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-500">
              <button
                onClick={onLoadSampleResume}
                className="inline-flex items-center gap-1.5 text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>Load Sample CS/ML Student Profile</span>
              </button>
              <span>•</span>
              <span>100% Real Vector Calculations</span>
            </div>

            {/* Quick Stat Counter Badges */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4">
              <div>
                <div className="text-2xl font-extrabold text-slate-900">97.2%</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Model F1 Score</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">6 Domains</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Skill Taxonomy</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">100%</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Explainable SHAP</div>
              </div>
            </div>

          </div>

          {/* Right Column: Clean SaaS Mockup */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-7 space-y-5">
              
              {/* Header inside mockup */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">Candidate Intelligence Preview</h2>
                    <p className="text-xs text-slate-500">Live Supervised Match Output</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200/60 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Model Active
                </span>
              </div>

              {/* 2-Column Metric Tiles */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Top Predicted Role</span>
                  <div className="text-lg font-extrabold text-slate-900 mt-1">Data Scientist</div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                    <span className="text-xs font-extrabold text-indigo-700">87%</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">ATS Resume Score</span>
                  <div className="text-lg font-extrabold text-slate-900 mt-1">84 <span className="text-xs font-normal text-slate-400">/ 100</span></div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-bold mt-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Keyword Ready</span>
                  </div>
                </div>
              </div>

              {/* Skill Matrix Micro View */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">Extracted Competency Distribution</span>
                  <span className="text-indigo-600 font-bold">14 Skills Mapped</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Python (94%)', 'Machine Learning (90%)', 'SQL (88%)', 'Pandas (92%)', 'Statistics (80%)', 'Docker (65%)'].map((s, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Callout inside Mockup */}
              <div className="flex items-center justify-between pt-1">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <span>Real candidate metrics grounding</span>
                </div>
                <button 
                  onClick={() => setCurrentPage('dashboard')}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                >
                  <span>Launch Live UI</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 7-Step Visual Workflow Architecture Pipeline */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            End-to-End Intelligence Pipeline
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How CareerPilot AI Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            A continuous loop from raw resume parsing to explainable ML career prediction, skill gap prioritization, and portfolio execution.
          </p>
        </div>

        {/* Interactive Step Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {workflowSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                onClick={() => setCurrentPage(item.id as PageType)}
                className="p-4 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-slate-400 group-hover:text-indigo-600">
                    {item.step}
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-1 leading-tight line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Core Pillars Feature Section */}
      <section className="grid md:grid-cols-3 gap-6 pt-4">
        
        {/* Pillar 1 */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4 hover:border-slate-300 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <FileSearch className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Word-Boundary Skill NER &amp; ATS</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Regex-isolated token matching prevents false positives (e.g. separating Java from JavaScript). Computes 4-vector ATS formatting, keyword, impact, and completeness scores.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('resume-analyzer')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 pt-1 cursor-pointer"
          >
            <span>Analyze Resume</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Pillar 2 */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4 hover:border-slate-300 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Explainable ML Predictions</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Trained vector similarity models evaluate multi-dimensional skill vectors with SHAP-derived feature importances (+% skill boosts vs -% gap penalties).
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('career-prediction')}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 pt-1 cursor-pointer"
          >
            <span>Inspect ML Model</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Pillar 3 */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4 hover:border-slate-300 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Personalized Milestones &amp; Projects</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Targeted roadmaps and curated portfolio project recommendations designed specifically to resolve high-priority technical gaps for maximum recruiter visibility.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('roadmap')}
            className="text-xs font-bold text-purple-600 hover:text-purple-800 inline-flex items-center gap-1 pt-1 cursor-pointer"
          >
            <span>Explore Roadmaps</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </section>

      {/* Bottom Call to Action Banner */}
      <section className="p-8 sm:p-10 rounded-2xl bg-slate-900 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ready to discover your career readiness?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Upload your resume or explore with our sample student profiles to receive real-time ML career predictions and a step-by-step roadmap.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={onLoadSampleResume}
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-2"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>Load Demo Resume</span>
          </button>
          <button
            onClick={() => setCurrentPage('resume-analyzer')}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-2"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Resume</span>
          </button>
        </div>
      </section>

      {/* Model Architecture Explainer Modal */}
      <ModelExplainerModal
        isOpen={showModelModal}
        onClose={() => setShowModelModal(false)}
      />

    </div>
  );
};
