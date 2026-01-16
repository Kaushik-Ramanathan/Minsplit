import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Zap, Brain, Heart, Check, Loader2, AlertCircle, Cpu, User, Terminal, Target, Fingerprint, Binary, ShieldCheck, Hash, Activity, Lock, Share2 } from 'lucide-react';
import { getDecision } from '../services/geminiService';
import { ChatMessage, DecisionResponse, DebateTurn, HistoryItem } from '../types';
import { APP_NAME } from '../constants';

interface ChatInterfaceProps {
  initialQuery: string;
  onReset: () => void;
  isDarkMode: boolean;
  onSaveVerdict: (item: HistoryItem) => void;
}

// Unified Avatar Constants
const AVATAR_SIZE = "w-14 h-14 md:w-20 md:h-20 lg:w-24 lg:h-24";
const AVATAR_WRAPPER = `${AVATAR_SIZE} shrink-0 relative flex items-center justify-center z-10`;
const AVATAR_SHADOW = "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]";
const AVATAR_DARK_SHADOW = "shadow-[6px_6px_0px_0px_rgba(255,255,255,0.05)]";

const UserAvatar = () => (
  <div className={AVATAR_WRAPPER}>
    <div className={`w-full h-full bg-neutral-900 border-[4px] md:border-[5px] border-neutral-700 rounded-full flex items-center justify-center ${AVATAR_DARK_SHADOW}`}>
      <Fingerprint className="size-6 md:size-10 text-neutral-500" strokeWidth={2} />
    </div>
  </div>
);

const LogicAvatar = () => (
  <div className={AVATAR_WRAPPER}>
    <div className={`w-full h-full bg-card-pink border-[4px] md:border-[5px] border-black flex items-center justify-center overflow-hidden rounded-modern ${AVATAR_SHADOW} hover:scale-[1.05] transition-all duration-200`}>
      <Cpu className="size-6 md:size-10 text-black relative z-10" strokeWidth={2.5} />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,black_25%,transparent_25%,transparent_50%,black_50%,black_75%,transparent_75%,transparent)] bg-[length:10px_10px]" />
    </div>
  </div>
);

const EmotionAvatar = () => (
  <div className={AVATAR_WRAPPER}>
    <div 
      className={`w-full h-full bg-card-lime border-[4px] md:border-[5px] border-black flex items-center justify-center animate-undulate ${AVATAR_SHADOW} hover:scale-[1.05] transition-all duration-200`}
      style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
    >
      <Heart className="size-6 md:size-10 text-black fill-current" strokeWidth={2.5} />
    </div>
  </div>
);

const DebateView: React.FC<{ decision: DecisionResponse }> = ({ decision }) => {
  const [visibleTurns, setVisibleTurns] = useState<number>(0);
  const [showVerdict, setShowVerdict] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const verdictRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visibleTurns > 0) {
      const lastTurn = document.querySelector(`#turn-${visibleTurns - 1}`);
      if (lastTurn) {
        lastTurn.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    
    if (visibleTurns < decision.debate.length) {
      const timer = setTimeout(() => {
        setVisibleTurns(prev => prev + 1);
      }, 1500); 
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setShowVerdict(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [visibleTurns, decision.debate.length]);

  useEffect(() => {
    if (showVerdict && verdictRef.current) {
      verdictRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [showVerdict]);

  return (
    <div className="space-y-12 md:space-y-16 w-full max-w-[85rem] mx-auto pb-48 md:pb-64 px-4" ref={scrollRef}>
      <div className="flex flex-col gap-12 md:gap-16">
        {decision.debate.slice(0, visibleTurns).map((turn, idx) => (
          <div 
            key={idx}
            id={`turn-${idx}`}
            className={`flex flex-col md:flex-row gap-4 md:gap-10 animate-fade-in-up items-start ${
              turn.persona === 'emotion' ? 'md:flex-row-reverse' : ''
            }`}
          >
            {turn.persona === 'logic' ? <LogicAvatar /> : <EmotionAvatar />}
            <div 
              className={`flex-1 p-6 md:p-10 rounded-[1.5rem] md:rounded-[2rem] border-[4px] md:border-[6px] border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] md:shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden transition-all duration-300 ${
                turn.persona === 'logic' 
                  ? 'bg-card-pink text-modern-black' 
                  : 'bg-card-lime text-modern-black'
              }`}
            >
              <div className="flex flex-col mb-4">
                <div className="flex items-center gap-3">
                   <span className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.5em] opacity-40">
                    {turn.persona === 'logic' ? 'Logic Kernel' : 'Emotion Flow'}
                  </span>
                  <div className="h-0.5 flex-1 bg-black/10 rounded-full" />
                </div>
              </div>
              <p className="text-2xl md:text-3xl lg:text-4xl font-display font-bold leading-tight tracking-tighter mb-2 relative z-10 break-words text-balance italic">
                "{turn.argument}"
              </p>
            </div>
          </div>
        ))}
      </div>

      {showVerdict && (
        <div 
          ref={verdictRef}
          className="animate-fade-in-up bg-card-white text-modern-black p-0 rounded-[2rem] md:rounded-[3rem] text-center border-[8px] md:border-[12px] border-black shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] md:shadow-[25px_25px_0px_0px_rgba(0,0,0,1)] mt-16 md:mt-24 relative flex flex-col mx-auto max-w-[95%] md:max-w-full overflow-hidden"
        >
          {/* Internal Grid Background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[length:24px_24px]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)' }} />
          
          <div className="absolute inset-2 md:inset-4 border-[2px] md:border-[4px] border-dashed border-card-lime rounded-[1.5rem] md:rounded-[2.5rem] animate-verdict-crawl pointer-events-none z-20 opacity-40" />
          
          <div className="bg-modern-black text-white px-5 md:px-8 py-2.5 md:py-4 flex items-center justify-between z-10 border-b-[4px] md:border-b-[6px] border-black">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-card-lime animate-pulse"></div>
                <span className="text-[9px] md:text-[11px] font-black tracking-[0.4em] md:tracking-[0.6em] uppercase italic">VERDICT_SYNTHESIZED</span>
             </div>
             <div className="hidden sm:block text-[9px] font-mono opacity-40 uppercase">NODE_LOCKED</div>
          </div>

          <div className="relative p-6 md:p-12 z-10 flex flex-col items-center">
            <div className="flex justify-center mb-6">
              <div className="flex items-center gap-2.5 px-5 py-1.5 md:py-2.5 rounded-full bg-modern-black text-white text-[9px] md:text-[11px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em]">
                <ShieldCheck size={14} className="text-card-lime" /> RESULT_SECURED
              </div>
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-black leading-[1] mb-6 md:mb-10 tracking-tighter uppercase italic break-words text-modern-black w-full px-4 text-balance">
              {decision.verdict}
            </h2>
            
            <div className="w-full max-w-xl space-y-2.5 mb-6 md:mb-10 px-4">
               <div className="flex justify-between items-center px-1 text-[8px] md:text-[10px] font-black uppercase opacity-40 italic">
                 <span>Structural_Integrity</span>
                 <span>100% Stability</span>
               </div>
               <div className="h-3 md:h-5 w-full bg-black/5 rounded-full overflow-hidden p-0.5 border-2 border-black/10">
                  <div className="h-full w-full bg-gradient-to-r from-card-pink via-card-lime to-card-orange animate-[shimmer_2s_infinite] rounded-full"></div>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-10 text-modern-black/30 font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-[8px] md:text-[10px] w-full px-4 border-t-[2px] border-black/5 pt-5 md:pt-8">
               <div className="flex items-center gap-2">
                  <Activity size={12} md:size={14} /> PERSPECTIVE_RESONANCE: OPTIMAL
               </div>
               <div className="flex items-center gap-2">
                  <Hash size={12} md:size={14} /> SYSTEM_REF: {Math.random().toString(16).slice(2, 6).toUpperCase()}
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ initialQuery, onReset, isDarkMode, onSaveVerdict }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('LOGIC_KERNEL IS TYPING...');
  const [loadingProgress, setLoadingProgress] = useState(0);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const mainScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuery) {
      handleManualSubmit(undefined, initialQuery);
    } else {
      inputRef.current?.focus();
    }
  }, [initialQuery]);

  useEffect(() => {
    if (isLoading && mainScrollRef.current) {
      mainScrollRef.current.scrollTo({
        top: mainScrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [isLoading, loadingProgress]);

  useEffect(() => {
    if (!isLoading) return;
    const texts = ['ANALYZING DILEMMA...', 'SYNCING PERSPECTIVES...', 'FRACTURING CONTEXT...', 'SYNTHESIZING...'];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % texts.length;
      setLoadingText(texts[i]);
    }, 1200);
    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    if (!isLoading) {
      setLoadingProgress(0);
      return;
    }
    const progressInterval = setInterval(() => {
      setLoadingProgress(prev => (prev >= 98 ? prev : prev + Math.random() * 5));
    }, 600);
    return () => clearInterval(progressInterval);
  }, [isLoading]);

  const fetchDecision = async (text: string) => {
    setIsLoading(true);
    try {
      const decision = await getDecision(text, messages);
      const aiMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        decisionData: decision,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, aiMsg]);
      onSaveVerdict({ id: aiMsg.id, query: text, verdict: decision.verdict, timestamp: aiMsg.timestamp });
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'system', content: "Neural sync failed. Link severed.", timestamp: Date.now() }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualSubmit = async (e?: React.FormEvent, overrideText?: string) => {
    e?.preventDefault();
    const text = overrideText || query;
    if (!text.trim() || isLoading) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: text, timestamp: Date.now() }]);
    setQuery('');
    await fetchDecision(text);
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-modern-black text-modern-white overflow-hidden font-sans">
      <header className="p-4 md:p-8 flex justify-between items-center border-b-[4px] border-neutral-900 bg-modern-black/95 backdrop-blur-2xl z-20">
        <div className="flex items-center gap-4">
          <Zap size={24} fill="currentColor" className="text-modern-white" />
          <span className="text-xl md:text-3xl font-black tracking-tighter uppercase italic">{APP_NAME.toLowerCase()}.</span>
        </div>
        <button onClick={onReset} className="p-1.5 md:p-3 hover:bg-neutral-900 rounded-full transition-all text-neutral-400 hover:text-white border-2 border-transparent hover:border-neutral-800">
          <X size={24} md:size={32} />
        </button>
      </header>

      <div ref={mainScrollRef} className="flex-1 overflow-y-auto px-4 md:px-24 py-10 md:py-20 space-y-12 md:space-y-24 flex flex-col items-center custom-scrollbar">
        {messages.length === 0 && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center opacity-[0.02] text-center select-none py-20 md:py-40">
            <Brain size={300} strokeWidth={0.1} />
            <h2 className="text-3xl md:text-[6rem] font-display font-black mt-6 uppercase tracking-widest italic">Awaiting_Signal</h2>
          </div>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className="w-full max-w-[85rem]">
            {msg.role === 'user' && (
              <div className="flex flex-row gap-4 md:gap-10 items-start">
                <UserAvatar />
                <div className="bg-neutral-900 text-modern-white p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] flex-1 text-lg md:text-3xl font-display font-bold border-[4px] border-neutral-800 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.01)] italic">
                  {msg.content}
                </div>
              </div>
            )}
            {msg.role === 'assistant' && msg.decisionData && <DebateView decision={msg.decisionData} />}
            {msg.role === 'system' && (
              <div className="flex justify-center my-6"><div className="bg-red-600/20 text-red-500 border-4 border-red-600 px-8 py-2.5 rounded-full font-black uppercase text-lg italic tracking-widest">{msg.content}</div></div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="w-full max-w-[85rem] flex flex-col gap-6 animate-fade-in-up">
            <div className="flex flex-row gap-4 md:gap-10 items-start">
               <div className={AVATAR_WRAPPER}><div className="w-full h-full bg-neutral-900 border-[4px] border-neutral-800 rounded-full flex items-center justify-center shadow-lg animate-pulse" /></div>
               <div className="flex-1 p-6 md:p-10 bg-neutral-900/50 border-[4px] border-neutral-800 rounded-[1.5rem] md:rounded-[2.5rem] flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base md:text-xl font-black uppercase tracking-widest text-neutral-300 italic">{loadingText}</span>
                    <span className="text-[10px] md:text-base font-mono font-black text-neutral-600">{Math.round(loadingProgress)}% SYNC</span>
                  </div>
                  <div className="h-3 md:h-6 w-full bg-neutral-950 border-[2px] md:border-[4px] border-neutral-800 rounded-full overflow-hidden p-0.5">
                    <div className="h-full bg-gradient-to-r from-card-pink via-card-lime to-card-orange rounded-full transition-all duration-700 ease-out" style={{ width: `${loadingProgress}%` }} />
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 md:p-8 bg-gradient-to-t from-modern-black via-modern-black/95 to-transparent z-10">
        <form onSubmit={handleManualSubmit} className="max-w-[70rem] mx-auto relative group">
          <input ref={inputRef} placeholder="FEED DILEMMA..." value={query} onChange={(e) => setQuery(e.target.value)} disabled={isLoading} className="w-full bg-neutral-900 border-[4px] md:border-[6px] border-neutral-800 rounded-[1.2rem] md:rounded-[2rem] p-4 md:p-7 pr-16 md:pr-32 text-base md:text-xl lg:text-2xl font-display font-black text-modern-white uppercase tracking-tight italic focus:outline-none focus:border-neutral-600 transition-all shadow-xl" />
          <button type="submit" disabled={!query.trim() || isLoading} className="absolute right-2 md:right-5 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-modern-white text-modern-black rounded-full md:rounded-[1.2rem] border-[3px] md:border-[4px] border-black hover:scale-105 active:scale-95 transition-all flex items-center justify-center disabled:opacity-5">
            <Send size={20} md:size={28} strokeWidth={3} />
          </button>
        </form>
      </div>

      <style>{`
          @keyframes undulate { 0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; } 50% { border-radius: 40% 60% 70% 30% / 40% 70% 30% 60%; } }
          .animate-undulate { animation: undulate 6s ease-in-out infinite; }
          @keyframes verdict-crawl { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 100; } }
          .animate-verdict-crawl { animation: verdict-crawl 10s linear infinite; stroke-dasharray: 20; }
          .custom-scrollbar::-webkit-scrollbar { width: 8px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #262626; border-radius: 20px; border: 1px solid #000; }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #333; }
      `}</style>
    </div>
  );
}