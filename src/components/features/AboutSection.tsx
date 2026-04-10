import { User, Briefcase, Code2, GraduationCap, CheckCircle2 } from 'lucide-react';

const AboutMe = () => (
  <div className="max-w-[1200px] mx-auto px-6 mb-32 relative z-10">
    <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
       <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-xl mb-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <User size={14} className="text-accent-cyan animate-pulse" />
          <span className="text-[10px] md:text-xs font-black tracking-[0.25em] text-white/80 uppercase">Identity_Profile</span>
       </div>
       <h2 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.85] mb-6">
          ARCHITECTING <br /> THE <span className="text-white drop-shadow-[0_0_50px_rgba(34,211,238,0.6)]">FUTURE.</span>
       </h2>
    </div>

    <div className="bg-[#050505]/70 border border-white/10 rounded-[2.5rem] md:rounded-[4rem] p-10 md:p-20 backdrop-blur-3xl shadow-[0_30px_80px_rgba(0,0,0,0.6)] relative overflow-hidden group">
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
       
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 relative z-10">
          <div className="space-y-8">
             <h3 className="text-3xl lg:text-4xl lg:leading-[1.2] font-bold font-serif italic text-white">
               "Merging creative vision with precision-engineered code to build reliable digital ecosystems."
             </h3>
             <p className="text-lg md:text-xl text-text-secondary leading-relaxed font-medium">
               I am a results-driven Full Stack Developer who obsessively refines architectures. Whether building scalable backend systems or interactive frontend interfaces, my goal is absolute peak performance.
             </p>
          </div>
          <div className="space-y-8 lg:pt-4">
             <p className="text-lg md:text-xl text-text-secondary leading-relaxed font-medium">
               Passionate about continuous innovation, I thrive in complex technical landscapes, quickly learning and deploying cutting-edge technologies to solve real-world challenges.
             </p>
             <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/30">
                      <CheckCircle2 className="text-green-500" size={20} />
                   </div>
                   <span className="text-xs font-black uppercase tracking-[0.2em] text-white/50">Verified Architect // V5.0</span>
                </div>
                <div className="flex gap-2">
                   {[1, 2, 3, 4, 5].map((b) => <div key={b} className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-accent-cyan transition-colors duration-700" style={{ transitionDelay: `${b * 100}ms` }} />)}
                </div>
             </div>
          </div>
       </div>
    </div>
  </div>
);

const Experience = () => (
  <div className="max-w-[1200px] mx-auto px-6 mb-32 relative z-10">
     <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
       <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-xl mb-4 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <Briefcase size={14} className="text-accent-purple animate-pulse" />
          <span className="text-[10px] md:text-xs font-black tracking-[0.25em] text-white/80 uppercase">Deployment_History</span>
       </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#050505]/70 border border-white/10 rounded-[2.5rem] md:rounded-[4rem] p-10 md:p-20 backdrop-blur-3xl shadow-[0_30px_80px_rgba(0,0,0,0.6)] group hover:border-white/20 transition-all duration-700">
       <div className="lg:col-span-5 space-y-8 border-b lg:border-b-0 lg:border-r border-white/10 pb-12 lg:pb-0 lg:pr-16">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-[1.5rem] bg-white/[0.02] border border-white/10 flex items-center justify-center text-accent-cyan shadow-[0_0_30px_rgba(34,211,238,0.1)] mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
             <Briefcase size={32} />
          </div>
          <div>
             <h4 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-none mb-4">DCT Tech</h4>
             <p className="text-xs md:text-sm font-black text-accent-cyan tracking-[0.3em] uppercase">Software Engineer</p>
          </div>
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
             <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e] animate-pulse" />
             <p className="text-[9px] md:text-[10px] font-mono text-white/60 uppercase tracking-[0.2em] font-bold">2021 — PRESENT [STABLE]</p>
          </div>
       </div>
       <div className="lg:col-span-7 lg:pl-16 space-y-10">
          <p className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-relaxed italic font-serif">
             "Leading the architecture of high-velocity full-stack solutions and optimizing critical browser ecosystems."
          </p>
          <p className="text-text-secondary text-lg md:text-xl leading-relaxed font-medium">
             Worked on multiple projects using MERN, Angular, and NestJS. Built and optimized Chrome extensions for enhanced browser functionality. Leading a team of developers and designers to deliver scalable, efficient, and robust enterprise solutions.
          </p>
          <div className="flex flex-wrap gap-3 md:gap-4 pt-4">
             {["Performance Opt", "Cloud Deployment", "System Architecture", "Leadership"].map((impact, i) => (
                <span key={i} className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.02] text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white hover:border-accent-cyan/50 hover:bg-accent-cyan/10 transition-all duration-300">
                   {impact}
                </span>
             ))}
          </div>
       </div>
    </div>
  </div>
);

const skillsData = [
  { group: "RUNTIME", items: ["React", "Angular", "Node.js", "NestJS", "Typescript"] },
  { group: "STORAGE", items: ["PostgreSQL", "MongoDB", "Express", "Flask", "Oracle SQL"] },
  { group: "ENV_OPS", items: ["AWS", "Docker", "Git", "CI/CD", "Firebase"] },
  { group: "EXP_ADV", items: ["Web Scraping", "Chrome Exts", "Telegram Bots", "Tailwind CSS", "Framer Motion"] },
];

const Skills = () => (
  <div className="max-w-[1200px] mx-auto px-6 mb-32 relative z-10">
    <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
       <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-xl mb-4 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <Code2 size={14} className="text-accent-cyan animate-pulse" />
          <span className="text-[10px] md:text-xs font-black tracking-[0.25em] text-white/80 uppercase">Skill_Matrix</span>
       </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
       {skillsData.map((category, idx) => (
          <div key={idx} className="bg-[#050505]/70 border border-white/10 rounded-[2rem] p-8 md:p-10 backdrop-blur-3xl hover:border-accent-cyan/30 transition-all duration-500 group shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative overflow-hidden">
             
             {/* Hover Glow */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 group-hover:bg-accent-cyan/10 transition-all duration-700" />
             
             <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-white/50 mb-8 border-b border-white/10 pb-6 group-hover:text-accent-cyan transition-colors">
                Module_{category.group}
             </h4>
             <div className="flex flex-col gap-5">
                {category.items.map((skill, sIdx) => (
                   <div key={sIdx} className="flex items-center gap-4 hover:translate-x-2 transition-transform duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-accent-cyan transition-colors duration-500" style={{ transitionDelay: `${sIdx * 50}ms` }} />
                      <span className="text-xs md:text-sm font-bold text-white/70 tracking-widest uppercase hover:text-white transition-colors">{skill}</span>
                   </div>
                ))}
             </div>
          </div>
       ))}
    </div>
  </div>
);

const educationData = [
  {
    type: "PROFESSIONAL",
    title: "Self-Project Architect",
    inst: "Global Ecosystems",
    date: "ACTIVE"
  },
  {
    type: "ACADEMIC",
    title: "BCS Graduate Excellence",
    inst: "Tilak Raj Chadha Institute",
    date: "2021"
  },
  {
    type: "FOUNDATION",
    title: "Senior Secondary",
    inst: "St. Vivekanand School",
    date: "2018"
  }
];

const Education = () => (
  <div className="max-w-[1200px] mx-auto px-6 mb-20 relative z-10">
     <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
       <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-xl mb-4 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <GraduationCap size={14} className="text-accent-purple animate-pulse" />
          <span className="text-[10px] md:text-xs font-black tracking-[0.25em] text-white/80 uppercase">Academic_Records</span>
       </div>
    </div>

    <div className="flex flex-col gap-6">
       {educationData.map((edu, idx) => (
          <div key={idx} className="group bg-[#050505]/60 border border-white/10 hover:border-accent-purple/40 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 transition-all duration-500 backdrop-blur-3xl hover:bg-white/[0.03] shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_50px_rgba(168,85,247,0.1)] relative overflow-hidden">
             
             {/* Hover Glow Edge */}
             <div className="absolute left-0 top-0 w-1 h-full bg-accent-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             
             <div className="flex flex-col gap-3 relative z-10">
                <span className="text-[9px] font-black tracking-[0.3em] uppercase text-white/40 group-hover:text-white/60">{edu.type}</span>
                <h4 className="text-2xl md:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase transition-transform origin-left group-hover:scale-[1.02] duration-500">{edu.title}</h4>
             </div>
             <div className="flex flex-col md:text-right gap-3 relative z-10 border-t md:border-t-0 border-white/10 pt-6 md:pt-0">
                <span className="text-sm md:text-base font-black text-accent-cyan uppercase tracking-widest">{edu.inst}</span>
                <div className="inline-block md:ml-auto md:w-max px-3 py-1 bg-white/5 border border-white/10 rounded-md">
                   <span className="text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.3em]">{edu.date}</span>
                </div>
             </div>
          </div>
       ))}
    </div>
  </div>
);

export const AboutSection = () => {
  return (
    <section id="about" className="pt-32 pb-10 relative bg-[#020202] border-t border-white/5 overflow-hidden selection:bg-accent-purple selection:text-white">
      
      {/* Background Aurora Orbs */}
      <div className="absolute top-[10%] -left-40 w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-accent-cyan/10 blur-[150px] md:blur-[200px] rounded-full pointer-events-none mix-blend-screen opacity-50" />
      <div className="absolute top-[40%] -right-40 w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-accent-purple/10 blur-[150px] md:blur-[200px] rounded-full pointer-events-none mix-blend-screen opacity-40" />
      <div className="absolute bottom-[10%] left-[20%] w-[500px] h-[500px] bg-white/5 blur-[150px] rounded-full pointer-events-none mix-blend-screen opacity-30" />

      {/* Universal Section Noise */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay z-0 pointer-events-none" />
      
      {/* Component Cascade */}
      <AboutMe />
      <Experience />
      <Skills />
      <Education />
      
    </section>
  );
};
