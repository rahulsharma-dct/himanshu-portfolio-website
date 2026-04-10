import { Mail, Phone, MapPin, ArrowRight, Sparkles } from 'lucide-react';

export const ContactSection = () => {
  return (
    <section id="contact" className="relative py-32 bg-[#020202] overflow-hidden min-h-screen flex items-center justify-center selection:bg-accent-cyan selection:text-black">
       
       {/* Ambient Backdrops aligned with Aurora Theme */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] bg-accent-purple/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen opacity-50" />
       <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-accent-cyan/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen opacity-50" />
       
       <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay pointer-events-none z-0" />

       <div className="max-w-[1300px] w-full mx-auto px-6 relative z-10">
          
          {/* Symmetrical Header */}
          <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
             <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-xl mb-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                <Sparkles size={14} className="text-accent-cyan animate-pulse" />
                <span className="text-[10px] md:text-xs font-black tracking-[0.25em] text-white/80 uppercase">System Ready</span>
             </div>
             
             <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-[8rem] font-black tracking-tighter text-white leading-[0.85] mb-8">
                START A <br />
                <span className="text-white drop-shadow-[0_0_50px_rgba(34,211,238,0.6)] relative inline-block group">
                   PROJECT.
                   <div className="absolute -bottom-2 md:-bottom-4 left-1/2 -translate-x-1/2 w-[40%] group-hover:w-full h-[3px] md:h-[5px] bg-accent-cyan shadow-[0_0_20px_#22d3ee] transition-all duration-700 ease-in-out" />
                </span>
             </h2>

             <p className="text-lg md:text-xl lg:text-2xl text-text-secondary font-medium w-full max-w-3xl mx-auto opacity-80 backdrop-blur-sm">
                Looking to build high-performance software architecture? Let's connect and engineer the digital future together.
             </p>
          </div>

          {/* Central Glass Terminal */}
          <div className="grid grid-cols-1 lg:grid-cols-5 bg-[#050505]/70 border border-white/10 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden backdrop-blur-3xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
             
             {/* Left Column: Contact Data Matrix */}
             <div className="lg:col-span-2 p-10 md:p-16 bg-white/[0.01] border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col justify-between relative overflow-hidden group/left">
                {/* Visual Radar Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/5 rounded-full blur-[80px] pointer-events-none" />
                
                <div className="space-y-12 relative z-10">
                   <div>
                      <h3 className="text-3xl md:text-4xl font-black text-white italic tracking-tight font-serif mb-4">
                         "Precision engineering over everything."
                      </h3>
                      <p className="text-sm font-black tracking-widest uppercase text-white/30">HQ_INDIA // REMOTE_READY</p>
                   </div>

                   <div className="space-y-8">
                      {[
                         { icon: Mail, label: "COMM_LINK", val: "him@karnwal.com", color: "text-accent-cyan" },
                         { icon: Phone, label: "FREQ_BAND", val: "+91-8222869464", color: "text-accent-purple" },
                         { icon: MapPin, label: "GEO_LOCATION", val: "India", color: "text-white" }
                      ].map((item, i) => (
                         <div key={i} className="flex gap-6 group/item cursor-default">
                            <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${item.color} group-hover/item:scale-110 group-hover/item:border-${item.color.split('-')[1]}/30 transition-all duration-300 shadow-inner`}>
                               <item.icon size={20} />
                            </div>
                            <div className="flex flex-col justify-center">
                               <span className="text-[9px] font-black tracking-[0.3em] uppercase text-white/40 mb-1">{item.label}</span>
                               <span className="text-lg font-bold text-white tracking-wide">{item.val}</span>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>

                {/* Footer Signature */}
                <div className="mt-16 pt-8 border-t border-white/5 w-full flex items-center justify-between relative z-10">
                   <div className="flex gap-2">
                       <div className="w-2 h-2 rounded-full bg-white/20" />
                       <div className="w-2 h-2 rounded-full bg-white/20" />
                   </div>
                   <span className="text-[10px] font-mono font-bold text-white/20 uppercase tracking-[0.4em]">Architecture_V5.0</span>
                </div>
             </div>

             {/* Right Column: Sleek Form Interface */}
             <div className="lg:col-span-3 p-10 md:p-16 flex flex-col justify-center bg-transparent relative">
                <form className="space-y-12 max-w-2xl w-full mx-auto">
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      {/* Name Input */}
                      <div className="group border-b-2 border-white/10 pb-4 focus-within:border-accent-cyan transition-colors duration-500 relative">
                         <label className="text-[9px] font-black tracking-[0.3em] uppercase text-white/30 group-focus-within:text-accent-cyan transition-colors mb-3 block">
                            Name // 01
                         </label>
                         <input 
                            type="text" 
                            placeholder="John Doe" 
                            className="w-full bg-transparent border-none outline-none text-white text-xl md:text-2xl font-medium placeholder:text-white/10"
                         />
                      </div>

                      {/* Email Input */}
                      <div className="group border-b-2 border-white/10 pb-4 focus-within:border-accent-purple transition-colors duration-500 relative">
                         <label className="text-[9px] font-black tracking-[0.3em] uppercase text-white/30 group-focus-within:text-accent-purple transition-colors mb-3 block">
                            Email_Address // 02
                         </label>
                         <input 
                            type="email" 
                            placeholder="hello@example.com" 
                            className="w-full bg-transparent border-none outline-none text-white text-xl md:text-2xl font-medium placeholder:text-white/10"
                         />
                      </div>
                   </div>

                   {/* Message Input */}
                   <div className="group border-b-2 border-white/10 pb-4 focus-within:border-white transition-colors duration-500 relative">
                      <label className="text-[9px] font-black tracking-[0.3em] uppercase text-white/30 group-focus-within:text-white transition-colors mb-3 block">
                         Project_Details // 03
                      </label>
                      <textarea 
                         rows={4}
                         placeholder="Tell me about your architectural needs..." 
                         className="w-full bg-transparent border-none outline-none text-white text-xl md:text-2xl font-medium placeholder:text-white/10 resize-none leading-relaxed"
                      />
                   </div>

                   {/* Submit Actions */}
                   <div className="pt-8 flex flex-col sm:flex-row items-center gap-6 justify-between">
                      <div className="flex items-center gap-3">
                         <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e] animate-pulse" />
                         <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase">Ready_To_Deploy</span>
                      </div>
                      
                      <button 
                         type="button" 
                         className="w-full sm:w-auto px-10 py-5 md:py-6 bg-white text-black rounded-full font-black text-xs md:text-sm tracking-[0.2em] uppercase hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-4 shadow-[0_0_30px_rgba(255,255,255,0.15)] group"
                      >
                         Send Protocol
                         <ArrowRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </button>
                   </div>
                   
                </form>
             </div>

          </div>
       </div>
    </section>
  );
};
