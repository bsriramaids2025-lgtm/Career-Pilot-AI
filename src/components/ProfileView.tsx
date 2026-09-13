import React, { useState } from 'react';
import { UserProfile, ResumeData } from '../types';
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Mail, 
  Github, 
  Linkedin, 
  CheckCircle2, 
  Save, 
  Sparkles,
  School,
  Award,
  MapPin
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileViewProps {
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  resumeData: ResumeData | null;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  setUserProfile,
  resumeData,
}) => {
  const [formData, setFormData] = useState<UserProfile>(userProfile);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Candidate Profile &amp; Preferences</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Manage target career goals, academic information, and personal preferences powering the ML prediction engine.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 space-y-6">
        
        {savedSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2.5 shadow-2xs"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Profile and target career preferences updated successfully!</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 text-xs">
          
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Candidate Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Primary Target Role Preference</label>
              <input
                type="text"
                value={formData.targetRole}
                onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">University / Institution</label>
              <input
                type="text"
                value={formData.university}
                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Degree &amp; Major Track</label>
              <input
                type="text"
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Expected Graduation Year</label>
              <input
                type="text"
                value={formData.graduationYear}
                onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">GitHub Profile Link</label>
              <input
                type="text"
                value={formData.githubUrl}
                onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                placeholder="github.com/username"
                className="w-full p-3 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 font-medium bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">LinkedIn Profile URL</label>
              <input
                type="text"
                value={formData.linkedinUrl}
                onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                placeholder="linkedin.com/in/username"
                className="w-full p-3 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 font-medium bg-slate-50/50 dark:bg-slate-950/60 text-slate-800 dark:text-white placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-indigo-500/25 hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Profile Changes</span>
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
