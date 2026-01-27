import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Zap, Brain, Heart, Check, Loader2, AlertCircle, Cpu, User, Terminal, Target, Fingerprint, Binary, ShieldCheck, Hash, Activity, Lock, Share2, ArrowRight, MessageSquare, Sparkles, Radio, Scan } from 'lucide-react';
import { getDecision, getChatResponse } from '../services/geminiService';
import { ChatMessage, DecisionResponse, DebateTurn, HistoryItem } from '../types';
import { APP_NAME } from '../constants';

interface ChatInterfaceProps {
  initialQuery: string;
  onReset: () => void;
  isDarkMode: boolean;
  onSaveVerdict: (item: HistoryItem) => void;
}

// Layout Constants - Unified for perfect alignment
const MSG_MAX_WIDTH = "max-w-[100rem]";
const MSG_GAP = "gap-8 md:gap-10 lg:gap-12";
const AVATAR_COL_WIDTH = "w-16 md:w-24"; 

// Shared Avatar Wrapper to ensure consistent centering logic
const AvatarWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={`${AVATAR_COL_WIDTH} shrink-0 flex items-center justify-center relative z-20 group`}>
    {children}
  </div>
);

// Unified Avatar Containers with "Hard-Edged" hover effects
const AVATAR_BASE = "w-16 h-16 md:w-24 md:h-24 flex items-center justify-center transition-all duration-75 ease-linear overflow-hidden border-[4px] md:border-[6px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-hover:scale-105 group-hover:-translate-y-1 group-hover:-translate-x-1 group-hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] active:scale-95";

const UserAvatar = () => (
  <AvatarWrapper>
    <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center transition-all duration-300 rounded-full border-[6px] md:border-[8px] border-neutral-700 bg-neutral-900 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.05)]">
      <Fingerprint className="size-8 md:size-12 text-neutral-500" strokeWidth={1.5} />
    </div>
  </AvatarWrapper>
);

const LogicAvatar = () => (
  <AvatarWrapper>
    <div className={`${AVATAR_BASE} bg-card-pink rounded-none`}>
      <Cpu className="size-8 md:size-12 text-black relative z-10" strokeWidth={2.5} />
      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(45deg,black_25%,transparent_25%,transparent_50%,black_50%,black_75%,transparent_75%,transparent)] bg-[length:8px_8px]" />
    </div>
  </AvatarWrapper>
);

const EmotionAvatar = () => (
  <AvatarWrapper>
    <div 
      className={`${AVATAR_BASE} bg-card-lime animate-undulate`}
      style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
    >
      <Heart className="size-8 md:size-12 text-black fill-current" strokeWidth={2} />
    </div>
  </AvatarWrapper>
);

const CoreAvatar = () => (
  <AvatarWrapper>
    <div className={`${AVATAR_BASE} bg-modern-black rounded-none border-white/20`}>
      <Sparkles className="size-8 md:size-12 text-card-lime animate-pulse" strokeWidth={1.5} />
    </div>
  </AvatarWrapper>
);

const TypewriterText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');
  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [text]);
  return <span className="font-mono">{displayedText}<span className="animate-pulse">_</span></span>;
};

const GlitchLabel = ({ label, colorClass }: { label: string, colorClass: string }) => (
  <div className={`relative px-3 py-1 ${colorClass} text-black font-black uppercase text-[10px] md:text-xs tracking-[0.2em] italic overflow-hidden group inline-block`}>
    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    <span className="relative z-10 animate-glitch-slight block">{label}</span>
  </div>
);

const NeuralScanner = ({ persona, status, progress }: { persona: string, status: string, progress: number }) => {
  const isLogic = persona.includes('LOGIC');
  const isEmotion = persona.includes('HEART');
  const isCore = persona.includes('CORE') || persona.includes('SYNTH');
  let accentColor = 'bg-card-pink';
  if (isEmotion) accentColor = 'bg-card-lime';
  if (isCore) accentColor = 'bg-modern-white';

  return (
    <div className={`w-full ${MSG_MAX_WIDTH} mx-auto flex flex-col md:flex-row items-center ${MSG_GAP} animate-fade-in-up`}>
      <AvatarWrapper>
        <div className={`w-16 h-16 md:w-24 md:h-24 ${isCore ? 'bg-modern-black border-white/10' : 'bg-neutral-900 border-neutral-800'} border-[6px] md:border-[8px] rounded-none flex items-center justify-center relative overflow-hidden`}>
           <div className={`absolute bottom-0 left-0 w-full ${accentColor} opacity-20 transition-all duration-500`} style={{ height: `${progress}%` }} />
           <Activity className={`size-8 md:size-12 text-neutral-600 ${progress > 0 ? 'animate-pulse' : ''}`} />
        </div>
      </AvatarWrapper>
      <div className="flex-1 p-8 md:p-14 bg-neutral-900 border-[6px] md:border-[10px] border-neutral-800 rounded-none relative overflow-hidden group w-full">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-card-lime/20 animate-neural-scanline z-0" />
        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <GlitchLabel label={persona} colorClass={isLogic ? 'bg-card-pink' : isEmotion ? 'bg-card-lime' : 'bg-modern-white'} />
            </div>
            <span className="text-xs md:text-xl font-mono font-black text-neutral-600 tabular-nums">[SYNC_LOCKED_{Math.round(progress)}%]</span>
          </div>
          <div className="h-10 md:h-16 flex items-center">
             <h4 className="text-xl md:text-3xl lg:text-4xl font-display font-black uppercase tracking-tight italic text-neutral-200"><TypewriterText text={status} /></h4>
          </div>
          <div className="h-3 md:h-6 w-full bg-black/40 border-[2px] md:border-[4px] border-neutral-800 rounded-none overflow-hidden p-1 relative">
            <div className={`h-full ${accentColor} transition-all duration-700 ease-out`} style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const DebateView: React.FC<{ decision: DecisionResponse }> = ({ decision }) => {
  const [visibleTurns, setVisibleTurns] = useState<number>(0);
  const [showVerdict, setShowVerdict] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const verdictRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visibleTurns > 0) {
      const lastTurn = document.querySelector(`#turn-${visibleTurns - 1}`);
      if (lastTurn) lastTurn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (visibleTurns < decision.debate.length) {
      const timer = setTimeout(() => setVisibleTurns(prev => prev + 1), 1500); 
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setShowVerdict(true), 800);
      return () => clearTimeout(timer);
    }
  }, [visibleTurns, decision.debate.length]);

  useEffect(() => {
    if (showVerdict && verdictRef.current) verdictRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [showVerdict]);

  return (
    <div className={`w-full ${MSG_MAX_WIDTH} mx-auto pb-48 md:pb-64 relative`} ref={scrollRef}>
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-32 w-2 md:w-3 bg-neutral-900 overflow-hidden z-0 hidden md:block">
        <div className="w-full bg-gradient-to-b from-card-pink via-card-lime to-card-orange transition-all duration-1000" style={{ height: `${(visibleTurns / decision.debate.length) * 100}%` }} />
      </div>

      <div className="flex flex-col gap-12 md:gap-4 flex-wrap">
        {decision.debate.slice(0, visibleTurns).map((turn, idx) => {
          const isLogic = turn.persona === 'logic';
          const isActive = idx === visibleTurns - 1;
          return (
            <div 
              key={idx} id={`turn-${idx}`}
              className={`w-full flex flex-col md:flex-row items-center gap-6 md:gap-0 relative z-10 transition-all duration-700 ${isActive ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-60 grayscale-[0.5]'}`}
            >
              <div className={`w-full md:w-1/2 flex justify-end md:pr-10 lg:pr-14 ${!isLogic ? 'invisible h-0 md:h-auto overflow-hidden pointer-events-none md:visible' : ''}`}>
                {isLogic && (
                  <div className={`flex flex-row-reverse items-center ${MSG_GAP} animate-slide-right-bounce max-w-2xl w-full`}>
                    <LogicAvatar />
                    <div className="flex-1 flex flex-col items-end gap-4">
                      <div className="flex flex-col items-end">
                        <span className="font-mono text-[9px] text-card-pink font-bold uppercase tracking-widest">LOGIC_NODE</span>
                        <span className="text-[7px] text-neutral-600 font-mono">X_0{idx}S</span>
                      </div>
                      <div className="bg-card-pink text-modern-black p-6 md:p-10 border-[6px] md:border-[10px] border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden w-full text-right group hover:translate-x-2 transition-transform duration-500">
                        <p className="text-xl md:text-3xl font-display font-black uppercase italic tracking-tighter leading-none break-words text-balance relative z-10">"{turn.argument}"</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="hidden md:flex items-center justify-center shrink-0 z-30">
                <div className={`w-6 h-6 rounded-none border-4 border-black rotate-45 transition-all duration-500 ${isActive ? 'bg-modern-white scale-150 animate-ping' : 'bg-neutral-800'}`} />
              </div>
              <div className={`w-full md:w-1/2 flex justify-start md:pl-10 lg:pl-14 ${isLogic ? 'invisible h-0 md:h-auto overflow-hidden pointer-events-none md:visible' : ''}`}>
                {!isLogic && (
                  <div className={`flex flex-row items-center ${MSG_GAP} animate-slide-left-bounce max-w-2xl w-full`}>
                    <EmotionAvatar />
                    <div className="flex-1 flex flex-col items-start gap-4">
                      <div className="flex flex-col items-start">
                        <span className="font-mono text-[9px] text-card-lime font-bold uppercase tracking-widest">HEART_LINK</span>
                        <span className="text-[7px] text-neutral-600 font-mono">E_0{idx}R</span>
                      </div>
                      <div className="bg-card-lime text-modern-black p-6 md:p-10 border-[6px] md:border-[10px] border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden w-full text-left group hover:-translate-x-2 transition-transform duration-500">
                        <p className="text-xl md:text-3xl font-display font-black uppercase italic tracking-tighter leading-none break-words text-balance relative z-10">"{turn.argument}"</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showVerdict && (
        <div ref={verdictRef} className="animate-fade-in-up bg-modern-white text-modern-black p-0 rounded-none text-center border-[10px] md:border-[16px] border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] md:shadow-[35px_35px_0px_0px_rgba(0,0,0,1)] mt-32 md:mt-48 relative flex flex-col mx-auto max-w-[85rem] overflow-hidden">
          <div className="bg-modern-black text-white px-6 md:px-10 py-4 md:py-6 flex items-center justify-between z-10 border-b-[8px] md:border-b-[10px] border-black">
             <div className="flex items-center gap-4"><div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-card-lime animate-pulse" /><span className="text-[10px] md:text-[14px] font-black tracking-[0.5em] md:tracking-[0.8em] uppercase italic">VERDICT_SYNTHESIZED</span></div>
          </div>
          <div className="relative p-10 md:p-20 z-10 flex flex-col items-center">
            <h2 className="text-4xl md:text-6xl lg:text-9xl font-display font-black leading-[0.85] mb-10 md:mb-14 tracking-[-0.04em] uppercase italic break-words text-modern-black w-full px-4 text-balance hover:scale-[1.02] transition-transform duration-700 cursor-default">{decision.verdict}</h2>
            <div className="flex items-center gap-2 mb-4 bg-card-lime/20 px-4 py-2 border-2 border-card-lime text-card-lime font-black uppercase italic text-xs md:text-sm tracking-widest animate-pulse"><MessageSquare size={16} /> Synthesis Mode: Dialogue Enabled</div>
          </div>
        </div>
      )}
    </div>
  );
};

const ChatResponseView: React.FC<{ content: string }> = ({ content }) => (
  <div className={`w-full ${MSG_MAX_WIDTH} mx-auto flex flex-col md:flex-row items-center ${MSG_GAP} animate-fade-in-up`}>
    <CoreAvatar />
    <div className="bg-modern-black text-modern-white p-8 md:p-14 border-[6px] md:border-[10px] border-white/10 shadow-[10px_10px_0px_0px_rgba(255,255,255,0.05)] flex-1 relative overflow-hidden w-full">
      <div className="flex items-center gap-3 mb-6 opacity-40 font-mono text-[10px] uppercase tracking-widest"><div className="w-2 h-2 rounded-full bg-card-lime" /> MINSPLIT_CORE // SIGNAL_VERIFIED</div>
      <p className="text-xl md:text-3xl lg:text-4xl font-sans font-medium italic tracking-tight leading-tight text-balance relative z-10">{content}</p>
    </div>
  </div>
);

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ initialQuery, onReset, isDarkMode, onSaveVerdict }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('LOGIC_KERNEL IS TYPING...');
  const [loadingPersona, setLoadingPersona] = useState('LOGIC_KERNEL');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const mainScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuery) handleManualSubmit(undefined, initialQuery);
    else inputRef.current?.focus();
  }, [initialQuery]);

  useEffect(() => {
    if (mainScrollRef.current) mainScrollRef.current.scrollTo({ top: mainScrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isLoading) return;
    const stages = [
      { text: 'ANALYZING DILEMMA_DATA...', persona: 'SYSTEM_ANALYZER' },
      { text: 'FRACTURING CONTEXT...', persona: 'LOGIC_KERNEL' },
      { text: 'SYNCING PERSPECTIVES...', persona: 'HEART_SYNC' },
      { text: 'SIMULATING DUALITY...', persona: 'DUAL_X' },
      { text: 'FINALIZING SYNTHESIS...', persona: 'CORE_ENGINE' }
    ];
    let i = 0;
    const interval = setInterval(() => {
      setLoadingText(stages[i].text); setLoadingPersona(stages[i].persona); i = (i + 1) % stages.length;
    }, 2000);
    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    if (!isLoading) { setLoadingProgress(0); return; }
    const progressInterval = setInterval(() => { setLoadingProgress(prev => (prev >= 98 ? prev : prev + Math.random() * 5)); }, 400);
    return () => clearInterval(progressInterval);
  }, [isLoading]);

  const handleManualSubmit = async (e?: React.FormEvent, overrideText?: string) => {
    e?.preventDefault(); const text = overrideText || query;
    if (!text.trim() || isLoading) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: text, timestamp: Date.now() }]);
    setQuery(''); setIsLoading(true);
    try {
      const isDilemma = messages.length === 0;
      if (isDilemma) {
        const decision = await getDecision(text, []);
        const aiMsg: ChatMessage = { id: Date.now().toString(), role: 'assistant', decisionData: decision, timestamp: Date.now() };
        setMessages(prev => [...prev, aiMsg]);
        onSaveVerdict({ id: aiMsg.id, query: text, verdict: decision.verdict, timestamp: aiMsg.timestamp });
      } else {
        const response = await getChatResponse(text, messages);
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: response, timestamp: Date.now() }]);
      }
    } catch (error) { setMessages(prev => [...prev, { id: Date.now().toString(), role: 'system', content: "Neural sync failed. Link severed.", timestamp: Date.now() }]);
    } finally { setIsLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-modern-black text-modern-white overflow-hidden font-sans">
      <header className="p-6 md:p-10 flex justify-between items-center border-b-[8px] border-neutral-900 bg-modern-black/95 backdrop-blur-2xl z-[150]">
        <div className="flex items-center gap-6"><Zap size={32} fill="currentColor" className="text-modern-white" /><span className="text-2xl md:text-4xl font-black tracking-tighter uppercase italic">{APP_NAME.toLowerCase()}.</span></div>
        <button onClick={onReset} className="p-2 md:p-4 hover:bg-neutral-900 rounded-none transition-all text-neutral-400 hover:text-white border-[3px] border-transparent hover:border-neutral-800"><X size={32} md:size={48} /></button>
      </header>

      <div ref={mainScrollRef} className="flex-1 overflow-y-auto px-4 md:px-12 py-16 md:py-24 space-y-16 md:space-y-32 flex flex-col items-center custom-scrollbar">
        {messages.length === 0 && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center opacity-[0.03] text-center select-none py-24 md:py-48">
            <Brain size={400} strokeWidth={0.1} /><h2 className="text-4xl md:text-[8rem] font-display font-black mt-8 uppercase tracking-[0.2em] italic">AWAITING_SIGNAL</h2>
          </div>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className="w-full">
            {msg.role === 'user' && (
              <div className={`w-full ${MSG_MAX_WIDTH} mx-auto flex flex-col md:flex-row items-center ${MSG_GAP}`}>
                <UserAvatar /><div className="bg-neutral-900 text-modern-white p-8 md:p-14 rounded-none flex-1 text-2xl md:text-4xl lg:text-5xl font-display font-black border-[6px] md:border-[10px] border-neutral-800 shadow-[10px_10px_0px_0px_rgba(255,255,255,0.02)] italic uppercase tracking-tighter w-full">"{msg.content}"</div>
              </div>
            )}
            {msg.role === 'assistant' && (msg.decisionData ? <DebateView decision={msg.decisionData} /> : <ChatResponseView content={msg.content || ""} />)}
            {msg.role === 'system' && (<div className="flex justify-center my-10"><div className="bg-red-600/20 text-red-500 border-[8px] border-red-600 px-12 py-5 rounded-none font-black uppercase text-2xl italic tracking-[0.3em]">{msg.content}</div></div>)}
          </div>
        ))}
        {isLoading && <NeuralScanner persona={loadingPersona} status={loadingText} progress={loadingProgress} />}
      </div>

      <div className="p-6 md:p-14 bg-gradient-to-t from-modern-black via-modern-black/95 to-transparent z-[160]">
        <form onSubmit={handleManualSubmit} className="max-w-[80rem] mx-auto relative group">
          <input ref={inputRef} placeholder={messages.length > 0 ? "CONSULT THE CORE..." : "FEED DILEMMA_DATA..."} value={query} onChange={(e) => setQuery(e.target.value)} disabled={isLoading} className="w-full bg-neutral-900 border-[6px] md:border-[10px] border-neutral-800 rounded-none p-6 md:p-12 pr-24 md:pr-48 text-xl md:text-3xl lg:text-4xl font-display font-black text-modern-white uppercase tracking-tight italic focus:outline-none focus:border-neutral-600 transition-all shadow-2xl" />
          <button type="submit" disabled={!query.trim() || isLoading} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-14 h-14 md:w-24 md:h-24 bg-modern-white text-modern-black rounded-none border-[4px] md:border-[8px] border-black hover:bg-card-lime hover:-translate-y-1 active:translate-y-1 transition-all flex items-center justify-center disabled:opacity-5 disabled:grayscale"><Send size={24} md:size={48} strokeWidth={4} /></button>
        </form>
      </div>

      <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 10px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #1a1a1a; border: 2px solid #000; }
          @keyframes slide-right-bounce { 0% { transform: translateX(-100px) skewX(-10deg); opacity: 0; } 60% { transform: translateX(20px) skewX(5deg); opacity: 1; } 100% { transform: translateX(0) skewX(0); opacity: 1; } }
          @keyframes slide-left-bounce { 0% { transform: translateX(100px) skewX(10deg); opacity: 0; } 60% { transform: translateX(-20px) skewX(-5deg); opacity: 1; } 100% { transform: translateX(0) skewX(0); opacity: 1; } }
          .animate-slide-right-bounce { animation: slide-right-bounce 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
          .animate-slide-left-bounce { animation: slide-left-bounce 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
          @keyframes undulate { 0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; } 50% { border-radius: 40% 60% 70% 30% / 40% 70% 30% 60%; } }
          .animate-undulate { animation: undulate 6s ease-in-out infinite; }
          @keyframes glitch-slight { 0% { transform: translate(0); } 20% { transform: translate(-2px, 2px); } 40% { transform: translate(-2px, -2px); } 60% { transform: translate(2px, 2px); } 80% { transform: translate(2px, -2px); } 100% { transform: translate(0); } }
          .animate-glitch-slight { animation: glitch-slight 0.3s infinite; }
          @keyframes neural-scanline { 0% { transform: translateY(-100px); } 100% { transform: translateY(300px); } }
          .animate-neural-scanline { animation: neural-scanline 2s linear infinite; }
      `}</style>
    </div>
  );
}