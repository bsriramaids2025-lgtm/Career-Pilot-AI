import React, { useState } from 'react';
import { SkillCategory, SkillItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  Code, 
  Database, 
  Cpu, 
  Wrench, 
  Cloud, 
  UserCheck, 
  Plus, 
  Search, 
  Sparkles, 
  Layers, 
  Sliders, 
  CheckCircle2, 
  BarChart3, 
  X, 
  Trash2,
  TrendingUp,
  Tag
} from 'lucide-react';

interface SkillIntelligenceViewProps {
  skills: SkillItem[];
  onUpdateSkills: (updatedSkills: SkillItem[]) => void;
}

export const SkillIntelligenceView: React.FC<SkillIntelligenceViewProps> = ({
  skills,
  onUpdateSkills,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New skill form state
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('Programming');
  const [newSkillProficiency, setNewSkillProficiency] = useState<number>(80);

  const categories: { label: string; value: string; icon: React.ElementType }[] = [
    { label: 'All Categories', value: 'All', icon: Layers },
    { label: 'Programming', value: 'Programming', icon: Code },
    { label: 'Data Science', value: 'Data Science', icon: Database },
    { label: 'Machine Learning', value: 'Machine Learning', icon: Cpu },
    { label: 'Tools', value: 'Tools', icon: Wrench },
    { label: 'Cloud', value: 'Cloud', icon: Cloud },
    { label: 'Soft Skills', value: 'Soft Skills', icon: UserCheck },
  ];

  const filteredSkills = skills.filter((s) => {
    const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesQuery = s.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    let level: SkillItem['level'] = 'Intermediate';
    if (newSkillProficiency >= 90) level = 'Expert';
    else if (newSkillProficiency >= 75) level = 'Advanced';
    else if (newSkillProficiency <= 40) level = 'Beginner';

    const newSkill: SkillItem = {
      id: `custom-${Date.now()}`,
      name: newSkillName.trim(),
      category: newSkillCategory,
      proficiency: newSkillProficiency,
      level,
      source: 'Self-Reported',
    };

    onUpdateSkills([...skills, newSkill]);
    setNewSkillName('');
    setShowAddModal(false);
  };

  const handleProficiencyChange = (id: string, newProf: number) => {
    const updated = skills.map((s) => {
      if (s.id === id) {
        let level: SkillItem['level'] = 'Intermediate';
        if (newProf >= 90) level = 'Expert';
        else if (newProf >= 75) level = 'Advanced';
        else if (newProf <= 40) level = 'Beginner';
        return { ...s, proficiency: newProf, level };
      }
      return s;
    });
    onUpdateSkills(updated);
  };

  const handleDeleteSkill = (id: string) => {
    onUpdateSkills(skills.filter((s) => s.id !== id));
  };

  const getCategoryIcon = (cat: SkillCategory) => {
    switch (cat) {
      case 'Programming': return Code;
      case 'Data Science': return Database;
      case 'Machine Learning': return Cpu;
      case 'Tools': return Wrench;
      case 'Cloud': return Cloud;
      case 'Soft Skills': return UserCheck;
      default: return Brain;
    }
  };

  // Calculate category distribution stats
  const categoryCounts = categories.reduce((acc, cat) => {
    if (cat.value === 'All') return acc;
    acc[cat.value] = skills.filter((s) => s.category === cat.value).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Skill Intelligence Matrix</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage competencies across 6 core technical domains. Adjust proficiency sliders to test real-time ML prediction responses.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs shadow-sm hover:shadow-lg hover:shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Skill</span>
        </button>
      </div>

      {/* Category Breakdown Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {categories.filter((c) => c.value !== 'All').map((cat) => {
          const Icon = cat.icon;
          const count = categoryCounts[cat.value] || 0;
          return (
            <div 
              key={cat.value} 
              onClick={() => setSelectedCategory(cat.value)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1 hover:-translate-y-0.5 ${
                selectedCategory === cat.value 
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-500/60 shadow-2xs' 
                  : 'bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border-slate-200/80 dark:border-indigo-500/20 hover:border-indigo-300 dark:hover:border-indigo-400/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon className={`w-4 h-4 ${selectedCategory === cat.value ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                <span className="text-xs font-black text-slate-900 dark:text-white">{count}</span>
              </div>
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 truncate">{cat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-2.5 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs">
        
        {/* Horizontal Category Scroll */}
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar p-1">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Field */}
        <div className="relative min-w-[240px] px-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills..."
            className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400"
          />
        </div>

      </div>

      {/* Skills Grid */}
      {filteredSkills.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-400 space-y-2">
          <Brain className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
          <p className="text-xs font-semibold">No skills found matching this criteria.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => {
            const Icon = getCategoryIcon(skill.category);
            return (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-4"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{skill.name}</h3>
                      <span className="text-[10px] font-bold text-slate-400">{skill.category}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      skill.level === 'Expert' ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800' :
                      skill.level === 'Advanced' ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800' :
                      skill.level === 'Intermediate' ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800' :
                      'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    }`}>
                      {skill.level}
                    </span>
                    <button
                      onClick={() => handleDeleteSkill(skill.id)}
                      className="p-1 rounded-lg text-slate-300 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-all cursor-pointer"
                      title="Remove skill"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Interactive Slider */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-500 dark:text-slate-400 text-[11px]">Proficiency Level</span>
                    <span className="font-mono text-indigo-700 dark:text-indigo-400 font-bold">{skill.proficiency}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={skill.proficiency}
                    onChange={(e) => handleProficiencyChange(skill.id, Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg"
                  />
                </div>

                {/* Card Footer: Source */}
                <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800/80">
                  <span>Source: {skill.source || 'Extracted'}</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Live in ML Model</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Add Custom Skill Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 dark:border-indigo-500/30 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Plus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Add Custom Skill</h3>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSkill} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Skill Name</label>
                  <input
                    type="text"
                    required
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="e.g. PyTorch, Kubernetes, Golang, Tableau..."
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Category Domain</label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 font-medium"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Tools">Tools</option>
                    <option value="Cloud">Cloud</option>
                    <option value="Soft Skills">Soft Skills</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between font-bold text-slate-700 dark:text-slate-300 mb-1">
                    <span>Proficiency Score</span>
                    <span className="font-mono text-indigo-600 dark:text-indigo-400">{newSkillProficiency}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={newSkillProficiency}
                    onChange={(e) => setNewSkillProficiency(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-sm hover:scale-105"
                  >
                    Add to Matrix
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
