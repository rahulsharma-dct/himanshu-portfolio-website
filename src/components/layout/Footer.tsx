import { Link } from 'react-router-dom';
import { Github, Linkedin, Heart, ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

import { navLinks, socialLinks, personalInfo } from '../../lib/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-16 md:pt-24 pb-8 md:pb-12 border-t border-white/10 overflow-hidden bg-[#020202]">
      {/* Aurora Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-[1200px] h-[400px] bg-accent-purple/10 blur-[150px] rounded-full mix-blend-screen opacity-60" />
      <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 -z-10 w-[600px] h-[400px] bg-accent-blue/10 blur-[120px] rounded-full mix-blend-screen opacity-40" />
      <div className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 -z-10 w-[500px] h-[500px] bg-accent-cyan/5 blur-[120px] rounded-full mix-blend-screen opacity-30" />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 -z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGgwLjV2NDBIMHptMCAwaDQwdjAuNUgweiIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjAzKSIvPgo8L3N2Zz4=')] opacity-50 mask-image:linear-gradient(to_bottom,transparent,black,transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 md:gap-12 lg:gap-8 mb-20 lg:mb-32 animate-fade-in relative z-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-8 md:space-y-10 flex flex-col items-start text-start">
            <a href="#home" className="text-3xl md:text-5xl font-black font-heading tracking-tighter hover:scale-[1.02] transition-transform duration-500 flex items-center group relative w-fit">
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 group-hover:to-white transition-all duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">{personalInfo.name}</span>
               <span className="w-2.5 h-2.5 md:w-3 md:h-3 bg-accent-cyan rounded-full absolute -right-5 md:-right-6 -top-0.5 md:top-1 shadow-[0_0_15px_#22d3ee] group-hover:animate-ping" />
            </a>
            <p className="text-white/60 max-w-sm leading-relaxed text-base md:text-lg font-medium">
              {personalInfo.tagline} <br className="hidden md:block" />
              Let's create something meaningful together.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="relative p-3.5 md:p-4 bg-white/5 backdrop-blur-md rounded-[1.25rem] border border-white/10 text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 active:translate-y-0 shadow-lg hover:shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-all duration-300 group overflow-hidden"
                  aria-label={social.label}
                >
                  <span className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                  <div className="relative z-10 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    {social.iconName === 'github' ? <Github size={20} /> : <Linkedin size={20} />}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-6 md:space-y-8 flex flex-col items-start text-start lg:pl-8">
            <h4 className="text-[10px] md:text-xs uppercase font-black tracking-[0.2em] text-accent-cyan/80 drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">Navigation</h4>
            <div className="flex flex-col gap-5 text-base md:text-lg font-bold">
              {navLinks.map((link) => (
                <Link 
                  key={link.label}
                  to={link.href}
                  className={cn(
                    "w-fit text-white/60 hover:text-white transition-all duration-300 hover:translate-x-2 flex items-center gap-3 group",
                    link.label === 'Contact' && "text-accent-cyan hover:text-accent-cyan drop-shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                  )}
                >
                  <span className="w-0 h-[2px] bg-white/40 group-hover:w-4 transition-all duration-300 rounded-full" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect Info */}
          <div className="lg:col-span-4 space-y-6 md:space-y-8 flex flex-col items-start text-start">
            <h4 className="text-[10px] md:text-xs uppercase font-black tracking-[0.2em] text-accent-purple/80 drop-shadow-[0_0_10px_rgba(124,58,237,0.3)]">Directly Reach</h4>
            <div className="w-full">
               <p className="text-white/60 text-base md:text-lg mb-8 md:mb-10 font-medium max-w-[280px]">Have a high-scale vision? Reach out global from {personalInfo.location}.</p>
               <a 
                href={`mailto:${personalInfo.email}`} 
                className="group flex flex-col py-2 w-fit relative"
               >
                 <div className="flex items-center gap-3 md:gap-4 text-2xl md:text-3xl lg:text-4xl font-black text-white transition-all duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                   <span className="break-all group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50">{personalInfo.email}</span>
                   <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 group-hover:bg-accent-cyan text-black">
                     <ArrowUpRight size={20} className="md:w-6 md:h-6" />
                   </div>
                 </div>
                 <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple group-hover:w-full transition-all duration-700 ease-out rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
               </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 pt-8 md:pt-10 border-t border-white/10 text-[10px] md:text-xs font-bold tracking-[0.1em] text-white/40">
          <div className="flex items-center gap-2 group hover:text-white/80 transition-colors">
            Made with 
            <div className="relative">
              <Heart size={14} className="text-accent-pink shadow-[0_0_10px_#f472b6] animate-pulse" fill="currentColor" />
              <Heart size={14} className="text-accent-pink absolute inset-0 blur-[4px] animate-pulse" fill="currentColor" />
            </div>
            in {personalInfo.location}
          </div>
          <p className="hover:text-white/80 transition-colors cursor-default">© {currentYear} {personalInfo.brandName}</p>
          <div className="flex items-center gap-8 md:gap-12">
            <a href="#" className="hover:text-white transition-colors relative group">
              PRIVACY TERMS
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#" className="hover:text-white transition-colors relative group">
              LEGAL STUFF
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
