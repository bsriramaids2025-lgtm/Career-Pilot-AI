import React, { useState } from 'react';
import { AppSettings, ResumeData, ThemeMode } from '../types';
import { 
  Sliders, 
  Download, 
  Trash2, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Boxes, 
  Bell, 
  Cpu, 
  AlertTriangle,
  X,
  Moon,
  Sun,
  Palette,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SettingsViewProps {
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
  resumeData: ResumeData | null;
  onResetSession: () => void;
  themeMode?: ThemeMode;
  onToggleTheme?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  setSettings,
  resumeData,
  onResetSession,
  themeMode = 'dark',
  onToggleTheme,
}) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const activeTheme = settings.themeMode || themeMode;

  const handleSelectTheme = (mode: ThemeMode) => {
    setSettings({ ...settings, themeMode: mode });
    if (onToggleTheme && mode !== activeTheme) {
      onToggleTheme();
    }
  };

  const handleExportJSON = () => {
    const exportPayload = {
      exportedAt: new Date().toISOString(),
      platform: 'CareerPilot AI v2.4',
      candidateResume: resumeData || null,
      settings,
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportPayload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `CareerPilot_Report_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handleConfirmReset = () => {
    setShowResetConfirm(false);
    onResetSession();
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Platform Settings &amp; Configuration</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Configure visual themes, machine learning prediction thresholds, rendering options, and data exports.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-7">
        
        {/* ========================================================================= */}
        {/* APPEARANCE & COLOR THEME TEMPLATE SETTINGS                                */}
        {/* ========================================================================= */}
        <div className="space-y-4 pb-6 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Appearance &amp; Color Theme Grading</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Choose your preferred lighting and contrast profile</p>
              </div>
            </div>

            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300">
              {activeTheme === 'dark' ? 'Dark Galaxy Active' : 'Bright Aurora Active'}
            </span>
          </div>

          {/* Theme Option Cards */}
          <div className="grid sm:grid-cols-2 gap-4 pt-1">
            
            {/* 1. Dark Galaxy Mode */}
            <div
              onClick={() => handleSelectTheme('dark')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-3 relative hover:-translate-y-0.5 hover:shadow-md ${
                activeTheme === 'dark'
                  ? 'border-indigo-500 bg-indigo-950/40 dark:bg-indigo-950/60 shadow-sm ring-2 ring-indigo-500/30'
                  : 'border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-indigo-500/40 hover:bg-slate-50/50 dark:hover:bg-slate-950/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-amber-300">
                    <Moon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900 dark:text-white">Dark Galaxy Mode</h4>
                    <span className="text-[10px] text-slate-400 font-semibold">Deep Cosmic Space UI</span>
                  </div>
                </div>

                {activeTheme === 'dark' && (
                  <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Deep obsidian navy surfaces (#111A33) with glowing indigo and emerald accents, starfield canvas, and maximum eye comfort for engineering sessions.
              </p>

              {/* Color Swatch Preview */}
              <div className="flex items-center gap-1.5 pt-1">
                <span className="text-[10px] font-bold text-slate-400 mr-1">Palette:</span>
                <div className="w-4 h-4 rounded-full bg-[#060a17] border border-slate-700" title="Space Base" />
                <div className="w-4 h-4 rounded-full bg-[#111a33] border border-indigo-900" title="Obsidian Surface" />
                <div className="w-4 h-4 rounded-full bg-[#6366f1]" title="Neon Indigo" />
                <div className="w-4 h-4 rounded-full bg-[#10b981]" title="Vibrant Emerald" />
                <div className="w-4 h-4 rounded-full bg-[#06b6d4]" title="Electric Cyan" />
              </div>
            </div>

            {/* 2. Bright Aurora Mode */}
            <div
              onClick={() => handleSelectTheme('bright')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-3 relative hover:-translate-y-0.5 hover:shadow-md ${
                activeTheme === 'bright'
                  ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/40 shadow-sm ring-2 ring-indigo-500/30'
                  : 'border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-indigo-500/40 hover:bg-slate-50/50 dark:hover:bg-slate-950/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900 dark:text-white">Bright Aurora Mode</h4>
                    <span className="text-[10px] text-slate-400 font-semibold">Luminous Daylight UI</span>
                  </div>
                </div>

                {activeTheme === 'bright' && (
                  <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Pristine polar white cards with subtle shadows, vivid cobalt gradients, and high-contrast deep slate typography for brightly lit workspaces.
              </p>

              {/* Color Swatch Preview */}
              <div className="flex items-center gap-1.5 pt-1">
                <span className="text-[10px] font-bold text-slate-400 mr-1">Palette:</span>
                <div className="w-4 h-4 rounded-full bg-[#f8fafc] border border-slate-300" title="Polar Canvas" />
                <div className="w-4 h-4 rounded-full bg-[#ffffff] border border-slate-200" title="Crisp Card" />
                <div className="w-4 h-4 rounded-full bg-[#4f46e5]" title="Deep Sapphire" />
                <div className="w-4 h-4 rounded-full bg-[#059669]" title="Crisp Forest" />
                <div className="w-4 h-4 rounded-full bg-[#0284c7]" title="Sky Blue" />
              </div>
            </div>

          </div>
        </div>

        {/* Threshold setting */}
        <div className="space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Minimum ML Match Confidence Threshold</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Filter career recommendations below this match percentage.</p>
            </div>
            <span className="text-sm font-black text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 px-3.5 py-1 rounded-xl">
              {settings.minConfidenceThreshold}%
            </span>
          </div>

          <input
            type="range"
            min="30"
            max="80"
            value={settings.minConfidenceThreshold}
            onChange={(e) => setSettings({ ...settings, minConfidenceThreshold: Number(e.target.value) })}
            className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono">
            <span>30% (Inclusive)</span>
            <span>80% (Strict)</span>
          </div>
        </div>

        {/* Animation & Features */}
        <div className="space-y-4 pb-6 border-b border-slate-100 dark:border-slate-800/80">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Intelligence &amp; Extraction Preferences</h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 hover:-translate-y-0.5 transition-all cursor-pointer">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Auto-Extract Skills Upon Document Upload</span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Trigger word-boundary regex and AI entity recognition automatically</p>
              </div>
              <input
                type="checkbox"
                checked={settings.autoExtractSkills}
                onChange={(e) => setSettings({ ...settings, autoExtractSkills: e.target.checked })}
                className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Data Export */}
        <div className="space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800/80">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Export Career Intelligence Report</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Download complete structured JSON snapshot including parsed skills, career prediction scores, ATS vectors, and roadmaps.</p>

          <button
            onClick={handleExportJSON}
            className="px-5 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold text-xs border border-indigo-200/80 dark:border-indigo-800/80 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
          >
            <Download className="w-4 h-4" />
            <span>Download Report (JSON)</span>
          </button>

          {downloadSuccess && (
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 pt-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Career report exported successfully!</span>
            </div>
          )}
        </div>

        {/* Reset Session */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold text-rose-700 dark:text-rose-400">Reset Session Data</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Clear uploaded resume, reset extracted skills, and revert to default initial state.</p>

          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-5 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 font-bold text-xs border border-rose-200/80 dark:border-rose-800/60 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset Local Session</span>
          </button>
        </div>

      </div>

      {/* Confirmation Modal for Reset */}
      <AnimatePresence>
        {showResetConfirm && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-indigo-500/30 space-y-4 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-100 dark:border-rose-800/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Reset All Session Data?</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  This will clear the current resume and skill matrix. You can reload the sample profile anytime.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmReset}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-sm transition-all hover:scale-105 active:scale-95"
                >
                  Confirm Reset
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
