import React, { useState, useRef, useEffect } from 'react';
import { 
  ChatMessage, 
  CareerPrediction, 
  SkillGap, 
  SkillItem, 
  UserProfile, 
  ResumeData, 
  AppAction, 
  PageType 
} from '../types';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  Loader2, 
  MessageSquare,
  Volume2,
  Mic,
  MicOff,
  Copy,
  Check,
  Globe,
  Trash2,
  TrendingUp,
  Lightbulb,
  Zap,
  CheckCircle2,
  RotateCcw,
  ExternalLink,
  Sliders,
  Target,
  Briefcase,
  ChevronRight
} from 'lucide-react';
import { SPECIFIC_ROLES } from '../data/roles';

interface AICareerAssistantViewProps {
  topCareer: CareerPrediction | null;
  skillGaps: SkillGap[];
  userSkills: string[];
  resumeScore: number;
  skills?: SkillItem[];
  userProfile?: UserProfile;
  resumeData?: ResumeData | null;
  roadmapStages?: any[];
  onApplyChatAction?: (action: AppAction) => any;
  onUndoChatAction?: (action: AppAction, undoData: any) => void;
  onNavigate?: (page: PageType) => void;
}

type Language = 'en' | 'ta' | 'hi';

const GREETINGS: Record<Language, string> = {
  en: "Hello! I'm your interactive CareerPilot Copilot. Ask me ANY technical, system design, or interview question — or select from specific roles below to recalibrate your target trajectory!",
  ta: "வணக்கம்! நான் உங்கள் நேரடி CareerPilot Copilot. தொழில்நுட்ப கேள்விகள், சிஸ்டம் வடிவமைப்பு அல்லது குறிப்பிட்ட பணிகளுக்கான ஆலோசனைகளை என்னிடம் கேட்கலாம்!",
  hi: "नमस्ते! मैं आपका इंटरैक्टिव CareerPilot Copilot हूँ। कोई भी टेक्निकल, सिस्टम डिज़ाइन या इंटरव्यू सवाल पूछें — या नीचे दी गई रोल्स में से चुनकर अपना करियर पाथ सेट करें!"
};

const SUGGESTED_PROMPTS: Record<Language, string[]> = {
  en: [
    'Compare Full Stack Developer vs AI Engineer for my skills',
    'Recommend 3 standout portfolio projects for my target role',
    'What are the exact technical interview stages at Google & Stripe?',
    'Add Docker & AWS (85%) to my skills',
    'How do I answer "Tell me about a time you failed" in STAR format?',
    'Take me to Company Matching',
  ],
  ta: [
    'Docker மற்றும் AWS (85%) திறன்களைச் சேர்',
    'முழு-அடுக்கு உருவாக்குநர் (Full Stack) பணிக்கு மாற்று',
    'என் திறன்களுக்கு சிறந்த 3 திட்டங்களை பரிந்துரைக்கவும்',
    'நேர்காணலில் வெற்றி பெற STAR வழிமுறை என்ன?',
    'நிறுவன பொருத்தங்களை காண்பி',
  ],
  hi: [
    'मेरी स्किल्स में Docker और AWS (85%) जोड़ें',
    'टारगेट रोल को Full Stack Developer में बदलें',
    'मेरे लिए टॉप 3 पोर्टफोलियो प्रोजेक्ट्स बताएं',
    'इंटरव्यू में STAR मेथड से उत्तर कैसे दें?',
    'कंपनी मैचिंग पेज पर ले चलें',
  ]
};



export const AICareerAssistantView: React.FC<AICareerAssistantViewProps> = ({
  topCareer,
  skillGaps,
  userSkills,
  resumeScore,
  skills,
  userProfile,
  resumeData,
  roadmapStages,
  onApplyChatAction,
  onUndoChatAction,
  onNavigate,
}) => {
  const targetTitle = userProfile?.targetRole || topCareer?.title || 'Data Scientist';
  const matchPct = topCareer?.matchPercentage || 87;

  const [language, setLanguage] = useState<Language>('en');
  const [selectedRolePill, setSelectedRolePill] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-initial',
      role: 'assistant',
      content: GREETINGS['en'],
      timestamp: 'Just now',
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  // Update greeting when language changes if only initial message exists
  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    if (messages.length === 1 && messages[0].role === 'assistant') {
      setMessages([
        {
          id: 'msg-initial',
          role: 'assistant',
          content: GREETINGS[newLang],
          timestamp: 'Just now',
        }
      ]);
    }
  };

  // Speech Recognition (Voice Input)
  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported in this browser. Please use Google Chrome, Edge, or Brave.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      // Set recognition language
      if (language === 'ta') {
        recognition.lang = 'ta-IN';
      } else if (language === 'hi') {
        recognition.lang = 'hi-IN';
      } else {
        recognition.lang = 'en-US';
      }

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setInputPrompt(transcript);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Speech recognition error:', err);
      setIsListening(false);
    }
  };

  // Speech Synthesis (Text to Speech)
  const handleSpeak = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Clean markdown formatting for voice
    const cleanText = text.replace(/[*_#`[\]()]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);

    if (language === 'ta') {
      utterance.lang = 'ta-IN';
    } else if (language === 'hi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-US';
    }

    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    setSpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeakingMsgId(null);
    setMessages([
      {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: GREETINGS[language],
        timestamp: 'Just now',
      }
    ]);
  };

  // Handle undoing applied chat actions
  const handleUndo = (msg: ChatMessage) => {
    if (!msg.undoState || !onUndoChatAction) return;
    msg.undoState.forEach((item: any) => {
      onUndoChatAction(item.action, item.undoData);
    });
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, isApplied: false } : m))
    );
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputPrompt).trim();
    if (!text || isSending) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsSending(true);

    const activeSkillsList = skills ? skills.map((s) => s.name) : userSkills;
    const activeScore = resumeData?.resumeScore || resumeScore;

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language,
          context: {
            targetRole: targetTitle,
            topCareer: targetTitle,
            skills: activeSkillsList,
            gaps: skillGaps.map((g) => g.requiredSkill),
            resumeScore: activeScore,
          },
        }),
      });

      const json = await res.json();
      const replyText = json.reply || json.content || 'I received your query and analyzed your profile.';
      const actions: AppAction[] = json.actions || [];

      // Apply actions in real-time to app state
      const undoStateMap: any[] = [];
      if (onApplyChatAction && actions.length > 0) {
        actions.forEach((act) => {
          const undoData = onApplyChatAction(act);
          undoStateMap.push({ action: act, undoData });
        });
      }

      const botMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        timestamp: 'Just now',
        actions: actions.length > 0 ? actions : undefined,
        isApplied: actions.length > 0,
        undoState: undoStateMap.length > 0 ? undoStateMap : undefined,
        suggestedPrompts: json.suggestedPrompts || [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Error calling assistant API:', err);
      const lower = text.toLowerCase();
      let fallbackText = '';
      const actions: AppAction[] = [];

      // Check if user is asking to switch role
      const matchedRole = SPECIFIC_ROLES.find(r => lower.includes(r.title.toLowerCase()));
      if (lower.includes('switch') || lower.includes('change target role') || lower.includes('set target role') || lower.includes('change to') || lower.includes('make me a')) {
        if (matchedRole) {
          actions.push({
            type: 'SET_TARGET_ROLE',
            payload: { role: matchedRole.title },
            appliedLabel: `Target Role -> ${matchedRole.title}`,
          });
          fallbackText = `🎯 **Target Role Updated to ${matchedRole.title}!**\n\nI have recalibrated your entire career profile, skill vector comparisons, and company matches for **${matchedRole.title}** (${matchedRole.field}).\n\n- **Target Core Skills:** ${matchedRole.topSkills.join(', ')}\n- **Industry Compensation Benchmark:** ${matchedRole.avgPay}\n- **Next Action:** Build a production-grade portfolio capstone showcasing ${matchedRole.topSkills.slice(0, 2).join(' and ')}.`;
        }
      }

      if (!fallbackText) {
        if (lower.includes('compare')) {
          fallbackText = `### ⚖️ Career Role Comparison Analysis\n\nComparing career trajectories against your candidate profile:\n\n1. **Full Stack Developer** ($125k avg)\n   - **Core Focus:** React, Node.js, PostgreSQL, Distributed Systems, CI/CD\n   - **Hiring Bar:** Production full-stack deployment, clean REST/GraphQL APIs, high concurrency handling\n\n2. **Machine Learning / AI Engineer** ($145k-$165k avg)\n   - **Core Focus:** PyTorch, Python, Vector DBs, MLOps, LLM Fine-Tuning\n   - **Hiring Bar:** Latency optimization, model quantization, end-to-end inference pipelines\n\n3. **Recommendation for You:**\n   - With your current background in **${activeSkillsList.slice(0, 4).join(', ')}**, you have a strong foundation. Prioritizing **Docker containerization & Cloud Architecture** bridges the gap across both paths!`;
        } else if (lower.includes('project') || lower.includes('portfolio') || lower.includes('capstone')) {
          fallbackText = `### 🚀 Top 3 Production Portfolio Projects for ${targetTitle}\n\nTo stand out to engineering recruiters at Tier-1 companies (Google, Stripe, Microsoft):\n\n1. **Real-Time Distributed Telemetry & Analytics Platform**\n   - **Stack:** Python/Go, Kafka, PostgreSQL, Docker, Redis\n   - **Key Metric:** Process 15k+ events/sec with sub-50ms query latency.\n\n2. **Production-Grade Microservices API with OAuth2 & CI/CD**\n   - **Stack:** React, Node.js/FastAPI, Docker, AWS ECS, GitHub Actions\n   - **Key Metric:** 99.9% uptime, 100% test coverage with automated container deployments.\n\n3. **Domain-Specific AI Search & RAG System**\n   - **Stack:** PyTorch, FastAPI, Qdrant/Pinecone, Next.js\n   - **Key Metric:** Sub-200ms vector search across 100k+ documents with hybrid re-ranking.`;
        } else if (lower.includes('interview') || lower.includes('stages') || lower.includes('google') || lower.includes('stripe')) {
          fallbackText = `### 🏛️ Tier-1 Tech Interview Stages (Google, Stripe, Databricks)\n\n1. **Stage 1: Recruiter Screen (30 mins)**\n   - Reviewing resume projects, graduation timeline, and foundational technical alignment.\n\n2. **Stage 2: Technical Screen / DSA Round (45-60 mins)**\n   - Medium-to-Hard LeetCode problems (Graphs, Dynamic Programming, Sliding Window, Trees).\n\n3. **Stage 3: Systems Architecture & Code Deep Dive (60 mins)**\n   - Designing distributed systems, caching tiers, database schema, and handling failure modes.\n\n4. **Stage 4: Behavioral & Leadership (STAR Method)**\n   - Situation, Task, Action, Result demonstrating collaboration and ownership under tight deadlines.`;
        } else {
          fallbackText = language === 'ta'
            ? `உங்கள் இலக்கு **${targetTitle}** (${matchPct}% பொருத்தம்). முக்கிய இடைவெளியான **${skillGaps[0]?.requiredSkill || 'Cloud & Docker'}**-ல் ஒரு நேரடி திட்டத்தை உருவாக்க பரிந்துரைக்கிறேன்.`
            : language === 'hi'
            ? `आपके प्रोफाइल के अनुसार आपकी मुख्य दिशा **${targetTitle}** है। आपको सबसे पहले **${skillGaps[0]?.requiredSkill || 'Cloud & Docker'}** पर ध्यान देना चाहिए।`
            : `Based on your profile, focusing on **${skillGaps[0]?.requiredSkill || 'Docker & Cloud Architecture'}** will provide the highest marginal improvement to your **${targetTitle}** placement readiness.\n\nExplore the **Role Recommender Pills** above to compare and switch your target trajectory in 1-click!`;
        }
      }

      // Apply actions if any
      const undoStateMap: any[] = [];
      if (onApplyChatAction && actions.length > 0) {
        actions.forEach((act) => {
          const undoData = onApplyChatAction(act);
          undoStateMap.push({ action: act, undoData });
        });
      }

      const fallbackMsg: ChatMessage = {
        id: `assistant-fallback-${Date.now()}`,
        role: 'assistant',
        content: fallbackText,
        timestamp: 'Just now',
        actions: actions.length > 0 ? actions : undefined,
        isApplied: actions.length > 0,
        undoState: undoStateMap.length > 0 ? undoStateMap : undefined,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      
      {/* Header & Multilingual Language Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">AI Career Copilot</h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-1">
                <Zap className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                Live App Sync
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Ask ANY technical question, or command me to edit your skills, target role, roadmap, and bars in real time!
            </p>
          </div>
        </div>

        {/* Language Selector & Clear Chat */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <div className="flex items-center p-1 bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xs">
            <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1" />
            <button
              onClick={() => handleLanguageChange('en')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                language === 'en' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              English
            </button>
            <button
              onClick={() => handleLanguageChange('ta')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                language === 'ta' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              தமிழ்
            </button>
            <button
              onClick={() => handleLanguageChange('hi')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                language === 'hi' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            onClick={handleClearChat}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            title="Reset Chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ROLE RECOMMENDATION & EXPLORATION TOOLBAR (Multi-Choice Roles) */}
      {/* ========================================================================= */}
      <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/85 backdrop-blur-xl border border-slate-200/80 dark:border-indigo-500/20 shadow-2xs space-y-2.5 transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Explore & Target Specific Roles:
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/60">
              Active: {targetTitle}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 hidden sm:inline">
            Click any role to inspect requirements, compare fits, or switch
          </span>
        </div>

        {/* Role Pills Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {SPECIFIC_ROLES.map((r) => {
            const isTarget = targetTitle.toLowerCase() === r.title.toLowerCase();
            const isPillOpen = selectedRolePill === r.title;
            return (
              <button
                key={r.title}
                onClick={() => setSelectedRolePill(isPillOpen ? null : r.title)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 border hover:scale-105 active:scale-95 ${
                  isTarget
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-2xs ring-2 ring-indigo-300/40'
                    : isPillOpen
                    ? 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                    : 'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>{r.icon}</span>
                <span>{r.title}</span>
                <span className={`text-[10px] px-1 rounded ${isTarget ? 'bg-white/20 text-white' : 'bg-slate-200/70 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                  {r.avgPay}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Panel for Selected Role */}
        {selectedRolePill && (() => {
          const roleObj = SPECIFIC_ROLES.find((r) => r.title === selectedRolePill);
          if (!roleObj) return null;
          const isCurrentTarget = targetTitle.toLowerCase() === roleObj.title.toLowerCase();

          return (
            <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800/60 space-y-2 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white mr-1.5">{roleObj.icon} {roleObj.title}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">({roleObj.field}) — Benchmark Comp: <strong>{roleObj.avgPay}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  {!isCurrentTarget && (
                    <button
                      onClick={() => {
                        if (onApplyChatAction) {
                          onApplyChatAction({ type: 'SET_TARGET_ROLE', payload: { role: roleObj.title } });
                        }
                        setSelectedRolePill(null);
                        handleSendMessage(`Switched my target role to ${roleObj.title}. What are the primary missing skills I should learn next?`);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition shadow-xs cursor-pointer flex items-center gap-1"
                    >
                      <Target className="w-3 h-3" />
                      Set as Target Role
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-indigo-200/50 dark:border-indigo-800/40">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Core Skills:</span>
                {roleObj.topSkills.map((sk) => (
                  <span key={sk} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white dark:bg-slate-900 border border-indigo-200/60 dark:border-indigo-800 text-slate-800 dark:text-slate-200">
                    {sk}
                  </span>
                ))}
                
                <div className="ml-auto flex items-center gap-1.5 pt-1 sm:pt-0">
                  <button
                    onClick={() => {
                      handleSendMessage(`Analyze my current skill match percentage, strengths, and missing skills for ${roleObj.title}`);
                      setSelectedRolePill(null);
                    }}
                    className="px-2 py-1 rounded text-[10px] font-bold bg-white dark:bg-slate-900 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800 transition cursor-pointer"
                  >
                    Analyze My Fit
                  </button>
                  <button
                    onClick={() => {
                      handleSendMessage(`Recommend 3 top portfolio projects with architectures for ${roleObj.title}`);
                      setSelectedRolePill(null);
                    }}
                    className="px-2 py-1 rounded text-[10px] font-bold bg-white dark:bg-slate-900 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800 transition cursor-pointer"
                  >
                    Recommend Projects
                  </button>
                  <button
                    onClick={() => {
                      handleSendMessage(`What are the interview stages, technical questions, and hiring bars for ${roleObj.title}?`);
                      setSelectedRolePill(null);
                    }}
                    className="px-2 py-1 rounded text-[10px] font-bold bg-white dark:bg-slate-900 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800 transition cursor-pointer"
                  >
                    Interview Stages
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Main Chat Container */}
      <div className="bg-white/90 dark:bg-slate-900/85 backdrop-blur-xl rounded-3xl border border-slate-200/80 dark:border-indigo-500/20 shadow-sm flex flex-col h-[620px] overflow-hidden">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar bg-slate-50/40 dark:bg-slate-950/40">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const isSpeakingThis = speakingMsgId === msg.id;

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white text-xs font-bold shadow-2xs ${
                    isUser ? 'bg-slate-800 dark:bg-slate-700' : 'bg-indigo-600'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Body */}
                <div className="space-y-1.5 max-w-[88%]">
                  <div
                    className={`p-4 rounded-2xl text-xs leading-relaxed ${
                      isUser
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-tr-xs shadow-sm'
                        : 'bg-white dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/80 rounded-tl-xs shadow-2xs'
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-sans">{msg.content}</div>

                    {/* Interactive App Action Receipt Card */}
                    {msg.actions && msg.actions.length > 0 && (
                       <div className="mt-3.5 p-3 rounded-xl bg-indigo-50/90 dark:bg-indigo-950/50 border border-indigo-200/80 dark:border-indigo-800/60 text-xs text-indigo-950 dark:text-indigo-200 space-y-2">
                        <div className="flex items-center justify-between gap-2 border-b border-indigo-200/60 dark:border-indigo-800/60 pb-1.5">
                          <div className="flex items-center gap-1.5 font-bold text-indigo-950 dark:text-indigo-200">
                            <Zap className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                            <span>Live App State Synchronized</span>
                          </div>
                          {msg.isApplied && msg.undoState && onUndoChatAction && (
                            <button
                              onClick={() => handleUndo(msg)}
                              className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-[10px] font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition cursor-pointer flex items-center gap-1 shadow-2xs"
                              title="Revert these changes in app state"
                            >
                              <RotateCcw className="w-3 h-3" />
                              Undo Change
                            </button>
                          )}
                          {!msg.isApplied && (
                            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 italic bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                              Changes Reverted
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5 pt-0.5">
                          {msg.actions.map((act, i) => (
                            <div key={i} className="flex items-center justify-between gap-2 bg-white dark:bg-slate-900 px-2.5 py-1.5 rounded-lg border border-indigo-100 dark:border-indigo-800 shadow-2xs">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">{act.appliedLabel}</span>
                              </div>
                              {act.type === 'NAVIGATE' && onNavigate && (
                                <button
                                  onClick={() => onNavigate(act.payload.page)}
                                  className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5 cursor-pointer bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded"
                                >
                                  Open View <ExternalLink className="w-2.5 h-2.5 ml-0.5" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="text-[10px] text-indigo-800 dark:text-indigo-300 flex items-center gap-1 pt-0.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>Refreshed skill bars, readiness index, and role calculations in real time.</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions for Assistant Messages (Listen, Copy) */}
                  {!isUser && (
                    <div className="flex items-center gap-2 pl-1 text-[11px] text-slate-400 dark:text-slate-500">
                      <button
                        onClick={() => handleSpeak(msg.id, msg.content)}
                        className={`inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer ${
                          isSpeakingThis ? 'text-indigo-600 dark:text-indigo-400 font-bold' : ''
                        }`}
                        title="Listen to response"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>{isSpeakingThis ? 'Speaking...' : 'Listen'}</span>
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
                        title="Copy to clipboard"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isSending && (
            <div className="flex gap-3 max-w-3xl mr-auto">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-tl-xs shadow-2xs flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600 dark:text-indigo-400" />
                <span>Formulating advice & syncing app state...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Pill Row */}
        <div className="p-3 bg-white/90 dark:bg-slate-900/90 border-t border-slate-100 dark:border-slate-800/80 overflow-x-auto custom-scrollbar flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider whitespace-nowrap pl-1">
            Suggested:
          </span>
          {SUGGESTED_PROMPTS[language].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 px-3 py-1 rounded-full whitespace-nowrap border border-indigo-200/60 dark:border-indigo-800/60 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-2xs"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Bottom Input Box with Voice Mic Button */}
        <div className="p-3 sm:p-4 bg-white/90 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800/80 flex items-center gap-2">
          
          {/* Voice Input Microphone Button */}
          <button
            onClick={toggleListening}
            className={`p-2.5 rounded-xl border transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0 ${
              isListening
                ? 'bg-rose-600 text-white border-rose-600 audio-pulse shadow-md'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            title={isListening ? 'Listening... click to stop' : 'Speak your question (Mic)'}
          >
            {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4 text-slate-400 dark:text-slate-500" />}
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder={
              isListening
                ? 'Listening... speak now in ' + (language === 'ta' ? 'Tamil' : language === 'hi' ? 'Hindi' : 'English')
                : language === 'ta'
                ? 'கேள்விகளை இங்கே தட்டச்சு செய்யவும் அல்லது பேசவும்...'
                : language === 'hi'
                ? 'यहाँ अपना सवाल लिखें या बोलें...'
                : 'Ask anything: technical questions, system design, DSA, interview tips...'
            }
            className="flex-1 px-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition text-slate-800 dark:text-white"
          />

          {/* Send Button */}
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputPrompt.trim() || isSending}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold text-xs transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm flex items-center gap-1.5 shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Send</span>
          </button>

        </div>

      </div>

    </div>
  );
};
