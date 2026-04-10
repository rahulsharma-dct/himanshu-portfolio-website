import { useState } from 'react';
import { Github, ExternalLink, ArrowRight, Layers, Cpu, Database, Flame } from 'lucide-react';

export const Portfolio = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  const projects = [
    {
      id: 1,
      title: 'DCT TECHNOLOGY',
      category: 'Enterprise Platform',
      desc: 'Architected a highly scalable professional business website and internal management portal leveraging the MERN stack, Angular, and NestJS.',
      icon: <Database size={28} className="text-accent-purple" />,
      gradientFrom: 'from-accent-purple/20',
      borderColor: 'border-accent-purple/30',
      textColor: 'text-accent-purple',
      mockupGraphic: (
        <div className="w-full h-full flex flex-col gap-6 items-end justify-center pr-20 opacity-30 mix-blend-screen overflow-visible">
           {/* Abstract Server Bars */}
           {[...Array(6)].map((_, i) => (
             <div key={i} className="h-4 w-[400px] bg-accent-purple/40 rounded-full animate-pulse blur-sm" style={{ animationDelay: `${i * 0.2}s` }} />
           ))}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[40px] border-accent-purple/10 rounded-full animate-spin-slow pointer-events-none" />
        </div>
      )
    },
    {
      id: 2,
      title: 'EMPLOYEE CRM',
      category: 'Internal Tooling',
      desc: 'Engineered a comprehensive system for managing secure employee configurations, data relationships, and optimizing internal workflows at DCT.',
      icon: <Layers size={28} className="text-accent-cyan" />,
      gradientFrom: 'from-accent-cyan/20',
      borderColor: 'border-accent-cyan/30',
      textColor: 'text-accent-cyan',
      mockupGraphic: (
        <div className="w-full h-full flex items-center justify-end pr-10 opacity-40 mix-blend-screen scale-150 transform rotate-12 pointer-events-none overflow-visible">
           <div className="grid grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-32 h-32 rounded-3xl bg-accent-cyan/20 border-2 border-accent-cyan/40 backdrop-blur-xl animate-float" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
           </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'BLOGIFY FLASK',
      category: 'Full-Stack Application',
      desc: 'Developed a robust blogging platform using Python and Flask, integrating secure database management and automated deployment pipelines.',
      icon: <Cpu size={28} className="text-accent-blue" />,
      gradientFrom: 'from-accent-blue/20',
      borderColor: 'border-accent-blue/30',
      textColor: 'text-accent-blue',
      mockupGraphic: (
        <div className="w-full h-full flex flex-col items-center justify-center opacity-30 mix-blend-screen origin-center scale-[2] pointer-events-none overflow-visible">
           <div className="relative w-[300px] h-[300px]">
              <div className="absolute inset-0 bg-accent-blue/30 rounded-full blur-[60px] animate-pulse" />
              <div className="absolute inset-0 border border-accent-blue/50 rounded-full animate-spin-slow" />
              <div className="absolute inset-[-50px] border border-accent-blue/30 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />
              <div className="absolute inset-[-100px] border border-accent-blue/10 rounded-full animate-spin-slow shadow-[0_0_50px_rgba(59,130,246,0.2)]" />
           </div>
        </div>
      )
    }
  ];

  const smoothTransition = "transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]";

  return (
    <section id="portfolio" className="py-32 bg-[#020202] relative border-t border-white/5">
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-20 text-center animate-fade-in relative z-20">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/[0.02] mb-6">
             <Flame size={14} className="text-accent-cyan animate-pulse" />
             <span className="text-xs font-black text-white tracking-[0.2em] uppercase">Showcase</span>
          </div>
          <h2 className="text-4xl sm:text-7xl lg:text-[6rem] font-black font-heading leading-tight tracking-tighter text-white mb-6">
             Execution & <br className="md:hidden" />
             <span className="bg-clip-text bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-blue">Delivery</span>.
          </h2>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto font-medium">
             A curated selection of complex systems and architectures, engineered for extreme performance and scalability.
          </p>
        </div>

        {/* Expanding Accordion Gallery */}
        {/* Added will-change-auto to prevent layout jank, scaling flex flex-grow instead of width */}
        <div className="flex flex-col lg:flex-row gap-4 h-[900px] md:h-[1000px] lg:h-[700px] w-full">
          {projects.map((p, idx) => (
            <div 
              key={p.id}
              onMouseEnter={() => setHoveredIndex(idx)}
              className={`relative rounded-[2.5rem] overflow-hidden ${smoothTransition} cursor-pointer border shadow-2xl group flex flex-col will-change-transform
              ${hoveredIndex === idx ? 'flex-[2.5] lg:flex-[4] bg-[#080808] border-white/20' : 'flex-[0.5] lg:flex-1 bg-[#050505] border-white/5 opacity-70 lg:opacity-60 hover:opacity-100 hover:border-white/10'}`}
            >
              
               {/* Animated Graphic Overlays */}
               <div className={`absolute inset-0 bg-gradient-to-br ${p.gradientFrom} to-transparent opacity-0 group-hover:opacity-100 ${smoothTransition} z-0 pointer-events-none`} />
               
               <div className={`absolute inset-0 ${smoothTransition} z-0 pointer-events-none mix-blend-lighten
                  ${hoveredIndex === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
               `}>
                 {p.mockupGraphic}
               </div>

               {/* Noise Overlay */}
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay z-0 pointer-events-none" />

               {/* Top Icon Block */}
               <div className="absolute top-6 left-6 md:top-10 md:left-10 z-20">
                  <div className={`w-14 h-14 md:w-16 md:h-16 rounded-[1.2rem] flex items-center justify-center backdrop-blur-md ${smoothTransition} border
                    ${hoveredIndex === idx ? `bg-white/[0.05] ${p.borderColor} shadow-[0_0_30px_rgba(0,0,0,0.5)] scale-110` : 'bg-white/[0.02] border-white/5 scale-100'}`}>
                     {p.icon}
                  </div>
               </div>

               {/* Vertical Title (Only Visible on Desktop when Collapsed) */}
               <div className={`hidden lg:block absolute bottom-12 left-1/2 origin-bottom-left -translate-x-[40%] -rotate-90 whitespace-nowrap ${smoothTransition} z-10
                  ${hoveredIndex === idx ? 'opacity-0 scale-90 translate-y-10' : 'opacity-100 scale-100 translate-y-0 delay-100'}
               `}>
                  <h3 className="text-3xl font-black font-heading tracking-widest text-white/50">{p.title}</h3>
               </div>

               {/* Horizontal Collapsed Title (Mobile Only) */}
               <div className={`lg:hidden absolute bottom-6 left-24 z-10 ${smoothTransition}
                  ${hoveredIndex === idx ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0 delay-100'}
               `}>
                  <h3 className="text-sm font-black font-heading tracking-widest text-white/50 uppercase">{p.title}</h3>
               </div>

               {/* Main Content (Visible when Expanded) */}
               {/* Use Absolute positioning with fixed width on Large screens to completely eliminate text wrapping jitter during flex transition */}
               <div className="absolute z-20 top-0 left-0 w-full lg:w-[800px] h-full p-6 md:p-12 flex flex-col justify-end pointer-events-none">
                  
                  <div className={`${smoothTransition} transform w-full lg:w-[70%]
                     ${hoveredIndex === idx ? 'translate-y-0 opacity-100 pointer-events-auto delay-100' : 'translate-y-12 opacity-0 pointer-events-none'}
                  `}>
                     <div className={`inline-block px-4 py-1.5 rounded-full border mb-4 bg-white/[0.03] backdrop-blur-md ${p.borderColor}`}>
                         <h4 className={`text-[10px] uppercase font-black tracking-widest ${p.textColor}`}>{p.category}</h4>
                     </div>
                     
                     <h3 className="text-[2rem] md:text-5xl lg:text-7xl font-black font-heading tracking-tight text-white mb-6 drop-shadow-2xl">{p.title}</h3>
                     
                     <p className="text-text-secondary text-base lg:text-lg font-medium leading-relaxed mb-10 max-w-xl drop-shadow-lg bg-black/40 p-5 rounded-2xl border border-white/5 backdrop-blur-sm lg:bg-transparent lg:border-none lg:p-0">
                        {p.desc}
                     </p>
                     
                     {/* Action Buttons */}
                     <div className="flex flex-wrap gap-4 items-center">
                        <button className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-4 rounded-[1.2rem] font-black tracking-wide hover:scale-105 hover:bg-gray-200 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)] group/btn">
                           View Case Study <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                        <button className="p-4 md:p-4 rounded-[1.2rem] bg-white/[0.05] border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-md group/git">
                           <Github size={24} className="text-white group-hover/git:scale-110 transition-transform" />
                        </button>
                        <button className="p-4 md:p-4 rounded-[1.2rem] bg-white/[0.05] border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-md group/link">
                           <ExternalLink size={24} className="text-white group-hover/link:scale-110 transition-transform" />
                        </button>
                     </div>
                  </div>

               </div>
               
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
