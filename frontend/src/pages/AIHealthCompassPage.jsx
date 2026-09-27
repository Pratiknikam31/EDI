import React, { useState, useEffect, useRef } from 'react';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { jsonServerUrl } from '../utils/jsonServer';
import { useLanguage } from '../context/LanguageContext';

// ──────────────────────────────────────────────────────────
// Inline Chatbot
// ──────────────────────────────────────────────────────────
const InlineHealthChatbot = ({ mockResponses, onUpdateRisk }) => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: t('chatbot.greeting'),
    },
  ]);
  const [chatHistory, setChatHistory] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Match user text against db.json keyword list and update risk meter
  const matchAndUpdateRisk = (userText) => {
    if (!mockResponses || !onUpdateRisk) return;
    const lower = userText.toLowerCase();
    const match = mockResponses.find(
      (r) => r.keywords && r.keywords.length > 0 && r.keywords.some((kw) => lower.includes(kw.toLowerCase()))
    );
    if (match && match.advice) {
      onUpdateRisk({
        level: match.riskLevel || 'Assessment',
        score: match.riskScore ?? 50,
        description: match.response,
        advice: match.advice,
        icon: '🩺',
      });
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === '' || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsLoading(true);

    matchAndUpdateRisk(userText);

    try {
      const token = localStorage.getItem('ayu_token');
      const response = await fetch('/api/chatbot/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ message: userText, history: chatHistory }),
        signal: AbortSignal.timeout(30000),
      });

      const data = await response.json();
      const botReply = data.reply;

      if (botReply) {
        setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
        setChatHistory((prev) => [
          ...prev,
          { role: 'user', parts: [{ text: userText }] },
          { role: 'model', parts: [{ text: botReply }] },
        ]);
      } else {
        throw new Error('No reply');
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: t('chatbot.troubleConnecting'),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      {
        sender: 'bot',
        text: t('chatbot.clearedText'),
      },
    ]);
    setChatHistory([]);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-3 custom-scrollbar" style={{ maxHeight: '420px', minHeight: '300px' }}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'bot' && (
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center mr-2 flex-shrink-0 mt-1 shadow-xs">
                <span className="text-xs">🌿</span>
              </div>
            )}
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words ${msg.sender === 'user'
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-br-sm shadow-xs'
                  : 'bg-slate-100 text-slate-800 rounded-bl-sm shadow-xs border border-slate-200/60'
                }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center mr-2 flex-shrink-0 shadow-xs">
              <span className="text-xs">🌿</span>
            </div>
            <div className="bg-slate-100 border border-slate-200/60 px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5 shadow-xs">
              <span className="text-xs text-slate-500 font-medium mr-1">{t('chatbot.thinking')}</span>
              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 pb-4 pt-3 border-t border-slate-200/70 bg-white">
        <form onSubmit={handleSendMessage} className="flex gap-2 items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('chatbot.inputPlaceholder')}
            disabled={isLoading}
            className="flex-1 px-4 py-2.5 text-sm rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-slate-50 disabled:bg-slate-100 transition-all"
          />
          <button
            type="button"
            onClick={handleClear}
            title={t('chatbot.clearChat')}
            className="p-2.5 rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors border border-slate-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-2.5 rounded-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-700 hover:to-emerald-700 transition-all disabled:opacity-40 shadow-xs"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
        <p className="text-center text-[10px] text-slate-400 mt-2 font-medium">
          {t('chatbot.disclaimer')}
        </p>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────
// Circular Risk Dial
// ──────────────────────────────────────────────────────────
const RiskDial = ({ score, level, colors }) => {
  const circumference = 2 * Math.PI * 62; // r=62
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-44 h-44 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
        {/* Track */}
        <circle cx="70" cy="70" r="62" fill="none" stroke="#e2e8f0" strokeWidth="10" />
        {/* Progress */}
        <circle
          cx="70"
          cy="70"
          r="62"
          fill="none"
          stroke="url(#riskGrad)"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)' }}
        />
        <defs>
          <linearGradient id="riskGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colors.gradStart} />
            <stop offset="100%" stopColor={colors.gradEnd} />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold text-slate-900 leading-none">{score}</span>
        <span className="text-xs font-bold text-slate-500 mt-1">/ 100</span>
        <span className={`text-xs font-bold mt-1 px-2 py-0.5 rounded-full ${colors.badge}`}>{level}</span>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────
// Main Page
// ──────────────────────────────────────────────────────────
const AIHealthCompassPage = () => {
  const { t } = useLanguage();
  const [initialData, setInitialData] = useState(null);
  const [currentRiskMeter, setCurrentRiskMeter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(jsonServerUrl('aiHealthCompassDetails'));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const result = await res.json();
        setInitialData(result);
        setCurrentRiskMeter(result.initialRiskMeter);
      } catch (e) {
        console.error('Failed to fetch AI Health Compass:', e);
        setError(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleUpdateRiskMeter = (newRiskData) => setCurrentRiskMeter(newRiskData);

  const getRiskColors = (score) => {
    if (score > 75)
      return {
        text: 'text-rose-600',
        gradStart: '#f43f5e',
        gradEnd: '#e11d48',
        badge: 'bg-rose-100 text-rose-700',
        adviceBg: 'bg-rose-50 border-rose-200',
        barBg: 'bg-rose-500',
        label: t('aiHealthCompass.highRisk'),
      };
    if (score > 50)
      return {
        text: 'text-amber-600',
        gradStart: '#f59e0b',
        gradEnd: '#d97706',
        badge: 'bg-amber-100 text-amber-700',
        adviceBg: 'bg-amber-50 border-amber-200',
        barBg: 'bg-amber-500',
        label: t('aiHealthCompass.moderateRisk'),
      };
    return {
      text: 'text-teal-600',
      gradStart: '#0d9488',
      gradEnd: '#10b981',
      badge: 'bg-teal-100 text-teal-700',
      adviceBg: 'bg-teal-50 border-teal-200',
      barBg: 'bg-teal-500',
      label: t('aiHealthCompass.lowRisk'),
    };
  };

  // ── Loading & Error States ──────────────────────────────
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 rounded-full border-4 border-teal-100" />
            <div className="absolute inset-0 rounded-full border-4 border-t-teal-600 animate-spin" />
          </div>
          <p className="text-slate-600 font-medium">{t('aiHealthCompass.initialisingHealthCompanion')}</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-rose-50 border border-rose-200 text-rose-700 px-6 py-5 rounded-2xl text-center shadow-xs max-w-md">
          <p className="font-bold mb-1">{t('aiHealthCompass.failedToLoadData')}</p>
          <p className="text-sm">{error.message}</p>
          <p className="text-xs text-rose-400 mt-2">{t('aiHealthCompass.makeSureJsonServer')}</p>
        </div>
      </div>
    );

  if (!initialData || !currentRiskMeter)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500">{t('aiHealthCompass.noDataAvailable')}</p>
      </div>
    );

  const riskColors = getRiskColors(currentRiskMeter.score);

  const quickTopics = [
    t('aiHealthCompass.diabetes'),
    t('aiHealthCompass.heartDisease'),
    t('aiHealthCompass.fluCold'),
    t('aiHealthCompass.hypertension'),
    t('aiHealthCompass.cancer'),
    t('aiHealthCompass.stressAnxiety'),
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />

      {/* Hero / Page Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white py-14">
        <DNAHelixBackground className="opacity-20" />
        {/* Ambient Glow */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(13,148,136,0.5) 0%, transparent 65%)' }}
        />
        <div className="container-medical relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-200 text-xs font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t('aiHealthCompass.aiPoweredHealthAssessment')}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            {t('aiHealthCompass.yourAIHealthCompanion')}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            {t('aiHealthCompass.chatWithAyubot')}
          </p>
        </div>
      </div>

      {/* Main 2-column grid */}
      <div className="container-medical py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start max-w-6xl mx-auto">

          {/* ── LEFT: Risk Meter Panel ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Risk Score Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-base font-bold text-slate-900">{t('aiHealthCompass.liveRiskMeter')}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{t('aiHealthCompass.updatesAsYouChat')}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${riskColors.badge} ${riskColors.adviceBg}`}>
                  {riskColors.label}
                </span>
              </div>

              {/* Dial */}
              <RiskDial score={currentRiskMeter.score} level={riskColors.label} colors={riskColors} />

              {/* Risk bar */}
              <div className="mt-5">
                <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
                  <span>{t('aiHealthCompass.low')}</span>
                  <span>{t('aiHealthCompass.moderate')}</span>
                  <span>{t('aiHealthCompass.high')}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${riskColors.barBg} transition-all duration-700`}
                    style={{ width: `${currentRiskMeter.score}%` }}
                  />
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                {currentRiskMeter.description}
              </p>
            </div>

            {/* Recommended Actions */}
            {currentRiskMeter.advice && currentRiskMeter.advice.length > 0 && (
              <div className={`bg-white rounded-2xl border shadow-card p-5 ${riskColors.adviceBg}`}>
                <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                  {t('aiHealthCompass.recommendedActions')}
                </h3>
                <ul className="space-y-2.5">
                  {currentRiskMeter.advice.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-700 gap-2">
                      <svg className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quick topic chips */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-5">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                {t('aiHealthCompass.quickTopics')}
              </p>
              <div className="flex flex-wrap gap-2">
                {quickTopics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full border border-teal-200/80 cursor-default hover:bg-teal-100 transition-colors"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Chat Interface Panel ── */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden flex flex-col">
              {/* Chat header */}
              <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center shadow-xs">
                    <span className="text-base">🌿</span>
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-sm leading-tight">
                      {t('aiHealthCompass.ayubotTitle')}
                    </h2>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                      <span className="text-teal-100 text-[11px] font-medium">
                        {t('aiHealthCompass.onlinePoweredByGemini')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-semibold border border-white/20">
                    🔒 {t('aiHealthCompass.private')}
                  </span>
                </div>
              </div>

              {/* Chatbot body */}
              <InlineHealthChatbot
                mockResponses={initialData.chatbotResponses}
                onUpdateRisk={handleUpdateRiskMeter}
              />
            </div>

            {/* Disclaimer */}
            <div className="mt-4 flex items-start gap-2 p-3.5 rounded-xl bg-amber-50 border border-amber-200/80">
              <svg className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-xs text-amber-700 leading-relaxed font-medium">
                <strong>{t('common.disclaimer') || 'Disclaimer:'}</strong> {t('aiHealthCompass.disclaimer')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIHealthCompassPage;