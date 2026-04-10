import { ArrowRight, Code2, Terminal, Cpu, Database, ChevronRight, Play } from 'lucide-react';
import Button from '../ui/Button';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-start pt-32 md:pt-40 pb-0 overflow-hidden bg-[#020202]">
      
      {/* Dynamic Aurora Background */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] bg-accent-cyan/10 blur-[130px] rounded-full mix-blend-screen opacity-50 pointer-events-none" />
      <div className="absolute top-[30%] left-[30%] -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-accent-purple/15 blur-[130px] rounded-full mix-blend-screen opacity-50 pointer-events-none" />
      
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20200%20200%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22noiseFilter%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.65%22%20numOctaves=%223%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>

       {/* Floating Grid Lines converging at the bottom */}
       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_10%,transparent_100%)] pointer-events-none" />

      {/* Main Content Container */}
      <div className="max-w-[1100px] w-full mx-auto px-6 relative z-10 flex flex-col items-center text-center mt-10 md:mt-20">
         
         {/* Top Pill Badge */}
         <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-xl mb-10 md:mb-12 hover:bg-white/[0.05] transition-all cursor-pointer group shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <span className="flex h-2 w-2 relative">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_10px_#22c55e]"></span>
            </span>
            <span className="text-[10px] md:text-xs font-black tracking-[0.25em] text-white/80 uppercase">Actively building the future</span>
            <ChevronRight size={14} className="text-white/40 group-hover:translate-x-1 group-hover:text-white transition-all" />
         </div>

         {/* Massive Centered Title */}
         <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[8rem] xl:text-[9.5rem] font-black font-heading leading-[0.85] tracking-tighter text-white mb-8 md:mb-10 selection:bg-accent-cyan/30">
            <span className="inline-block hover:scale-[1.02] transition-transform duration-500">CODE</span> <span className="italic font-serif font-light text-white/40">today,</span><br />
            <span className="text-white drop-shadow-[0_0_60px_rgba(34,211,238,0.7)] relative inline-block group cursor-default">
               IMPACT
               {/* Underline glow that expands on hover */}
               <div className="absolute -bottom-2 md:-bottom-4 left-1/2 -translate-x-1/2 w-[30%] group-hover:w-[110%] h-[4px] md:h-[6px] bg-accent-cyan shadow-[0_0_30px_#22d3ee] transition-all duration-700 ease-out" />
            </span> <br />
            <span className="inline-block hover:scale-[1.02] transition-transform duration-500">TOMORROW.</span>
         </h1>

         {/* Centered Description */}
         <p className="text-lg md:text-xl lg:text-2xl text-text-secondary leading-relaxed font-medium max-w-3xl mx-auto mb-12 md:mb-16 opacity-80 backdrop-blur-sm">
            A software architect engineering high-performance web applications, enterprise-grade infrastructure, and digital experiences that matter.
         </p>

         {/* Centered Actions */}
         <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto relative z-20">
            <Button size="lg" className="w-full sm:w-auto rounded-full px-10 h-16 md:h-20 bg-white text-black hover:bg-gray-200 hover:scale-[1.03] active:scale-95 transition-all text-sm md:text-base font-black tracking-[0.15em] uppercase shadow-[0_0_40px_rgba(255,255,255,0.2)] group">
               INITIALIZE_COMM
               <ArrowRight size={20} className="ml-3 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="ghost" size="lg" className="w-full sm:w-auto rounded-full px-10 h-16 md:h-20 gap-3 bg-white/[0.03] hover:bg-white/[0.1] border border-white/10 backdrop-blur-xl text-sm md:text-base font-black tracking-[0.15em] uppercase hover:scale-[1.03] active:scale-95 transition-all group">
               <Play size={18} className="text-white/50 group-hover:text-white transition-colors" /> VIEW_REGISTRY
            </Button>
         </div>

      </div>

      {/* Hero Bottom Dock / Terminal Visualization */}
      <div className="w-full max-w-[1400px] mx-auto mt-20 md:mt-32 relative z-10 px-4 sm:px-8 h-[250px] md:h-[400px]">
         {/* Main Dashboard Mockup Glass Element rising from the bottom */}
         <div className="w-full h-full rounded-t-[2.5rem] md:rounded-t-[4rem] border-t border-l border-r border-white/10 bg-[#050505]/60 backdrop-blur-2xl relative overflow-hidden flex flex-col pt-6 md:pt-10 px-6 md:px-12 shadow-[0_-20px_60px_rgba(0,0,0,0.5)] group">
            
            {/* Mac-style Terminal Header */}
            <div className="w-full border-b border-white/10 pb-4 md:pb-6 mb-6 md:mb-10 flex items-center justify-between">
               <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white/20 border border-white/10" />
                  <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white/20 border border-white/10" />
                  <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white/20 border border-white/10" />
               </div>
               <div className="text-[9px] md:text-xs font-mono font-black text-white/30 tracking-[0.3em] md:tracking-[0.5em] uppercase flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
                  Himanshu_Architecture_V5.tsx
               </div>
               <div className="w-10 md:w-16" /> {/* Spacer for flex balance */}
            </div>

            {/* Glowing Tech Orbs inside dashboard */}
            <div className="flex-1 flex flex-wrap items-center justify-center gap-8 md:gap-24 opacity-30 group-hover:opacity-60 transition-opacity duration-700">
               <div className="flex flex-col items-center gap-4 hover:-translate-y-2 transition-transform duration-500">
                  <Code2 size={40} className="text-accent-blue md:w-16 md:h-16" />
                  <span className="text-[10px] font-black tracking-widest uppercase">React</span>
               </div>
               <div className="flex flex-col items-center gap-4 hover:-translate-y-2 transition-transform duration-500">
                  <Terminal size={40} className="text-green-500 md:w-16 md:h-16" />
                  <span className="text-[10px] font-black tracking-widest uppercase">Node.js</span>
               </div>
               <div className="flex flex-col items-center gap-4 hover:-translate-y-2 transition-transform duration-500">
                  <Cpu size={40} className="text-accent-purple md:w-16 md:h-16" />
                  <span className="text-[10px] font-black tracking-widest uppercase">Nest</span>
               </div>
               <div className="flex flex-col items-center gap-4 hover:-translate-y-2 transition-transform duration-500">
                  <Database size={40} className="text-yellow-500 md:w-16 md:h-16" />
                  <span className="text-[10px] font-black tracking-widest uppercase">SQL</span>
               </div>
            </div>
            
            {/* Ambient Dash glow from bottom */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-64 bg-accent-cyan/15 blur-[100px] pointer-events-none" />
            <div className="absolute -top-40 right-0 w-64 h-64 bg-accent-purple/10 blur-[100px] pointer-events-none" />
         </div>
      </div>

    </section>
  );
};
