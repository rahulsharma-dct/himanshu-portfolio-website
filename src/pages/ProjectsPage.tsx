import { useState, useEffect } from 'react';
import { Search, Globe, ArrowUpRight, FlaskConical, Database, ShieldCheck, Zap, Film, Pizza, Utensils, Cpu } from 'lucide-react';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';


const projectsData = [
  {
    id: "MOD_01",
    title: "DCT Technology Website",
    sector: "ENTERPRISE",
    desc: "A modern, fully responsive website built with React.js (Vite), featuring styled components, React Query, and React Hook Form for efficient state and form management.",
    tech: ["React", "Express", "Node.js", "MongoDB"],
    icon: <Globe size={20} />,
    accent: "text-accent-cyan",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "MOD_02",
    title: "Blogify Flask",
    sector: "RELAY",
    desc: "A feature-rich and secure blogging web application built using Flask and Jinja, designed for users to create, edit, and manage blog posts.",
    tech: ["Flask", "Python", "SQLite", "SQLAlchemy"],
    icon: <FlaskConical size={20} />,
    accent: "text-accent-purple",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "MOD_03",
    title: "Employee CRM",
    sector: "OPERATIONAL",
    desc: "A robust and scalable web application built with Angular for the frontend and Node.js (Express.js) with MongoDB.",
    tech: ["Angular", "Node.js", "MongoDB", "RxJS"],
    icon: <Database size={20} />,
    accent: "text-accent-cyan",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "MOD_04",
    title: "DCT Admin Portal",
    sector: "ADMIN_CORE",
    desc: "A feature-rich, scalable MERN-based admin panel designed for project management, user roles, authentication, and doubt resolution.",
    tech: ["React", "React Query", "JWT", "Multer"],
    icon: <ShieldCheck size={20} />,
    accent: "text-accent-purple",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "MOD_05",
    title: "Portfolio Website",
    sector: "VIRTUAL",
    desc: "A sleek, high-performance portfolio website built with React.js (Vite) and Tailwind CSS, designed to showcase projects.",
    tech: ["React", "Tailwind", "Framer", "Zod"],
    icon: <Zap size={20} />,
    accent: "text-accent-cyan",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "MOD_06",
    title: "Top Movies",
    sector: "MEDIA",
    desc: "A full-stack movie catalog web application built with Flask, featuring real-time movie data fetching via the TMDB API.",
    tech: ["Python", "Flask", "TMDB API", "Bootstrap"],
    icon: <Film size={20} />,
    accent: "text-accent-purple",
    image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "MOD_07",
    title: "Pizza Delivery App",
    sector: "LOGISTICS",
    desc: "A fast and responsive pizza ordering web application built with React.js (Vite) and Redux Toolkit.",
    tech: ["React", "Redux", "Tailwind", "Router"],
    icon: <Pizza size={20} />,
    accent: "text-accent-cyan",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "MOD_08",
    title: "Cooking Recipe App",
    sector: "GASTRONOMY",
    desc: "A full-stack web application designed for food enthusiasts to explore, share, and manage recipes.",
    tech: ["Node.js", "Express", "MongoDB", "EJS"],
    icon: <Utensils size={20} />,
    accent: "text-accent-purple",
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=600&q=80"
  }
];

export const ProjectsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProjects, setFilteredProjects] = useState(projectsData);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const filtered = projectsData.filter(project => 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    setFilteredProjects(filtered);
  }, [searchQuery]);

  return (
    <main className="bg-[#020202] min-h-screen selection:bg-accent-cyan selection:text-black">
      <Navbar />

      {/* BACKGROUND SCANNING OVERLAY */}
      <div className="fixed inset-0 bg-[#020202] z-0">
         <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20200%20200%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22noiseFilter%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.65%22%20numOctaves=%223%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-[0.02] mix-blend-overlay" />
         <div className="absolute top-0 left-0 w-full h-[1px] bg-white/[0.03] animate-scan" style={{ animationDuration: '6s' }} />
      </div>

      {/* Header Section */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20 relative z-10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10 md:space-y-12">
           <div className="flex flex-col gap-3 md:gap-4">
              <div className="flex items-center gap-3 md:gap-4">
                 <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent-cyan shadow-[0_0_10px_#22d3ee] animate-pulse" />
                 <span className="text-[8px] md:text-[10px] font-black text-white/40 tracking-[0.3em] md:tracking-[0.5em] uppercase italic underline underline-offset-4 decoration-white/10">Archive_Registry_v5</span>
              </div>
              <h1 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[7rem] xl:text-[10rem] font-black text-white tracking-tighter uppercase leading-[0.8] mix-blend-difference italic font-serif">
                 WIDE <br />
                 <span className="bg-clip-text bg-gradient-to-r from-accent-purple via-accent-cyan to-white">RIBBONS.</span>
              </h1>
           </div>
           
           <div className="relative group max-w-xl">
              <div className="absolute inset-0 bg-accent-cyan/10 blur-[80px] opacity-0 group-focus-within:opacity-100 transition-opacity duration-1000" />
              <div className="relative bg-white/[0.03] border border-white/5 rounded-xl md:rounded-2xl p-2 md:p-3 flex items-center backdrop-blur-3xl shadow-2xl hover:border-white/10 transition-all">
                 <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-white/20 group-focus-within:text-accent-cyan">
                    <Search size={18} />
                 </div>
                 <input 
                    type="text" 
                    placeholder="SCAN_DATABASE..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none text-white font-bold tracking-[0.1em] py-3 md:py-4 px-3 placeholder:text-white/10 uppercase text-[10px] md:text-xs"
                 />
              </div>
           </div>
        </div>
      </section>

      {/* THE WIDE RIBBON REEL */}
      <section className="pb-32 md:pb-60 relative z-10 px-5 md:px-8">
        <div className="max-w-[1500px] mx-auto space-y-6 md:space-y-12">
           {filteredProjects.map((project, idx) => (
             <div 
                key={project.id}
                className="relative group/ribbon"
             >
                <div className="bg-white/[0.01] border border-white/5 rounded-[2rem] md:rounded-[3rem] lg:rounded-[4rem] min-h-[400px] md:min-h-[500px] flex flex-col lg:flex-row items-stretch overflow-hidden relative backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-700 group-hover/ribbon:bg-white/[0.02] group-hover/ribbon:border-white/10 group-hover/ribbon:shadow-3xl will-change-[background-color,border-color]">
                   
                   {/* Left Visual Schematic */}
                   <div className="lg:w-[280px] xl:w-[450px] bg-white/[0.01] lg:border-r border-white/5 relative p-8 md:p-12 lg:p-8 xl:p-12 flex flex-col justify-between items-center group-hover/ribbon:bg-white/[0.03] transition-all duration-1000 border-b lg:border-b-0">
                      <div className="absolute top-8 left-8 flex gap-1.5 opacity-20">
                         {[1, 2, 3, 4].map(b => <div key={b} className="w-1 h-6 md:h-8 bg-white" />)}
                      </div>
                      
                      <div className="relative py-10 lg:py-0 w-full flex justify-center items-center">
                         {/* @ts-ignore - 'image' might not be defined on all projects yet */}
                         {project.image ? (
                             <div className="w-48 h-32 md:w-56 md:h-40 xl:w-72 xl:h-48 rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative z-10 group-hover/ribbon:scale-105 transition-all duration-700">
                                {/* @ts-ignore */}
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover/ribbon:scale-110 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover/ribbon:opacity-100 transition-opacity duration-700" />
                             </div>
                         ) : (
                            <>
                               <div className={`w-20 h-20 md:w-28 md:h-28 rounded-[1.5rem] md:rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-center ${project.accent} group-hover/ribbon:scale-110 group-hover/ribbon:rotate-6 transition-all duration-700 shadow-2xl relative z-10`}>
                                  {project.icon}
                               </div>
                               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 border border-white/5 rounded-full animate-spin-slow opacity-10" />
                            </>
                         )}
                      </div>

                      <div className="text-center space-y-2 md:space-y-4">
                         <p className="text-[7px] md:text-[10px] font-black text-white/10 tracking-[0.5em] md:tracking-[1em] uppercase group-hover/ribbon:text-white/30 transition-colors">
                            PROJECT_MOD_0{idx + 1}
                         </p>
                         <h3 className="text-4xl md:text-7xl lg:text-7xl xl:text-[6rem] font-black text-white/[0.02] leading-none select-none pointer-events-none group-hover/ribbon:text-white/[0.04] transition-all uppercase italic">
                            {project.id}
                         </h3>
                      </div>
                   </div>

                   {/* Main Content Area */}
                   <div className="flex-1 p-6 md:p-12 lg:p-8 xl:p-24 flex flex-col justify-between gap-10 md:gap-16">
                      <div className="space-y-8 md:space-y-12">
                         <div className="space-y-3 md:space-y-4">
                            <div className="flex items-center gap-3 md:gap-4 text-accent-cyan">
                               <Cpu size={12} className="animate-pulse" />
                               <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] italic">{project.sector}_CLUSTER</span>
                            </div>
                            <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-6xl xl:text-8xl font-black text-white tracking-tighter uppercase leading-[0.85] mb-6 md:mb-10 group-hover/ribbon:bg-clip-text group-hover/ribbon:bg-gradient-to-r group-hover/ribbon:from-white group-hover/ribbon:to-white/40 transition-all font-serif italic">
                               {project.title}
                            </h2>
                         </div>

                         <p className="text-lg md:text-2xl xl:text-3xl text-text-secondary leading-relaxed font-medium transition-colors duration-700 opacity-70 group-hover/ribbon:opacity-100 max-w-4xl">
                            "{project.desc}"
                         </p>

                         <div className="flex flex-wrap gap-1.5 md:gap-2">
                            {project.tech.map((t, i) => (
                               <span key={i} className="px-3 md:px-5 py-1.5 md:py-2.5 rounded-lg md:rounded-2xl bg-white/5 border border-white/5 text-[8px] md:text-[10px] font-black text-white/30 tracking-widest uppercase hover:border-white/20 hover:text-white transition-all">
                                  {t}
                               </span>
                            ))}
                         </div>
                      </div>

                      <div className="pt-8 md:pt-16 border-t border-white/5 flex flex-col sm:flex-col md:flex-col lg:flex-row justify-between items-center gap-6 sm:gap-10">
                         <div className="flex items-center gap-5 sm:gap-10 w-full sm:w-auto">
                            <div className="flex flex-col gap-1">
                               <span className="text-[7px] md:text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">Protocol_ID</span>
                               <p className="text-[10px] md:text-xs font-black text-white tracking-widest uppercase italic">SYSC_0x{idx + 1}F</p>
                            </div>
                            <div className="h-8 md:h-10 w-[1px] bg-white/5" />
                            <div className="flex flex-col gap-1">
                               <span className="text-[7px] md:text-[9px] font-black text-white/20 uppercase tracking-[0.2em] md:tracking-[0.3em]">Operational_State</span>
                               <div className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_10px_#22d3ee] animate-pulse" />
                                  <p className="text-[10px] md:text-xs font-black text-white tracking-widest uppercase">READY_SYNC</p>
                                </div>
                            </div>
                         </div>

                         <button className="flex items-center justify-center sm:justify-between w-full sm:w-auto gap-4 sm:gap-6 group/btn bg-white text-black px-6 lg:px-6 xl:px-10 py-3.5 md:py-6 lg:py-4 xl:py-6 rounded-xl md:rounded-[2rem] lg:rounded-2xl xl:rounded-[2rem] text-xs md:text-sm font-black tracking-[0.2em] md:tracking-[0.3em] lg:tracking-widest xl:tracking-[0.3em] uppercase hover:scale-105 active:scale-95 transition-all shadow-3xl">
                            INITIALIZE_INTEL
                            <ArrowUpRight size={18} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                         </button>
                      </div>
                   </div>

                </div>
             </div>
           ))}
        </div>

       
      </section>
       <Footer />
    </main>

  );
};

export default ProjectsPage;
