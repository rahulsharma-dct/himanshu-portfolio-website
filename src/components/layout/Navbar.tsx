import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import Button from '../ui/Button';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { navLinks, personalInfo } from '../../lib/constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <nav 
      className={cn(
        'fixed top-0 left-0 right-0 z-[100] transition-all duration-300',
        isScrolled ? 'py-4' : 'py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div 
          className={cn(
            'glass flex items-center justify-between px-5 md:px-8 py-3.5 transition-all duration-500 rounded-[2rem]',
            isScrolled 
               ? 'bg-[#000000]/95 shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-white/10 backdrop-blur-3xl' 
               : 'bg-[#000000]/80 shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/10 backdrop-blur-xl'
          )}
        >
          {/* Logo */}
          <Link to="/" className="text-xl md:text-2xl font-black font-heading tracking-tighter hover:scale-105 transition-transform flex items-center gap-2 group">
             <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">{personalInfo.name}</span>
             <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-accent-cyan rounded-full shadow-[0_0_10px_#22d3ee] group-hover:animate-ping" />
          </Link>

          {/* Desktop Menu - Hidden on tablets (md) and below to prevent squishing */}
          <div className="hidden lg:flex items-center gap-10 xl:gap-14">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href || (location.pathname === '/' && link.href === '/') || (location.pathname === '/about' && link.href === '/about');
              
              return (
                <Link 
                  key={link.label}
                  to={link.href}
                  className={cn(
                    "text-xs xl:text-sm font-black transition-all relative group uppercase tracking-[0.2em]",
                    isActive ? "text-accent-cyan" : "text-white/60 hover:text-white"
                  )}
                >
                  {link.label}
                  <span className={cn(
                    "absolute -bottom-1.5 left-0 h-[2px] bg-accent-cyan transition-all duration-300 rounded-full shadow-[0_0_10px_#22d3ee]",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )} />
                </Link>
              );
            })}
          </div>

          {/* Right Action Area - Groups CTA & Hamburger */}
          <div className="flex items-center gap-3 md:gap-5">
             {/* CTA Button - Shows on sm & above */}
             <div className="hidden sm:block">
               <Link to="/contact">
                 <Button size="sm" className="gap-2 group text-[10px] md:text-xs font-black tracking-[0.15em] uppercase rounded-full px-5 hover:scale-[1.02] shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                   INITIALIZE
                   <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                 </Button>
               </Link>
             </div>

             {/* Mobile Menu Button - Shows on tablet (md) and below */}
             <button 
               className="lg:hidden text-white p-2 hover:bg-white/10 rounded-full border border-transparent hover:border-white/10 transition-all focus:outline-none"
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             >
               {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:hidden absolute top-full left-0 right-0 px-4 md:px-6 mt-4 z-[100]"
          >
            <div className="bg-[#050505]/95 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-8 flex flex-col gap-6 shadow-[0_30px_60px_rgba(0,0,0,0.8)] overflow-hidden">
              {navLinks.map((link) => (
                <Link 
                  key={link.label}
                  to={link.href}
                  className="text-2xl font-black text-white hover:text-accent-cyan transition-colors uppercase tracking-tight flex items-center gap-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
                  {link.label}
                </Link>
              ))}
              <hr className="border-white/10 my-4" />
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button size="lg" className="w-full justify-center gap-4 group rounded-full font-black tracking-widest text-xs">
                  INITIALIZE COMM
                  <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
