import { Layers, Database, Cloud, Server, Terminal, Cpu, Braces } from 'lucide-react';

export const Expertise = () => {

  const layers = [
    {
      id: "01",
      title: "Client Interface",
      subtitle: "Presentation Array",
      desc: "Engineered for absolute fluid responsiveness and intuitive user experiences utilizing cutting-edge reactive state management.",
      color: "accent-cyan",
      gradient: "from-accent-cyan/20",
      borderHover: "hover:border-accent-cyan/50",
      glowHover: "group-hover:shadow-[0_0_80px_rgba(34,211,238,0.15)]",
      icon: <Layers size={40} className="text-accent-cyan" />,
      skills: ['React Ecosystem', 'Angular Framework', 'Tailwind CSS', 'Framer Motion'],
      bgGraphic: (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-1000 transform group-hover:scale-110 pointer-events-none overflow-hidden">
           <Cpu size={350} className="text-accent-cyan max-w-[150vw] sm:max-w-none" />
        </div>
      )
    },
    {
      id: "02",
      title: "Core Logic & APIs",
      subtitle: "Backend Matrix",
      desc: "Architecting resilient microservices, high-throughput APIs, and relational data structures capable of processing millions of operations.",
      color: "accent-purple",
      gradient: "from-accent-purple/20",
      borderHover: "hover:border-accent-purple/50",
      glowHover: "group-hover:shadow-[0_0_80px_rgba(124,58,237,0.15)]",
      icon: <Database size={40} className="text-accent-purple" />,
      skills: ['Node.js Runtime', 'NestJS Architecture', 'Python & Flask', 'PostgreSQL & Mongo'],
      bgGraphic: (
        <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-1000 transform group-hover:-rotate-12 pointer-events-none overflow-hidden">
           <Server size={350} className="text-accent-purple max-w-[150vw] sm:max-w-none" />
        </div>
      )
    },
    {
      id: "03",
      title: "Cloud Infrastructure",
      subtitle: "DevOps Pipeline",
      desc: "Automating zero-downtime deployments, orchestrating containerized environments, and fortifying system security protocols.",
      color: "accent-blue",
      gradient: "from-accent-blue/20",
      borderHover: "hover:border-accent-blue/50",
      glowHover: "group-hover:shadow-[0_0_80px_rgba(59,130,246,0.15)]",
      icon: <Cloud size={40} className="text-accent-blue" />,
      skills: ['AWS Services', 'Docker Containers', 'GitHub Actions CI/CD', 'Linux Administration'],
      bgGraphic: (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-1000 transform group-hover:scale-110 pointer-events-none overflow-hidden">
           <Terminal size={350} className="text-accent-blue max-w-[150vw] sm:max-w-none" />
        </div>
      )
    }
  ];

  return (
    <section id="expertise" className="py-32 relative bg-[#020202] border-t border-white/5">
      {/* Ambient Background Noise */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay z-0 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Massive Section Header */}
        <div className="mb-24 flex flex-col items-center xl:items-start xl:flex-row justify-between gap-10 text-center xl:text-left">
           <div>
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/[0.02] mb-6 backdrop-blur-md">
                 <Braces size={14} className="text-white" />
                 <span className="text-xs font-black text-white tracking-[0.2em] uppercase">Engineering Stack</span>
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[7rem] font-black font-heading leading-[0.9] tracking-tighter text-white">
                 The Tech <br className="hidden md:block" />
                 <span className="bg-clip-text bg-gradient-to-r from-white/40 to-white">Architecture.</span>
              </h2>
           </div>
           
           <div className="max-w-md xl:mt-auto xl:mb-4 border-l-2 border-white/10 pl-6 text-left">
              <p className="text-lg md:text-xl text-text-secondary font-medium leading-relaxed">
                 A comprehensive mastery of the digital lifecycle over three core tiers of modern software development.
              </p>
           </div>
        </div>

        {/* Cinematic Vertical Stack Elements */}
        <div className="flex flex-col gap-6">
          {layers.map((layer) => (
             <div 
                key={layer.id}
                className={`relative w-full rounded-[2.5rem] bg-[#050505]/80 glass border border-white/5 overflow-hidden group transition-all duration-700 ${layer.borderHover} ${layer.glowHover}`}
             >
                {/* Dynamic Lighting Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${layer.gradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none mix-blend-screen mix-blend-lighten`} />
                
                {/* Gigantic Background Watermark */}
                {layer.bgGraphic}

                <div className="relative z-10 p-6 md:p-14 lg:p-20 flex flex-col xl:flex-row items-start xl:items-center gap-10 xl:gap-20">
                   
                   {/* Huge ID Number */}
                   <div className="hidden md:block text-[8rem] lg:text-[12rem] font-black font-heading text-white/[0.03] group-hover:text-white/[0.07] transition-colors leading-none tracking-tighter pointer-events-none select-none">
                      {layer.id}
                   </div>

                   {/* Main Content Block */}
                   <div className="flex-1 w-full relative">
                      {/* Subtitle Badge */}
                      <div className="inline-block px-4 py-1.5 rounded-md bg-white/[0.03] border border-white/10 mb-6">
                         <span className={`text-[10px] uppercase font-black tracking-widest text-${layer.color}`}>
                            Layer {layer.id} — {layer.subtitle}
                         </span>
                      </div>

                      <div className="flex items-center gap-4 md:gap-6 mb-6">
                         <div className={`w-14 h-14 md:w-16 md:h-16 rounded-[1.2rem] bg-white/[0.02] border border-white/10 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500 shadow-xl`}>
                            {layer.icon}
                         </div>
                         <h3 className="text-3xl md:text-5xl lg:text-5xl font-black text-white tracking-tight">{layer.title}</h3>
                      </div>

                      <p className="text-text-secondary text-base md:text-xl font-medium leading-relaxed max-w-2xl mb-10">
                         {layer.desc}
                      </p>

                      {/* Skills Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full xl:max-w-4xl">
                         {layer.skills.map((skill, idx) => (
                            <div 
                               key={idx} 
                               className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-colors flex items-center gap-3 backdrop-blur-md"
                            >
                               <div className={`w-1.5 h-1.5 rounded-full bg-${layer.color} shadow-[0_0_10px_currentColor]`} />
                               <span className="text-xs md:text-sm font-bold text-white tracking-wide">{skill}</span>
                            </div>
                         ))}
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
