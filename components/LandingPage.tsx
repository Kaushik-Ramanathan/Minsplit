import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, Brain, Heart, Zap, Search, ChevronRight, Layers, Activity, Shield, Terminal, Command, Cpu, Globe, Target, Fingerprint, Crosshair, Box, GitCommit, Binary, AlertCircle, ArrowRight, Sparkles, Clock, Radio, ZapOff, Code2, Database, Scan, Split, RefreshCcw, Lock } from 'lucide-react';
import { NeoCard, NeoBadge } from './NeobrutalistComponents';
import { ScrollReveal } from './ScrollReveal';
import { APP_NAME } from '../constants';

interface LandingPageProps {
  onStart: (query: string) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onOpenHistory: () => void;
}

const LogicVoiceVisual = () => (
  <div className="w-full h-40 relative overflow-hidden flex items-center justify-start border-b-2 border-black/5 bg-black/[0.02] rounded-xl">
    <div className="absolute inset-0 opacity-[0.03] pointer-events-none grid grid-cols-12 gap-px">
      {[...Array(48)].map((_, i) => (
        <div key={i} className="border-r border-b border-black h-8 w-full" />
      ))}
    </div>
    <div className="flex gap-1.5 h-16 items-center px-4 relative z-10">
      {[...Array(14)].map((_, i) => (
        <div 
          key={i} 
          className="w-2 bg-black rounded-full animate-logic-kernel-data" 
          style={{ 
            height: '100%',
            animationDelay: `${i * 0.08}s`,
            animationDuration: `${0.6 + Math.random() * 0.4}s`
          }} 
        />
      ))}
    </div>
    <div className="absolute top-4 right-4 flex flex-col gap-0.5 font-mono text-[9px] font-black opacity-30 select-none">
      <div className="animate-matrix-icon-glitch">01101</div>
      <div className="animate-matrix-icon-glitch delay-75">10010</div>
      <div className="animate-matrix-icon-glitch delay-150">11100</div>
    </div>
    <div className="absolute inset-y-0 left-0 w-1.5 bg-black shadow-[0_0_15px_rgba(0,0,0,0.3)] blur-[0.5px] animate-logic-scan-line"></div>
  </div>
);

const EmotionVoiceVisual = () => (
  <div className="w-full h-40 relative flex items-center justify-start overflow-hidden bg-black/[0.01] rounded-xl">
    <div className="absolute inset-0 opacity-15 blur-3xl animate-emotion-aura-slow bg-gradient-to-br from-transparent via-black/30 to-transparent" />
    <div className="absolute inset-0 opacity-40 pointer-events-none">
       <svg className="w-full h-full" viewBox="0 0 400 160" preserveAspectRatio="none">
         <path d="M0 80 C 100 0, 150 160, 200 80 S 300 0, 400 80" fill="none" stroke="black" strokeWidth="4" className="animate-emotion-wave-elegant" />
         <path d="M0 100 C 80 40, 180 180, 240 100 S 320 20, 400 100" fill="none" stroke="black" strokeWidth="2" className="animate-emotion-wave-elegant-delayed opacity-30" />
       </svg>
    </div>
    {[...Array(6)].map((_, i) => (
      <div 
        key={i}
        className="absolute bg-black/5 rounded-full blur-[2px] animate-float-particle-aesthetic"
        style={{
          width: `${Math.random() * 24 + 10}px`,
          height: `${Math.random() * 24 + 10}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${i * 1.2}s`,
          animationDuration: `${5 + Math.random() * 5}s`
        }}
      />
    ))}
    <div className="w-28 h-28 bg-black/10 rounded-full animate-emotion-blob-ultra relative z-10 flex items-center justify-center backdrop-blur-[3px] shadow-inner">
      <div className="absolute inset-0 border-[3px] border-black/5 rounded-full animate-ping-soft"></div>
      <Heart size={44} className="text-black/40 fill-black/5 animate-heart-subtle-pulse" strokeWidth={1.2} />
    </div>
    <div className="absolute left-4 w-36 h-36 border-[1px] border-black/5 rounded-full animate-spin-slow opacity-50"></div>
  </div>
);

const MatrixVoiceVisual = () => (
  <div className="w-full h-40 relative flex items-center justify-start overflow-hidden bg-black/[0.04] rounded-xl border-2 border-black/10">
    <div className="absolute inset-0 flex">
      <div className="w-1/2 h-full relative bg-modern-black/[0.02] border-r border-black animate-matrix-hemisphere-shiver overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)', backgroundSize: '12px 12px' }} />
        <Terminal className="absolute top-2 left-2 text-black/10" size={12} />
      </div>
      <div className="w-1/2 h-full relative bg-white/[0.02] animate-matrix-hemisphere-shiver-reverse overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-gradient-to-l from-black/5 to-transparent blur-md" />
        <Heart className="absolute bottom-2 right-2 text-black/10" size={12} />
      </div>
    </div>
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-black z-20 shadow-[0_0_15px_rgba(0,0,0,0.4)] animate-matrix-fracture-jitter">
      <div className="absolute inset-x-[-8px] h-8 bg-black/80 blur-[2px] animate-matrix-fracture-spark" style={{ top: '30%' }} />
      <div className="absolute inset-x-[-12px] h-4 bg-black/90 blur-[1px] animate-matrix-fracture-spark" style={{ top: '70%', animationDelay: '-1s' }} />
    </div>
    {[...Array(12)].map((_, i) => (
      <div 
        key={i}
        className="absolute w-1 h-1 bg-black/40 rounded-full animate-matrix-fragment-clash"
        style={{
          left: i < 6 ? '10%' : '90%',
          top: `${15 + (i % 6) * 15}%`,
          animationDelay: `${i * 0.15}s`,
          animationDuration: `${1.5 + Math.random() * 1}s`
        }}
      />
    ))}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-black bg-white flex items-center justify-center rotate-45 animate-matrix-core-pulse shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <Binary className="text-black -rotate-45" size={24} strokeWidth={2.5} />
      </div>
    </div>
    <div className="absolute inset-0 pointer-events-none z-10">
      <div className="absolute top-0 left-0 w-full h-full animate-matrix-dust-flicker opacity-20" 
           style={{ backgroundImage: 'radial-gradient(black 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }} />
    </div>
  </div>
);

const SynthesisVoiceVisual = () => (
  <div className="w-full h-40 relative flex items-center justify-start overflow-hidden rounded-xl bg-black/[0.03]">
    <div className="relative ml-16">
      {[...Array(4)].map((_, i) => (
        <div 
          key={i} 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[2.5px] border-black/15 rounded-full animate-synthesis-converge"
          style={{ 
            width: `${(i + 1) * 50}px`, 
            height: `${(i + 1) * 50}px`,
            animationDelay: `${i * -0.6}s`
          }}
        ></div>
      ))}
      <div className="relative z-10 p-5 bg-modern-black border-[4px] border-black rounded-full animate-synthesis-heart-pop shadow-[0_0_40px_rgba(0,0,0,0.3)]">
        <Sparkles size={38} className="text-modern-white animate-pulse" />
      </div>
      {[...Array(8)].map((_, i) => (
        <div 
          key={i}
          className="absolute w-2 h-2 bg-black/70 rounded-xs animate-synthesis-stream"
          style={{
            animationDelay: `${i * 0.2}s`,
            left: '50%',
            top: '50%',
            transform: `rotate(${i * 45}deg) translateX(100px)`
          }}
        />
      ))}
    </div>
    <div className="ml-auto pr-12 font-display font-black text-3xl tracking-tighter uppercase opacity-10 select-none hidden lg:block">
      SYNTH_LOCK
    </div>
  </div>
);

const TacticalModule = ({ label, id, value, status, color, delay }: { label: string, id: string, value: string, status: string, color: string, delay: number }) => (
  <div 
    className="relative p-10 bg-neutral-900 border-4 border-black group overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
    style={{ transitionDelay: `${delay}ms` }}
  >
    <div className="absolute top-0 right-0 p-3 flex flex-col items-end gap-1 opacity-20">
      <div className="w-8 h-1 bg-white" />
      <div className="w-4 h-1 bg-white" />
    </div>
    
    <div className="relative z-10 space-y-6">
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono text-neutral-500 font-black tracking-widest uppercase mb-1">MODULE_{id}</span>
          <span className="text-sm font-black text-modern-white uppercase tracking-wider">{label}</span>
        </div>
        <div className={`w-4 h-4 rounded-full ${color} animate-pulse shadow-[0_0_12px_currentColor]`}></div>
      </div>
      
      <div className="text-6xl font-display font-black tracking-tighter uppercase text-modern-white group-hover:scale-110 transition-transform origin-left">{value}</div>
      
      <div className="flex flex-col gap-4">
        <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
          <div className={`h-full ${color} w-3/4 animate-[shimmer_3s_infinite]`}></div>
        </div>
        <div className="flex justify-between items-center text-[9px] font-mono font-bold text-neutral-600">
           <span>{status} // SYSTEM_STABLE</span>
           <span>0x{Math.floor(Math.random() * 9999).toString(16).toUpperCase()}</span>
        </div>
      </div>
    </div>
    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent h-1/2 pointer-events-none animate-scanline"></div>
  </div>
);

const FractureCoreVisual = () => (
  <div className="w-full aspect-square relative flex items-center justify-center bg-modern-black border-[12px] border-black shadow-[25px_25px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
    <div className="relative w-72 h-72 animate-spin-core">
       {[...Array(6)].map((_, i) => (
         <div 
           key={i}
           className="absolute inset-0 border-2 border-white opacity-20"
           style={{ transform: `rotateX(${i * 60}deg) rotateY(${i * 60}deg)` }}
         />
       ))}
       <div className="absolute inset-16 border-4 border-card-lime bg-white/5 flex items-center justify-center animate-cube-shiver">
          <Zap size={64} className="text-modern-white animate-pulse" strokeWidth={2.5} />
       </div>
    </div>
    <div className="absolute top-8 left-8 p-4 border-l-4 border-t-4 border-white/20 font-mono text-[10px] text-neutral-500 space-y-1">
      <div>LATENCY: 140MS</div>
      <div>ENTROPY: 0.042</div>
      <div>PHASE: SYNCED</div>
    </div>
    <div className="absolute bottom-8 right-8 text-right p-4 border-r-4 border-b-4 border-card-lime/20 font-mono text-[10px] text-neutral-500 space-y-1">
      <div className="flex items-center justify-end gap-2 text-card-lime">
        <Radio size={12} className="animate-pulse" /> ENGINE ACTIVE
      </div>
      <div>COORD: 51.5074 N, 0.1278 W</div>
      <div>NODE: SECTOR_7G</div>
    </div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-40">
       <Crosshair size={120} strokeWidth={1} className="text-white animate-spin-slow" />
    </div>
  </div>
);

const PhaseNode = ({ step, title, desc, icon: Icon, color, delay, active }: { step: string, title: string, desc: string, icon: any, color: string, delay: number, active?: boolean }) => (
  <div 
    className={`relative group flex flex-col md:flex-row items-center gap-12 md:gap-24 transition-all duration-700 ${active ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}
    style={{ transitionDelay: `${delay}ms` }}
  >
    {/* Visual Marker */}
    <div className="relative shrink-0">
       <div className={`w-32 h-32 md:w-48 md:h-48 rounded-modern border-4 border-black ${color} flex items-center justify-center shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] group-hover:-translate-y-2 group-hover:-translate-x-2 transition-all duration-300 relative overflow-hidden`}>
          <Icon size={48} className="text-modern-black z-10" strokeWidth={2.5} />
          {/* Internal Shimmer */}
          <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
       </div>
       {/* Connector Spine Dot */}
       <div className={`absolute top-1/2 left-full md:left-auto md:top-full md:left-1/2 -translate-y-1/2 md:-translate-y-0 md:-translate-x-1/2 w-4 h-4 rounded-full border-2 border-white ${color} z-20`}></div>
    </div>

    {/* Content Area */}
    <div className="flex-1 space-y-4 text-center md:text-left">
       <div className="flex items-center justify-center md:justify-start gap-4">
          <span className="font-mono text-sm text-neutral-500 tracking-[0.4em] font-black uppercase">{step} // PHASE_NODE</span>
          <div className={`h-px w-24 bg-neutral-800 hidden lg:block`} />
       </div>
       <h3 className="text-5xl md:text-7xl font-display font-bold tracking-tighter uppercase leading-none">{title}</h3>
       <p className="text-2xl md:text-3xl text-neutral-500 max-w-xl font-medium leading-tight">
          {desc}
       </p>
    </div>

    {/* Background Large Number */}
    <div className="absolute -left-12 -top-12 text-[12rem] font-black text-white/[0.02] select-none pointer-events-none hidden lg:block uppercase italic">
      {step}
    </div>
  </div>
);

const VoiceCard = ({ index, title, description, color, glowColor, visual: Visual, delay }: { index: string, title: string, description: string, color: string, glowColor: string, visual: any, delay: number }) => (
  <ScrollReveal animation="fade-up" delay={delay}>
    <div 
      className={`group relative h-[450px] md:h-[550px] p-12 rounded-[2rem] border-4 border-black ${color} text-modern-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[18px_18px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 hover:-translate-x-2 transition-all duration-500 flex flex-col overflow-hidden`}
    >
      <div className={`absolute -inset-2 opacity-0 group-hover:opacity-40 blur-2xl transition-opacity duration-500 ${glowColor} animate-pulse-glow pointer-events-none`}></div>
      <div className="mb-8 relative z-10">
        <Visual />
      </div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-black uppercase tracking-[0.4em] opacity-40">{index}.</span>
          <div className="w-12 h-12 rounded-full border-2 border-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 transition-transform">
            <ArrowRight size={24} />
          </div>
        </div>
        <h3 className="text-5xl md:text-6xl font-display font-extrabold leading-[0.9] tracking-tighter mb-8 uppercase">
          {title.split(' ').map((word, i) => (
            <span key={i} className="block">{word}</span>
          ))}
        </h3>
        <div className="h-[2px] w-full bg-black/10 mb-8" />
        <p className="text-lg md:text-xl font-bold leading-snug tracking-tight opacity-70 group-hover:opacity-100 transition-opacity max-w-[90%]">
          {description}
        </p>
      </div>
      <div className="absolute bottom-0 right-0 p-8 pointer-events-none opacity-[0.05] group-hover:opacity-[0.15] transition-opacity">
        <span className="text-[12rem] font-black leading-none">{index}</span>
      </div>
    </div>
  </ScrollReveal>
);

const AnimatedTextHorizontal = ({ text, colorClass, baseClass }: { text: string, colorClass: string, baseClass: string }) => {
  return (
    <div className="group cursor-default overflow-hidden">
      <span className={`${baseClass} ${colorClass} inline-flex whitespace-pre`}>
        {text.split('').map((char, i) => (
          <span 
            key={i} 
            className="inline-block transition-transform duration-500 cubic-bezier(0.23, 1, 0.32, 1) group-hover:translate-x-12"
            style={{ transitionDelay: `${i * 30}ms` }}
          >
            {char}
          </span>
        ))}
      </span>
    </div>
  );
};

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, isDarkMode, toggleTheme, onOpenHistory }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col bg-modern-black text-modern-white p-6 md:p-12 relative overflow-x-hidden">
      
      <div className="fixed top-0 left-0 w-full h-1.5 bg-neutral-900 z-[100]">
        <div 
          className="h-full bg-card-lime shadow-[0_0_15px_rgba(204,243,129,0.5)] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      <nav className="flex justify-between items-center mb-16 sticky top-0 z-50 bg-modern-black/80 backdrop-blur-md py-4">
        <div className="text-3xl font-black tracking-tighter flex items-center gap-3">
          <Zap size={28} fill="currentColor" className="text-modern-white" />
          {APP_NAME.toLowerCase()}.
        </div>
        
        <div className="hidden lg:flex items-center gap-12 font-bold text-[12px] uppercase tracking-[0.3em] text-neutral-500">
          <a href="#protocol" className="hover:text-modern-white transition-colors">Protocol</a>
          <a href="#specs" className="hover:text-modern-white transition-colors">Engine_Specs</a>
          <a href="#voices" className="hover:text-modern-white transition-colors">Voices</a>
          <button onClick={onOpenHistory} className="hover:text-modern-white transition-colors flex items-center gap-2">
            History
          </button>
        </div>

        <div className="flex items-center gap-6">
          {/* Version and menu removed as requested */}
        </div>
      </nav>

      {/* HEADER SECTION - SHIFTED UPWARDS */}
      <header className="mb-64 mt-0 md:-mt-8 max-w-[120rem] relative">
        <div 
          className="absolute -top-40 -right-20 w-[60rem] h-[60rem] bg-white/[0.02] rounded-full blur-3xl pointer-events-none transition-transform duration-1000 ease-out"
          style={{ transform: `translateY(${scrollProgress * 2}px)` }}
        />
        
        <ScrollReveal animation="fade-up">
          <div className="inline-flex items-center gap-4 mb-8 px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <div className="w-3 h-3 rounded-full bg-card-lime animate-pulse shadow-[0_0_15px_rgba(204,243,129,0.7)]"></div>
            <span className="text-[12px] font-black uppercase tracking-[0.3em] text-neutral-300">MinSplit Systems Active</span>
          </div>
        </ScrollReveal>
        
        <ScrollReveal animation="scale-up" delay={50}>
          <div className="relative flex flex-col select-none">
            <div className="relative z-0">
               <span className="text-[12rem] md:text-[20rem] lg:text-[24rem] uppercase font-black tracking-[-0.05em] leading-none text-transparent [-webkit-text-stroke:2px_white] opacity-10">
                Void
              </span>
            </div>
            
            <div className="relative z-10 -mt-24 md:-mt-48 lg:-mt-64 flex flex-col">
              <div className="relative transition-all duration-500 ease-out transform hover:-translate-y-24 cursor-default w-fit">
                <span className="font-sans font-light italic tracking-tight text-neutral-500 text-[5rem] md:text-[10rem] lg:text-[13rem] lowercase leading-none block">
                  the maybe.
                </span>
              </div>
              
              <div className="relative -mt-4 md:-mt-10 lg:-mt-14">
                <AnimatedTextHorizontal 
                  text="Synthesis" 
                  colorClass="text-modern-white" 
                  baseClass="text-[6rem] md:text-[13rem] lg:text-[18rem] uppercase font-black leading-[0.85] tracking-[-0.06em]"
                />
              </div>

              <div className="relative -mt-4 md:-mt-8 lg:-mt-12">
                <AnimatedTextHorizontal 
                  text="_Locked." 
                  colorClass="text-card-lime" 
                  baseClass="text-[6rem] md:text-[13rem] lg:text-[18rem] uppercase font-black leading-[0.8] tracking-[-0.06em]"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
        
        <ScrollReveal animation="fade-up" delay={150}>
          <div className="max-w-5xl">
            <p className="text-3xl md:text-5xl text-neutral-400 font-medium leading-[1.1] tracking-tight mt-12 md:mt-16">
              Where cold logic meets raw human intuition. We don't just solve problems; <span className="text-modern-white">we synthesize paths.</span>
            </p>
          </div>
        </ScrollReveal>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-64 px-2 border-t border-neutral-900 pt-24">
        {[
          { num: '01', title: 'Concept', desc: 'Born from the friction between data and desire. We refuse the binary.' },
          { num: '02', title: 'Method', desc: 'Fractured personas simulating internal conflict to find external peace.' },
          { num: '03', title: 'Impact', desc: 'Absolute clarity for career pivots, venture launches, and personal forks.' },
          { num: '04', title: 'Stack', desc: 'Powered by Gemini 3 Pro with sub-second neural synthesis latency.' }
        ].map((item, i) => (
          <ScrollReveal key={i} delay={i * 50} animation="fade-up">
            <div className="group cursor-default">
              <div className="text-[12px] font-black uppercase tracking-[0.5em] text-neutral-700 mb-8 group-hover:text-modern-white transition-colors">{item.num} / {item.title}</div>
              <p className="text-neutral-500 text-xl leading-relaxed mb-8 group-hover:text-neutral-300 transition-colors">
                {item.desc}
              </p>
              <div className="w-12 h-1.5 bg-neutral-900 group-hover:w-full group-hover:bg-modern-white transition-all duration-700"></div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* NEURAL FRACTURE & SYNTHESIS - REDESIGNED PROTOCOL FLOW */}
      <section id="protocol" className="mb-72 relative">
        <ScrollReveal animation="fade-up">
          <div className="mb-48 max-w-4xl">
            <NeoBadge color="bg-white/5 text-card-lime mb-8 uppercase tracking-[0.5em] font-black px-8 py-2">The_Protocol_v4.2</NeoBadge>
            <h2 className="text-8xl md:text-[14rem] font-display font-bold tracking-tighter leading-[0.75]">
              Neural Fracture <br/> <span className="text-neutral-800 [-webkit-text-stroke:2px_white]">& Synthesis.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative max-w-7xl mx-auto pl-12 md:pl-0">
          {/* Vertical Spine (Desktop only) */}
          <div className="absolute left-16 top-0 bottom-0 w-2 bg-neutral-900 hidden md:block z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-card-pink via-card-lime to-card-orange opacity-40 animate-pulse"></div>
          </div>

          <div className="flex flex-col gap-40 relative z-10">
            <ScrollReveal animation="slide-in" delay={300}>
               <PhaseNode 
                step="01" 
                title="Dilemma Ingest" 
                desc="Parsing input context for core atomic dilemma nodes. Stripping data of initial bias and noise." 
                icon={Fingerprint} 
                color="bg-card-pink" 
                delay={100}
                active
              />
            </ScrollReveal>

            <ScrollReveal animation="slide-in" delay={900}>
              <PhaseNode 
                step="02" 
                title="Duality Fracture" 
                desc="Instant bisection of query into cold logic and raw intuition modules. Force-splitting the binary." 
                icon={Binary} 
                color="bg-card-lime" 
                delay={100}
                active
              />
            </ScrollReveal>

            <ScrollReveal animation="slide-in" delay={1500}>
              <PhaseNode 
                step="03" 
                title="Recursive Debate" 
                desc="Persona battleground. Recursive rebuttals designed to expose fracture points in each path." 
                icon={RefreshCcw} 
                color="bg-card-orange" 
                delay={100}
                active
              />
            </ScrollReveal>

            <ScrollReveal animation="slide-in" delay={2100}>
              <PhaseNode 
                step="04" 
                title="Synthesis Lock" 
                desc="Unification into a final, locked verdict. Re-merging fragmented neural paths into absolute clarity." 
                icon={Lock} 
                color="bg-modern-white" 
                delay={100}
                active
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SYNTHESIS ENGINE - REDESIGNED FOR HIGH AESTHETICS */}
      <section id="specs" className="mb-72">
        <ScrollReveal animation="fade-up">
           <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
              <div className="max-w-2xl">
                 <NeoBadge color="bg-white/5 text-card-lime mb-8 uppercase tracking-[0.5em] font-black px-8 py-2">Neural_Architecture</NeoBadge>
                 <h2 className="text-8xl md:text-[12rem] font-display font-bold tracking-tighter leading-[0.75]">
                   Synthesis <span className="text-neutral-800 [-webkit-text-stroke:2px_white]">Engine_v4.</span>
                 </h2>
              </div>
              <div className="font-mono text-sm text-neutral-500 flex flex-col items-end gap-2">
                 <div className="flex items-center gap-2 text-modern-white">
                    <Activity size={16} className="text-card-lime" /> CPU_LOAD: 12.4%
                 </div>
                 <div>UPTIME: 342:12:05</div>
              </div>
           </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-12">
            <ScrollReveal animation="slide-in">
              <div className="space-y-6">
                <p className="text-3xl text-neutral-400 leading-tight tracking-tight">
                  Our custom inference stack is optimized for multi-persona recursive reasoning and neural debate logic.
                </p>
                <div className="h-[2px] w-32 bg-card-lime" />
              </div>
            </ScrollReveal>

            <div className="flex flex-col gap-8">
              <TacticalModule id="01" label="Latent Speed" value="140MS" status="NOMINAL" color="bg-card-pink" delay={400} />
              <TacticalModule id="02" label="Logical Depth" value="99.4%" status="LOCKED" color="bg-card-lime" delay={700} />
              <TacticalModule id="03" label="Persona Resonance" value="0.92" status="SYNCED" color="bg-card-orange" delay={1000} />
            </div>
          </div>

          <div className="lg:col-span-8">
            <ScrollReveal animation="scale-up" delay={400}>
              <div className="relative">
                <div className="absolute -top-32 -right-32 text-[20rem] font-display font-black text-white/5 pointer-events-none tracking-tighter select-none rotate-90">
                  CORE_ENGINE
                </div>
                
                <FractureCoreVisual />

                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { icon: <Database size={24}/>, label: 'Memory', val: '1.2TB' },
                    { icon: <Code2 size={24}/>, label: 'Threads', val: '64x' },
                    { icon: <ZapOff size={24}/>, label: 'Cooling', val: 'LN2' },
                    { icon: <Globe size={24}/>, label: 'Nodes', val: 'GLOBAL' },
                  ].map((item, i) => (
                    <div key={i} className="bg-neutral-900 border-2 border-black p-6 flex flex-col gap-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                       <div className="text-neutral-500 opacity-50">{item.icon}</div>
                       <div>
                          <div className="text-[10px] font-black uppercase text-neutral-600 mb-1">{item.label}</div>
                          <div className="text-2xl font-bold text-modern-white">{item.val}</div>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id="voices" className="mb-72 px-4 md:px-0">
        <div className="mb-32">
          <ScrollReveal animation="fade-up">
            <h2 className="text-8xl md:text-[14rem] font-display font-bold tracking-tighter leading-[0.8] mb-12">
              Meet the <br/> <span className="text-neutral-800 [-webkit-text-stroke:2px_white]">Core Voices.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <p className="text-3xl text-neutral-500 max-w-2xl leading-tight">
              Two distinct neural modules, one mission: absolute synthesis. 
              Our engine fractures your dilemma into its atomic components.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <VoiceCard 
            index="01"
            title="Logic Kernel"
            description="Pure utility. Data-driven binary stripping of all emotional noise. Focused on maximum ROI and risk mitigation."
            color="bg-card-pink"
            glowColor="bg-[#f1b7d5]"
            visual={LogicVoiceVisual}
            delay={0}
          />
          <VoiceCard 
            index="02"
            title="Emotion Flow"
            description="The resonance chamber. Analyzing human impact, vibey alignment, and potential path regret."
            color="bg-card-lime"
            glowColor="bg-[#ccf381]"
            visual={EmotionVoiceVisual}
            delay={100}
          />
          <VoiceCard 
            index="03"
            title="Duality Matrix"
            description="The battleground where personas collide. Recursive rebuttals designed to find the fracture points in your dilemma."
            color="bg-card-orange"
            glowColor="bg-[#ffbc00]"
            visual={MatrixVoiceVisual}
            delay={200}
          />
          <VoiceCard 
            index="04"
            title="Verdict Synthesis"
            description="Final locked state. A unified path forward that honors both the cold facts and the raw human intuition."
            color="bg-modern-white"
            glowColor="bg-white"
            visual={SynthesisVoiceVisual}
            delay={300}
          />
        </div>
      </section>

      <section className="py-80 flex flex-col items-center text-center">
        <ScrollReveal animation="scale-up">
          <h2 className="text-8xl md:text-[16rem] font-display font-bold tracking-tighter leading-[0.7] px-4 mb-24">
            Escape the <br/> <span className="text-neutral-800 [-webkit-text-stroke:2px_white]">uncertainty</span> <br/> loop.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={100} animation="rotate-in">
          <button 
            onClick={() => onStart('')}
            className="group relative bg-modern-white text-modern-black px-24 py-16 rounded-modern text-6xl font-display font-bold hover:scale-[1.05] transition-all flex items-center gap-12 shadow-[0_40px_120px_-30px_rgba(255,255,255,0.4)] active:scale-95"
          >
            Begin Synthesis
            <Zap size={64} fill="currentColor" className="group-hover:scale-125 transition-transform text-modern-black" />
          </button>
        </ScrollReveal>
      </section>

      <footer className="mt-32 border-t-2 border-neutral-900 pt-32 flex flex-col md:flex-row justify-between items-start gap-24 pb-32">
        <ScrollReveal animation="fade-up" className="space-y-16 max-w-xl">
          <div className="text-5xl font-black tracking-tighter flex items-center gap-4">
            <Zap size={48} fill="currentColor" />
            {APP_NAME.toLowerCase()}.
          </div>
          <p className="text-neutral-500 text-3xl font-medium leading-relaxed">
            The world's leading decision artistry agency. Synthesizing neural paths since 2024.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-32">
          <ScrollReveal animation="fade-up" delay={100} className="space-y-12">
            <h5 className="text-[14px] font-black uppercase tracking-[0.6em] text-neutral-600">Protocol</h5>
            <div className="flex flex-col gap-6 text-xl font-bold text-neutral-400">
              <a href="#protocol" className="hover:text-modern-white transition-colors">Dilemma_Ingest</a>
              <a href="#specs" className="hover:text-modern-white transition-colors">Synthesis_Lock</a>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200} className="space-y-12">
            <h5 className="text-[14px] font-black uppercase tracking-[0.6em] text-neutral-600">Secure</h5>
            <div className="flex flex-col gap-6 text-xl font-bold text-neutral-400">
              <a href="mailto:hello@minsplit.agency" className="hover:text-modern-white transition-colors">hello@minsplit.agency</a>
            </div>
          </ScrollReveal>
        </div>
      </footer>

      <style>
        {`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          @keyframes scanline {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(200%); }
          }
          @keyframes spin-core {
            0% { transform: rotate3d(1, 1, 1, 0deg); }
            100% { transform: rotate3d(1, 1, 1, 360deg); }
          }
          @keyframes cube-shiver {
            0%, 100% { transform: translate(0,0); }
            10% { transform: translate(-2px, 2px); }
            20% { transform: translate(2px, -2px); }
          }
          .animate-scanline {
            animation: scanline 4s linear infinite;
          }
          .animate-spin-core {
            animation: spin-core 15s linear infinite;
          }
          .animate-cube-shiver {
            animation: cube-shiver 0.3s linear infinite;
          }
          @keyframes slide-pattern {
            from { background-position: 0 0; }
            to { background-position: 400px 400px; }
          }
          @keyframes pulse-glow {
            0%, 100% { opacity: 0.2; transform: scale(1); filter: blur(20px); }
            50% { opacity: 0.5; transform: scale(1.1); filter: blur(30px); }
          }
          .animate-pulse-glow {
            animation: pulse-glow 3s ease-in-out infinite;
          }
          
          /* Logic Kernel - High Performance Aesthetic */
          @keyframes logic-kernel-data {
            0%, 100% { transform: scaleY(0.4); opacity: 0.5; filter: drop-shadow(0 0 2px rgba(0,0,0,0.1)); }
            50% { transform: scaleY(1); opacity: 1; filter: drop-shadow(0 0 5px rgba(0,0,0,0.2)); }
          }
          .animate-logic-kernel-data {
            animation: logic-kernel-data ease-in-out infinite;
          }
          @keyframes logic-scan-line {
            0% { left: 0%; opacity: 0; transform: scaleY(0.8); }
            10%, 90% { opacity: 1; transform: scaleY(1); }
            100% { left: 100%; opacity: 0; transform: scaleY(0.8); }
          }
          .animate-logic-scan-line {
            animation: logic-scan-line 2.5s cubic-bezier(0.65, 0, 0.35, 1) infinite;
          }

          /* Emotion Flow - Fluid Organic Aesthetic */
          @keyframes emotion-wave-elegant {
            0% { stroke-dashoffset: 0; transform: skewX(-4deg); }
            50% { transform: skewX(4deg) scaleY(1.05); }
            100% { stroke-dashoffset: -800; transform: skewX(-4deg); }
          }
          .animate-emotion-wave-elegant {
            stroke-dasharray: 400;
            animation: emotion-wave-elegant 12s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
          .animate-emotion-wave-elegant-delayed {
            stroke-dasharray: 400;
            animation: emotion-wave-elegant 18s cubic-bezier(0.4, 0, 0.2, 1) infinite reverse;
          }
          @keyframes emotion-blob-ultra {
            0%, 100% { border-radius: 63% 37% 54% 46% / 55% 48% 52% 45%; transform: scale(1) translate(0, 0); }
            33% { border-radius: 42% 58% 65% 35% / 45% 65% 35% 55%; transform: scale(1.05) translate(4px, -4px); }
            66% { border-radius: 54% 46% 38% 62% / 49% 70% 30% 51%; transform: scale(0.95) translate(-4px, 4px); }
          }
          .animate-emotion-blob-ultra {
            animation: emotion-blob-ultra 10s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
          }
          @keyframes heart-subtle-pulse {
            0%, 100% { transform: scale(1); opacity: 0.5; }
            50% { transform: scale(1.15); opacity: 0.8; filter: drop-shadow(0 0 20px rgba(0,0,0,0.1)); }
          }
          .animate-heart-subtle-pulse {
            animation: heart-subtle-pulse 3.5s ease-in-out infinite;
          }
          @keyframes emotion-aura-slow {
            0%, 100% { transform: scale(1) translate(0, 0) rotate(0deg); opacity: 0.1; }
            50% { transform: scale(1.4) translate(30px, -30px) rotate(180deg); opacity: 0.3; }
          }
          .animate-emotion-aura-slow {
            animation: emotion-aura-slow 20s ease-in-out infinite;
          }

          /* Duality Matrix - Re-imagined Clash Aesthetic */
          @keyframes matrix-hemisphere-shiver {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-1px); }
            40% { transform: translateX(1px); }
            60% { transform: translateX(-0.5px); }
            80% { transform: translateX(0.5px); }
          }
          .animate-matrix-hemisphere-shiver {
            animation: matrix-hemisphere-shiver 0.2s linear infinite;
          }
          .animate-matrix-hemisphere-shiver-reverse {
            animation: matrix-hemisphere-shiver 0.2s linear infinite reverse;
          }
          @keyframes matrix-fracture-jitter {
            0%, 100% { transform: translateX(-50%) skewX(0); }
            20% { transform: translateX(-50%) skewX(2deg); }
            50% { transform: translateX(-50%) skewX(-2deg); }
          }
          .animate-matrix-fracture-jitter {
            animation: matrix-fracture-jitter 0.5s ease-in-out infinite;
          }
          @keyframes matrix-fracture-spark {
            0% { transform: scaleY(0); opacity: 0; }
            50% { transform: scaleY(1.5); opacity: 1; }
            100% { transform: scaleY(0); opacity: 0; }
          }
          .animate-matrix-fracture-spark {
            animation: matrix-fracture-spark 0.3s ease-out infinite;
          }
          @keyframes matrix-fragment-clash {
            0% { transform: translateX(0) scale(1); opacity: 0; }
            20% { opacity: 1; }
            50% { transform: translateX(var(--clash-dist)) scale(1.5); opacity: 0.8; }
            100% { transform: translateX(var(--clash-dist-end)) scale(0); opacity: 0; }
          }
          .animate-matrix-fragment-clash {
            --clash-dist: 180px;
            --clash-dist-end: 200px;
            animation: matrix-fragment-clash cubic-bezier(0.19, 1, 0.22, 1) infinite;
          }
          @keyframes matrix-core-pulse {
            0%, 100% { transform: translate(-50%, -50%) rotate(45deg) scale(1); box-shadow: 8px 8px 0px 0px rgba(0,0,0,1); }
            50% { transform: translate(-50%, -50%) rotate(45deg) scale(1.1); box-shadow: 12px 12px 0px 0px rgba(0,0,0,1); }
          }
          .animate-matrix-core-pulse {
            animation: matrix-core-pulse 2s ease-in-out infinite;
          }
          @keyframes matrix-dust-flicker {
            0%, 100% { opacity: 0.1; }
            50% { opacity: 0.3; transform: scale(1.05); }
          }
          .animate-matrix-dust-flicker {
            animation: matrix-dust-flicker 4s ease-in-out infinite;
          }
          @keyframes matrix-icon-glitch {
            0%, 94%, 100% { transform: scale(1) skewX(0); opacity: 0.8; filter: none; }
            95% { transform: scale(1.1) skewX(15deg); opacity: 1; filter: drop-shadow(2px 0 red) drop-shadow(-2px 0 cyan); }
            97% { transform: scale(0.9) skewX(-15deg); opacity: 0.5; filter: drop-shadow(-2px 0 red) drop-shadow(2px 0 cyan); }
          }
          .animate-matrix-icon-glitch {
            animation: matrix-icon-glitch 4s ease-out infinite;
          }

          /* Verdict Synthesis - Cool Convergence Aesthetic */
          @keyframes synthesis-converge {
            0% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; border-width: 0.5px; }
            40% { opacity: 0.4; border-width: 3px; }
            100% { transform: translate(-50%, -50%) scale(0.3); opacity: 0; border-width: 0.5px; }
          }
          .animate-synthesis-converge {
            animation: synthesis-converge 3.5s cubic-bezier(0.645, 0.045, 0.355, 1) infinite;
          }
          @keyframes synthesis-heart-pop {
            0%, 100% { transform: scale(1); box-shadow: 0 0 25px rgba(0,0,0,0.2); }
            50% { transform: scale(1.12); box-shadow: 0 0 50px rgba(0,0,0,0.4); }
          }
          .animate-synthesis-heart-pop {
            animation: synthesis-heart-pop 2.5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
          }
          @keyframes synthesis-stream {
            0% { transform: rotate(var(--rot)) translateX(120px) scale(1.2); opacity: 0; }
            20% { opacity: 1; }
            100% { transform: rotate(var(--rot)) translateX(0px) scale(0.2); opacity: 0; }
          }
          .animate-synthesis-stream {
            animation: synthesis-stream 1.8s cubic-bezier(0.7, 0, 0.3, 1) infinite;
          }

          /* Global Utilitiy Animations */
          @keyframes float-particle-aesthetic {
            0% { transform: translateY(0) translateX(0) scale(0.5); opacity: 0; }
            25% { opacity: 0.5; }
            50% { transform: translateY(-60px) translateX(25px) scale(1.3); }
            75% { opacity: 0.3; }
            100% { transform: translateY(-120px) translateX(-20px) scale(0.5); opacity: 0; }
          }
          .animate-float-particle-aesthetic {
            animation: float-particle-aesthetic linear infinite;
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 25s linear infinite;
          }
          @keyframes ping-soft {
            0% { transform: scale(1); opacity: 0.3; }
            100% { transform: scale(1.8); opacity: 0; }
          }
          .animate-ping-soft {
            animation: ping-soft 4s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
          }
        `}
      </style>
    </div>
  );
};