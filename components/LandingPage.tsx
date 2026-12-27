
import React, { useState, useEffect } from 'react';
import { Heart, Zap, Fingerprint, Binary, ArrowRight, Sparkles, Lock } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { APP_NAME } from '../constants';

interface LandingPageProps {
  onStart: (query: string) => void;
  onOpenHistory: () => void;
}

const NeuralFieldBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100px_100px] animate-neural-grid-move" />
    <div className="absolute inset-0">
      {[...Array(6)].map((_, i) => (
        <div 
          key={i} 
          className="absolute font-mono text-[9px] text-white/10 select-none animate-float-data whitespace-nowrap"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 2}s`,
            animationDuration: `${15 + Math.random() * 10}s`
          }}
        >
          [0x{Math.random().toString(16).slice(2, 6).toUpperCase()}_FRACTURE]
        </div>
      ))}
    </div>
    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/5 to-transparent animate-neural-scanline" />
    <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-card-lime rounded-full animate-ping opacity-20" />
    <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-card-pink rounded-full animate-ping opacity-20 delay-1000" />
  </div>
);

const WordPopHeader = () => {
  const [isHovered, setIsHovered] = useState(false);
  const popWords = ['BIAS', 'NOISE', 'TRUTH', 'ATOM', 'NULL', 'RISK', 'VOID', 'LOCKED'];

  return (
    <div 
      className="relative cursor-pointer group/wordpop w-max mb-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="font-sans font-light italic tracking-tight text-neutral-700 text-[min(15vw,11rem)] lowercase leading-none block transition-all duration-700 group-hover/wordpop:text-white group-hover/wordpop:-translate-y-4 group-hover/wordpop:scale-[1.02] relative z-10">
        the maybe.
      </span>
      {isHovered && popWords.map((word, i) => (
        <span
          key={i}
          className="absolute font-mono text-[10px] md:text-xs font-black text-card-lime bg-black px-2 py-0.5 border border-card-lime animate-word-pop pointer-events-none z-0 whitespace-nowrap"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${Math.random() * 90}%`,
            animationDelay: `${i * 80}ms`
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
};

const LetterSlideText = ({ text, colorClass, baseClass, triggerClass, slideDistance = 'translate-x-12' }: { text: string, colorClass: string, baseClass: string, triggerClass: string, slideDistance?: string }) => {
  return (
    <div className="overflow-visible py-1 md:py-2 w-max relative">
      <span className={`${baseClass} ${colorClass} inline-flex whitespace-pre`}>
        {text.split('').map((char, i) => (
          <span 
            key={i} 
            className={`inline-block transition-all duration-1000 cubic-bezier(0.19, 1, 0.22, 1) ${triggerClass}:${slideDistance} ${triggerClass}:text-card-lime`}
            style={{ transitionDelay: `${i * 20}ms` }}
          >
            {char}
          </span>
        ))}
      </span>
    </div>
  );
};

const VoiceCard = ({ id, index, title, description, color, visual: Visual, delay }: { id: string, index: string, title: string, description: string, color: string, visual: any, delay: number }) => (
  <ScrollReveal animation="fade-up" delay={delay} className="h-full">
    <div 
      id={id}
      className={`group relative h-full min-h-[500px] p-8 md:p-12 rounded-none border-[3px] border-black ${color} text-modern-black hover:translate-x-4 transition-all duration-700 cubic-bezier(0.19, 1, 0.22, 1) flex flex-col items-stretch shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-[15px_15px_0px_0px_rgba(0,0,0,1)]`}
    >
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,black_1px,transparent_1px),linear-gradient(black_1px,transparent_1px)] bg-[length:40px_40px]" />
      </div>
      <div className="mb-14 relative z-10 group-hover:-translate-x-6 transition-transform duration-700">
        <Visual />
      </div>
      <div className="relative z-10 flex flex-col flex-1 group-hover:translate-x-6 transition-transform duration-700">
        <div className="flex items-center justify-between mb-8 group-hover:-translate-x-4 transition-transform duration-500 delay-75">
          <div className="flex flex-col gap-0.5">
             <span className="text-[10px] font-black uppercase tracking-[0.6em] opacity-40 italic">{index}. PERSONA_NODE</span>
             <span className="text-[8px] font-mono font-bold opacity-30">REF: ARCH_00{index}_SX</span>
          </div>
          <ArrowRight size={28} className="opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0" />
        </div>
        <h3 className="text-[min(7vw,3.5rem)] md:text-[min(3.5vw,3.5rem)] font-display font-black leading-[1] tracking-tighter mb-8 uppercase group-hover:-translate-x-1 transition-transform duration-700">
          {title}
        </h3>
        <div className="h-[4px] w-full bg-black/5 mb-8 group-hover:w-1/3 transition-all duration-1000" />
        <p className="text-lg md:text-2xl font-bold leading-[1.2] tracking-tighter opacity-60 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-700 text-balance italic">
          {description}
        </p>
      </div>
      <div className="absolute bottom-6 left-10 md:left-14 flex items-center gap-6 opacity-20 font-mono text-[9px] font-black group-hover:opacity-40 transition-opacity">
         <span>LATENT: 0.94</span>
         <span>ROI_INDEX: NOMINAL</span>
         <span>SYNC_ID: {Math.random().toString(16).slice(2, 6).toUpperCase()}</span>
      </div>
    </div>
  </ScrollReveal>
);

const LogicVoiceVisual = () => (
  <div className="w-full h-32 md:h-44 relative overflow-hidden flex items-center justify-start border-b-2 border-black/10 bg-black/[0.03] rounded-sm shrink-0 group-hover:scale-[0.98] transition-transform duration-700">
    <div className="absolute inset-0 opacity-[0.05] pointer-events-none grid grid-cols-12 gap-px">
      {[...Array(60)].map((_, i) => (
        <div key={i} className="border-r border-b border-black h-8 w-full" />
      ))}
    </div>
    <div className="flex gap-2 h-16 items-center px-6 relative z-10">
      {[...Array(16)].map((_, i) => (
        <div 
          key={i} 
          className="w-2.5 bg-black rounded-none animate-logic-kernel-data shadow-[2px_2px_0px_rgba(0,0,0,0.1)]" 
          style={{ 
            height: '100%',
            animationDelay: `${i * 0.05}s`,
            animationDuration: `${0.8 + Math.random() * 0.4}s`
          }} 
        />
      ))}
    </div>
  </div>
);

const EmotionVoiceVisual = () => (
  <div className="w-full h-32 md:h-44 relative flex items-center justify-center overflow-hidden bg-black/[0.02] rounded-sm shrink-0 group-hover:scale-[1.05] transition-transform duration-700">
    <div className="absolute inset-0 opacity-20 blur-3xl animate-emotion-aura-slow bg-gradient-to-br from-transparent via-black/40 to-transparent" />
    <div className="relative z-10 w-24 h-24 md:w-32 md:h-32 bg-black/5 rounded-full animate-emotion-blob-ultra flex items-center justify-center backdrop-blur-[4px] border border-black/10 shadow-inner group-hover:-translate-x-4 transition-transform duration-1000">
      <Heart size={36} className="text-black/60 fill-black/10 animate-heart-subtle-pulse" strokeWidth={1} />
    </div>
  </div>
);

const MatrixVoiceVisual = () => (
  <div className="w-full h-32 md:h-44 relative flex items-center justify-center overflow-hidden bg-black/[0.05] rounded-sm border-2 border-black/5 shrink-0 group-hover:rotate-1 transition-transform duration-700">
    <div className="relative z-30 flex items-center justify-center">
      <div className="w-12 h-12 md:w-16 md:h-16 border-2 border-black bg-white flex items-center justify-center rotate-45 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-[225deg] transition-transform duration-1000 group-hover:bg-modern-black group-hover:text-white">
        <Binary className="text-current -rotate-45" size={24} strokeWidth={2} />
      </div>
    </div>
  </div>
);

const SynthesisVoiceVisual = () => (
  <div className="w-full h-32 md:h-44 relative flex items-center justify-center overflow-hidden rounded-sm bg-black/[0.02] shrink-0 group-hover:bg-black group-hover:text-white transition-colors duration-700">
    <div className="relative z-10 p-5 bg-modern-black border-[4px] border-black rounded-none animate-synthesis-heart-pop group-hover:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] group-hover:shadow-none transition-all">
      <Sparkles size={32} className="text-modern-white animate-pulse" />
    </div>
  </div>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, onOpenHistory }) => {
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

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="landing w-full min-h-screen flex flex-col bg-modern-black text-modern-white p-6 md:p-12 relative overflow-x-clip selection:bg-card-lime selection:text-modern-black">
      <div className="fixed top-0 left-0 w-full h-0.5 z-[100]">
        <div className="h-full bg-card-lime transition-all duration-150 ease-out" style={{ width: `${scrollProgress}%` }} />
      </div>

      <nav className="flex justify-between items-center mb-16 sticky top-0 z-50 bg-modern-black/90 backdrop-blur-lg py-8 px-2 md:px-0 border-b border-white/5">
        <div className="text-xl md:text-2xl font-black tracking-tighter flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
          <div className="p-1 border border-white/20 group-hover:border-card-lime transition-colors">
            <Zap size={18} fill="currentColor" className="text-modern-white group-hover:text-card-lime" />
          </div>
          <span className="group-hover:translate-x-1 transition-transform">{APP_NAME.toLowerCase()}.</span>
        </div>
        <button onClick={() => onStart('')} className="ml-auto mr-4 md:mr-8 text-xs font-bold text-card-lime uppercase tracking-widest">Start</button>
        <button onClick={onOpenHistory} className="lg:hidden text-xs uppercase tracking-widest">History</button>
        <div className="hidden lg:flex items-center gap-12 font-bold text-[10px] uppercase tracking-[0.5em] text-neutral-600">
          <a href="#protocol" onClick={(e) => scrollTo(e, 'protocol')} className="hover:text-modern-white transition-colors">Protocol</a>
          <a href="#voices" onClick={(e) => scrollTo(e, 'voices')} className="hover:text-modern-white transition-colors">Voices</a>
          <button onClick={onOpenHistory} className="hover:text-modern-white transition-colors">History</button>
        </div>
      </nav>

      <header className="mb-48 md:mb-72 mt-8 md:mt-12 max-w-[110rem] mx-auto w-full relative">
        <ScrollReveal animation="fade-up">
          <div className="inline-flex items-center gap-4 mb-16 px-5 py-2 border border-white/10 bg-white/[0.02]">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-neutral-500">v2.5.5 // ALPHA_NODE</span>
          </div>
        </ScrollReveal>
        
        <ScrollReveal animation="scale-up" delay={50}>
          <div className="group/hero-title relative flex flex-col select-none items-start cursor-default">
              <WordPopHeader />
              <LetterSlideText text="Synthesis" colorClass="text-modern-white" baseClass="text-[min(14.5vw,14rem)] uppercase font-black leading-[0.75] tracking-[-0.08em]" triggerClass="group-hover/hero-title" />
              <LetterSlideText text="_Locked." colorClass="text-card-lime" baseClass="text-[min(14.5vw,14rem)] uppercase font-black leading-[0.75] tracking-[-0.08em]" triggerClass="group-hover/hero-title" />
          </div>
        </ScrollReveal>
        
        <ScrollReveal animation="fade-up" delay={150}>
          <div className="max-w-5xl mt-24 md:mt-32 border-l border-white/10 pl-10 md:pl-16">
            <p className="text-2xl md:text-5xl text-neutral-500 font-normal leading-tight tracking-tighter italic">
              A binary fracture engine for the modern mind. We strip dilemmas down to their <span className="text-modern-white font-bold not-italic">atomic core</span> before rebuilding a unified path.
            </p>
          </div>
        </ScrollReveal>
      </header>

      <section id="protocol" className="mb-64 md:mb-96 relative scroll-mt-32 px-4 max-w-[110rem] mx-auto w-full">
        <NeuralFieldBackground />
        
        <ScrollReveal animation="fade-up">
          <div className="mb-48 md:mb-72 relative z-10 border-b border-white/5 pb-20">
            <div className="flex items-center gap-4 mb-10 overflow-hidden">
               <div className="flex flex-col gap-1">
                 <span className="font-mono text-[9px] tracking-[0.6em] font-black uppercase text-neutral-700 leading-none">PROCESS_MANIFEST</span>
                 <span className="font-mono text-[9px] tracking-[0.6em] font-black uppercase text-card-lime leading-none">STATUS: ACTIVE_NODE</span>
               </div>
               <div className="h-[0.5px] flex-1 bg-white/10 ml-4"></div>
            </div>
            
            <div className="group/fracture-title relative flex flex-col items-start gap-1 cursor-default">
              {/* Minimalist Fracture Background Effect */}
              <div className="absolute -inset-10 pointer-events-none opacity-0 group-hover/fracture-title:opacity-100 transition-opacity duration-1000 z-0">
                 <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(204,243,129,0.3)_49%,rgba(204,243,129,0.3)_51%,transparent_52%)] bg-[length:100px_100px] animate-neural-grid-move" />
                 <div className="absolute inset-0 bg-[linear-gradient(-45deg,transparent_48%,rgba(241,183,213,0.3)_49%,rgba(241,183,213,0.3)_51%,transparent_52%)] bg-[length:120px_120px] animate-neural-grid-move delay-500" />
              </div>

              <h2 className="text-[min(8vw,10rem)] font-display font-black tracking-[-0.06em] leading-[0.8] text-modern-white uppercase italic transition-all group-hover/fracture-title:tracking-[-0.03em] relative z-10">
                NEURAL FRACTION
              </h2>
              <div className="flex items-center gap-6 md:gap-12 w-full mt-2 md:mt-4 relative z-10">
                 <div className="flex-1 max-w-max">
                    <LetterSlideText text="& SYNTHESIS" colorClass="text-neutral-500" baseClass="text-[min(6vw,6rem)] font-sans font-thin tracking-[0.2em] md:tracking-[0.4em] uppercase leading-[0.8]" triggerClass="group-hover/fracture-title" />
                 </div>
                 <div className="h-[1px] flex-1 bg-gradient-to-r from-neutral-800 to-transparent hidden md:block"></div>
                 <div className="p-2 border-[0.5px] border-white/20 font-mono text-[10px] text-white/20 hidden xl:block uppercase">V.092_SYNC</div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-48 md:gap-80 relative z-10">
          <PhaseNode step="01" title="Dilemma Ingest" desc="Parsing intent, context, and latent bias to create a pure data-stream for processing." icon={Fingerprint} delay={100} active />
          <PhaseNode step="02" title="Duality Fracture" desc="Instant bisection of perspectives into ROI-driven logic and resonance-seeking modules." icon={Binary} delay={200} active />
          <PhaseNode step="03" title="Debate" desc="Logic and Emotion take turns challenging each other's assumptions over two rounds." icon={ArrowRight} delay={300} active />
          <PhaseNode step="04" title="Synthesis Lock" desc="The final unified output. A path forward that respects structural integrity and human resonance." icon={Lock} delay={400} active />
        </div>
      </section>

      <section id="voices" className="mb-64 md:mb-96 px-4 max-w-[110rem] mx-auto w-full scroll-mt-32 relative">
        <div className="mb-32 md:mb-48 relative z-10">
          <ScrollReveal animation="fade-up">
            <h2 className="text-[min(7vw,9rem)] font-display font-black tracking-tighter leading-[0.8] mb-12 uppercase italic text-balance">PERSONA <br/> <span className="text-neutral-900 [-webkit-text-stroke:1px_white] not-italic">ARCHITECTS</span></h2>
          </ScrollReveal>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch relative z-10">
          <VoiceCard id="voice-logic" index="01" title="LOGIC KERNEL" description="Data-driven binary stripping of noise. ROI focused analysis." color="bg-card-pink" visual={LogicVoiceVisual} delay={0} />
          <VoiceCard id="voice-emotion" index="02" title="HEART SYNC" description="Analyzing human impact, vibey alignment, and gut feelings." color="bg-card-lime" visual={EmotionVoiceVisual} delay={100} />
          <VoiceCard id="voice-matrix" index="03" title="DUAL X" description="Battleground where personas collide. Exposing fracture points." color="bg-card-orange" visual={MatrixVoiceVisual} delay={200} />
          <VoiceCard id="voice-verdict" index="04" title="VERDICT SYNC" description="Final locked state. A unified path honoring logic and vibes." color="bg-modern-white" visual={SynthesisVoiceVisual} delay={300} />
        </div>
      </section>

      <section className="py-64 flex flex-col items-center text-center">
        <ScrollReveal animation="scale-up">
          <h2 className="text-[min(7vw,9rem)] font-display font-black tracking-[-0.08em] leading-[0.7] mb-24 uppercase italic">TERMINATE <br/> <span className="text-neutral-900 [-webkit-text-stroke:1px_rgba(255,255,255,0.2)] hover:text-white hover:[-webkit-text-stroke:0px] transition-all cursor-default not-italic">DOUBT.</span></h2>
        </ScrollReveal>
        <button onClick={() => onStart('')} className="bg-modern-white text-modern-black max-w-full px-5 md:px-10 py-7 rounded-none text-[min(5.5vw,3.5rem)] font-display font-black hover:translate-x-4 transition-all flex items-center gap-3 md:gap-10 shadow-[20px_20px_0px_0px_rgba(204,243,129,0.3)] active:translate-x-2 group relative overflow-hidden">
          <span className="relative z-10">START_SYNC</span>
          <Zap size={48} fill="currentColor" className="size-6 md:size-12 relative z-10 group-hover:rotate-12 transition-transform" />
          <div className="absolute inset-0 bg-card-lime translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        </button>
      </section>

      <footer className="mt-48 border-t border-white/5 pt-24 pb-48 px-4 max-w-[110rem] mx-auto w-full text-center">
        <div className="text-3xl font-black tracking-tighter flex items-center justify-center gap-4 group cursor-pointer mb-8" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
          <Zap size={24} fill="currentColor" className="group-hover:text-card-lime" />
          <span className="group-hover:translate-x-1 transition-transform tracking-[-0.05em]">MINSPLIT.</span>
        </div>
        <p className="text-neutral-600 text-xl md:text-2xl font-normal leading-tight tracking-tight italic">The split is necessary. The synthesis is inevitable.</p>
      </footer>

      <style>{`
          @keyframes logic-kernel-data { 0%, 100% { transform: scaleY(0.4); opacity: 0.5; } 50% { transform: scaleY(1); opacity: 1; } }
          .animate-logic-kernel-data { animation: logic-kernel-data ease-in-out infinite; }
          @keyframes emotion-aura-slow { 0%, 100% { transform: rotate(0deg) scale(1); opacity: 0.1; } 50% { transform: rotate(180deg) scale(1.5); opacity: 0.3; } }
          .animate-emotion-aura-slow { animation: emotion-aura-slow 15s ease-in-out infinite; }
          @keyframes emotion-blob-ultra { 0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; } 50% { border-radius: 40% 60% 70% 30% / 40% 70% 30% 60%; } }
          .animate-emotion-blob-ultra { animation: emotion-blob-ultra 8s ease-in-out infinite; }
          @keyframes synthesis-heart-pop { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
          .animate-synthesis-heart-pop { animation: synthesis-heart-pop 4s cubic-bezier(0.19, 1, 0.22, 1) infinite; }
          @keyframes neural-grid-move { 0% { transform: translateY(0); } 100% { transform: translateY(100px); } }
          .animate-neural-grid-move { animation: neural-grid-move 20s linear infinite; }
          @keyframes float-data { 0%, 100% { transform: translate(0, 0); opacity: 0; } 10%, 90% { opacity: 1; } 50% { transform: translate(10px, -30px); } }
          .animate-float-data { animation: float-data ease-in-out infinite; }
          @keyframes neural-scanline { 0% { transform: translateY(-100px); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(1000px); opacity: 0; } }
          .animate-neural-scanline { animation: neural-scanline 8s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
          @keyframes word-pop { 0% { transform: scale(0) translateY(0); opacity: 0; } 20% { transform: scale(1.2) translateY(-30px); opacity: 1; } 80% { transform: scale(1) translateY(-80px); opacity: 1; } 100% { transform: scale(0.8) translateY(-140px); opacity: 0; } }
          .animate-word-pop { animation: word-pop 1.2s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
      `}</style>
    </div>
  );
};

const PhaseNode = ({ step, title, desc, icon: Icon, delay, active }: { step: string, title: string, desc: string, icon: any, delay: number, active?: boolean }) => (
  <ScrollReveal animation="fade-up" delay={delay}>
    <div className={`relative group flex flex-col lg:flex-row items-center gap-12 lg:gap-16 transition-all duration-1000 ${active ? 'opacity-100' : 'opacity-10'}`}>
      <div className="relative shrink-0 z-20 group-hover:-translate-x-6 transition-transform duration-700">
         <div className="w-32 h-32 md:w-48 md:h-48 border border-white/10 flex items-center justify-center transition-all duration-700 relative group-hover:border-card-lime group-hover:bg-white/5">
            <Icon size={40} className="md:size-14 z-10 group-hover:text-card-lime transition-all" strokeWidth={1} />
            <div className="absolute top-3 left-3 font-mono text-[10px] text-white/20">{step}</div>
         </div>
      </div>
      <div className="flex-1 space-y-4 md:space-y-6 text-center lg:text-left z-10 transition-all duration-700 lg:group-hover:translate-x-4">
         <div className="flex items-center justify-center lg:justify-start gap-4">
            <span className="font-mono text-[10px] text-neutral-600 tracking-[1em] font-bold uppercase">{step} // PROTOCOL</span>
         </div>
         <h3 className="text-[min(7vw,5rem)] font-display font-black tracking-tighter uppercase leading-[0.8]">{title}</h3>
         <p className="text-base md:text-2xl text-neutral-500 max-w-2xl font-normal leading-tight italic">{desc}</p>
      </div>
    </div>
  </ScrollReveal>
);
