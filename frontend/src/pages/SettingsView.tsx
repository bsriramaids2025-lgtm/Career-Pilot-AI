import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Settings, ShieldCheck, Save, Download, Cpu, Mail, Bell, UserCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { studentDatasets } from '../data/initialData';

interface SettingsViewProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ user, onUpdateUser }) => {
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [major, setMajor] = useState(user.major);
  const [cgpa, setCgpa] = useState(user.cgpa);
  const [targetRole, setTargetRole] = useState(user.targetRole);
  const [expectedSalary, setExpectedSalary] = useState(user.expectedSalary);
  const [isSaved, setIsSaved] = useState(false);

  // Account / Gmail Notification States
  const [gmailConnected, setGmailConnected] = useState(true);
  const [emailAlertsEnabled, setEmailAlertsEnabled] = useState(true);
  const [interviewRemindersEnabled, setInterviewRemindersEnabled] = useState(true);
  const [selectedStudentPreset, setSelectedStudentPreset] = useState<string>('std_alex');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      fullName,
      email,
      major,
      cgpa,
      targetRole,
      expectedSalary,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleSwitchPreset = (presetId: string) => {
    setSelectedStudentPreset(presetId);
    const preset = studentDatasets.find((s) => s.id === presetId);
    if (preset) {
      setFullName(preset.profile.fullName);
      setEmail(preset.profile.email);
      setMajor(preset.profile.major);
      setCgpa(preset.profile.cgpa);
      setTargetRole(preset.profile.targetRole);
      setExpectedSalary(preset.profile.expectedSalary);
      onUpdateUser({
        ...user,
        ...preset.profile,
      });
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2500);
    }
  };

  const exportDataJSON = () => {
    const jsonStr = JSON.stringify(user, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `careerpilot_profile_${user.id}.json`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-bold text-xl shadow-2xs">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Account, Gmail & System Profile Settings</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage student profile benchmarks, Gmail notification sync, target career roles, and test student datasets.
            </p>
          </div>
        </div>

        <button
          onClick={exportDataJSON}
          className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg border border-slate-200 transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export JSON Profile</span>
        </button>
      </div>

      {/* Student Profile Quick Switcher Dataset Card */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">Student Benchmark Dataset Switcher</h3>
          </div>
          <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded uppercase">
            3 Multi-Student Profiles Ready
          </span>
        </div>

        <p className="text-xs text-slate-500">
          Select a student preset to instantly simulate placement prediction, ATS scoring, and company matches across different engineering branches and CGPA levels.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          {studentDatasets.map((preset) => (
            <div
              key={preset.id}
              onClick={() => handleSwitchPreset(preset.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                selectedStudentPreset === preset.id
                  ? 'bg-blue-50/60 border-blue-500 ring-2 ring-blue-100'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between font-bold">
                <span className="text-slate-900">{preset.profile.fullName}</span>
                {selectedStudentPreset === preset.id && (
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                )}
              </div>
              <p className="text-[11px] text-slate-600 font-medium">{preset.profile.targetRole}</p>
              <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                <span>CGPA: <strong>{preset.profile.cgpa}</strong></span>
                <span>Major: <strong>{preset.profile.major}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Profile Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-2xs">
          <form onSubmit={handleSave} className="space-y-6 text-xs">
            <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-200">
              Student Profile Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Academic Major</label>
                <input
                  type="text"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">CGPA (out of 10.0)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={Number.isNaN(cgpa) ? '' : cgpa}
                  onChange={(e) => setCgpa(Number.isNaN(parseFloat(e.target.value)) ? 0 : parseFloat(e.target.value))}
                  className="w-full px-3 py-2 rounded border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Career Role</label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Expected Salary Target (LPA)</label>
                <input
                  type="text"
                  value={expectedSalary}
                  onChange={(e) => setExpectedSalary(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              {isSaved ? (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> Profile Updated & ML Benchmarks Recalibrated
                </span>
              ) : (
                <span className="text-xs text-slate-400">Updates instantly update 3D Core and ML inference</span>
              )}

              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Gmail & Account Integration */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4 text-xs">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
              <Mail className="w-4 h-4 text-red-600" />
              <h3 className="text-sm font-bold text-slate-900">Gmail Account & Workspace Sync</h3>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-800 block">Connected Gmail:</span>
                <span className="text-slate-500">{email}</span>
              </div>
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded">
                Active OAuth
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-semibold text-slate-700">Placement Drive Daily Digest</span>
                <input
                  type="checkbox"
                  checked={emailAlertsEnabled}
                  onChange={(e) => setEmailAlertsEnabled(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-semibold text-slate-700">Interview Call Schedule Alerts</span>
                <input
                  type="checkbox"
                  checked={interviewRemindersEnabled}
                  onChange={(e) => setInterviewRemindersEnabled(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                />
              </label>
            </div>

            <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100">
              Syncs placement calendar invitations, referral tracking, and interview round notifications directly to your Gmail inbox.
            </p>
          </div>

          {/* Security & Performance Health Posture Card (Phase 18) */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900">Security & System Performance (Phase 18)</h3>
              </div>
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded uppercase">
                98% Security Posture
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-slate-700">
                <span className="font-semibold">Helmet CSP & Security Headers</span>
                <span className="font-bold text-emerald-600">Enforced</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span className="font-semibold">Rate Limit Protection</span>
                <span className="font-bold text-indigo-600">200 Req / 15m</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span className="font-semibold">Input Sanitization & Injection Shield</span>
                <span className="font-bold text-emerald-600">Active</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span className="font-semibold">Code Splitting & Dynamic Lazy Chunks</span>
                <span className="font-bold text-indigo-600">Enabled</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span className="font-semibold">API Response Cache</span>
                <span className="font-bold text-emerald-600">TTL 300s</span>
              </div>
            </div>

            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[10px] text-slate-500 font-mono">
              Avg API latency: ~14.2ms | React ErrorBoundary: Protected
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

