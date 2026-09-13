import React, { useState, useEffect, useRef } from 'react';
import {
  MentorMessage,
  UserProfile,
  Skill,
  SkillGapItem,
  RoadmapNode,
  ResumeAnalysis,
  ProjectItem,
  MLPrediction,
} from '../types';
import {
  BotMessageSquare,
  Send,
  Sparkles,
  User,
  RefreshCw,
  ChevronRight,
  Mic,
  MicOff,
  Volume2,
  Brain,
  Zap,
  HelpCircle,
  Briefcase,
  Target,
  FileText,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Trash2,
  ListTodo,
  ArrowRight,
  ShieldCheck,
  Copy,
  Check,
} from 'lucide-react';

interface AiMentorViewProps {
  user: UserProfile;
  skills?: Skill[];
  skillGaps?: SkillGapItem[];
  roadmap?: RoadmapNode[];
  resumeAnalysis?: ResumeAnalysis;
  projects?: ProjectItem[];
  prediction?: MLPrediction;
}

export const AiMentorView: React.FC<AiMentorViewProps> = ({
  user,
  skills,
  skillGaps,
  roadmap,
  resumeAnalysis,
  projects,
  prediction,
}) => {
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: `Hey there, ${user.fullName}! 🚀 Welcome to your CareerPilot AI Mentor session!

I've loaded your profile metrics (CGPA ${user.cgpa} • Target Role: ${user.targetRole || 'Software Engineer'}). I'm here as your personalized career strategist, system design coach, and technical interview partner. 

How can we supercharge your career journey today? Choose a guidance topic below, type your question, or tap the microphone icon to speak! 🎙️`,
      timestamp: 'Just now',
      suggestedActions: [
        'How do I prepare for System Design & Scalability interviews?',
        'How should I structure my resume projects for top tech companies?',
        'What high-frequency coding topics are asked for Full Stack AI roles?',
        'Build a 60-day personalized goal plan to achieve job readiness',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [activeTopic, setActiveTopic] = useState<'all' | 'career' | 'interview' | 'resume' | 'learning' | 'goal'>('all');
  const [voiceLang, setVoiceLang] = useState<'en-US' | 'hi-IN' | 'ta-IN'>('en-US');

  // Interactive Goal Planner Modal / Drawer State
  const [showGoalPlanner, setShowGoalPlanner] = useState(false);
  const [goalTimeframeDays, setGoalTimeframeDays] = useState<number>(60);
  const [goalFocusArea, setGoalFocusArea] = useState<string>('Tier-1 Placement Readiness');
  const [copiedGoal, setCopiedGoal] = useState<boolean>(false);

  const recognitionRef = useRef<any>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest message
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending, interimTranscript]);

  // Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = voiceLang;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      recognition.onresult = (event: any) => {
        let currentInterim = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            currentInterim += transcript;
          }
        }

        if (finalTranscript) {
          setInput((prev) => (prev ? `${prev.trim()} ${finalTranscript.trim()}` : finalTranscript.trim()));
        }
        setInterimTranscript(currentInterim);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech Recognition Error:', event.error);
        setIsListening(false);
        setInterimTranscript('');

        if (event.error === 'not-allowed' || event.error === 'permission-denied') {
          setSpeechError('Microphone access denied. Please allow microphone permissions in browser settings.');
        } else if (event.error === 'no-speech') {
          setSpeechError('No speech detected. Please try speaking again.');
        } else {
          setSpeechError(`Voice error: ${event.error}. Please try again.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (_) {}
      }
    };
  }, [voiceLang]);

  const toggleVoiceInput = () => {
    setSpeechError(null);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechError('Voice speech recognition is not supported in this browser engine.');
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch (_) {}
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
      } catch (err: any) {
        console.error('Failed starting voice recognition:', err);
        setSpeechError('Could not activate microphone. Please check permissions.');
      }
    }
  };

  const sendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    // Stop listening if currently active
    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch (_) {}
      setIsListening(false);
      setInterimTranscript('');
    }

    const userMsg: MentorMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsSending(true);

    try {
      const res = await fetch('/api/v1/mentor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          userProfile: user,
          skills,
          skillGaps,
          roadmap,
          resumeAnalysis,
          projects,
          targetRole: user.targetRole,
        }),
      });
      const data = await res.json();

      if (data.success && data.data) {
        const botMsg: MentorMessage = {
          id: `bot_${Date.now()}`,
          sender: 'assistant',
          text: data.data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedActions: data.data.suggestedActions,
        };
        setMessages((prev) => [...prev, botMsg]);
      }
    } catch (err) {
      console.error('Mentor Chat Error:', err);
    } finally {
      setIsSending(false);
    }
  };

  const handleClearSession = () => {
    setMessages([
      {
        id: `m_${Date.now()}`,
        sender: 'assistant',
        text: `Session reset! Let's start fresh, ${user.fullName}. What topic would you like to explore?`,
        timestamp: 'Just now',
        suggestedActions: [
          'Career Advice: Transition paths to ML & AI Systems',
          'Interview Guidance: Top System Design questions & templates',
          'Resume Tips: ATS keyword optimization for my profile',
          'Goal Planning: Generate a 30-day placement sprint plan',
        ],
      },
    ]);
  };

  // Preset topic prompt cards corresponding to Phase 12 Tasks
  const topicPrompts = {
    career: [
      'What career growth paths match my current skill set and CGPA?',
      'How do I position myself for Product-based SDE roles vs Startup Lead roles?',
      'Is pursuing a Master degree or Industry Certifications better for my target role?',
    ],
    interview: [
      'Give me mock behavioral interview questions using the STAR framework for SDE positions',
      'How do I structure system design responses for high-concurrency backend services?',
      'What are the most frequent Data Structure patterns tested in tier-1 technical rounds?',
    ],
    resume: [
      'How can I rewrite my resume project descriptions using Google XYZ bullet points?',
      'What specific missing ATS keywords should I add to pass automated resume screeners?',
      'How do I highlight my GitHub open-source contributions effectively?',
    ],
    learning: [
      'What is the recommended 4-week learning pathway for System Design & Microservices?',
      'Which high-impact projects should I build to impress technical hiring managers?',
      'Recommend top documentation, practice platforms, and courses for my skill gaps',
    ],
    goal: [
      'Generate a structured 60-day goal plan with weekly milestones for job readiness',
      'How should I allocate 15 hours per week between DSA, Projects, and Resume polish?',
      'Create a 30-day interview sprint checklist for upcoming company drives',
    ],
  };

  const handleGenerateGoalPlan = () => {
    const goalPrompt = `Please generate a comprehensive ${goalTimeframeDays}-day Goal Plan for ${user.fullName} targeting ${user.targetRole || 'Software Engineer'}. Focus Area: "${goalFocusArea}". Please structure it into weekly actionable milestones, daily time allocation strategies, and verification criteria.`;
    setShowGoalPlanner(false);
    sendMessage(goalPrompt);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xl shadow-2xs relative">
            <BotMessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Phase 12 — AI Career Mentor</h2>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-200 rounded-full uppercase tracking-wider">
                Gemini 3.6 • Context-Aware AI
              </span>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Mic className="w-3.5 h-3.5 text-emerald-600" />
                Voice-Enabled
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Personalized career advice, mock technical interview drills, ATS resume optimization, learning suggestions, and goal planning.
            </p>
          </div>
        </div>

        {/* Action Controls & Voice Language Selector */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowGoalPlanner(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold rounded-xl shadow-2xs transition-all cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Goal Planner Assistant</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
            <span className="text-[10px] text-slate-400 font-bold uppercase px-2">Mic Voice:</span>
            <button
              onClick={() => setVoiceLang('en-US')}
              className={`px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                voiceLang === 'en-US'
                  ? 'bg-blue-600 text-white font-bold shadow-2xs'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              English 🇺🇸
            </button>
            <button
              onClick={() => setVoiceLang('hi-IN')}
              className={`px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                voiceLang === 'hi-IN'
                  ? 'bg-blue-600 text-white font-bold shadow-2xs'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              हिन्दी 🇮🇳
            </button>
            <button
              onClick={() => setVoiceLang('ta-IN')}
              className={`px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                voiceLang === 'ta-IN'
                  ? 'bg-blue-600 text-white font-bold shadow-2xs'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              தமிழ் 🇮🇳
            </button>
          </div>

          <button
            onClick={handleClearSession}
            className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950 rounded-xl transition-colors cursor-pointer"
            title="Reset Chat Session"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* PHASE 12 DELIVERABLE: TOPIC GUIDANCE SELECTOR TABS */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Phase 12 AI Mentor Guidance Pillars
          </span>
          <span className="text-[11px] text-slate-400">Click any pillar for instant, tailored prompt templates</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setActiveTopic('all')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0 ${
              activeTopic === 'all'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>All Guidance</span>
          </button>

          <button
            onClick={() => setActiveTopic('career')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0 ${
              activeTopic === 'career'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 text-blue-500" />
            <span>1. Career Advice</span>
          </button>

          <button
            onClick={() => setActiveTopic('interview')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0 ${
              activeTopic === 'interview'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Target className="w-3.5 h-3.5 text-amber-500" />
            <span>2. Interview Guidance</span>
          </button>

          <button
            onClick={() => setActiveTopic('resume')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0 ${
              activeTopic === 'resume'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-emerald-500" />
            <span>3. Resume Tips</span>
          </button>

          <button
            onClick={() => setActiveTopic('learning')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0 ${
              activeTopic === 'learning'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-purple-500" />
            <span>4. Learning Suggestions</span>
          </button>

          <button
            onClick={() => setActiveTopic('goal')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0 ${
              activeTopic === 'goal'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <ListTodo className="w-3.5 h-3.5 text-rose-500" />
            <span>5. Goal Planning</span>
          </button>
        </div>

        {/* Preset Prompt Cards for active topic */}
        {activeTopic !== 'all' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 animate-in fade-in duration-200">
            {topicPrompts[activeTopic].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => sendMessage(prompt)}
                className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 rounded-xl text-left text-xs font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all group cursor-pointer flex flex-col justify-between"
              >
                <span>"{prompt}"</span>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 mt-2">
                  <span>Ask Mentor</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Goal Planner Modal / Drawer */}
      {showGoalPlanner && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">AI Goal Planner Assistant</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Generate a tailored, structured action plan for target placement goals</p>
                </div>
              </div>
              <button
                onClick={() => setShowGoalPlanner(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Target Timeframe (Days):</label>
                <div className="grid grid-cols-3 gap-2">
                  {[30, 60, 90].map((d) => (
                    <button
                      key={d}
                      onClick={() => setGoalTimeframeDays(d)}
                      className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                        goalTimeframeDays === d
                          ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {d} Days Sprint
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Primary Goal Target Focus:</label>
                <select
                  value={goalFocusArea}
                  onChange={(e) => setGoalFocusArea(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Tier-1 Placement Readiness">Tier-1 Placement Readiness (85%+ Target)</option>
                  <option value="System Design & Architecture Mastery">System Design & Architecture Mastery</option>
                  <option value="Resume ATS & Portfolio Overhaul">Resume ATS & Portfolio Overhaul</option>
                  <option value="High-Frequency DSA & Coding Speed">High-Frequency DSA & Coding Speed</option>
                </select>
              </div>

              <div className="p-3 bg-blue-50 dark:bg-blue-950/60 rounded-xl border border-blue-200 dark:border-blue-800 text-[11px] text-blue-900 dark:text-blue-200 space-y-1">
                <span className="font-bold block">Goal Plan Scope:</span>
                <p>Generates week-by-week actionable milestones, daily hours allocation, DSA topic benchmarks, and portfolio delivery checkpoints directly integrated with your current skills ({skills?.length || 0} loaded).</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                onClick={() => setShowGoalPlanner(false)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerateGoalPlan}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generate Goal Plan in Chat</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Chat Window Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col h-[580px] overflow-hidden">
        {/* Messages Stream */}
        <div className="flex-1 p-6 overflow-y-auto space-y-5 bg-slate-50/50 dark:bg-slate-950/40">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 text-white font-bold text-xs ${
                  msg.sender === 'user' ? 'bg-slate-800 dark:bg-slate-700' : 'bg-blue-600 shadow-2xs'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <BotMessageSquare className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[85%] sm:max-w-[78%] space-y-2 p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white font-medium rounded-tr-none'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-2xs rounded-tl-none'
                }`}
              >
                <div className="flex items-center justify-between pb-1 mb-1 border-b border-slate-100 dark:border-slate-800 opacity-90 text-[10px]">
                  <span className="font-bold uppercase tracking-wider">
                    {msg.sender === 'user' ? 'You' : 'CareerPilot AI Mentor'}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>

                <div className="whitespace-pre-line leading-relaxed space-y-2">{msg.text}</div>

                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="pt-3 mt-2 space-y-1.5 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-blue-500" />
                      Suggested Follow-Up Questions
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {msg.suggestedActions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          onClick={() => sendMessage(act)}
                          className="text-left text-[11px] text-blue-600 dark:text-blue-400 hover:text-blue-700 font-semibold bg-blue-50/80 dark:bg-blue-950/60 hover:bg-blue-100/80 dark:hover:bg-blue-900/80 p-2.5 rounded-xl border border-blue-100 dark:border-blue-900 transition-colors flex items-center justify-between group cursor-pointer"
                        >
                          <span className="pr-2">{act}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-blue-500 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Live Voice Interim Transcript Preview */}
          {isListening && interimTranscript && (
            <div className="flex items-start gap-3 justify-end animate-pulse">
              <div className="max-w-[80%] bg-blue-50 dark:bg-blue-950/80 text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-800 p-3 rounded-2xl rounded-tr-none text-xs italic">
                <span className="font-bold text-[10px] text-blue-700 dark:text-blue-300 block uppercase mb-0.5">Listening & Translating...</span>
                "{interimTranscript}..."
              </div>
            </div>
          )}

          {isSending && (
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs w-fit">
              <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
              <span className="font-semibold">CareerPilot AI Mentor is assembling context-aware response...</span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Speech Error Banner */}
        {speechError && (
          <div className="px-4 py-2 bg-amber-50 dark:bg-amber-950/80 border-t border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs font-semibold flex items-center justify-between">
            <span>{speechError}</span>
            <button
              onClick={() => setSpeechError(null)}
              className="text-amber-900 dark:text-amber-300 font-bold hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Input Bar & Voice Controls */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
          {isListening && (
            <div className="flex items-center justify-between bg-red-50 dark:bg-red-950/80 border border-red-200 dark:border-red-800 px-3 py-1.5 rounded-xl text-xs text-red-700 dark:text-red-300">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
                </span>
                <span className="font-bold">Microphone Active — Speak clearly in {voiceLang === 'en-US' ? 'English' : voiceLang === 'hi-IN' ? 'Hindi' : 'Tamil'}</span>
              </div>
              <button
                onClick={toggleVoiceInput}
                className="text-[11px] bg-red-600 hover:bg-red-700 text-white font-bold px-2 py-0.5 rounded cursor-pointer"
              >
                Stop Mic
              </button>
            </div>
          )}

          <div className="flex items-center gap-2">
            {/* Voice-to-Text Microphone Button */}
            <button
              type="button"
              onClick={toggleVoiceInput}
              title={isListening ? 'Stop microphone' : 'Start voice-to-text input'}
              className={`p-2.5 rounded-xl border transition-all flex items-center justify-center cursor-pointer ${
                isListening
                  ? 'bg-red-600 text-white border-red-700 shadow-md animate-bounce'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
            </button>

            {/* Input field */}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={
                isListening
                  ? 'Listening... Speak your question now...'
                  : 'Ask mentor anything (Career advice, interview tips, resume feedback, learning suggestions, goal planning)...'
              }
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500 text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500"
            />

            {/* Send Button */}
            <button
              onClick={() => sendMessage()}
              disabled={isSending || !input.trim()}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 dark:disabled:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-2xs transition-colors flex items-center gap-2 cursor-pointer flex-shrink-0"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
