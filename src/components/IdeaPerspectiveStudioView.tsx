import React, { useState } from 'react';
import { 
  PerspectiveIdea, 
  UserProfile, 
  SkillItem, 
  CareerPrediction 
} from '../types';
import { 
  Lightbulb, 
  Sparkles, 
  Sliders, 
  Plus, 
  CheckCircle2, 
  Play, 
  Download, 
  Trash2, 
  Rocket, 
  Brain, 
  Compass, 
  Code2, 
  Zap, 
  Layers,
  ArrowRight
} from 'lucide-react';

interface IdeaPerspectiveStudioViewProps {
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  skills: SkillItem[];
  careerPredictions: CareerPrediction[];
  onNavigateToView: (view: any) => void;
}

const INSPIRATION_TEMPLATES: Partial<PerspectiveIdea>[] = [
  {
    title: 'AI Alignment & Safety Specialist',
    targetRole: 'AI Alignment Engineer',
    category: 'Role Model',
    perspectiveNote: 'Focus on mechanistic interpretability, RLHF safety boundaries, and red-teaming LLMs alongside strong Python & PyTorch foundations.',
    customSkills: ['PyTorch', 'RLHF', 'Transformer Architectures', 'Python', 'Ethical AI Auditing'],
    customWeights: { roleMatch: 35, dsa: 20, cgpa: 15, projects: 20, internships: 10 },
  },
  {
    title: 'High-Frequency Distributed Systems Engineer',
    targetRole: 'Distributed Systems Engineer',
    category: 'Algorithm',
    perspectiveNote: 'Prioritize ultra-low latency C++, Raft consensus, Kafka stream partitioning, and kernel networking optimizations over traditional frontend stacks.',
    customSkills: ['C++', 'Distributed Systems', 'Kafka', 'Docker', 'Linux Internals', 'Go'],
    customWeights: { roleMatch: 40, dsa: 30, cgpa: 10, projects: 15, internships: 5 },
  },
  {
    title: 'Full-Stack GenAI Architect',
    targetRole: 'Full Stack AI Engineer',
    category: 'Feature Innovation',
    perspectiveNote: 'Unify modern React 19/Next.js frontend with vector search (Pinecone/Milvus), LangChain orchestration, and FastAPI microservices.',
    customSkills: ['React', 'TypeScript', 'Node.js', 'Python', 'Vector Databases', 'Docker'],
    customWeights: { roleMatch: 30, dsa: 15, cgpa: 15, projects: 25, internships: 15 },
  },
  {
    title: 'Cybersecurity Zero-Trust Architect',
    targetRole: 'Cybersecurity Engineer',
    category: 'Algorithm',
    perspectiveNote: 'Design perimeter-less security using Zero-Trust principles, OAuth2/OIDC flows, automated threat detection with SIEM tooling, and pen-testing methodologies.',
    customSkills: ['Penetration Testing', 'Cryptography', 'SIEM', 'Zero-Trust Networks', 'OAuth2', 'Python', 'Kali Linux'],
    customWeights: { roleMatch: 30, dsa: 20, cgpa: 15, projects: 25, internships: 10 },
  },
  {
    title: 'Quantitative Trading Algorithm Engineer',
    targetRole: 'Quantitative Analyst',
    category: 'Algorithm',
    perspectiveNote: 'Build high-frequency alpha strategies, multi-factor risk models, and latency-optimized execution engines. Requires stochastic calculus, time-series forecasting, and ultra-low-latency C++.',
    customSkills: ['C++', 'Python', 'Stochastic Calculus', 'Time-Series Analysis', 'Statistical Arbitrage', 'Risk Modeling', 'R'],
    customWeights: { roleMatch: 25, dsa: 35, cgpa: 20, projects: 15, internships: 5 },
  },
  {
    title: 'High-Performance GPU Kernel Engineer',
    targetRole: 'ML Systems Engineer',
    category: 'Feature Innovation',
    perspectiveNote: 'Optimize transformer inference throughput with custom CUDA kernels, FlashAttention variants, model quantization (INT8/FP4), and Triton GPU programming for top AI labs.',
    customSkills: ['CUDA', 'C++', 'PyTorch', 'Triton', 'ONNX', 'TensorRT', 'Model Quantization'],
    customWeights: { roleMatch: 35, dsa: 30, cgpa: 15, projects: 15, internships: 5 },
  },
  {
    title: 'Product Analytics & Growth Engineer',
    targetRole: 'Product Manager (Technical)',
    category: 'Role Model',
    perspectiveNote: 'Combine data-driven product discovery with A/B experimentation frameworks, funnel optimization, and cross-functional leadership to ship features that move DAU/MAU metrics.',
    customSkills: ['SQL', 'Python', 'A/B Testing', 'Product Analytics', 'Figma', 'Mixpanel', 'Data Storytelling'],
    customWeights: { roleMatch: 35, dsa: 10, cgpa: 15, projects: 25, internships: 15 },
  },
];

export const IdeaPerspectiveStudioView: React.FC<IdeaPerspectiveStudioViewProps> = ({
  userProfile,
  setUserProfile,
  skills,
  careerPredictions,
  onNavigateToView,
}) => {
  const [ideas, setIdeas] = useState<PerspectiveIdea[]>(() => {
    try {
      const saved = localStorage.getItem('careerpilot_ideas');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: 'idea-1',
        title: 'Autonomous Robotics Software Engineer',
        category: 'Role Model',
        targetRole: 'Robotics Software Engineer',
        perspectiveNote: 'Bridging ROS2, sensor fusion (LiDAR/SLAM), and C++ trajectory planning with modern GPU-accelerated computer vision models.',
        customSkills: ['C++', 'Python', 'ROS2', 'Computer Vision', 'Docker'],
        customWeights: { roleMatch: 35, dsa: 25, cgpa: 15, projects: 15, internships: 10 },
        createdAt: 'Just now',
        isDeployed: false,
      }
    ];
  });

  const [activeTab, setActiveTab] = useState<'create' | 'weights' | 'deployed'>('create');

  // Form State
  const [title, setTitle] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [category, setCategory] = useState<PerspectiveIdea['category']>('Role Model');
  const [perspectiveNote, setPerspectiveNote] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  
  // Custom Weights
  const [weights, setWeights] = useState({
    roleMatch: 30,
    dsa: 25,
    cgpa: 15,
    projects: 15,
    internships: 15,
  });

  const [deployedNotice, setDeployedNotice] = useState<string | null>(null);

  const handleSaveIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !targetRole.trim()) return;

    const parsedSkills = skillsInput
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const newIdea: PerspectiveIdea = {
      id: `idea-${Date.now()}`,
      title: title.trim(),
      targetRole: targetRole.trim(),
      category,
      perspectiveNote: perspectiveNote.trim() || 'Custom perspective designed to redefine placement competencies.',
      customSkills: parsedSkills.length > 0 ? parsedSkills : ['Python', 'Docker', 'System Design'],
      customWeights: { ...weights },
      createdAt: 'Just now',
      isDeployed: false,
    };

    const updated = [newIdea, ...ideas];
    setIdeas(updated);
    localStorage.setItem('careerpilot_ideas', JSON.stringify(updated));

    // Reset fields
    setTitle('');
    setTargetRole('');
    setPerspectiveNote('');
    setSkillsInput('');
  };

  const handleApplyTemplate = (tmpl: Partial<PerspectiveIdea>) => {
    if (tmpl.title) setTitle(tmpl.title);
    if (tmpl.targetRole) setTargetRole(tmpl.targetRole);
    if (tmpl.category) setCategory(tmpl.category);
    if (tmpl.perspectiveNote) setPerspectiveNote(tmpl.perspectiveNote);
    if (tmpl.customSkills) setSkillsInput(tmpl.customSkills.join(', '));
    if (tmpl.customWeights) setWeights({ ...tmpl.customWeights });
  };

  const handleDeployToApp = (idea: PerspectiveIdea) => {
    // 1. Update user profile target role
    setUserProfile(prev => ({
      ...prev,
      targetRole: idea.targetRole,
    }));

    // 2. Mark as deployed in local list
    const updated = ideas.map(i => i.id === idea.id ? { ...i, isDeployed: true } : i);
    setIdeas(updated);
    localStorage.setItem('careerpilot_ideas', JSON.stringify(updated));

    setDeployedNotice(`🚀 Perspective "${idea.title}" deployed! Target role updated to "${idea.targetRole}".`);
    setTimeout(() => setDeployedNotice(null), 4000);
  };

  const handleDeleteIdea = (id: string) => {
    const updated = ideas.filter(i => i.id !== id);
    setIdeas(updated);
    localStorage.setItem('careerpilot_ideas', JSON.stringify(updated));
  };

  const handleExportBlueprint = () => {
    const data = {
      project: 'CareerPilot AI - Perspective Studio Blueprint',
      exportedAt: new Date().toISOString(),
      activeTargetRole: userProfile.targetRole,
      ideas,
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
    const a = document.createElement('a');
    a.setAttribute('href', dataStr);
    a.setAttribute('download', `CareerPilot_Perspective_Blueprint_${Date.now()}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const totalWeight = weights.roleMatch + weights.dsa + weights.cgpa + weights.projects + weights.internships;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-sky-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Lightbulb className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Idea Lab & Perspective Studio</h1>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 border border-purple-200 dark:border-purple-700/50 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                Innovation Engine
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Think, articulate your career perspectives, design custom placement models, and implement ideas directly into the app!
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportBlueprint}
            className="btn-secondary text-xs flex items-center gap-1.5 cursor-pointer shadow-2xs hover:scale-105 active:scale-95 transition-all"
            title="Download Blueprint JSON"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Blueprint</span>
          </button>
        </div>
      </div>

      {/* Notice Banner */}
      {deployedNotice && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center justify-between gap-3 animate-in fade-in duration-200 shadow-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{deployedNotice}</span>
          </div>
          <button
            onClick={() => onNavigateToView('dashboard')}
            className="text-[11px] font-bold underline cursor-pointer hover:text-emerald-950 dark:hover:text-white"
          >
            View in Dashboard &rarr;
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('create')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'create'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Formulate Perspective</span>
        </button>
        <button
          onClick={() => setActiveTab('weights')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'weights'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Algorithm Weight Tuner</span>
        </button>
        <button
          onClick={() => setActiveTab('deployed')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'deployed'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Rocket className="w-3.5 h-3.5" />
          <span>My Ideas ({ideas.length})</span>
        </button>
      </div>

      {/* Tab 1: Formulate Perspective & Prototyping */}
      {activeTab === 'create' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Idea Form */}
          <div className="lg:col-span-2 glass-card p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Perspective Manifesto</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Design your hypothesis, required competencies, and target role specs.</p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
                Custom Model
              </span>
            </div>

            <form onSubmit={handleSaveIdea} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Idea / Model Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Next-Gen GenAI Cloud Architect"
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Target Role Name
                  </label>
                  <input
                    type="text"
                    required
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    placeholder="e.g. AI Systems Architect"
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Perspective Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Role Model">Role Model Innovation</option>
                    <option value="Algorithm">Placement Algorithm Tuning</option>
                    <option value="Evaluation Vector">Evaluation Vector</option>
                    <option value="Feature Innovation">Feature Innovation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Core Required Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    value={skillsInput}
                    onChange={(e) => setSkillsInput(e.target.value)}
                    placeholder="e.g. PyTorch, Docker, Kubernetes, C++"
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  My Perspective & Technical Rationale
                </label>
                <textarea
                  rows={3}
                  value={perspectiveNote}
                  onChange={(e) => setPerspectiveNote(e.target.value)}
                  placeholder="Explain why this perspective matters: What makes this profile competitive? How does it redefine student placement readiness?"
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-primary text-xs flex items-center gap-1.5 cursor-pointer shadow-md hover:scale-105 active:scale-95 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Save Perspective Idea</span>
                </button>
              </div>
            </form>
          </div>

          {/* Inspiration Quick Templates */}
          <div className="space-y-4">
            <div className="glass-card p-5 space-y-3">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Inspiration Templates
                </h3>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Click any template to load its perspective and customize it:
              </p>

              <div className="space-y-2.5 pt-1">
                {INSPIRATION_TEMPLATES.map((tmpl, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleApplyTemplate(tmpl)}
                    className="p-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 hover:border-indigo-500 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer group shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 transition">
                        {tmpl.title}
                      </h4>
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover:translate-x-1 transition" />
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {tmpl.perspectiveNote}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {tmpl.customSkills?.slice(0, 3).map((s, i) => (
                        <span key={i} className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Algorithm Weight Tuner */}
      {activeTab === 'weights' && (
        <div className="glass-card p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Custom Placement Algorithm Weighting</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Adjust how much each candidate dimension influences the unified Career Readiness Index and ML Placement Probability.
              </p>
            </div>
            <div className="text-right">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                totalWeight === 100 
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' 
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
              }`}>
                Total Weight: {totalWeight}% {totalWeight !== 100 && '(Recommended: 100%)'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Slider 1: Role Match */}
            <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800 dark:text-slate-200">1. Target Role Match (TF-IDF Cosine Alignment)</span>
                <span className="text-indigo-600 font-mono">{weights.roleMatch}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                value={weights.roleMatch}
                onChange={(e) => setWeights({ ...weights, roleMatch: parseInt(e.target.value) })}
                className="smooth-slider"
              />
              <p className="text-[10px] text-slate-500">Weight of candidate's technical skills vector against standard industry role standards.</p>
            </div>

            {/* Slider 2: DSA Level */}
            <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800 dark:text-slate-200">2. DSA & Problem Solving Proficiency</span>
                <span className="text-indigo-600 font-mono">{weights.dsa}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                value={weights.dsa}
                onChange={(e) => setWeights({ ...weights, dsa: parseInt(e.target.value) })}
                className="smooth-slider"
              />
              <p className="text-[10px] text-slate-500">Weight of algorithmic fluency and coding test readiness (LeetCode / Codeforces benchmarks).</p>
            </div>

            {/* Slider 3: CGPA */}
            <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800 dark:text-slate-200">3. Academic Standing (CGPA)</span>
                <span className="text-indigo-600 font-mono">{weights.cgpa}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                value={weights.cgpa}
                onChange={(e) => setWeights({ ...weights, cgpa: parseInt(e.target.value) })}
                className="smooth-slider"
              />
              <p className="text-[10px] text-slate-500">Campus placement shortlisting threshold weight for university CGPA.</p>
            </div>

            {/* Slider 4: Projects */}
            <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800 dark:text-slate-200">4. Portfolio Projects & System Implementations</span>
                <span className="text-indigo-600 font-mono">{weights.projects}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                value={weights.projects}
                onChange={(e) => setWeights({ ...weights, projects: parseInt(e.target.value) })}
                className="smooth-slider"
              />
              <p className="text-[10px] text-slate-500">Evaluation of end-to-end deployed projects, repository cleanliness, and live URLs.</p>
            </div>

            {/* Slider 5: Internships */}
            <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2 md:col-span-2 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800 dark:text-slate-200">5. Professional Internship Experience</span>
                <span className="text-indigo-600 font-mono">{weights.internships}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                value={weights.internships}
                onChange={(e) => setWeights({ ...weights, internships: parseInt(e.target.value) })}
                className="smooth-slider"
              />
              <p className="text-[10px] text-slate-500">Months of hands-on production engineering work at verified tech companies.</p>
            </div>

          </div>

          <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800 text-xs text-indigo-950 dark:text-indigo-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Weights will calibrate the What-If Simulator and Dashboard calculations when deployed.</span>
            </div>
            <button
              onClick={() => {
                setDeployedNotice(`⚡ Custom weights calibrated: ${weights.roleMatch}% Role Match, ${weights.dsa}% DSA, ${weights.cgpa}% CGPA, ${weights.projects}% Projects, ${weights.internships}% Internships.`);
                setTimeout(() => setDeployedNotice(null), 4000);
              }}
              className="btn-primary text-xs shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-all"
            >
              Calibrate Engine
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: My Saved Ideas & Deployed Perspectives */}
      {activeTab === 'deployed' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ideas.map((idea) => (
              <div
                key={idea.id}
                className="glass-card p-5 flex flex-col justify-between space-y-4 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300">
                        {idea.category}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
                        {idea.title}
                      </h3>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                        Target Role: {idea.targetRole}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteIdea(idea.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition cursor-pointer"
                      title="Delete Idea"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {idea.perspectiveNote}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {idea.customSkills?.map((s, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-400">
                    Created {idea.createdAt}
                  </span>

                  <button
                    onClick={() => handleDeployToApp(idea)}
                    className="btn-primary text-xs flex items-center gap-1.5 cursor-pointer shadow-xs hover:scale-105 active:scale-95 transition-all"
                  >
                    <Rocket className="w-3.5 h-3.5" />
                    <span>Deploy to App State</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {ideas.length === 0 && (
            <div className="glass-card p-12 text-center space-y-3">
              <Lightbulb className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">No Custom Perspectives Created Yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Use the "Formulate Perspective" tab to define a custom role hypothesis and implement your idea!
              </p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
