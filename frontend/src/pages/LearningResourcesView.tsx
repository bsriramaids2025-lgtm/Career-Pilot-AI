import React, { useState, useEffect } from 'react';
import {
  LearningResourceItem,
  UserProfile,
  Skill,
  SkillGapItem,
} from '../types';
import {
  BookOpen,
  Youtube,
  FileText,
  GraduationCap,
  Code2,
  Book,
  Search,
  Filter,
  ExternalLink,
  Star,
  Clock,
  Sparkles,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  AlertCircle,
  Zap,
  ArrowUpRight,
  TrendingUp,
  Layers,
  RefreshCw,
} from 'lucide-react';
import { apiService } from '../services/apiService';

interface LearningResourcesViewProps {
  user: UserProfile;
  skills?: Skill[];
  skillGaps?: SkillGapItem[];
}

export const LearningResourcesView: React.FC<LearningResourcesViewProps> = ({
  user,
  skills,
  skillGaps,
}) => {
  const [resources, setResources] = useState<LearningResourceItem[]>([]);
  const [recommendedGaps, setRecommendedGaps] = useState<LearningResourceItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Filters state
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string>('all');
  const [isFreeOnly, setIsFreeOnly] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'all' | 'saved' | 'completed'>('all');

  // Bookmarks & Status persistence in localStorage
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('cp_learning_bookmarks') || '[]');
    } catch {
      return [];
    }
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('cp_learning_completed') || '[]');
    } catch {
      return [];
    }
  });

  // Fetch learning resources from backend
  const fetchResources = async () => {
    setIsLoading(true);
    try {
      const missingSkillNames = skillGaps?.map((g) => g.skillName) || [];
      const data = await apiService.getLearningResources({
        category: activeCategory,
        query: searchQuery,
        difficulty: difficultyFilter,
        skill: selectedSkillFilter,
        isFreeOnly,
        missingSkills: missingSkillNames,
        targetRole: user.targetRole,
      });

      if (data && data.resources) {
        setResources(data.resources);
        setRecommendedGaps(data.recommendedForGaps || []);
      }
    } catch (err) {
      console.error('Failed to load learning resources:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [activeCategory, difficultyFilter, selectedSkillFilter, isFreeOnly]);

  // Debounced search query trigger
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchResources();
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Save bookmarks and completion state
  const toggleBookmark = (id: string) => {
    const next = bookmarkedIds.includes(id)
      ? bookmarkedIds.filter((item) => item !== id)
      : [...bookmarkedIds, id];
    setBookmarkedIds(next);
    localStorage.setItem('cp_learning_bookmarks', JSON.stringify(next));
  };

  const toggleCompleted = (id: string) => {
    const next = completedIds.includes(id)
      ? completedIds.filter((item) => item !== id)
      : [...completedIds, id];
    setCompletedIds(next);
    localStorage.setItem('cp_learning_completed', JSON.stringify(next));
  };

  // Filter list by viewMode
  let filteredResources = resources;
  if (viewMode === 'saved') {
    filteredResources = resources.filter((r) => bookmarkedIds.includes(r.id));
  } else if (viewMode === 'completed') {
    filteredResources = resources.filter((r) => completedIds.includes(r.id));
  }

  // Get category icon
  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'YouTube':
        return <Youtube className="w-4 h-4 text-red-500" />;
      case 'Documentation':
        return <FileText className="w-4 h-4 text-blue-500" />;
      case 'Courses':
        return <GraduationCap className="w-4 h-4 text-purple-500" />;
      case 'Practice':
        return <Code2 className="w-4 h-4 text-emerald-500" />;
      case 'Books':
        return <Book className="w-4 h-4 text-amber-500" />;
      default:
        return <BookOpen className="w-4 h-4 text-blue-600" />;
    }
  };

  const getCategoryBadgeStyle = (cat: string) => {
    switch (cat) {
      case 'YouTube':
        return 'bg-red-50 dark:bg-red-950/80 text-red-700 dark:text-red-300 border-red-200 dark:border-red-900';
      case 'Documentation':
        return 'bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900';
      case 'Courses':
        return 'bg-purple-50 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-900';
      case 'Practice':
        return 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900';
      case 'Books':
        return 'bg-amber-50 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  // Distinct skills extracted from resource catalog
  const availableSkillTags = Array.from(
    new Set(resources.flatMap((r) => r.skills))
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-xl shadow-2xs">
            <BookOpen className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Phase 13 — Learning Resources & Study Materials
              </h2>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-200 rounded-full uppercase tracking-wider">
                5 Study Formats
              </span>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Gap-Aligned
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Curated library of YouTube tutorials, official documentation, certified courses, interactive practice portals, and landmark technical books.
            </p>
          </div>
        </div>

        {/* Saved & Completed Tracker Badges */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'all'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            All Library ({resources.length})
          </button>
          <button
            onClick={() => setViewMode('saved')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'saved'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Saved ({bookmarkedIds.length})
          </button>
          <button
            onClick={() => setViewMode('completed')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'completed'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Completed ({completedIds.length})
          </button>
        </div>
      </div>

      {/* DETECTED SKILL GAPS QUICK BANNER */}
      {skillGaps && skillGaps.length > 0 && (
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-5 rounded-2xl shadow-md border border-blue-800 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-200">
                Recommended for Your Detected Missing Skill Gaps ({skillGaps.length})
              </h3>
            </div>
            <span className="text-[11px] text-blue-300">Click any skill to filter relevant study materials</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {skillGaps.map((gap, gIdx) => (
              <button
                key={gIdx}
                onClick={() => {
                  setSelectedSkillFilter(gap.skillName);
                  setSearchQuery('');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedSkillFilter.toLowerCase() === gap.skillName.toLowerCase()
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm'
                    : 'bg-blue-950/80 hover:bg-blue-800 text-blue-100 border-blue-700/80'
                }`}
              >
                <span>{gap.skillName}</span>
                <span className="px-1.5 py-0.2 text-[10px] bg-blue-900/90 text-blue-200 rounded-md">
                  Level {gap.currentLevel} → {gap.requiredLevel}
                </span>
              </button>
            ))}
            {selectedSkillFilter !== 'all' && (
              <button
                onClick={() => setSelectedSkillFilter('all')}
                className="text-xs text-amber-300 hover:underline font-semibold ml-2 cursor-pointer"
              >
                Reset Skill Filter
              </button>
            )}
          </div>
        </div>
      )}

      {/* DELIVERABLE: 5 SUGGESTION CATEGORY TABS */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-blue-600" />
            Phase 13 Resource Library Categories
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredResources.length} curated study items
          </span>
        </div>

        {/* Category Pill Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveCategory('all')}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>All Formats</span>
          </button>

          <button
            onClick={() => setActiveCategory('YouTube')}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'YouTube'
                ? 'bg-red-600 text-white border-red-600 shadow-2xs'
                : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <Youtube className="w-4 h-4 text-red-500" />
            <span>1. YouTube</span>
          </button>

          <button
            onClick={() => setActiveCategory('Documentation')}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'Documentation'
                ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <FileText className="w-4 h-4 text-blue-500" />
            <span>2. Documentation</span>
          </button>

          <button
            onClick={() => setActiveCategory('Courses')}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'Courses'
                ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-purple-500" />
            <span>3. Courses</span>
          </button>

          <button
            onClick={() => setActiveCategory('Practice')}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'Practice'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <Code2 className="w-4 h-4 text-emerald-500" />
            <span>4. Practice Web</span>
          </button>

          <button
            onClick={() => setActiveCategory('Books')}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'Books'
                ? 'bg-amber-600 text-white border-amber-600 shadow-2xs'
                : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <Book className="w-4 h-4 text-amber-500" />
            <span>5. Books</span>
          </button>
        </div>

        {/* SEARCH AND FILTERS TOOLBAR */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, book, channel, provider, or keyword..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200"
            />
          </div>

          {/* Difficulty Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <span className="text-[11px] text-slate-400 font-bold uppercase">Difficulty:</span>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="bg-transparent outline-none text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          {/* Free Only Toggle */}
          <button
            onClick={() => setIsFreeOnly((prev) => !prev)}
            className={`px-3 py-2 rounded-xl border font-bold text-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
              isFreeOnly
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <span>Free Resources Only</span>
          </button>

          {/* Reset Filters */}
          <button
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
              setDifficultyFilter('all');
              setSelectedSkillFilter('all');
              setIsFreeOnly(false);
              setViewMode('all');
            }}
            className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
            title="Reset All Filters"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* RESOURCE CARDS GRID */}
      {isLoading ? (
        <div className="p-12 text-center space-y-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Querying Phase 13 Learning Resource Catalog...</p>
        </div>
      ) : filteredResources.length === 0 ? (
        <div className="p-12 text-center space-y-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No Learning Materials Match Current Filter</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try resetting your difficulty or search terms to explore our full study catalog across YouTube, docs, courses, practice sites, and books.
          </p>
          <button
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
              setSelectedSkillFilter('all');
              setDifficultyFilter('all');
              setIsFreeOnly(false);
              setViewMode('all');
            }}
            className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-2xs hover:bg-blue-700 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((item) => {
            const isSaved = bookmarkedIds.includes(item.id);
            const isDone = completedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative group"
              >
                <div className="space-y-3">
                  {/* Top Bar: Category + Badge + Bookmark */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 ${getCategoryBadgeStyle(
                        item.category
                      )}`}
                    >
                      {getCategoryIcon(item.category)}
                      <span>{item.category}</span>
                    </span>

                    <div className="flex items-center gap-1.5">
                      {item.badge && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 rounded-md border border-amber-200 dark:border-amber-800">
                          {item.badge}
                        </span>
                      )}

                      <button
                        onClick={() => toggleBookmark(item.id)}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                          isSaved
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-blue-600 border-slate-200 dark:border-slate-700'
                        }`}
                        title={isSaved ? 'Remove Bookmark' : 'Save Bookmark'}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Title & Author / Provider */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                      {item.provider} {item.author ? `• ${item.author}` : ''}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  {/* Skill tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {item.skills.map((sk, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md"
                      >
                        #{sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Stats & Links */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{item.rating.toFixed(1)}</span>
                      <span className="text-slate-400 font-normal">({item.reviewsCount.toLocaleString()})</span>
                    </div>

                    <div className="flex items-center gap-2 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {item.estimatedTime}
                      </span>
                      <span
                        className={`font-bold ${
                          item.isFree ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {item.isFree ? 'FREE' : 'Paid'}
                      </span>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => toggleCompleted(item.id)}
                      className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                        isDone
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border-emerald-300'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{isDone ? 'Completed' : 'Mark Done'}</span>
                    </button>

                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Open Resource</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
