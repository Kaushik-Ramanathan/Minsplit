import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Zap, Brain, Heart, Check, Loader2, AlertCircle, Cpu, User, Terminal, Target, Fingerprint, Binary, ShieldCheck, Hash, Activity, Lock, Share2, ArrowRight } from 'lucide-react';
import { getDecision } from '../services/geminiService';
import { ChatMessage, DecisionResponse, DebateTurn, HistoryItem } from '../types';
import { APP_NAME } from '../constants';

interface ChatInterfaceProps {
  initialQuery: string;
  onReset: () => void;
  isDarkMode: boolean;
  onSaveVerdict: (item: HistoryItem) => void;
}

// Unified Layout Constants for consistent spacing and alignment
const MESSAGE_GAP = "gap-10 md:gap-14 lg:gap-20";
const ROW_ALIGN = "items-center"; 
const MESSAGE_ROW_BASE = `flex flex-col md:flex-row ${MESSAGE_GAP} ${ROW_ALIGN} w-full`;

// Unified Avatar Constants
const AVATAR_SIZE = "w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32";
const AVATAR_WRAPPER = `${AVATAR_SIZE} shrink-0 relative z-20 group cursor-pointer flex items-center justify-center`;
const AVATAR_CONTAINER = "w-full h-full flex items-center justify-center transition-all duration-200 cubic-bezier(0, 0, 0, 1) overflow-hidden border-[6px] md:border-[8px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] group-hover:scale-110 group-active:scale-95 group-hover:-translate-y-1 group-hover:-translate-x-1 group-hover:shadow-[14px_14px_0px_0px_rgba(0,0,0,1)]";
const USER_AVATAR_CONTAINER = "w-full h-full flex items-center justify-center transition-all duration-300 rounded-full border-[6px] md:border-[8px] border-neutral-700 bg-neutral-900 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.05)]";

const UserAvatar = () => (
  <div className={AVATAR_WRAPPER}>
    <div className={USER_AVATAR_CONTAINER}>
      <Fingerprint className="size-10 md:size-14 text-neutral-500" strokeWidth={1.5} />
    </div>
  </div>
);

const LogicAvatar = () => (
  <div className={AVATAR_WRAPPER}>
    <div className={`${AVATAR_CONTAINER} bg-card-pink rounded-none`}>
      <Cpu className="size-10 md:size-14 text-black relative z-10" strokeWidth={2.5} />
      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(45deg,black_25%,transparent_25%,transparent_50%,black_50%,black_75%,transparent_75%,transparent)] bg-[length:8px_8px]" />
    </div>
  </div>
);

const EmotionAvatar = () => (
  <div className={AVATAR_WRAPPER}>
    <div 
      className={`${AVATAR_CONTAINER} bg-card-lime animate-undulate`}
      style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
    >
      <Heart className="size-10 md:size-14 text-black fill-current" strokeWidth={2} />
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
    <div className="space-y-20 md:space-y-32 w-full max-w-[95rem] mx-auto pb-48 md:pb-64 px-4" ref={scrollRef}>
      <div className="flex flex-col gap-20 md:gap-32">
        {decision.debate.slice(0, visibleTurns).map((turn, idx) => (
          <div 
            key={idx}
            id={`turn-${idx}`}
            className={`${MESSAGE_ROW_BASE} animate-fade-in-up ${
              turn.persona === 'emotion' ? 'md:flex-row-reverse' : ''
            }`}
          >
            <div className="flex items-center justify-center">
              {turn.persona === 'logic' ? <LogicAvatar /> : <EmotionAvatar />}
            </div>
            
            <div 
              className={`flex-1 p-8 md:p-14 border-[8px] md:border-[12px] border-black shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] md:shadow-[25px_25px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden transition-all duration-300 group ${
                turn.persona === 'logic' 
                  ? 'bg-card-pink text-modern-black' 
                  : 'bg-card-lime text-modern-black'
              }`}
            >
              {/* Technical Blueprint Overlay */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                 <div className="absolute inset-0 bg-[linear-gradient(90deg,black_1px,transparent_1px),linear-gradient(black_1px,transparent_1px)] bg-[length:40px_40px]" />
              </div>

              <div className="flex flex-col mb-8 relative z-10">
                <div className={`flex items-center gap-4 ${turn.persona === 'emotion' ? 'flex-row-reverse' : ''}`}>
                   <div className={`flex flex-col ${turn.persona === 'emotion' ? 'items-end' : 'items-start'}`}>
                      <span className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.6em] opacity-40 italic leading-none">
                        {turn.persona === 'logic' ? 'LOGIC_KERNEL' : 'HEART_SYNC'}
                      </span>
                      <span className="text-[8px] font-mono opacity-25 uppercase mt-1">NODE_ID: 0x{idx}F{turn.persona[0]}</span>
                   </div>
                  <div className="h-[2px] flex-1 bg-black/10 rounded-full" />
                </div>
              </div>

              <p className={`text-2xl md:text-4xl lg:text-5xl font-display font-black leading-[1] tracking-tighter mb-4 relative z-10 break-words text-balance italic uppercase group-hover:translate-x-2 transition-transform duration-500 ${turn.persona === 'emotion' ? 'text-right' : 'text-left'}`}>
                "{turn.argument}"
              </p>

              <div className={`absolute bottom-4 ${turn.persona === 'emotion' ? 'left-8' : 'right-8'} font-mono text-[9px] font-bold opacity-20 uppercase flex gap-4`}>
                 <span>SYNC: OK</span>
                 <span>LATENCY: 140MS</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showVerdict && (
        <div 
          ref={verdictRef}
          className="animate-fade-in-up bg-card-white text-modern-black p-0 rounded-none text-center border-[10px] md:border-[16px] border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] md:shadow-[35px_35px_0px_0px_rgba(0,0,0,1)] mt-24 md:mt-32 relative flex flex-col mx-auto max-w-full overflow-hidden"
        >
          {/* Internal Grid Background */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[length:32px_32px]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)' }} />
          
          <div className="absolute inset-3 md:inset-6 border-[3px] md:border-[5px] border-dashed border-card-lime animate-verdict-crawl pointer-events-none z-20 opacity-30" />
          
          <div className="bg-modern-black text-white px-6 md:px-10 py-4 md:py-6 flex items-center justify-between z-10 border-b-[8px] md:border-b-[10px] border-black">
             <div className="flex items-center gap-4">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-card-lime animate-pulse"></div>
                <span className="text-[10px] md:text-[14px] font-black tracking-[0.5em] md:tracking-[0.8em] uppercase italic">VERDICT_SYNTHESIZED</span>
             </div>
             <div className="hidden sm:block text-[10px] font-mono opacity-40 uppercase tracking-widest">ENCRYPTED_SIGNAL_LOCK</div>
          </div>

          <div className="relative p-10 md:p-20 z-10 flex flex-col items-center">
            <div className="flex justify-center mb-10">
              <div className="flex items-center gap-4 px-8 py-3 md:py-4 rounded-none bg-modern-black text-white text-[10px] md:text-[13px] font-black uppercase tracking-[0.5em] md:tracking-[0.8em] shadow-[8px_8px_0px_0px_rgba(204,243,129,0.5)]">
                <ShieldCheck size={18} className="text-card-lime" /> RESULT_SECURED
              </div>
            </div>
            
            <h2 className="text-4xl md:text-6xl lg:text-8xl xl:text-9xl font-display font-black leading-[0.85] mb-10 md:mb-14 tracking-[-0.04em] uppercase italic break-words text-modern-black w-full px-4 text-balance hover:scale-[1.02] transition-transform duration-700 cursor-default">
              {decision.verdict}
            </h2>
            
            <div className="w-full max-w-2xl space-y-4 mb-10 md:mb-16 px-4">
               <div className="flex justify-between items-center px-1 text-[10px] md:text-[12px] font-black uppercase opacity-50 italic tracking-widest">
                 <span>Structural_Integrity</span>
                 <span>NOMINAL_CALIBRATION</span>
               </div>
               <div className="h-6 md:h-10 w-full bg-black/5 rounded-none overflow-hidden p-1 border-[4px] border-black">
                  <div className="h-full w-full bg-gradient-to-r from-card-pink via-card-lime to-card-orange animate-[shimmer_2s_infinite]"></div>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-14 text-modern-black/40 font-black uppercase tracking-[0.4em] text-[9px] md:text-[11px] w-full px-4 border-t-[4px] border-black/5 pt-10 md:pt-14">
               <div className="flex items-center gap-3">
                  <Activity size={16} /> RESONANCE: OPTIMAL
               </div>
               <div className="flex items-center gap-3">
                  <Hash size={16} /> REF: {Math.random().toString(16).slice(2, 6).toUpperCase()}
               </div>
               <div className="flex items-center gap-3">
                  <Lock size={16} /> KEY_ID: SYNTH_LOCKED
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
      <header className="p-6 md:p-10 flex justify-between items-center border-b-[8px] border-neutral-900 bg-modern-black/95 backdrop-blur-2xl z-20">
        <div className="flex items-center gap-6">
          <Zap size={32} fill="currentColor" className="text-modern-white" />
          <span className="text-2xl md:text-4xl font-black tracking-tighter uppercase italic">{APP_NAME.toLowerCase()}.</span>
        </div>
        <button onClick={onReset} className="p-2 md:p-4 hover:bg-neutral-900 rounded-none transition-all text-neutral-400 hover:text-white border-[3px] border-transparent hover:border-neutral-800">
          <X size={32} md:size={48} />
        </button>
      </header>

      <div ref={mainScrollRef} className="flex-1 overflow-y-auto px-4 md:px-32 py-16 md:py-24 space-y-16 md:space-y-32 flex flex-col items-center custom-scrollbar">
        {messages.length === 0 && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center opacity-[0.03] text-center select-none py-24 md:py-48">
            <Brain size={400} strokeWidth={0.1} />
            <h2 className="text-4xl md:text-[8rem] font-display font-black mt-8 uppercase tracking-[0.2em] italic">AWAITING_SIGNAL</h2>
          </div>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className="w-full max-w-[95rem]">
            {msg.role === 'user' && (
              <div className={MESSAGE_ROW_BASE}>
                <div className="flex items-center justify-center">
                  <UserAvatar />
                </div>
                <div className="bg-neutral-900 text-modern-white p-8 md:p-14 rounded-none flex-1 text-2xl md:text-4xl lg:text-5xl font-display font-black border-[6px] md:border-[10px] border-neutral-800 shadow-[10px_10px_0px_0px_rgba(255,255,255,0.02)] italic uppercase tracking-tighter">
                  "{msg.content}"
                </div>
              </div>
            )}
            {msg.role === 'assistant' && msg.decisionData && <DebateView decision={msg.decisionData} />}
            {msg.role === 'system' && (
              <div className="flex justify-center my-10"><div className="bg-red-600/20 text-red-500 border-[8px] border-red-600 px-12 py-5 rounded-none font-black uppercase text-2xl italic tracking-[0.3em]">{msg.content}</div></div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="w-full max-w-[95rem] flex flex-col gap-8 animate-fade-in-up">
            <div className={MESSAGE_ROW_BASE}>
               <div className="flex items-center justify-center">
                  <div className={AVATAR_WRAPPER}>
                    <div className="w-full h-full bg-neutral-900 border-[6px] md:border-[8px] border-neutral-800 rounded-none flex items-center justify-center shadow-lg animate-pulse" />
                  </div>
               </div>
               <div className="flex-1 p-8 md:p-14 bg-neutral-900/50 border-[6px] md:border-[8px] border-neutral-800 rounded-none flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xl md:text-3xl font-black uppercase tracking-[0.2em] text-neutral-300 italic">{loadingText}</span>
                    <span className="text-xs md:text-xl font-mono font-black text-neutral-600">{Math.round(loadingProgress)}% SYNC</span>
                  </div>
                  <div className="h-4 md:h-10 w-full bg-neutral-950 border-[3px] md:border-[5px] border-neutral-800 rounded-none overflow-hidden p-1">
                    <div className="h-full bg-gradient-to-r from-card-pink via-card-lime to-card-orange transition-all duration-700 ease-out" style={{ width: `${loadingProgress}%` }} />
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 md:p-14 bg-gradient-to-t from-modern-black via-modern-black/95 to-transparent z-10">
        <form onSubmit={handleManualSubmit} className="max-w-[80rem] mx-auto relative group">
          <input 
            ref={inputRef} 
            placeholder="FEED DILEMMA_DATA..." 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            disabled={isLoading} 
            className="w-full bg-neutral-900 border-[6px] md:border-[10px] border-neutral-800 rounded-none p-6 md:p-12 pr-24 md:pr-48 text-xl md:text-3xl lg:text-4xl font-display font-black text-modern-white uppercase tracking-tight italic focus:outline-none focus:border-neutral-600 transition-all shadow-2xl" 
          />
          <button 
            type="submit" 
            disabled={!query.trim() || isLoading} 
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-14 h-14 md:w-24 md:h-24 bg-modern-white text-modern-black rounded-none border-[4px] md:border-[8px] border-black hover:bg-card-lime hover:-translate-y-1 active:translate-y-1 transition-all flex items-center justify-center disabled:opacity-5 disabled:grayscale"
          >
            <Send size={24} md:size={48} strokeWidth={4} />
          </button>
        </form>
      </div>

      <style>{`
          @keyframes undulate { 0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; } 50% { border-radius: 40% 60% 70% 30% / 40% 70% 30% 60%; } }
          .animate-undulate { animation: undulate 6s ease-in-out infinite; }
          @keyframes verdict-crawl { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 100; } }
          .animate-verdict-crawl { animation: verdict-crawl 10s linear infinite; stroke-dasharray: 20; }
          .custom-scrollbar::-webkit-scrollbar { width: 10px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 0; border: 2px solid #000; }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #262626; }
      `}</style>
    </div>
  );
}