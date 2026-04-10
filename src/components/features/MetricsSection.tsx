import { Activity, Database, Globe, Target, ShieldCheck, ArrowUpRight, Cpu } from 'lucide-react';

const metrics = [
  {
    id: "METR_01",
    label: "DEPLOYMENT_REACH",
    value: "45",
    unit: "NODES",
    icon: <Globe size={24} />,
    accent: "text-accent-cyan",
    desc: "Production-ready architectures finalized across global sectors.",
    ref: "REF_0x001"
  },
  {
    id: "METR_02",
    label: "UPTIME_PROTOCOL",
    value: "99.9",
    unit: "RATE",
    icon: <Activity size={24} />,
    accent: "text-accent-purple",
    desc: "Continuous integration & delivery stability sync.",
    ref: "REF_0x002"
  },
  {
    id: "METR_03",
    label: "CODE_QUANTUM",
    value: "250",
    unit: "K+",
    icon: <Database size={24} />,
    accent: "text-accent-cyan",
    desc: "Scalable, strictly-typed logic blocks deployed.",
    ref: "REF_0x003"
  },
  {
    id: "METR_04",
    label: "INTEGRITY_SHIELD",
    value: "100",
    unit: "SAFE",
    icon: <ShieldCheck size={24} />,
    accent: "text-accent-purple",
    desc: "Rigorous testing & data sanitization complete.",
    ref: "REF_0x004"
  }
];

export const MetricsSection = () => {
  return (
    <section className="py-24 md:py-40 lg:py-60 bg-[#020202] relative border-t border-white/5 overflow-hidden">
      {/* Background Architectural Scaffolding */}
      <div className="absolute inset-0 bg-[#020202] z-0">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
         <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white/[0.05] pointer-events-none transform -translate-x-1/2" />
      </div>

      <div className="max-w-[1500px] mx-auto px-5 sm:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 md:mb-32 lg:mb-40 space-y-8 md:space-y-12">
           <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6 text-white/20">
              <Cpu size={14} className="animate-spin-slow" />
              <div className="h-[1px] w-12 md:w-20 bg-white/5" />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em]">SYSTEM_REGISTRY_V5.5 <span className="text-accent-cyan/40 ml-2 hidden md:inline">// DATA_ANALYTICS_ACTIVE</span></span>
           </div>
           
           <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-[7rem] xl:text-[11rem] font-black text-white tracking-tighter uppercase leading-[0.85] mix-blend-difference font-serif italic mb-10 md:mb-20 text-center md:text-left">
              ANALYTICAL <br />
              <span className="bg-clip-text bg-gradient-to-r from-accent-purple via-accent-cyan to-white italic">HISTORY.</span>
           </h2>
        </div>

        {/* The Axis Ledger */}
        <div className="space-y-20 md:space-y-24 lg:space-y-32">
           {metrics.map((m, idx) => (
             <div 
                key={m.id}
                className={`group relative flex flex-col md:flex-row items-stretch gap-8 md:gap-12 lg:gap-16 xl:gap-32 px-2 md:px-4 transition-all duration-700`}
             >
                {/* Left Side: The Metric Monolith */}
                <div className="flex-1 space-y-4 md:space-y-8 md:text-right">
                   <div className="space-y-1 md:space-y-2">
                      <div className="flex items-center md:flex-row-reverse gap-3 md:gap-4 text-accent-cyan">
                         <Target size={12} className="animate-pulse" />
                         <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] italic underline underline-offset-4 decoration-accent-cyan/20">Sector_00{idx + 1}</span>
                      </div>
                      <h3 className="text-[8px] md:text-[10px] font-black text-white/20 tracking-[0.3em] md:tracking-[0.4em] uppercase">{m.label}</h3>
                   </div>
                   
                   <div className="flex items-baseline gap-3 md:gap-4 md:flex-row-reverse group-hover:translate-x-2 md:group-hover:translate-x-4 transition-transform duration-700">
                      <span className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[10rem] font-black text-white tracking-tighter italic font-serif leading-none">
                         {m.value}
                      </span>
                      <span className={`text-lg md:text-xl lg:text-2xl font-black ${m.accent} uppercase tracking-widest leading-none`}>{m.unit}</span>
                   </div>
                </div>

                {/* Central Connector Axis Node */}
                <div className="hidden md:flex flex-col items-center justify-center relative">
                   <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white/10 border border-white/20 group-hover:bg-accent-cyan group-hover:border-accent-cyan transition-all duration-700 z-10 shadow-[0_0_20px_rgba(255,255,255,0.1)]" />
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 md:w-40 h-[1px] bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Right Side: The Technical Detail Blade */}
                <div className="flex-1 bg-white/[0.01] border border-white/5 rounded-[2rem] md:rounded-[3rem] p-8 md:p-10 lg:p-10 xl:p-14 flex flex-col justify-between items-start group-hover:bg-white/[0.02] group-hover:border-white/10 transition-all duration-1000 backdrop-blur-3xl overflow-hidden relative">
                <div className="absolute bottom-4 right-6 md:bottom-6 md:right-10 text-[3rem] md:text-[5rem] lg:text-[4.5rem] xl:text-[6rem] font-black text-white/[0.015] select-none pointer-events-none group-hover:text-white/[0.03] transition-colors uppercase italic tracking-tighter mix-blend-difference">
                   {m.id}
                </div>

                <p className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl text-text-secondary leading-relaxed font-medium transition-colors duration-700 opacity-60 group-hover:opacity-100 italic relative z-10">
                   "{m.desc}"
                </p>
                   
                   <div className="flex items-center justify-between w-full pt-8 md:pt-10 border-t border-white/5 mt-8 md:mt-10 relative z-10">
                      <div className="flex items-center gap-3 md:gap-4">
                         <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${m.accent}`}>
                            {m.icon}
                         </div>
                         <div className="flex flex-col gap-0.5 md:gap-1">
                            <span className="text-[7px] md:text-[8px] font-black text-white/20 tracking-[0.2em] uppercase underline underline-offset-4 decoration-white/10 italic">Core_Protocol</span>
                            <p className="text-[8px] md:text-[9px] font-mono text-white/40 uppercase tracking-[0.2em] md:tracking-[0.3em] font-black">{m.ref}</p>
                         </div>
                      </div>
                      <button className="w-10 h-10 md:w-12 md:h-12 border border-white/10 rounded-full flex items-center justify-center text-white/10 hover:text-white hover:bg-accent-cyan/10 hover:border-accent-cyan transition-all group/btn">
                         <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                      </button>
                   </div>
                </div>

                {/* Animated Scanner Overlays */}
                <div className={`absolute bottom-0 right-0 w-40 md:w-80 h-40 md:h-80 blur-[80px] md:blur-[150px] rounded-full opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none
                ${m.accent.includes('cyan') ? 'bg-accent-cyan' : 'bg-accent-purple'}`} />
             </div>
           ))}
        </div>

      </div>
    </section>
  );
};
