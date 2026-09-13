import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ThemeMode } from '../types';
import { DEMO_PROFILES } from '../ml/engine';
import { 
  Sparkles, 
  Mail, 
  Lock, 
  User, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  ArrowRight, 
  Sun, 
  Moon, 
  AlertCircle, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  Zap,
  Briefcase
} from 'lucide-react';

interface LoginPageProps {
  themeMode: ThemeMode;
  onToggleTheme: () => void;
  onSuccessRedirect?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  themeMode,
  onToggleTheme,
  onSuccessRedirect,
}) => {
  const { 
    loginWithEmail, 
    registerStudent, 
    loginWithGoogle, 
    loginAsDemoStudent, 
    isLoading, 
    authError, 
    clearError 
  } = useAuth();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState<boolean>(false);
  const [forgotEmail, setForgotEmail] = useState<string>('');
  const [forgotSubmitted, setForgotSubmitted] = useState<boolean>(false);
  const [googlePromptOpen, setGooglePromptOpen] = useState<boolean>(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState<string>('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');

  // Signup form state
  const [fullName, setFullName] = useState<string>('');
  const [signupEmail, setSignupEmail] = useState<string>('');
  const [signupPassword, setSignupPassword] = useState<string>('');
  const [university, setUniversity] = useState<string>('Institute of Technology');
  const [degree, setDegree] = useState<string>('Computer Science & Engineering');
  const [graduationYear, setGraduationYear] = useState<string>('2026');
  const [skillsInput, setSkillsInput] = useState<string>('Python, Machine Learning, SQL');
  const [careerInterest, setCareerInterest] = useState<string>('Machine Learning / AI Engineer');

  const [validationError, setValidationError] = useState<string | null>(null);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    clearError();

    if (!loginEmail.trim()) {
      setValidationError('Please enter your email.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginEmail.trim())) {
      setValidationError('Please enter a valid email address.');
      return;
    }
    if (!loginPassword) {
      setValidationError('Please enter your password.');
      return;
    }

    const success = await loginWithEmail(loginEmail, loginPassword);
    if (success && onSuccessRedirect) {
      onSuccessRedirect();
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    clearError();

    if (!fullName.trim()) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (!signupEmail.trim()) {
      setValidationError('Please enter your email.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signupEmail.trim())) {
      setValidationError('Please enter a valid email address.');
      return;
    }
    if (!signupPassword || signupPassword.length < 8) {
      setValidationError('Password must be at least 8 characters long.');
      return;
    }

    const skillsArray = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const success = await registerStudent({
      fullName,
      email: signupEmail,
      password: signupPassword,
      university,
      degree,
      graduationYear,
      skills: skillsArray,
      careerInterests: [careerInterest],
    });

    if (success && onSuccessRedirect) {
      onSuccessRedirect();
    }
  };

  const handleGoogleSignIn = async (emailOverride?: string) => {
    setValidationError(null);
    clearError();
    const email = emailOverride || 'student.alex@gmail.com';
    const success = await loginWithGoogle(email);
    if (success && onSuccessRedirect) {
      onSuccessRedirect();
    }
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail || !forgotEmail.includes('@')) {
      setValidationError('Please enter a valid email address for password reset.');
      return;
    }
    setForgotSubmitted(true);
    setTimeout(() => {
      setForgotSubmitted(false);
      setForgotPasswordOpen(false);
    }, 2800);
  };

  const handleQuickDemoAccess = (demoIndex: number) => {
    const demo = DEMO_PROFILES[demoIndex];
    if (demo) {
      loginAsDemoStudent({
        id: demo.id,
        fullName: demo.studentName,
        email: `${demo.studentName.toLowerCase().replace(/\s+/g, '.')}@university.edu`,
        role: 'student',
        university: demo.university,
        degree: demo.resume.education[0]?.degree || `${demo.field} Student`,
        graduationYear: '2026',
      });
      if (onSuccessRedirect) onSuccessRedirect();
    }
  };

  const displayError = validationError || authError;

  return (
    <div className="min-h-screen relative z-10 flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8">
      {/* Header Bar: Brand Mark & Theme Switcher */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between py-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 border border-indigo-400/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-tight text-base sm:text-lg bg-gradient-to-r from-indigo-400 via-indigo-200 to-sky-300 bg-clip-text text-transparent">
                CareerPilot AI
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Student Portal
              </span>
            </div>
          </div>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={onToggleTheme}
          aria-label="Toggle Bright/Dark Mode"
          className="p-2 rounded-xl border border-indigo-500/20 bg-slate-900/40 backdrop-blur-md hover:bg-slate-800/60 transition-all text-slate-300 hover:text-white cursor-pointer"
        >
          {themeMode === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-300" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600" />
          )}
        </button>
      </header>

      {/* Main Centered Login Section */}
      <main className="flex-1 flex flex-col items-center justify-center my-6">
        <div className="w-full max-w-md">
          {/* Brand Heading & Tagline */}
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-1.5">
              CareerPilot AI
            </h1>
            <p className="text-sm font-semibold text-indigo-200/90 tracking-wide mb-1">
              "Your AI Career Companion"
            </p>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              Discover your skills. Build your career. Reach your goals.
            </p>
          </div>

          {/* Authentication Card */}
          <div className="relative rounded-2xl p-6 sm:p-8 backdrop-blur-xl border border-indigo-500/20 shadow-2xl bg-slate-900/75 transition-all animate-in fade-in duration-300 slide-in-from-bottom-3">
            {/* Ambient subtle card glow */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Segmented Tab Switch: Sign In vs Create Student Account */}
            <div className="flex p-1 bg-slate-950/60 rounded-xl border border-slate-800/80 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setValidationError(null);
                  clearError();
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  mode === 'login'
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setValidationError(null);
                  clearError();
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Create Student Account
              </button>
            </div>

            {/* Error Notification Banner */}
            {displayError && (
              <div 
                role="alert"
                className="mb-5 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2 animate-in fade-in duration-200"
              >
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{displayError}</span>
              </div>
            )}

            {/* Google OAuth Button */}
            <div className="mb-5">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => setGooglePromptOpen(true)}
                className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all duration-200 shadow-md shadow-black/10 border border-slate-200 cursor-pointer disabled:opacity-50 hover:scale-[1.01] active:scale-[0.98] hover:shadow-indigo-500/20"
              >
                {/* Official Google G SVG Icon */}
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>

            {/* Subtle Divider */}
            <div className="relative flex items-center justify-center mb-5">
              <div className="border-t border-slate-700/60 w-full" />
              <span className="bg-slate-900 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                OR CONTINUE WITH EMAIL
              </span>
              <div className="border-t border-slate-700/60 w-full" />
            </div>

            {/* MODE: SIGN IN */}
            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label 
                    htmlFor="login-email"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-email"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Enter your student email"
                      required
                      autoComplete="email"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950/70 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label 
                      htmlFor="login-password"
                      className="block text-xs font-semibold text-slate-300"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotPasswordOpen(true)}
                      className="text-[11px] text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      autoComplete="current-password"
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-950/70 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 hover:scale-[1.01] active:scale-[0.98] hover:shadow-indigo-500/40"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Login to Student Portal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* MODE: CREATE STUDENT ACCOUNT */
              <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                <div>
                  <label 
                    htmlFor="signup-name"
                    className="block text-[11px] font-semibold text-slate-300 mb-1"
                  >
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="signup-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alex Chen"
                      required
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950/70 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label 
                    htmlFor="signup-email"
                    className="block text-[11px] font-semibold text-slate-300 mb-1"
                  >
                    Student Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="signup-email"
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="alex.chen@university.edu"
                      required
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950/70 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label 
                    htmlFor="signup-password"
                    className="block text-[11px] font-semibold text-slate-300 mb-1"
                  >
                    Password (min. 8 characters) *
                  </label>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Create secure password"
                      required
                      className="w-full pl-8 pr-9 py-2 rounded-xl bg-slate-950/70 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Progressive Academic Profile Fields */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <label 
                      htmlFor="signup-university"
                      className="block text-[10px] font-semibold text-slate-400 mb-1"
                    >
                      College / Institution
                    </label>
                    <div className="relative">
                      <GraduationCap className="w-3 h-3 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="signup-university"
                        type="text"
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                        placeholder="University Name"
                        className="w-full pl-7 pr-2 py-1.5 rounded-lg bg-slate-950/70 border border-slate-700 text-[11px] text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label 
                      htmlFor="signup-year"
                      className="block text-[10px] font-semibold text-slate-400 mb-1"
                    >
                      Academic Year
                    </label>
                    <div className="relative">
                      <Calendar className="w-3 h-3 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <select
                        id="signup-year"
                        value={graduationYear}
                        onChange={(e) => setGraduationYear(e.target.value)}
                        className="w-full pl-7 pr-2 py-1.5 rounded-lg bg-slate-950/70 border border-slate-700 text-[11px] text-white"
                      >
                        <option value="2025">Graduating 2025</option>
                        <option value="2026">Graduating 2026 (Final Year)</option>
                        <option value="2027">Graduating 2027 (Pre-Final)</option>
                        <option value="2028">Graduating 2028 (Sophomore)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label 
                    htmlFor="signup-degree"
                    className="block text-[10px] font-semibold text-slate-400 mb-1"
                  >
                    Course / Department
                  </label>
                  <div className="relative">
                    <BookOpen className="w-3 h-3 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="signup-degree"
                      type="text"
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      placeholder="e.g. B.Tech Computer Science & AI"
                      className="w-full pl-7 pr-2 py-1.5 rounded-lg bg-slate-950/70 border border-slate-700 text-[11px] text-white"
                    />
                  </div>
                </div>

                <div>
                  <label 
                    htmlFor="signup-career-interest"
                    className="block text-[10px] font-semibold text-slate-400 mb-1"
                  >
                    Primary Career Interest
                  </label>
                  <div className="relative">
                    <Briefcase className="w-3 h-3 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <select
                      id="signup-career-interest"
                      value={careerInterest}
                      onChange={(e) => setCareerInterest(e.target.value)}
                      className="w-full pl-7 pr-2 py-1.5 rounded-lg bg-slate-950/70 border border-slate-700 text-[11px] text-white"
                    >
                      <option value="Machine Learning / AI Engineer">Machine Learning / AI Engineer</option>
                      <option value="Data Scientist">Data Scientist</option>
                      <option value="Full Stack Software Engineer">Full Stack Software Engineer</option>
                      <option value="Cloud Solutions Architect">Cloud Solutions Architect</option>
                      <option value="Quantitative Developer">Quantitative Developer</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Creating your student profile...</span>
                    </>
                  ) : (
                    <>
                      <span>Complete Registration</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Bottom Toggle Prompt */}
            <div className="mt-5 text-center text-xs text-slate-400">
              {mode === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup');
                      setValidationError(null);
                    }}
                    className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    Create Student Account
                  </button>
                </>
              ) : (
                <>
                  Already registered?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setValidationError(null);
                    }}
                    className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Quick One-Click Student Demo Profiles for College Testing */}
          <div className="mt-6 p-3.5 rounded-xl border border-indigo-500/20 bg-slate-900/60 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-300">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Instant Student Demo Access</span>
              </div>
              <span className="text-[10px] text-slate-400">One-click evaluation</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {DEMO_PROFILES.slice(0, 4).map((demo, idx) => (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => handleQuickDemoAccess(idx)}
                  className="p-2 rounded-lg bg-slate-950/60 hover:bg-indigo-950/50 border border-slate-800 hover:border-indigo-500/40 text-left transition-all cursor-pointer group"
                >
                  <div className="text-[11px] font-bold text-white group-hover:text-indigo-300 flex items-center justify-between">
                    <span>{demo.studentName}</span>
                    <span className="text-[9px] px-1 rounded bg-indigo-500/20 text-indigo-400">{demo.targetRole.split(' ')[0]}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">{demo.university.split(' ')[0]} • 2026</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Forgot Password Modal */}
      {forgotPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-2xl p-6 bg-slate-900 border border-indigo-500/30 shadow-2xl">
            <h3 className="text-base font-bold text-white mb-1">Reset Password</h3>
            <p className="text-xs text-slate-400 mb-4">
              Enter your registered student email. We'll send instructions to reset your password.
            </p>

            {forgotSubmitted ? (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Reset link sent! Please check your student inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-3">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@university.edu"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setForgotPasswordOpen(false)}
                    className="flex-1 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Google OAuth Student Login Dialog */}
      {googlePromptOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-2xl p-6 bg-slate-900 border border-indigo-500/40 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Sign in with Google</h3>
                <p className="text-[11px] text-slate-400">Continue to CareerPilot AI</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Authenticate using your existing student Gmail or institutional Google account.
            </p>

            <div className="space-y-2 mb-4">
              <button
                type="button"
                onClick={() => {
                  setGooglePromptOpen(false);
                  handleGoogleSignIn('alex.chen.ml@gmail.com');
                }}
                className="w-full p-2.5 rounded-xl bg-slate-950 hover:bg-indigo-950/60 border border-slate-700 hover:border-indigo-500/50 flex items-center justify-between text-left transition-all cursor-pointer"
              >
                <div>
                  <div className="text-xs font-bold text-white">Alex Chen (Demo Student)</div>
                  <div className="text-[11px] text-slate-400">alex.chen.ml@gmail.com</div>
                </div>
                <ArrowRight className="w-4 h-4 text-indigo-400" />
              </button>

              <div className="pt-2">
                <label 
                  htmlFor="custom-google-email"
                  className="block text-[11px] font-semibold text-slate-400 mb-1"
                >
                  Or enter your Gmail account:
                </label>
                <input
                  id="custom-google-email"
                  type="email"
                  value={customGoogleEmail}
                  onChange={(e) => setCustomGoogleEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 mb-2"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setGooglePromptOpen(false)}
                className="flex-1 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => {
                  setGooglePromptOpen(false);
                  handleGoogleSignIn(customGoogleEmail || undefined);
                }}
                className="flex-1 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-500/30 cursor-pointer"
              >
                {isLoading ? 'Authorizing...' : 'Authorize & Sign In'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto py-3 text-center text-[11px] text-slate-500">
        CareerPilot AI • Student Career Exploration & Explainable Machine Learning Platform
      </footer>
    </div>
  );
};
